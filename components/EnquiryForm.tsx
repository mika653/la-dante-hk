"use client";
import { useActionState, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Send, Check } from "lucide-react";
import { submitEnquiry, type EnquiryType, type SubmitState } from "@/lib/enquiry-actions";
import { getLocaleFromPath, localizePath } from "@/lib/locale";

const CEFR = ["A1", "A2", "B1", "B2", "C1", "C2"];

type Copy = { title: string; blurb: string; levelLabel?: string; showLevel: boolean; timingLabel: string; messageLabel: string };

const COPY: Record<EnquiryType, Copy> = {
  course: {
    title: "Can't find the right class?",
    blurb: "Tell us the level and when you'd like to study — we'll let you know when a matching group opens, or suggest another way in.",
    showLevel: true, levelLabel: "Level you're after",
    timingLabel: "Preferred days / times", messageLabel: "Anything else",
  },
  private: {
    title: "Enquire about private lessons",
    blurb: "One-to-one, at your pace. Tell us your level, when you're free, and what you'd like to focus on.",
    showLevel: true, levelLabel: "Your level (or “not sure”)",
    timingLabel: "When are you free?", messageLabel: "Goals / focus",
  },
  plida: {
    title: "PLIDA exam enquiry",
    blurb: "Ask about the PLIDA certification — which level to sit, dates, and how to prepare.",
    showLevel: true, levelLabel: "Exam level",
    timingLabel: "Which session / when", messageLabel: "Your question",
  },
  workshop: {
    title: "Register your interest",
    blurb: "Tell us which workshop or topic you'd like — we open a session once enough people want it.",
    showLevel: false,
    timingLabel: "Which workshop / topic", messageLabel: "Anything else",
  },
  trial: {
    title: "Book a trial class",
    blurb: "Come and try a lesson. Leave your details and the office will arrange a time that suits you.",
    showLevel: true, levelLabel: "Level (or “beginner / not sure”)",
    timingLabel: "When suits you?", messageLabel: "Anything else",
  },
  general: {
    title: "Get in touch",
    blurb: "Send us a message and the office will get back to you.",
    showLevel: false,
    timingLabel: "Preferred timing", messageLabel: "Message",
  },
  event: {
    title: "Don't see an event for you?",
    blurb: "Tell us what you'd love — a film night, a talk, a tasting, a bookclub title — and we'll let you know when something fits, or open it when enough people are keen.",
    showLevel: false,
    timingLabel: "What kind of event / topic", messageLabel: "Anything else",
  },
  special: {
    title: "Suggest a special course",
    blurb: "Have a specific interest — conversation, grammar, PLIDA prep, creative writing, something else? Tell us and we'll consider it for the next round.",
    showLevel: true, levelLabel: "Your level (or “not sure”)",
    timingLabel: "Topic / format you'd like", messageLabel: "Anything else",
  },
  training: {
    title: "Register for teacher training",
    blurb: "Leave your details below and the office will be in touch with the course dates and details.",
    showLevel: false,
    timingLabel: "Programme you're interested in", messageLabel: "Background / questions",
  },
  // placement and newsletter enquiries are filed programmatically, not via this
  // form — these entries exist only to satisfy the type.
  placement: {
    title: "Placement test",
    blurb: "Your placement result.",
    showLevel: true, levelLabel: "Level",
    timingLabel: "Preferred timing", messageLabel: "Message",
  },
  newsletter: {
    title: "Newsletter",
    blurb: "Newsletter sign-up.",
    showLevel: false,
    timingLabel: "Preferred timing", messageLabel: "Message",
  },
};

// Traditional-Chinese copy for the forms shown on /zh pages. "training" keeps its
// fixed Italian field labels in both languages; only its title/blurb (and the
// consent line) are translated.
const COPY_ZH: Partial<Record<EnquiryType, Copy>> = {
  course: {
    title: "找不到合適的班級?",
    blurb: "告訴我們你的程度和理想上課時間 — 有合適的新班開辦時我們會通知你,或為你建議其他入讀途徑。",
    showLevel: true, levelLabel: "你的程度",
    timingLabel: "理想上課日子 / 時間", messageLabel: "其他說明",
  },
  private: {
    title: "查詢私人課堂",
    blurb: "一對一,按你的步調學習。告訴我們你的程度、方便的時間,以及想專注的範疇。",
    showLevel: true, levelLabel: "你的程度(或「不確定」)",
    timingLabel: "你何時方便?", messageLabel: "學習目標 / 重點",
  },
  plida: {
    title: "PLIDA 考試查詢",
    blurb: "查詢 PLIDA 認證 — 應考哪個級別、考試日期,以及如何準備。",
    showLevel: true, levelLabel: "考試級別",
    timingLabel: "哪個考期 / 時間", messageLabel: "你的問題",
  },
  workshop: {
    title: "登記興趣",
    blurb: "告訴我們你想參加的工作坊或主題 — 人數足夠時我們便會開班。",
    showLevel: false,
    timingLabel: "哪個工作坊 / 主題", messageLabel: "其他說明",
  },
  trial: {
    title: "預約試堂",
    blurb: "來上一堂試試看。留下你的資料,辦公室會為你安排合適的時間。",
    showLevel: true, levelLabel: "程度(或「初學 / 不確定」)",
    timingLabel: "哪個時間方便?", messageLabel: "其他說明",
  },
  general: {
    title: "與我們聯絡",
    blurb: "給我們留言,辦公室會儘快回覆你。",
    showLevel: false,
    timingLabel: "理想時間", messageLabel: "訊息",
  },
  event: {
    title: "找不到合適的活動?",
    blurb: "告訴我們你想要的 — 電影之夜、講座、品酒會、讀書會書目 — 有合適的活動時我們會通知你,或在人數足夠時開辦。",
    showLevel: false,
    timingLabel: "哪類活動 / 主題", messageLabel: "其他說明",
  },
  special: {
    title: "建議特別課程",
    blurb: "有特定興趣 — 會話、文法、PLIDA 備考、創意寫作,或其他?告訴我們,我們會在下一輪考慮開辦。",
    showLevel: true, levelLabel: "你的程度(或「不確定」)",
    timingLabel: "你想要的主題 / 形式", messageLabel: "其他說明",
  },
  training: {
    title: "報名參加師資培訓",
    blurb: "請在下方留下你的資料,辦公室會與你聯絡,告知課程日期及詳情。",
    showLevel: false,
    timingLabel: "你有興趣的課程", messageLabel: "背景 / 問題",
  },
};

const LABELS = {
  en: {
    name: "Name", email: "Email", phone: "Phone", optional: "(optional)",
    levelPlaceholder: "e.g. B1, or not sure",
    note: "We'll only use this to reply to your enquiry.",
    send: "Send enquiry", sending: "Sending…",
    thanksTitle: "Thank you — we've got it.",
    thanksBodyA: "The office will be in touch soon. For anything urgent, email ", thanksBodyB: ".",
    consentA: "I authorise the Società Dante Alighieri Hong Kong to process my personal data in accordance with the ",
    consentLink: "Privacy\u00a0Policy", consentB: ".",
  },
  zh: {
    name: "姓名", email: "電郵", phone: "電話", optional: "(可選)",
    levelPlaceholder: "例如 B1,或不確定",
    note: "我們只會用這些資料回覆你的查詢。",
    send: "提交查詢", sending: "提交中…",
    thanksTitle: "多謝你 — 我們已收到。",
    thanksBodyA: "辦公室會儘快與你聯絡。如有急事,請電郵 ", thanksBodyB: "。",
    consentA: "本人授權香港但丁協會(Società Dante Alighieri Hong Kong)按照",
    consentLink: "私隱政策", consentB: "處理本人的個人資料。",
  },
};

export default function EnquiryForm({ type = "general", compact = false }: { type?: EnquiryType; compact?: boolean }) {
  const [state, action, pending] = useActionState<SubmitState, FormData>(submitEnquiry, {});
  const pathname = usePathname() || "";
  const locale = getLocaleFromPath(pathname);
  const L = LABELS[locale];
  const c = (locale === "zh" && COPY_ZH[type]) ? COPY_ZH[type]! : COPY[type];
  // Only after mount, so it never causes a hydration mismatch.
  const [path, setPath] = useState("");
  useEffect(() => setPath(pathname), [pathname]);

  if (state.ok) {
    return (
      <div className="frame bg-white p-6 md:p-8 text-center">
        <div className="w-12 h-12 rounded-full bg-green-100 text-green-800 mx-auto inline-flex items-center justify-center"><Check size={22} /></div>
        <h3 className="mt-4 text-xl font-heading font-bold">{L.thanksTitle}</h3>
        <p className="mt-2 text-ink-muted text-sm">{L.thanksBodyA}<a href="mailto:dantealighieri@ladante.cc" className="underline">dantealighieri@ladante.cc</a>{L.thanksBodyB}</p>
      </div>
    );
  }

  const input = "mt-1 w-full h-11 px-3 rounded-xl border border-line bg-white focus:outline-none focus:border-ink";

  return (
    <form action={action} className={`frame bg-white ${compact ? "p-5" : "p-6 md:p-8"}`}>
      <input type="hidden" name="type" value={type} />
      <input type="hidden" name="sourcePath" value={path} />
      {/* honeypot — hidden from people, catnip for bots */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <h3 className="text-xl md:text-2xl font-heading font-bold text-balance">{c.title}</h3>
      <p className="mt-2 text-sm text-ink-muted">{c.blurb}</p>

      {type === "training" ? (
        /* Teacher training: fixed, compulsory question set (per Dante, 14/12). */
        <>
          <div className="mt-5 grid sm:grid-cols-2 gap-3">
            <label className="text-sm font-medium">Nome e cognome<input name="name" required className={input} /></label>
            <label className="text-sm font-medium">Email<input name="email" type="email" required className={input} /></label>
            <label className="text-sm font-medium">Paese<input name="country" required className={input} /></label>
            <label className="text-sm font-medium">Scuola o istituzione in cui insegna<input name="school" required className={input} /></label>
          </div>
          <label className="mt-4 flex items-start gap-2.5 text-sm text-ink-muted">
            <input type="checkbox" name="consent" value="yes" required className="mt-0.5 w-4 h-4 shrink-0 accent-azzurro-deep" />
            <span>{L.consentA}<a href={localizePath("/privacy", locale)} className="underline hover:text-ink">{L.consentLink}</a>{L.consentB}</span>
          </label>
        </>
      ) : (
        <>
          <div className="mt-5 grid sm:grid-cols-2 gap-3">
            <label className="text-sm font-medium">{L.name}<input name="name" required className={input} /></label>
            <label className="text-sm font-medium">{L.email}<input name="email" type="email" required className={input} /></label>
            <label className="text-sm font-medium">{L.phone} <span className="text-ink-muted font-normal">{L.optional}</span><input name="phone" className={input} /></label>
            {c.showLevel && (
              <label className="text-sm font-medium">{c.levelLabel}
                <input name="level" list="cefr-levels" placeholder={L.levelPlaceholder} className={input} />
                <datalist id="cefr-levels">{CEFR.map((l) => <option key={l} value={l} />)}</datalist>
              </label>
            )}
            <label className={`text-sm font-medium ${c.showLevel ? "sm:col-span-2" : ""}`}>{c.timingLabel}
              <input name="timing" className={input} />
            </label>
          </div>
          <label className="block text-sm font-medium mt-3">{c.messageLabel} <span className="text-ink-muted font-normal">{L.optional}</span>
            <textarea name="message" rows={3} className="mt-1 w-full px-3 py-2 rounded-xl border border-line bg-white focus:outline-none focus:border-ink resize-y" />
          </label>
        </>
      )}

      {state.error && <p className="mt-3 text-sm text-rosso bg-rosso/10 rounded-lg px-3 py-2">{state.error}</p>}

      <div className="mt-4 flex items-center justify-between gap-3 flex-wrap">
        <p className="text-xs text-ink-muted">{L.note}</p>
        <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-50">
          <Send size={15} /> {pending ? L.sending : L.send}
        </button>
      </div>
    </form>
  );
}
