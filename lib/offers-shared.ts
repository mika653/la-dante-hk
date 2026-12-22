// Editable Special Offers content, stored in site_config (key "offers").
// Defaults match what the page shipped with, so nothing changes until the office
// edits it. Pure / storage-agnostic.

export type OfferIcon =
  | "timer" | "graduation" | "id" | "gift" | "percent"
  | "sparkles" | "star" | "book" | "ticket" | "tag";

export const OFFER_ICONS: OfferIcon[] = ["timer", "graduation", "id", "gift", "percent", "sparkles", "star", "book", "ticket", "tag"];

// Optional 繁中 translation of an offer's text, shown on /zh/special-offers.
// Any field left blank falls back to the English.
export type OfferZh = { tag?: string; title?: string; body?: string; cta?: string };
export const OFFER_ZH_FIELDS = ["tag", "title", "body", "cta"] as const;

export type Offer = {
  id: string;
  icon: OfferIcon;
  tag: string;
  title: string;
  body: string;   // supports line breaks + **bold** / *italic*
  href: string;
  cta: string;
  zh?: OfferZh;
};

export type OffersContent = { items: Offer[]; terms: string; termsZh?: string };

export const defaultOffers: OffersContent = {
  items: [
    { id: "early-bird", icon: "timer", tag: "New term", title: "Early-bird discount", body: "Enrol early for the new term and save on your group course. Ask the office for this term's early-bird rate and deadline.", href: "/courses/italian/adult-groups", cta: "See group courses",
      zh: { tag: "新學期", title: "早鳥優惠", body: "提早報讀新學期小組課程即可享優惠。詳情及截止日期請向辦公室查詢。", cta: "查看小組課程" } },
    { id: "students-seniors", icon: "graduation", tag: "10% off", title: "University students & seniors", body: "10% off our courses for full-time university students and seniors. Bring a valid student or senior ID when you enrol.", href: "/courses", cta: "Browse all courses",
      zh: { tag: "9 折", title: "大學生及長者", body: "全日制大學生及長者報讀課程可享 9 折。報名時請出示有效學生證或長者證。", cta: "瀏覽所有課程" } },
    { id: "members", icon: "id", tag: "Members", title: "Member discounts & perks", body: "Your Dante membership card unlocks discounts on selected cultural activities and short courses, plus offers at partner restaurants, wine shops and more.", href: "/membership#perks", cta: "See member perks",
      zh: { tag: "會員", title: "會員折扣及優惠", body: "憑但丁會員卡可享指定文化活動及短期課程折扣，以及合作餐廳、酒商等商戶優惠。", cta: "查看會員優惠" } },
    { id: "gift", icon: "gift", tag: "Gift", title: "Give Italian", body: "Gift a course or a membership to someone who loves Italy.", href: "/contact", cta: "Contact us",
      zh: { tag: "禮物", title: "送一份意大利", body: "把課程或會員資格送給熱愛意大利的朋友。", cta: "聯絡我們" } },
  ],
  terms: "Offers can't be combined unless stated, and are subject to availability. Contact the office for full terms.",
  termsZh: "除另有說明外，優惠不可同時使用，數量有限。詳細條款請向辦公室查詢。",
};

const ZH_LIMITS: Record<(typeof OFFER_ZH_FIELDS)[number], number> = { tag: 40, title: 120, body: 4000, cta: 60 };

function cleanZh(v: unknown): OfferZh | undefined {
  if (!v || typeof v !== "object") return undefined;
  const src = v as Record<string, unknown>;
  const out: OfferZh = {};
  for (const f of OFFER_ZH_FIELDS) {
    const t = typeof src[f] === "string" ? (src[f] as string).trim().slice(0, ZH_LIMITS[f]) : "";
    if (t) out[f] = t;
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

/** An offer's text for the given locale. On 中文, each blank 繁中 field falls back
 *  to the built-in translation (only while the English still matches the default
 *  offer, so a reworded offer never shows stale Chinese), then to the English.
 *  Internal links are pointed at the /zh twin. */
export function localizeOffer(o: Offer, locale: "en" | "zh"): Offer {
  if (locale !== "zh") return o;
  const def = defaultOffers.items.find((d) => d.id === o.id);
  const out: Offer = { ...o };
  for (const f of OFFER_ZH_FIELDS) {
    const own = o.zh?.[f]?.trim();
    const builtIn = def && def[f] === o[f] ? def.zh?.[f] : undefined;
    const pick = own || builtIn;
    if (pick) out[f] = pick;
  }
  if (out.href.startsWith("/") && !out.href.startsWith("/zh")) out.href = `/zh${out.href}`;
  return out;
}

/** The small-print terms line for the given locale (same fallback rules). */
export function localizeOffersTerms(c: OffersContent, locale: "en" | "zh"): string {
  if (locale !== "zh") return c.terms;
  const own = c.termsZh?.trim();
  if (own) return own;
  if (c.terms === defaultOffers.terms) return defaultOffers.termsZh ?? c.terms;
  return c.terms;
}

export function normaliseOffers(parsed: unknown): OffersContent {
  const p = (parsed ?? {}) as Partial<OffersContent>;
  const str = (v: unknown, max: number) => String(v ?? "").slice(0, max);
  const icon = (v: unknown): OfferIcon => (OFFER_ICONS.includes(v as OfferIcon) ? (v as OfferIcon) : "tag");
  const items = Array.isArray(p.items)
    ? p.items
        .map((o, i): Offer => ({
          id: str((o as Offer)?.id, 60) || `offer-${i + 1}`,
          icon: icon((o as Offer)?.icon),
          tag: str((o as Offer)?.tag, 40),
          title: str((o as Offer)?.title, 120),
          body: str((o as Offer)?.body, 4000),
          href: str((o as Offer)?.href, 300) || "/contact",
          cta: str((o as Offer)?.cta, 60) || "Learn more",
          zh: cleanZh((o as Offer)?.zh),
        }))
        .filter((o) => o.title.trim())
        .slice(0, 24)
    : defaultOffers.items;
  return {
    items: items.length > 0 ? items : defaultOffers.items,
    terms: p.terms !== undefined ? str(p.terms, 2000) : defaultOffers.terms,
    termsZh: p.termsZh !== undefined ? str(p.termsZh, 2000) : (p.terms !== undefined ? "" : defaultOffers.termsZh),
  };
}
