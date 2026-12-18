"use server";
// Read/write for the editable Special Offers content. Read is open (the public
// page needs it); the save is role-gated to a signed-in owner/manager.

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { siteConfig } from "@/lib/db/schema";
import { requireAdminFresh } from "@/lib/auth-guards";
import { localizeTexts } from "@/lib/translate";
import {
  defaultOffers,
  normaliseOffers,
  OFFER_ZH_FIELDS,
  type OfferZh,
  type OffersContent,
} from "@/lib/offers-shared";

const KEY = "offers";

// Auto-fill blank 繁中 offer fields (and the terms line) by machine-translating
// the English. We only ever fill a field that has NO own zh AND no built-in
// default zh — so a hand-written translation (defaults, or office overrides) is
// never replaced; MT is only the last resort before raw English. `localizeOffer`
// then picks the value we wrote as the offer's "own" zh.
async function fillOffersZh(content: OffersContent): Promise<OffersContent> {
  const todo = new Set<string>();
  const needsMt = (o: OffersContent["items"][number], f: (typeof OFFER_ZH_FIELDS)[number]) => {
    const own = o.zh?.[f]?.trim();
    if (own) return false;
    const def = defaultOffers.items.find((d) => d.id === o.id);
    const builtIn = def && def[f] === o[f] ? def.zh?.[f]?.trim() : undefined;
    if (builtIn) return false;
    return !!(o[f] as string)?.trim();
  };
  for (const o of content.items) {
    for (const f of OFFER_ZH_FIELDS) if (needsMt(o, f)) todo.add(o[f] as string);
  }
  const termsEn = content.terms?.trim();
  const needTerms = !!termsEn && !content.termsZh?.trim() && content.terms !== defaultOffers.terms;
  if (needTerms) todo.add(termsEn);
  if (todo.size === 0) return content;

  const uniq = [...todo];
  const translated = await localizeTexts(uniq, "zh");
  const map = new Map<string, string>();
  uniq.forEach((en, i) => map.set(en, translated[i]));

  const items = content.items.map((o) => {
    const zh: OfferZh = { ...(o.zh ?? {}) };
    let touched = false;
    for (const f of OFFER_ZH_FIELDS) {
      if (needsMt(o, f) && map.has(o[f] as string)) { zh[f] = map.get(o[f] as string)!; touched = true; }
    }
    return touched ? { ...o, zh } : o;
  });
  return { ...content, items, termsZh: needTerms && map.has(termsEn) ? map.get(termsEn)! : content.termsZh };
}

// `locale` is passed by the public hook: for "zh" we auto-fill any blank 繁中
// fields from the English (the admin editor calls without it, to edit the source).
export async function getOffers(locale?: string): Promise<OffersContent> {
  try {
    const [row] = await db.select().from(siteConfig).where(eq(siteConfig.key, KEY));
    const content = row ? normaliseOffers(row.data) : defaultOffers;
    return locale === "zh" ? await fillOffersZh(content) : content;
  } catch {
    return defaultOffers;
  }
}

export async function saveOffers(input: OffersContent): Promise<{ ok: boolean; error?: string }> {
  try { await requireAdminFresh(); } catch { return { ok: false, error: "Not authorised" }; }
  const clean = normaliseOffers(input);
  await db
    .insert(siteConfig)
    .values({ key: KEY, data: clean, updatedAt: new Date() })
    .onConflictDoUpdate({ target: siteConfig.key, set: { data: clean, updatedAt: new Date() } });
  revalidatePath("/special-offers");
  revalidatePath("/", "layout");
  return { ok: true };
}
