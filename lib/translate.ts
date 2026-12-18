import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { siteConfig } from "@/lib/db/schema";

// Hybrid machine-translation layer for the Chinese (繁體中文) pages.
// - English is the single source of truth (what the office edits).
// - Each English string is auto-translated ONCE via Google Cloud Translation and
//   cached in site_config, so there are no per-request API calls after the first.
// - An optional per-string OVERRIDE (edited by the office) always wins, so the
//   Chinese can be hand-perfected where it matters.
// The map keys are the English source text itself (no hashing → no collisions).

const KEY = process.env.GOOGLE_TRANSLATE_API_KEY;
const TARGET = "zh-TW"; // Traditional Chinese
const CACHE_KEY = "mt-cache-zh-tw";       // { [englishText]: autoTranslation }
const OVERRIDE_KEY = "mt-overrides-zh-tw"; // { [englishText]: officeOverride }

type Map = Record<string, string>;

async function readMap(key: string): Promise<Map> {
  try {
    const [row] = await db.select().from(siteConfig).where(eq(siteConfig.key, key));
    return row && row.data && typeof row.data === "object" ? (row.data as Map) : {};
  } catch {
    return {};
  }
}

async function writeMap(key: string, data: Map): Promise<void> {
  await db
    .insert(siteConfig)
    .values({ key, data, updatedAt: new Date() })
    .onConflictDoUpdate({ target: siteConfig.key, set: { data, updatedAt: new Date() } });
}

// Call Google Cloud Translation v2 (Basic) with the API key. Batches up to ~100
// strings per request. Returns English unchanged on any failure (fail-safe).
async function googleTranslate(texts: string[]): Promise<string[]> {
  if (!KEY || texts.length === 0) return texts;
  try {
    const res = await fetch(`https://translation.googleapis.com/language/translate/v2?key=${KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q: texts, source: "en", target: TARGET, format: "text" }),
    });
    if (!res.ok) return texts;
    const json = (await res.json()) as { data?: { translations?: { translatedText: string }[] } };
    const out = json.data?.translations?.map((t) => t.translatedText);
    return out && out.length === texts.length ? out : texts;
  } catch {
    return texts;
  }
}

/**
 * Translate an array of English strings to Traditional Chinese for `locale === "zh"`.
 * Returns the input unchanged for any other locale. Order is preserved.
 * Resolution per string: office override → cached auto-translation → translate &
 * cache now → (on any failure) the English text.
 */
export async function localizeTexts(texts: string[], locale: string): Promise<string[]> {
  if (locale !== "zh" || texts.length === 0 || !KEY) return texts;

  const [cache, overrides] = await Promise.all([readMap(CACHE_KEY), readMap(OVERRIDE_KEY)]);
  const result: string[] = new Array(texts.length);
  const missIdx: number[] = [];
  const missText: string[] = [];

  texts.forEach((t, i) => {
    if (!t || !t.trim()) { result[i] = t; return; }
    if (overrides[t] != null) { result[i] = overrides[t]; return; }
    // Already contains Chinese (e.g. a Cantonese review, or copy the office wrote
    // in 中文) — leave it exactly as-is rather than round-tripping it through MT.
    if (/[一-鿿]/.test(t)) { result[i] = t; return; }
    if (cache[t] != null) { result[i] = cache[t]; return; }
    missIdx.push(i);
    missText.push(t);
  });

  if (missText.length) {
    // de-dupe identical misses so we don't translate the same string twice
    const uniq = [...new Set(missText)];
    const translated = await googleTranslate(uniq);
    const bySrc: Map = {};
    uniq.forEach((src, k) => { bySrc[src] = translated[k] ?? src; });

    let changed = false;
    missIdx.forEach((idx, k) => {
      const src = missText[k];
      const zh = bySrc[src] ?? src;
      result[idx] = zh;
      if (zh && zh !== src && cache[src] == null) { cache[src] = zh; changed = true; }
    });
    if (changed) { try { await writeMap(CACHE_KEY, cache); } catch { /* best effort */ } }
  }

  return result;
}

/** Convenience: translate a single string. */
export async function localizeText(text: string, locale: string): Promise<string> {
  const [out] = await localizeTexts([text], locale);
  return out;
}

// ---- Admin override editing (used by the translations editor) ----------------

/** Read both maps: `cache` = auto-translations done so far, `overrides` = office edits. */
export async function getTranslationMaps(): Promise<{ cache: Map; overrides: Map }> {
  const [cache, overrides] = await Promise.all([readMap(CACHE_KEY), readMap(OVERRIDE_KEY)]);
  return { cache, overrides };
}

/** Replace the overrides map (empty/blank values are dropped). */
export async function saveOverrides(overrides: Map): Promise<void> {
  const clean: Map = {};
  for (const [k, v] of Object.entries(overrides)) {
    if (typeof v === "string" && v.trim()) clean[k] = v;
  }
  await writeMap(OVERRIDE_KEY, clean);
}
