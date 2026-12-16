"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import { submitEnquiry } from "@/lib/enquiry-actions";
import { useT } from "@/lib/locale";

// Shared by /contact and /zh/contact. Subject values stay in English so the
// office sees the same subject lines whichever language the visitor used; only
// the labels shown are localized (by index).
const SUBJECTS = ["Course enquiry", "Private lesson", "Corporate", "PLIDA exam", "Membership", "Other"];

const UI_STRINGS = {
  en: {
    title: "Send us a message",
    name: "Name", email: "Email", subject: "Subject", message: "Message",
    subjects: SUBJECTS,
    error: "Sorry, something went wrong. Please email us directly.",
    sending: "Sending…", send: "Send message",
    doneTitle: "Thanks, we'll be in touch.",
    doneBody: "Your message has reached the office — we'll reply by email.",
  },
  zh: {
    title: "給我們留言",
    name: "姓名", email: "電郵", subject: "主題", message: "訊息",
    subjects: ["課程查詢", "私人課堂", "企業培訓", "PLIDA 考試", "會員", "其他"],
    error: "抱歉,發生錯誤,請直接電郵聯絡我們。",
    sending: "發送中…", send: "發送訊息",
    doneTitle: "多謝你,我們會盡快與你聯絡。",
    doneBody: "你的訊息已送達辦公室,我們會以電郵回覆。",
  },
};

export default function ContactForm() {
  const { locale } = useT();
  const UI = UI_STRINGS[locale];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true); setErr(null);
    try {
      const fd = new FormData();
      fd.set("type", "general");
      fd.set("sourcePath", locale === "zh" ? "/zh/contact" : "/contact");
      fd.set("name", name.trim());
      fd.set("email", email.trim());
      fd.set("message", `Subject: ${subject}\n\n${message.trim()}`);
      const res = await submitEnquiry({}, fd);
      if (res.ok) setDone(true);
      else setErr(res.error ?? UI.error);
    } catch {
      setErr(UI.error);
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <div className="frame p-8 bg-sole-soft text-center">
        <span className="w-10 h-10 rounded-full bg-azzurro text-cream inline-flex items-center justify-center"><Check size={16} /></span>
        <h3 className="mt-3 text-xl font-semibold">{UI.doneTitle}</h3>
        <p className="mt-2 text-sm text-ink-muted">{UI.doneBody}</p>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} className="frame p-6 md:p-8 bg-white space-y-4">
      <h2 className="text-2xl font-semibold">{UI.title}</h2>
      <label className="block text-sm font-medium">{UI.name}<input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" /></label>
      <label className="block text-sm font-medium">{UI.email}<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" /></label>
      <label className="block text-sm font-medium">{UI.subject}<select value={subject} onChange={(e) => setSubject(e.target.value)} className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white">{SUBJECTS.map((s, i) => <option key={s} value={s}>{UI.subjects[i]}</option>)}</select></label>
      <label className="block text-sm font-medium">{UI.message}<textarea required value={message} onChange={(e) => setMessage(e.target.value)} rows={5} className="mt-1 w-full p-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" /></label>
      {err && <p className="text-sm text-rosso">{err}</p>}
      <button type="submit" disabled={sending} className="btn btn-primary w-full disabled:opacity-50">{sending ? UI.sending : UI.send}</button>
    </form>
  );
}
