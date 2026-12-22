// Editable PLIDA page content — exam sessions + FAQ. Stored in site_config under
// the "plida-content" key; the defaults below are the built-in calendar/FAQ, used
// until the office edits them in Admin → Content → PLIDA. Pure (no server deps) so
// it can be imported by both the reader and the client editor.

import { PLIDA_LEVELS, PLIDA_SESSIONS, PLIDA_FORMS, type PlidaLevel, type PlidaSession } from "@/lib/plida-sessions";

export type PlidaFaq = { id: string; q: string; a: string };
// Downloadable application-form PDFs. The office can replace either with a newer
// file (uploaded to the Media Library) in Admin → Content → PLIDA; a blank URL
// falls back to the bundled form.
export type PlidaForms = { adult: string; junior: string };
export type PlidaContent = { sessions: PlidaSession[]; faqs: PlidaFaq[]; forms: PlidaForms };

export const defaultPlidaFaqs: PlidaFaq[] = [
  { id: "cost", q: "How much does PLIDA cost?", a: "HK$1,200 for A1 up to HK$2,400 for C2. Members get 10% off." },
  { id: "courses", q: "Do I need to take courses with you to sit the exam?", a: "No — PLIDA is open to anyone. We do recommend our preparation workshops." },
  { id: "format", q: "What format is the exam?", a: "Four skills: reading, writing, listening, speaking. Roughly 2.5 hours total depending on level." },
  { id: "prepare", q: "Can I prepare with you?", a: "Yes — we run dedicated PLIDA prep workshops 6 weeks before each session." },
];

export const defaultPlidaContent: PlidaContent = {
  sessions: PLIDA_SESSIONS,
  faqs: defaultPlidaFaqs,
  forms: { adult: PLIDA_FORMS.adult, junior: PLIDA_FORMS.junior },
};

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const str = (v: unknown, fallback = ""): string => (typeof v === "string" ? v : fallback);

function cleanSession(v: unknown): PlidaSession | null {
  if (!v || typeof v !== "object") return null;
  const o = v as Record<string, unknown>;
  const date = str(o.date).trim();
  const deadline = str(o.deadline).trim();
  if (!ISO.test(date) || !ISO.test(deadline)) return null;
  const levels = Array.isArray(o.levels)
    ? (o.levels.filter((l): l is PlidaLevel => typeof l === "string" && (PLIDA_LEVELS as string[]).includes(l)))
    : [];
  if (levels.length === 0) return null;
  const s: PlidaSession = { date, deadline, levels };
  if (o.junior === true) s.junior = true;
  return s;
}

let faqSeq = 0;
function cleanFaq(v: unknown): PlidaFaq | null {
  if (!v || typeof v !== "object") return null;
  const o = v as Record<string, unknown>;
  const q = str(o.q).trim();
  const a = str(o.a).trim();
  if (!q && !a) return null;
  const id = str(o.id).trim() || `faq-${Date.now()}-${faqSeq++}`;
  return { id, q, a };
}

export function normalisePlidaContent(data: unknown): PlidaContent {
  if (!data || typeof data !== "object") return defaultPlidaContent;
  const o = data as Record<string, unknown>;
  const sessions = Array.isArray(o.sessions)
    ? o.sessions.map(cleanSession).filter((s): s is PlidaSession => s !== null)
    : [];
  const faqs = Array.isArray(o.faqs)
    ? o.faqs.map(cleanFaq).filter((f): f is PlidaFaq => f !== null)
    : [];
  const f = (o.forms ?? {}) as Record<string, unknown>;
  const forms: PlidaForms = {
    adult: str(f.adult).trim() || defaultPlidaContent.forms.adult,
    junior: str(f.junior).trim() || defaultPlidaContent.forms.junior,
  };
  return {
    sessions: sessions.length ? sessions : defaultPlidaContent.sessions,
    faqs: faqs.length ? faqs : defaultPlidaContent.faqs,
    forms,
  };
}
