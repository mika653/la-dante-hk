// Editable content of the Library page (/culture/library + /zh twin), stored in
// site_config under "library-content". Bilingual (en + 繁中). Icons, crumbs and
// layout stay in the component — only the text the office edits lives here.
// Pure / storage-agnostic so both the reader and the client editor can import it.

export type LibraryOffering = {
  id: string; // fixed: borrow | bookclub | presidio — picks the icon in the view
  kicker: string;
  title: string;
  lead: string;
  points: string[];
  ctaLabel: string;
  ctaHref: string;
  imageLabel: string;
};

export type LibraryCopy = {
  header: { eyebrow: string; title: string; subtitle: string };
  intro: { eyebrow: string; title: string; body: string; where: string; hours: string; image: string };
  offerings: LibraryOffering[];
  shelves: { eyebrow: string; title: string; categories: string[]; note: string };
  closing: { title: string; body: string; member: string; back: string };
  placeholder: { title: string; label: string };
};

export type LibraryContent = { en: LibraryCopy; zh: LibraryCopy };

// The IDs are fixed (they map to an icon + anchor in the view). The editor can
// change every text field but not add/remove offerings, so the layout holds.
export const LIBRARY_OFFERING_IDS = ["borrow", "bookclub", "presidio"] as const;

const EN: LibraryCopy = {
  header: {
    eyebrow: "Culture · Library",
    title: "The Italian Library.",
    subtitle: "1,400+ Italian books and DVDs to borrow, a book club that feels like a salotto, and Presidio Letterario — the Dante Society's love letter to great writing.",
  },
  intro: {
    eyebrow: "Il Salotto di Dante",
    title: "The heart of Dante life.",
    body: "Beyond the classroom, the library is where our community reads, borrows, argues happily about novels and shares a glass of wine. Three ways in — pick yours.",
    where: "On the shelves at the school in Wanchai.",
    hours: "Opening hours & borrowing terms to be confirmed.",
    image: "The Salotto",
  },
  offerings: [
    {
      id: "borrow", kicker: "Lending library", title: "Borrow a book",
      lead: "Over 1,400 Italian titles live on our shelves in Wanchai — novels and poetry, children's picture books, graphic novels, language readers and a growing collection of Italian cinema on DVD. Members can borrow them free of charge.",
      points: ["1,400+ Italian books & DVDs to take home", "Every level, from first words (A1) to mother-tongue", "Browse and borrow on your next visit to the school"],
      ctaLabel: "Become a member", ctaHref: "/membership", imageLabel: "Library shelves",
    },
    {
      id: "bookclub", kicker: "Book club", title: "Il Salotto di Dante",
      lead: "Community, books, and the occasional bottle of wine. Our book club gathers to read a title together in Italian — with gentle English support — then meets to talk it over like old friends in a Roman salotto.",
      points: ["Guided reading in Italian, with English support", "Relaxed evening sessions — see the events calendar for dates", "Open to members and curious non-members alike"],
      ctaLabel: "See upcoming sessions", ctaHref: "/culture", imageLabel: "Book club evening",
    },
    {
      id: "presidio", kicker: "Dante Alighieri Society programme", title: "Presidio Letterario",
      lead: "Presidio Letterario is the Dante Alighieri Society's reading initiative — “literary garrisons” that champion great writing and bring readers together around it. As part of the worldwide Dante network, La Dante HK carries that spirit to Hong Kong.",
      points: ["Part of the global Dante Alighieri Society programme", "Celebrating Italian literature, old and new", "Readings and author moments throughout the year"],
      ctaLabel: "Ask about joining", ctaHref: "/contact", imageLabel: "Readings & authors",
    },
  ],
  shelves: {
    eyebrow: "On the shelves",
    title: "A little bit of everything Italian.",
    categories: ["Novels & poetry", "Classics", "Children's books", "Graphic novels", "Language readers", "Italian cinema (DVD)"],
    note: "Categories shown are indicative — the full catalogue is on the shelves at the school.",
  },
  closing: {
    title: "Italy, one book at a time.",
    body: "Library and book club access comes with every La Dante membership.",
    member: "Become a member", back: "Back to Culture",
  },
  placeholder: { title: "Image placeholder — to be supplied by the client", label: "Image placeholder" },
};

const ZH: LibraryCopy = {
  header: {
    eyebrow: "文化 · 圖書館",
    title: "意大利圖書館。",
    subtitle: "1,400+ 本意大利文書籍及 DVD 可供借閱、一個如 salotto 般溫馨的讀書會,以及 Presidio Letterario — 但丁學會獻給優秀文學的情書。",
  },
  intro: {
    eyebrow: "Il Salotto di Dante",
    title: "但丁生活的核心。",
    body: "課堂以外,圖書館是我們社群閱讀、借書、暢談小說、分享美酒的地方。三種參與方式,任君選擇。",
    where: "藏書位於灣仔校址。",
    hours: "開放時間及借閱條款待定。",
    image: "Salotto 一角",
  },
  offerings: [
    {
      id: "borrow", kicker: "借閱服務", title: "借書",
      lead: "我們位於灣仔的書架上收藏了超過 1,400 本意大利文書籍 — 小說與詩歌、兒童繪本、漫畫、分級讀物,以及不斷增加的意大利電影 DVD。會員可免費借閱。",
      points: ["1,400+ 本意大利文書籍及 DVD 可供借閱", "由入門 (A1) 至母語程度,各程度俱備", "下次到校時即可翻閱及借閱"],
      ctaLabel: "成為會員", ctaHref: "/zh/membership", imageLabel: "圖書館書架",
    },
    {
      id: "bookclub", kicker: "讀書會", title: "Il Salotto di Dante",
      lead: "社群、書本,偶爾還有一瓶美酒。我們的讀書會以意大利文共讀一本書(輔以適度英文支援),然後像羅馬 salotto 裡的老朋友一樣聚首暢談。",
      points: ["以意大利文導讀,輔以英文支援", "輕鬆的晚間聚會 — 日期請參閱活動日曆", "歡迎會員及有興趣的非會員參加"],
      ctaLabel: "查看即將舉行的聚會", ctaHref: "/zh/culture", imageLabel: "讀書會之夜",
    },
    {
      id: "presidio", kicker: "但丁學會計劃", title: "Presidio Letterario",
      lead: "Presidio Letterario 是但丁學會的閱讀計劃 —「文學據點」,推廣優秀文學作品並凝聚讀者。作為全球但丁網絡的一員,香港但丁學會把這份精神帶到香港。",
      points: ["全球但丁學會計劃的一部分", "頌揚新舊意大利文學", "全年舉辦朗讀會及作家活動"],
      ctaLabel: "查詢如何參加", ctaHref: "/zh/contact", imageLabel: "朗讀會與作家",
    },
  ],
  shelves: {
    eyebrow: "館藏一覽",
    title: "意大利的一切,應有盡有。",
    categories: ["小說與詩歌", "經典名著", "兒童讀物", "漫畫", "分級讀物", "意大利電影 (DVD)"],
    note: "以上分類僅供參考 — 完整館藏請到校親臨翻閱。",
  },
  closing: {
    title: "一書一頁,認識意大利。",
    body: "每位 La Dante 會員均可使用圖書館及參加讀書會。",
    member: "成為會員", back: "返回文化",
  },
  placeholder: { title: "圖片預留位置 — 待客戶提供", label: "圖片預留位置" },
};

export const defaultLibraryContent: LibraryContent = { en: EN, zh: ZH };

// ---- Normalisation: rebuild a valid Copy from stored data, field by field, so a
// partial or malformed save never blanks the page. Icons/crumbs aren't stored.
const s = (v: unknown, fb: string, max = 2000) => (typeof v === "string" && v.trim() ? v.slice(0, max) : fb);
const list = (v: unknown, fb: string[], max = 20) =>
  Array.isArray(v) ? v.map((x) => String(x ?? "")).filter((x) => x.trim()).slice(0, max) : fb;

function normaliseCopy(data: unknown, def: LibraryCopy): LibraryCopy {
  const o = (data ?? {}) as Record<string, any>;
  const h = o.header ?? {}, intro = o.intro ?? {}, sh = o.shelves ?? {}, cl = o.closing ?? {}, ph = o.placeholder ?? {};
  const offerings = def.offerings.map((d) => {
    const src = (Array.isArray(o.offerings) ? o.offerings.find((x: any) => x?.id === d.id) : null) ?? {};
    return {
      id: d.id,
      kicker: s(src.kicker, d.kicker, 120),
      title: s(src.title, d.title, 200),
      lead: s(src.lead, d.lead, 3000),
      points: list(src.points, d.points),
      ctaLabel: s(src.ctaLabel, d.ctaLabel, 120),
      ctaHref: s(src.ctaHref, d.ctaHref, 300),
      imageLabel: s(src.imageLabel, d.imageLabel, 120),
    };
  });
  return {
    header: { eyebrow: s(h.eyebrow, def.header.eyebrow, 120), title: s(h.title, def.header.title, 200), subtitle: s(h.subtitle, def.header.subtitle, 600) },
    intro: {
      eyebrow: s(intro.eyebrow, def.intro.eyebrow, 120), title: s(intro.title, def.intro.title, 200),
      body: s(intro.body, def.intro.body, 1500), where: s(intro.where, def.intro.where, 300),
      hours: s(intro.hours, def.intro.hours, 300), image: s(intro.image, def.intro.image, 120),
    },
    offerings,
    shelves: { eyebrow: s(sh.eyebrow, def.shelves.eyebrow, 120), title: s(sh.title, def.shelves.title, 200), categories: list(sh.categories, def.shelves.categories), note: s(sh.note, def.shelves.note, 600) },
    closing: { title: s(cl.title, def.closing.title, 200), body: s(cl.body, def.closing.body, 600), member: s(cl.member, def.closing.member, 120), back: s(cl.back, def.closing.back, 120) },
    placeholder: { title: s(ph.title, def.placeholder.title, 200), label: s(ph.label, def.placeholder.label, 120) },
  };
}

export function normaliseLibraryContent(data: unknown): LibraryContent {
  const o = (data ?? {}) as Record<string, unknown>;
  return { en: normaliseCopy(o.en, EN), zh: normaliseCopy(o.zh, ZH) };
}
