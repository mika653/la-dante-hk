import PageHeader from "@/components/PageHeader";
import {
  Award,
  Calendar,
  FileText,
  ArrowRight,
  Plane,
  BadgeCheck,
  GraduationCap,
  Briefcase,
  Trophy,
} from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import { RichText } from "@/components/RichText";
import { PlidaNextExam, PlidaSessionCalendar } from "./PlidaCalendar";
import { defaultPlidaFaqs, type PlidaContent, type PlidaFaq } from "@/lib/plida-content-shared";

// The PLIDA page body, shared by /plida and /zh/plida so both languages always
// show the same sections. Exam sittings + FAQ come from Admin → Content → PLIDA.

const COPY = {
  en: {
    eyebrow: "PLIDA",
    title: "The Italian language certificate.",
    subtitle: "PLIDA is the official Italian government-recognised language certification, valid for university, citizenship, and work in Italy. La Dante HK is the official exam centre for Hong Kong.",
    home: "Home",
    homeHref: "/",
    about: "About PLIDA.",
    facts: [
      { icon: Award,    title: "Official certification",  body: "Issued by Società Dante Alighieri under agreement with Italy&apos;s Ministry of Foreign Affairs." },
      { icon: FileText, title: "CEFR A1–C2",              body: "All six levels of the Common European Framework. Pick the one you need, or start at A1." },
      { icon: Calendar, title: "Sessions all year round", body: "Around ten sittings a year, including Junior sessions (ages 13–18). Applications close two weeks before each exam." },
    ],
    whyEyebrow: "Why it matters",
    whyTitle: "Why take PLIDA?",
    whyBlurb: "One certificate, recognised by Italian institutions worldwide.",
    reasons: [
      { icon: Trophy,        label: "Personal achievement", note: "An official record of how far your Italian has come." },
      { icon: Plane,         label: "Passport",             note: "For visa and residency applications." },
      { icon: BadgeCheck,    label: "Citizenship",          note: "Recognised proof of Italian for citizenship." },
      { icon: GraduationCap, label: "University admission", note: "Enrol and study at Italian universities." },
      { icon: Briefcase,     label: "Work certificate",     note: "Certify your level for employers." },
    ],
    faq: "FAQ.",
    prepEyebrow: "Prepare",
    prepTitle: "PLIDA preparation workshops.",
    prepBody: "Six weeks of focused prep with past papers, timed practice, and feedback from certified PLIDA examiners. Open to members and non-members.",
    prepCta: "Register interest",
  },
  zh: {
    eyebrow: "PLIDA",
    title: "意大利語能力證書。",
    subtitle: "PLIDA 是意大利政府官方認可的語言能力認證，適用於意大利的升學、入籍及工作。La Dante HK 是香港的官方考試中心。",
    home: "主頁",
    homeHref: "/zh",
    about: "關於 PLIDA。",
    facts: [
      { icon: Award,    title: "官方認證",     body: "由 Società Dante Alighieri 根據與意大利外交部的協議頒發。" },
      { icon: FileText, title: "CEFR A1–C2",   body: "涵蓋歐洲共同語言參考標準的全部六個級別。選擇你需要的級別，或從 A1 開始。" },
      { icon: Calendar, title: "全年均設考期", body: "每年約十次考期，包括青少年考期（13–18 歲）。報名於每次考試前兩星期截止。" },
    ],
    whyEyebrow: "為何重要",
    whyTitle: "為何報考 PLIDA？",
    whyBlurb: "一張證書，獲世界各地的意大利機構認可。",
    reasons: [
      { icon: Trophy,        label: "個人成就", note: "正式記錄你的意大利文水平與進步。" },
      { icon: Plane,         label: "護照",     note: "適用於簽證及居留申請。" },
      { icon: BadgeCheck,    label: "公民身份", note: "申請意大利公民身份時認可的語言能力證明。" },
      { icon: GraduationCap, label: "大學入學", note: "報讀及入讀意大利的大學。" },
      { icon: Briefcase,     label: "工作證明", note: "向僱主證明你的語言水平。" },
    ],
    faq: "常見問題。",
    prepEyebrow: "備考",
    prepTitle: "PLIDA 備考工作坊。",
    prepBody: "六星期的密集備考，涵蓋歷屆試題、計時練習，以及來自認證 PLIDA 考官的回饋。會員及非會員均歡迎參加。",
    prepCta: "登記興趣",
  },
};

// 繁中 for the built-in FAQ. The FAQ is edited in English in the admin, so an
// entry is translated only while its English question is still the default one;
// anything the office has added or reworded is shown as written.
const FAQ_ZH: Record<string, { q: string; a: string }> = {
  cost: { q: "PLIDA 考試費用是多少？", a: "A1 級 HK$1,200，至 C2 級 HK$2,400。會員可享九折優惠。" },
  courses: { q: "我需要先報讀你們的課程才能應考嗎？", a: "不需要 — PLIDA 考試開放予所有人。不過我們建議報讀備考工作坊。" },
  format: { q: "考試形式是怎樣的？", a: "四項技能：閱讀、寫作、聆聽、口語。視乎級別，全程約 2.5 小時。" },
  prepare: { q: "可以跟你們一起備考嗎？", a: "可以 — 我們在每次考試前六星期開辦專門的 PLIDA 備考工作坊。" },
};

function localizeFaq(f: PlidaFaq, locale: "en" | "zh"): PlidaFaq {
  if (locale !== "zh") return f;
  const def = defaultPlidaFaqs.find((d) => d.id === f.id);
  const zh = FAQ_ZH[f.id];
  if (!def || !zh || def.q !== f.q || def.a !== f.a) return f;
  return { ...f, q: zh.q, a: zh.a };
}

export default function PlidaView({ content, locale }: { content: PlidaContent; locale: "en" | "zh" }) {
  const { sessions, faqs } = content;
  const c = COPY[locale];

  return (
    <>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        subtitle={c.subtitle}
        crumbs={[{ label: c.home, href: c.homeHref }, { label: "PLIDA" }]}
        tone="sole-soft"
      />
      <section className="bg-cream py-14 md:py-20">
        <div className="container-xl">
          {/* Next exam date — recomputed automatically from the editable calendar */}
          <PlidaNextExam sessions={sessions} />

          {/* Two-column: PLIDA info (left) · "Why take PLIDA?" graphic (right) */}
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 className="text-balance text-2xl md:text-3xl">{c.about}</h2>
              <div className="mt-6 grid gap-4">
                {c.facts.map(({ icon: Icon, title, body }) => (
                  <div key={title} className="frame p-6 bg-white">
                    <Icon size={22} className="text-azzurro-deep" aria-hidden />
                    <h3 className="mt-4 font-semibold text-lg">{title}</h3>
                    <p className="mt-2 text-sm text-ink-muted" dangerouslySetInnerHTML={{ __html: body }} />
                  </div>
                ))}
              </div>
            </div>

            <aside aria-labelledby="why-plida-heading" className="frame bg-white p-6 md:p-8">
              <p className="eyebrow !text-azzurro-deep">{c.whyEyebrow}</p>
              <h2 id="why-plida-heading" className="mt-2 text-balance text-2xl md:text-3xl">
                {c.whyTitle}
              </h2>
              <p className="mt-2 text-sm text-ink-muted">{c.whyBlurb}</p>
              <ul className="mt-6 grid grid-cols-2 gap-3 md:gap-4">
                {c.reasons.map(({ icon: Icon, label, note }) => (
                  <li key={label} className="rounded-card border border-ink/5 bg-paper p-4 md:p-5 last:col-span-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sole text-ink">
                      <Icon size={20} aria-hidden />
                    </span>
                    <h3 className="mt-3 text-balance text-base font-semibold leading-tight">{label}</h3>
                    <p className="mt-1 text-xs leading-snug text-ink-muted">{note}</p>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          {/* Session calendar + downloadable application forms */}
          <div id="sessions" className="mt-16 scroll-mt-24">
            <PlidaSessionCalendar sessions={sessions} forms={content.forms} />
          </div>

          <div id="faq" className="mt-16">
            <h2 className="text-2xl md:text-3xl">{c.faq}</h2>
            <div className="mt-6 space-y-3">
              {faqs.map((raw) => {
                const f = localizeFaq(raw, locale);
                return (
                  <details key={f.id} className="frame bg-white p-5">
                    <summary className="cursor-pointer font-medium">{f.q}</summary>
                    <RichText text={f.a} className="mt-3 block text-sm text-ink-muted" />
                  </details>
                );
              })}
            </div>
          </div>

          <div id="prepare" className="mt-16 frame p-8 md:p-10 bg-paper text-ink relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-azzurro opacity-50 blur-[2px]" aria-hidden />
            <p className="eyebrow !text-azzurro-deep relative">{c.prepEyebrow}</p>
            <h2 className="mt-3 text-3xl max-w-xl">{c.prepTitle}</h2>
            <p className="mt-3 max-w-xl text-ink-muted">{c.prepBody}</p>
            <a href="#plida-enquiry" className="btn btn-primary mt-5">{c.prepCta} <ArrowRight size={16} /></a>
          </div>

          <div id="plida-enquiry" className="mt-14 max-w-2xl mx-auto scroll-mt-24">
            <EnquiryForm type="plida" />
          </div>
        </div>
      </section>
    </>
  );
}
