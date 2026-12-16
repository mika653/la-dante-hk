// Editable membership + sponsorship COPY (descriptions, benefit lists, intro
// text). Prices live separately in pricing-shared.ts (key "pricing"); this is
// stored in the shared site_config table under key "membership-content".
// Defaults equal the copy the site shipped with, so nothing changes on screen
// until the office edits it. Every text is bilingual (English + 繁中); a blank
// 繁中 falls back to English. Pure / storage-agnostic.
//
// Text fields support **bold**, *italic* and line breaks (rendered by
// components/RichText). Price tokens, replaced with the live prices:
//   {silver} {gold} {diamond} {firstYear} {renewal}

import type { Bilingual } from "@/lib/site-content-shared";

export type MembershipIcon =
  | "store" | "ticket" | "library" | "landmark" | "star" | "gift" | "book"
  | "sparkles" | "id" | "percent" | "door" | "megaphone" | "brochure" | "users" | "wine" | "calendar";

export const MEMBERSHIP_ICONS: MembershipIcon[] = [
  "store", "ticket", "library", "landmark", "star", "gift", "book", "sparkles",
  "id", "percent", "door", "megaphone", "brochure", "users", "wine", "calendar",
];

export type IconItem = { icon: MembershipIcon; title: Bilingual; body: Bilingual };
export type IconLine = { icon: MembershipIcon; label: Bilingual };

export type TierId = "silver" | "gold" | "diamond";
export const TIER_IDS: TierId[] = ["silver", "gold", "diamond"];

export type TierCopy = {
  name: Bilingual;
  badge: Bilingual;     // small pill; blank hides it
  tagline: Bilingual;
  benefits: Bilingual[];
};

export type MembershipContent = {
  // "Membership card" block at the top of /membership
  card: {
    title: Bilingual;
    intro: Bilingual;
    adminTitle: Bilingual;
    admin: Bilingual[];          // card-administration bullets
    benefits: IconItem[];        // member-benefit tiles
  };
  // Individual-membership plan card in the sign-up stepper
  individual: {
    name: Bilingual;
    badge: Bilingual;
    blurb: Bilingual;
    cadence: Bilingual;          // after the price, e.g. "first year"
    renewal: Bilingual;          // line under the price; {renewal} = renewal price
    perks: Bilingual[];
  };
  // "Sponsorship / Corporate" card beside the individual plan
  sponsorCard: { badge: Bilingual; title: Bilingual; blurb: Bilingual };
  // Corporate sponsorship section (/membership#sponsorship and /services/sponsorship)
  sponsorship: {
    title: Bilingual;
    intro: Bilingual;
    tiers: Record<TierId, TierCopy>;
    classroom: { title: Bilingual; body: Bilingual; perks: IconLine[]; image: string };
  };
};

const b = (en: string, zh: string): Bilingual => ({ en, zh });

function sponsorBenefits(nominees: number): Bilingual[] {
  return [
    b("Your logo across our Wan Chai centre & materials", "貴機構標誌展示於我們的灣仔中心及宣傳物品"),
    b("Discounts on corporate courses & team-building", "企業課程及團隊建立活動折扣"),
    b("Private & group lesson hours", "私人及小組課堂時數"),
    b("A discount on translation services", "翻譯服務折扣"),
    b(`${nominees} membership cards for your nominees`, `${nominees} 張會員卡,供貴機構指定人士使用`),
    b("Free hall-rental hours", "免費場地租用時數"),
    b("Library access for your team", "團隊成員可使用圖書館"),
    b("Discounts on our cultural events", "文化活動折扣"),
    b("Invitation to the annual Dante dinner", "獲邀出席年度但丁晚宴"),
  ];
}

export const defaultMembershipContent: MembershipContent = {
  card: {
    title: b("Your DA membership card.", "你的 DA 會員卡。"),
    intro: b(
      "Membership is compulsory for all private and group-course students. On presentation of their DA membership card, members can access a range of special offers, discounts and cultural benefits.",
      "所有私人課程及小組課程學生均須成為會員。會員出示 DA 會員卡,即可享有一系列特別優惠、折扣及文化禮遇。",
    ),
    adminTitle: b("Card administration", "會員卡安排"),
    admin: [
      b("The membership-card fee is added to your course invoice at enrolment.", "會員卡費用會於報名時加入你的課程收費單內。"),
      b("Each member is assigned a card number and receives the sticker for the current year.", "每位會員均獲編配會員卡號碼,並會收到當年度的貼紙。"),
      b(
        "The card is valid from **January to December**, whichever month you join — it always expires in December.",
        "會員卡有效期為**一月至十二月** — 無論你於哪個月份加入,會員卡均於同年十二月屆滿。",
      ),
    ],
    benefits: [
      { icon: "store", title: b("Partner offers", "合作商戶優惠"), body: b("Special offers and discounts at selected restaurants, fashion brands, home-living shops and other participating businesses.", "於指定餐廳、時裝品牌、家居店舖及其他參與商戶享有特別優惠及折扣。") },
      { icon: "ticket", title: b("Culture for less", "文化活動折扣"), body: b("Discounts on selected cultural activities and short courses organised by the Dante Alighieri Society in Hong Kong.", "參加香港但丁學會舉辦的指定文化活動及短期課程,可享折扣。") },
      { icon: "library", title: b("The Dante Library", "但丁圖書館"), body: b("Free access to the Dante Library — more than 1,400 Italian books and DVDs.", "免費使用但丁圖書館 — 館藏超過 1,400 本意大利文書籍及 DVD。") },
      { icon: "landmark", title: b("Rome privileges", "羅馬總會禮遇"), body: b("Privileges offered by the Società Dante Alighieri in Rome, Italy.", "享有意大利羅馬 Società Dante Alighieri 提供的會員禮遇。") },
    ],
  },
  individual: {
    name: b("Individual membership", "個人會員"),
    badge: b("With voting rights", "附投票權"),
    blurb: b("For lovers of Italian culture who aren't enrolled in a course. Includes voting rights at the AGM.", "適合未有報讀課程、但熱愛意大利文化的朋友。可於周年大會上投票。"),
    cadence: b("first year", "首年"),
    renewal: b("then {renewal} / year renewal", "其後每年續會 {renewal}"),
    perks: [
      b("Special offers at partner restaurants, fashion, home-living shops & more", "合作餐廳、時裝、家居店舖等特別優惠"),
      b("Discounts on selected cultural activities & short courses", "指定文化活動及短期課程折扣"),
      b("Free access to the Dante Library (1,400+ Italian books & DVDs)", "免費使用但丁圖書館(1,400+ 本意大利文書籍及 DVD)"),
      b("Privileges from the Società Dante Alighieri in Rome", "羅馬 Società Dante Alighieri 會員禮遇"),
      b("Voting rights & invitation to the AGM", "周年大會投票權及出席邀請"),
    ],
  },
  sponsorCard: {
    badge: b("Companies & patrons", "企業及贊助人"),
    title: b("Sponsorship / Corporate", "贊助 / 企業"),
    blurb: b("Support Dante's mission at one of three levels — Silver, Gold or Diamond — with the option to sponsor a classroom.", "以銀級、金級或鑽石級三個級別之一支持但丁的使命,並可選擇贊助課室。"),
  },
  sponsorship: {
    title: b("Put your brand behind Italian culture.", "讓你的品牌支持意大利文化。"),
    intro: b(
      "For individuals or companies who want to support Dante's mission. Three sponsorship levels from {silver} to {diamond} — each with logo placement, course and team-building discounts, lesson hours, member cards for your team, and an invitation to our annual Dante dinner.",
      "適合希望支持但丁使命的個人或企業。三個贊助級別,由 {silver} 至 {diamond} — 每個級別均包括標誌展示、課程及團隊建立活動折扣、課堂時數、團隊會員卡,以及年度但丁晚宴的邀請。",
    ),
    tiers: {
      silver: { name: b("Silver", "銀級"), badge: b("", ""), tagline: b("An entry-level partnership with real brand visibility.", "入門級合作,為品牌帶來實在的曝光。"), benefits: sponsorBenefits(5) },
      gold: { name: b("Gold", "金級"), badge: b("Most popular", "最受歡迎"), tagline: b("Our most popular corporate partnership.", "最受歡迎的企業合作方案。"), benefits: sponsorBenefits(10) },
      diamond: { name: b("Diamond", "鑽石級"), badge: b("", ""), tagline: b("Our flagship tier, with the most generous allowances.", "旗艦級別,禮遇最為豐厚。"), benefits: sponsorBenefits(15) },
    },
    classroom: {
      image: "/classroom-map.png",
      title: b("Classroom sponsorship.", "課室贊助。"),
      body: b(
        "Sponsors at any level are also entitled to sponsor one of our classrooms — your name on the door and your brand in front of our whole community.",
        "任何級別的贊助者均可額外贊助我們其中一間課室 — 你的名字會掛在課室門上,品牌亦會展現在我們整個社群面前。",
      ),
      perks: [
        { icon: "door", label: b("Your logo at the centre entrance and on a classroom door", "你的標誌展示於中心入口及課室門上") },
        { icon: "megaphone", label: b("Promotional materials displayed at our reception", "宣傳資料陳列於我們的接待處") },
        { icon: "brochure", label: b("Your logo featured in our brochure and events calendar", "你的標誌刊登於我們的課程小冊子及活動日曆") },
      ],
    },
  },
};

// ---------------------------------------------------------------------------
// Normalisation: coerce whatever is stored into a full, valid object. Missing
// fields fall back to the defaults so a partial save never blanks the page.

const MAX_TEXT = 1500;
const MAX_LIST = 30;

// English default → its built-in 繁中 translation. Copy saved before the zh
// defaults existed has blank 繁中; when its English is still the unchanged
// default, show the built-in translation instead of falling back to English.
let defaultZh: Map<string, string> | null = null;
function builtInZh(en: string): string {
  if (!defaultZh) {
    defaultZh = new Map();
    const walk = (x: unknown): void => {
      if (Array.isArray(x)) { x.forEach(walk); return; }
      if (x && typeof x === "object") {
        const o = x as Record<string, unknown>;
        if (typeof o.en === "string" && typeof o.zh === "string") {
          if (o.en.trim() && o.zh.trim()) defaultZh!.set(o.en.trim(), o.zh);
          return;
        }
        Object.values(o).forEach(walk);
      }
    };
    walk(defaultMembershipContent);
  }
  return defaultZh.get(en.trim()) ?? "";
}

function bi(v: unknown, fallback: Bilingual): Bilingual {
  if (v == null || typeof v !== "object") return { ...fallback };
  const o = v as Partial<Bilingual>;
  const en = typeof o.en === "string" ? o.en.slice(0, MAX_TEXT) : fallback.en;
  const zh = typeof o.zh === "string" ? o.zh.slice(0, MAX_TEXT) : fallback.zh;
  return { en, zh: zh.trim() ? zh : builtInZh(en) };
}
const filled = (b: Bilingual) => b.en.trim() !== "" || b.zh.trim() !== "";
const iconOf = (v: unknown, fallback: MembershipIcon): MembershipIcon =>
  MEMBERSHIP_ICONS.includes(v as MembershipIcon) ? (v as MembershipIcon) : fallback;

/** A list of bilingual lines; blank rows dropped. Missing list → defaults; an
 *  intentionally emptied list stays empty. */
function biList(v: unknown, fallback: Bilingual[]): Bilingual[] {
  if (!Array.isArray(v)) return fallback.map((b) => ({ ...b }));
  return v.map((x) => bi(x, { en: "", zh: "" })).filter(filled).slice(0, MAX_LIST);
}

function iconItems(v: unknown, fallback: IconItem[]): IconItem[] {
  if (!Array.isArray(v)) return fallback;
  return v
    .map((x): IconItem => {
      const o = (x ?? {}) as Partial<IconItem>;
      return { icon: iconOf(o.icon, "star"), title: bi(o.title, { en: "", zh: "" }), body: bi(o.body, { en: "", zh: "" }) };
    })
    .filter((x) => filled(x.title) || filled(x.body))
    .slice(0, MAX_LIST);
}

function iconLines(v: unknown, fallback: IconLine[]): IconLine[] {
  if (!Array.isArray(v)) return fallback;
  return v
    .map((x): IconLine => {
      const o = (x ?? {}) as Partial<IconLine>;
      return { icon: iconOf(o.icon, "star"), label: bi(o.label, { en: "", zh: "" }) };
    })
    .filter((x) => filled(x.label))
    .slice(0, MAX_LIST);
}

function tier(v: unknown, d: TierCopy): TierCopy {
  const o = (v ?? {}) as Partial<TierCopy>;
  const name = bi(o.name, d.name);
  return {
    name: filled(name) ? name : { ...d.name },
    badge: bi(o.badge, d.badge),
    tagline: bi(o.tagline, d.tagline),
    benefits: biList(o.benefits, d.benefits),
  };
}

export function normaliseMembershipContent(parsed: unknown): MembershipContent {
  const d = defaultMembershipContent;
  const p = (parsed ?? {}) as Partial<MembershipContent>;
  const card = (p.card ?? {}) as Partial<MembershipContent["card"]>;
  const ind = (p.individual ?? {}) as Partial<MembershipContent["individual"]>;
  const sc = (p.sponsorCard ?? {}) as Partial<MembershipContent["sponsorCard"]>;
  const sp = (p.sponsorship ?? {}) as Partial<MembershipContent["sponsorship"]>;
  const tiers = (sp.tiers ?? {}) as Partial<Record<TierId, TierCopy>>;
  const cls = (sp.classroom ?? {}) as Partial<MembershipContent["sponsorship"]["classroom"]>;
  const indName = bi(ind.name, d.individual.name);
  return {
    card: {
      title: bi(card.title, d.card.title),
      intro: bi(card.intro, d.card.intro),
      adminTitle: bi(card.adminTitle, d.card.adminTitle),
      admin: biList(card.admin, d.card.admin),
      benefits: iconItems(card.benefits, d.card.benefits),
    },
    individual: {
      name: filled(indName) ? indName : { ...d.individual.name },
      badge: bi(ind.badge, d.individual.badge),
      blurb: bi(ind.blurb, d.individual.blurb),
      cadence: bi(ind.cadence, d.individual.cadence),
      renewal: bi(ind.renewal, d.individual.renewal),
      perks: biList(ind.perks, d.individual.perks),
    },
    sponsorCard: {
      badge: bi(sc.badge, d.sponsorCard.badge),
      title: bi(sc.title, d.sponsorCard.title),
      blurb: bi(sc.blurb, d.sponsorCard.blurb),
    },
    sponsorship: {
      title: bi(sp.title, d.sponsorship.title),
      intro: bi(sp.intro, d.sponsorship.intro),
      tiers: {
        silver: tier(tiers.silver, d.sponsorship.tiers.silver),
        gold: tier(tiers.gold, d.sponsorship.tiers.gold),
        diamond: tier(tiers.diamond, d.sponsorship.tiers.diamond),
      },
      classroom: {
        image: typeof cls.image === "string" ? cls.image : d.sponsorship.classroom.image,
        title: bi(cls.title, d.sponsorship.classroom.title),
        body: bi(cls.body, d.sponsorship.classroom.body),
        perks: iconLines(cls.perks, d.sponsorship.classroom.perks),
      },
    },
  };
}

/** Replace {token} placeholders (e.g. {silver}) with values; unknown tokens are left as-is. */
export function fillTokens(text: string, values: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? values[k] : m));
}
