import "server-only";
import { localizeTexts } from "@/lib/translate";

// Fill BLANK Chinese fields in a content object by auto-translating the English,
// for locale === "zh". Safe by construction: it only ever writes a zh value where
// one is missing — it never changes English, URLs, codes, or any other field.
// Handles two content shapes used across the site:
//   • Bilingual objects: { en, zh }           → fill zh from en when zh is blank
//   • Paired fields:      { x, xZh }           → fill xZh from x when xZh is blank
// English stays the single source of truth; the office can refine any auto zh via
// the normal content editors (overrides win there).

function isBilingual(o: unknown): o is { en: string; zh: string } {
  return !!o && typeof o === "object" && !Array.isArray(o)
    && typeof (o as Record<string, unknown>).en === "string"
    && typeof (o as Record<string, unknown>).zh === "string";
}

function collect(v: unknown, set: Set<string>): void {
  if (!v || typeof v !== "object") return;
  if (Array.isArray(v)) { for (const x of v) collect(x, set); return; }
  const o = v as Record<string, unknown>;
  if (isBilingual(o)) {
    if (o.en.trim() && !o.zh.trim()) set.add(o.en);
    return;
  }
  for (const k of Object.keys(o)) {
    const zhKey = `${k}Zh`;
    if (typeof o[k] === "string" && typeof o[zhKey] === "string"
      && (o[k] as string).trim() && !(o[zhKey] as string).trim()) {
      set.add(o[k] as string);
    }
  }
  for (const k of Object.keys(o)) collect(o[k], set);
}

function apply(v: unknown, map: Map<string, string>): unknown {
  if (!v || typeof v !== "object") return v;
  if (Array.isArray(v)) return v.map((x) => apply(x, map));
  const o = v as Record<string, unknown>;
  if (isBilingual(o)) {
    return o.en.trim() && !o.zh.trim() && map.has(o.en) ? { ...o, zh: map.get(o.en)! } : o;
  }
  const out: Record<string, unknown> = { ...o };
  for (const k of Object.keys(o)) {
    const zhKey = `${k}Zh`;
    if (typeof o[k] === "string" && typeof o[zhKey] === "string"
      && (o[k] as string).trim() && !(o[zhKey] as string).trim() && map.has(o[k] as string)) {
      out[zhKey] = map.get(o[k] as string)!;
    }
  }
  for (const k of Object.keys(out)) out[k] = apply(out[k], map);
  return out;
}

export async function fillZh<T>(value: T, locale: string): Promise<T> {
  if (locale !== "zh") return value;
  const set = new Set<string>();
  collect(value, set);
  if (set.size === 0) return value;
  const uniq = [...set];
  const translated = await localizeTexts(uniq, "zh");
  const map = new Map<string, string>();
  uniq.forEach((en, i) => map.set(en, translated[i]));
  return apply(value, map) as T;
}
