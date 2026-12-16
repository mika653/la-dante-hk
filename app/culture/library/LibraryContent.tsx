import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Users,
  Feather,
  Film,
  MapPin,
  ImageIcon,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import type { Locale } from "@/lib/locale";

// Library landing page, shared by /culture/library and /zh/culture/library so
// both languages always have the same sections. Giulia asked for the Library to
// live on its own page, covering the three offerings: "Borrow a book", the
// "Il Salotto di Dante" book club, and "Presidio Letterario". Copy is adapted
// from the shared LibraryTrio section (components/LibraryTrio.tsx) and the
// homepage culture copy — that shared component is intentionally left untouched.

type Offering = {
  id: string;
  Icon: typeof BookOpen;
  kicker: string;
  title: string; // final two words bound with &nbsp; to avoid a heading widow
  lead: string;
  points: string[];
  cta: { label: string; href: string };
  // Caption shown inside the clearly-marked image placeholder.
  imageLabel: string;
};

type Copy = {
  header: { eyebrow: string; title: string; subtitle: string; crumbs: { label: string; href?: string }[] };
  intro: { eyebrow: string; title: string; body: string; where: string; hours: string; image: string };
  offerings: Offering[];
  shelves: { eyebrow: string; title: string; categories: string[]; note: string };
  closing: { title: string; body: string; member: string; back: string };
  placeholder: { title: string; label: string };
};

const COPY: Record<Locale, Copy> = {
  en: {
    header: {
      eyebrow: "Culture · Library",
      title: "The Italian Library.",
      subtitle:
        "1,400+ Italian books and DVDs to borrow, a book club that feels like a salotto, and Presidio Letterario — the Dante Society's love letter to great writing.",
      crumbs: [
        { label: "Home", href: "/" },
        { label: "Culture", href: "/culture" },
        { label: "Library" },
      ],
    },
    intro: {
      eyebrow: "Il Salotto di Dante",
      title: "The heart of Dante life.",
      body:
        "Beyond the classroom, the library is where our community reads, borrows, argues happily about novels and shares a glass of wine. Three ways in — pick yours.",
      where: "On the shelves at the school in Wanchai.",
      // PLACEHOLDER: client to confirm library opening hours & loan terms
      hours: "Opening hours & borrowing terms to be confirmed.",
      image: "The Salotto",
    },
    offerings: [
      {
        id: "borrow",
        Icon: BookOpen,
        kicker: "Lending library",
        title: "Borrow a book",
        lead:
          "Over 1,400 Italian titles live on our shelves in Wanchai — novels and poetry, children's picture books, graphic novels, language readers and a growing collection of Italian cinema on DVD. Members can borrow them free of charge.",
        points: [
          "1,400+ Italian books & DVDs to take home",
          "Every level, from first words (A1) to mother-tongue",
          "Browse and borrow on your next visit to the school",
        ],
        cta: { label: "Become a member", href: "/membership" },
        imageLabel: "Library shelves",
      },
      {
        id: "bookclub",
        Icon: Users,
        kicker: "Book club",
        title: "Il Salotto di Dante",
        lead:
          "Community, books, and the occasional bottle of wine. Our book club gathers to read a title together in Italian — with gentle English support — then meets to talk it over like old friends in a Roman salotto.",
        points: [
          "Guided reading in Italian, with English support",
          "Relaxed evening sessions — see the events calendar for dates",
          "Open to members and curious non-members alike",
        ],
        cta: { label: "See upcoming sessions", href: "/culture" },
        imageLabel: "Book club evening",
      },
      {
        id: "presidio",
        Icon: Feather,
        kicker: "Dante Alighieri Society programme",
        title: "Presidio Letterario",
        lead:
          "Presidio Letterario is the Dante Alighieri Society's reading initiative — “literary garrisons” that champion great writing and bring readers together around it. As part of the worldwide Dante network, La Dante HK carries that spirit to Hong Kong.",
        points: [
          "Part of the global Dante Alighieri Society programme",
          "Celebrating Italian literature, old and new",
          "Readings and author moments throughout the year",
        ],
        cta: { label: "Ask about joining", href: "/contact" },
        imageLabel: "Readings & authors",
      },
    ],
    shelves: {
      eyebrow: "On the shelves",
      title: "A little bit of everything Italian.",
      categories: [
        "Novels & poetry",
        "Classics",
        "Children's books",
        "Graphic novels",
        "Language readers",
        "Italian cinema (DVD)",
      ],
      // PLACEHOLDER: client to confirm the full catalogue breakdown
      note: "Categories shown are indicative — the full catalogue is on the shelves at the school.",
    },
    closing: {
      title: "Italy, one book at a time.",
      body: "Library and book club access comes with every La Dante membership.",
      member: "Become a member",
      back: "Back to Culture",
    },
    placeholder: {
      title: "Image placeholder — to be supplied by the client",
      label: "Image placeholder",
    },
  },
  zh: {
    header: {
      eyebrow: "文化 · 圖書館",
      title: "意大利圖書館。",
      subtitle:
        "1,400+ 本意大利文書籍及 DVD 可供借閱、一個如 salotto 般溫馨的讀書會,以及 Presidio Letterario — 但丁學會獻給優秀文學的情書。",
      crumbs: [
        { label: "主頁", href: "/zh" },
        { label: "文化", href: "/zh/culture" },
        { label: "圖書館" },
      ],
    },
    intro: {
      eyebrow: "Il Salotto di Dante",
      title: "但丁生活的核心。",
      body:
        "課堂以外,圖書館是我們社群閱讀、借書、暢談小說、分享美酒的地方。三種參與方式,任君選擇。",
      where: "藏書位於灣仔校址。",
      hours: "開放時間及借閱條款待定。",
      image: "Salotto 一角",
    },
    offerings: [
      {
        id: "borrow",
        Icon: BookOpen,
        kicker: "借閱服務",
        title: "借書",
        lead:
          "我們位於灣仔的書架上收藏了超過 1,400 本意大利文書籍 — 小說與詩歌、兒童繪本、漫畫、分級讀物,以及不斷增加的意大利電影 DVD。會員可免費借閱。",
        points: [
          "1,400+ 本意大利文書籍及 DVD 可供借閱",
          "由入門 (A1) 至母語程度,各程度俱備",
          "下次到校時即可翻閱及借閱",
        ],
        cta: { label: "成為會員", href: "/zh/membership" },
        imageLabel: "圖書館書架",
      },
      {
        id: "bookclub",
        Icon: Users,
        kicker: "讀書會",
        title: "Il Salotto di Dante",
        lead:
          "社群、書本,偶爾還有一瓶美酒。我們的讀書會以意大利文共讀一本書(輔以適度英文支援),然後像羅馬 salotto 裡的老朋友一樣聚首暢談。",
        points: [
          "以意大利文導讀,輔以英文支援",
          "輕鬆的晚間聚會 — 日期請參閱活動日曆",
          "歡迎會員及有興趣的非會員參加",
        ],
        cta: { label: "查看即將舉行的聚會", href: "/zh/culture" },
        imageLabel: "讀書會之夜",
      },
      {
        id: "presidio",
        Icon: Feather,
        kicker: "但丁學會計劃",
        title: "Presidio Letterario",
        lead:
          "Presidio Letterario 是但丁學會的閱讀計劃 —「文學據點」,推廣優秀文學作品並凝聚讀者。作為全球但丁網絡的一員,香港但丁學會把這份精神帶到香港。",
        points: [
          "全球但丁學會計劃的一部分",
          "頌揚新舊意大利文學",
          "全年舉辦朗讀會及作家活動",
        ],
        cta: { label: "查詢如何參加", href: "/zh/contact" },
        imageLabel: "朗讀會與作家",
      },
    ],
    shelves: {
      eyebrow: "館藏一覽",
      title: "意大利的一切,應有盡有。",
      categories: [
        "小說與詩歌",
        "經典名著",
        "兒童讀物",
        "漫畫",
        "分級讀物",
        "意大利電影 (DVD)",
      ],
      note: "以上分類僅供參考 — 完整館藏請到校親臨翻閱。",
    },
    closing: {
      title: "一書一頁,認識意大利。",
      body: "每位 La Dante 會員均可使用圖書館及參加讀書會。",
      member: "成為會員",
      back: "返回文化",
    },
    placeholder: {
      title: "圖片預留位置 — 待客戶提供",
      label: "圖片預留位置",
    },
  },
};

const SHELF_ICONS = [BookOpen, Feather, BookOpen, BookOpen, BookOpen, Film];

// A clearly-marked placeholder for imagery the client will supply.
function ImagePlaceholder({ label, c }: { label: string; c: Copy["placeholder"] }) {
  return (
    <div
      aria-hidden
      title={c.title}
      className="relative aspect-[4/3] frame bg-sole-soft border border-dashed border-ink/20 flex flex-col items-center justify-center gap-3 text-ink-soft"
    >
      <ImageIcon size={40} strokeWidth={1.5} />
      <span className="font-heading font-semibold text-sm uppercase tracking-wider">
        {label}
      </span>
      <span className="text-[11px] uppercase tracking-widest text-ink-soft/80">
        {c.label}
      </span>
    </div>
  );
}

export default function LibraryContent({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const home = locale === "zh" ? "/zh" : "";
  return (
    <>
      <PageHeader
        eyebrow={c.header.eyebrow}
        title={c.header.title}
        subtitle={c.header.subtitle}
        crumbs={c.header.crumbs}
      />

      {/* Intro — the heart of community, with quick jumps to each offering */}
      <section className="bg-cream py-16 md:py-24">
        <div className="container-xl">
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-center">
            <div>
              <p className="eyebrow">{c.intro.eyebrow}</p>
              <h2 className="mt-3 text-3xl md:text-5xl text-balance">
                {c.intro.title}
              </h2>
              <p className="mt-5 text-ink-muted max-w-xl">{c.intro.body}</p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {c.offerings.map((o) => (
                  <a
                    key={o.id}
                    href={`#${o.id}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-line text-sm font-medium hover:border-ink transition-colors"
                  >
                    <o.Icon size={15} className="text-azzurro-deep" />
                    {o.kicker}
                  </a>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-2 text-sm text-ink-muted">
                <MapPin size={15} className="text-azzurro-deep shrink-0" />
                <span>
                  {c.intro.where}{" "}
                  <span className="text-ink-soft">{c.intro.hours}</span>
                </span>
              </div>
            </div>
            <ImagePlaceholder label={c.intro.image} c={c.placeholder} />
          </div>
        </div>
      </section>

      {/* The three offerings — alternating feature rows */}
      {c.offerings.map((o, i) => {
        const reversed = i % 2 === 1;
        const band = i % 2 === 1 ? "bg-paper" : "bg-white";
        return (
          <section
            key={o.id}
            id={o.id}
            className={`${band} py-16 md:py-24 border-t border-line scroll-mt-24`}
          >
            <div className="container-xl">
              <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                <div className={reversed ? "lg:order-2" : ""}>
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-sole text-ink mb-5">
                    <o.Icon size={22} strokeWidth={1.75} />
                  </span>
                  <p className="eyebrow">{o.kicker}</p>
                  <h2 className="mt-3 text-3xl md:text-5xl text-balance">
                    {o.title}
                  </h2>
                  <p className="mt-5 text-ink-muted max-w-xl">{o.lead}</p>
                  <ul className="mt-6 space-y-2.5">
                    {o.points.map((p) => (
                      <li key={p} className="flex items-start gap-3">
                        <span
                          aria-hidden
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-azzurro-deep shrink-0"
                        />
                        <span className="text-[15px]">{p}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={o.cta.href} className="btn btn-primary mt-8">
                    {o.cta.label} <ArrowRight size={16} />
                  </Link>
                </div>
                <div className={reversed ? "lg:order-1" : ""}>
                  <ImagePlaceholder label={o.imageLabel} c={c.placeholder} />
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* On-the-shelves strip — a light taste of the collection */}
      <section className="bg-azzurro-soft py-16 md:py-20 border-t border-line">
        <div className="container-xl">
          <p className="eyebrow">{c.shelves.eyebrow}</p>
          <h2 className="mt-3 text-3xl md:text-4xl text-balance">
            {c.shelves.title}
          </h2>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {c.shelves.categories.map((label, i) => {
              const Icon = SHELF_ICONS[i] ?? BookOpen;
              return (
                <div
                  key={label}
                  className="frame bg-white p-5 flex flex-col items-center text-center gap-3"
                >
                  <Icon size={24} className="text-azzurro-deep" aria-hidden />
                  <span className="text-sm font-medium leading-snug">{label}</span>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-ink-muted">{c.shelves.note}</p>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-ink py-14 md:py-16">
        <div className="container-xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="text-cream! text-2xl md:text-3xl font-heading font-bold text-balance">
              {c.closing.title}
            </h2>
            <p className="mt-2 text-cream/70 max-w-xl">{c.closing.body}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href={`${home}/membership`} className="btn btn-yellow">
              {c.closing.member} <ArrowRight size={16} />
            </Link>
            <Link href={`${home}/culture`} className="btn btn-outline-white">
              {c.closing.back}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
