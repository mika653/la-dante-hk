"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUp, ArrowDown, Check, Plus, Trash2, CalendarClock, HelpCircle, FileText } from "lucide-react";
import { getPlidaContentForEditor, savePlidaContent } from "@/lib/plida-content-actions";
import RichTextArea from "@/components/admin/RichTextArea";
import MediaPicker from "@/components/MediaPicker";
import { PLIDA_FORMS } from "@/lib/plida-sessions";
import { type PlidaContent } from "@/lib/plida-content-shared";
import { PLIDA_LEVELS, type PlidaLevel, type PlidaSession } from "@/lib/plida-sessions";

const newFaqId = () => "faq-" + Math.random().toString(36).slice(2, 9);

export default function PlidaContentEditor() {
  const [c, setC] = useState<PlidaContent | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    getPlidaContentForEditor().then((d) => { setC(d); setLoaded(true); }).catch(() => setLoaded(true));
  }, []);

  const setSessions = (fn: (s: PlidaSession[]) => PlidaSession[]) => { setC((p) => (p ? { ...p, sessions: fn(p.sessions) } : p)); setSaved(false); };
  const setFaqs = (fn: (f: PlidaContent["faqs"]) => PlidaContent["faqs"]) => { setC((p) => (p ? { ...p, faqs: fn(p.faqs) } : p)); setSaved(false); };
  const setForms = (patch: Partial<PlidaContent["forms"]>) => { setC((p) => (p ? { ...p, forms: { ...p.forms, ...patch } } : p)); setSaved(false); };

  const patchSession = (i: number, patch: Partial<PlidaSession>) =>
    setSessions((list) => list.map((s, idx) => (idx === i ? { ...s, ...patch } : s)));

  const toggleLevel = (i: number, level: PlidaLevel) =>
    setSessions((list) => list.map((s, idx) => {
      if (idx !== i) return s;
      const has = s.levels.includes(level);
      const levels = (has ? s.levels.filter((l) => l !== level) : [...s.levels, level])
        .sort((a, b) => PLIDA_LEVELS.indexOf(a) - PLIDA_LEVELS.indexOf(b));
      return { ...s, levels };
    }));

  async function save() {
    if (!c) return;
    setSaving(true); setErr(null);
    try {
      const res = await savePlidaContent(c);
      if (!res.ok) { setErr(res.error ?? "Couldn't save."); return; }
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } finally { setSaving(false); }
  }

  if (!loaded) return <p className="text-sm text-ink-muted">Loading…</p>;
  if (!c) return <p className="text-sm text-rosso">Couldn&apos;t load the PLIDA content. Please refresh.</p>;

  return (
    <div className="max-w-4xl">
      <Link href="/admin/content" className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-azzurro-deep mb-6"><ArrowLeft size={14} /> Back to content</Link>
      <p className="eyebrow">Admin · Content · PLIDA</p>
      <h1 className="mt-2 text-3xl md:text-4xl">PLIDA page.</h1>
      <p className="mt-3 text-ink-muted max-w-2xl">Edit the exam calendar and the FAQ shown on the PLIDA page. The &ldquo;next exam date&rdquo; on the PLIDA page and homepage is worked out automatically from the sessions below.</p>

      {/* Exam sessions */}
      <section className="frame p-6 md:p-7 bg-white space-y-5 mt-6">
        <div className="border-b border-line pb-4 flex items-center gap-2">
          <CalendarClock size={18} className="text-azzurro-deep" aria-hidden />
          <div>
            <h2 className="text-lg font-semibold">Exam sessions</h2>
            <p className="mt-1 text-sm text-ink-muted">Each sitting: exam date, application deadline, the levels offered, and whether it&apos;s a Junior session (13–18).</p>
          </div>
        </div>

        <div className="space-y-4">
          {c.sessions.map((s, i) => (
            <div key={i} className="rounded-xl border border-line p-4">
              <div className="grid sm:grid-cols-2 gap-3">
                <label className="block text-xs text-ink-muted">Exam date
                  <input type="date" value={s.date} onChange={(e) => patchSession(i, { date: e.target.value })} className="mt-1 w-full h-11 px-3 rounded-xl border border-line bg-white focus:outline-none focus:border-ink text-sm" />
                </label>
                <label className="block text-xs text-ink-muted">Application deadline
                  <input type="date" value={s.deadline} onChange={(e) => patchSession(i, { deadline: e.target.value })} className="mt-1 w-full h-11 px-3 rounded-xl border border-line bg-white focus:outline-none focus:border-ink text-sm" />
                </label>
              </div>

              <div className="mt-3">
                <p className="text-xs text-ink-muted mb-1.5">Levels offered</p>
                <div className="flex flex-wrap gap-2">
                  {PLIDA_LEVELS.map((l) => {
                    const on = s.levels.includes(l);
                    return (
                      <button key={l} type="button" onClick={() => toggleLevel(i, l)} aria-pressed={on}
                        className={`px-3 py-1.5 rounded-full text-sm font-semibold border transition-colors ${on ? "bg-azzurro-deep text-white border-azzurro-deep" : "bg-white text-ink border-line hover:border-ink"}`}>
                        {l}
                      </button>
                    );
                  })}
                </div>
                {s.levels.length === 0 && <p className="mt-1 text-xs text-rosso">Pick at least one level.</p>}
              </div>

              <div className="mt-3 flex items-center justify-between">
                <label className="inline-flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={!!s.junior} onChange={(e) => patchSession(i, { junior: e.target.checked || undefined })} className="w-4 h-4 accent-azzurro-deep" />
                  Junior session (ages 13–18)
                </label>
                <div className="flex items-center gap-1 shrink-0">
                  <button type="button" disabled={i === 0} onClick={() => setSessions((list) => move(list, i, i - 1))} aria-label="Move session up" className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-ink-muted hover:bg-cream-2 disabled:opacity-30"><ArrowUp size={14} /></button>
                  <button type="button" disabled={i === c.sessions.length - 1} onClick={() => setSessions((list) => move(list, i, i + 1))} aria-label="Move session down" className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-ink-muted hover:bg-cream-2 disabled:opacity-30"><ArrowDown size={14} /></button>
                  <button type="button" onClick={() => setSessions((list) => list.filter((_, idx) => idx !== i))} aria-label="Remove session" className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-ink-muted hover:bg-rosso/10 hover:text-rosso"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button type="button" onClick={() => setSessions((list) => [...list, { date: "", deadline: "", levels: [] }])} className="text-xs text-azzurro-deep inline-flex items-center gap-1"><Plus size={12} /> Add session</button>
      </section>

      {/* Application forms (PDF) */}
      <section className="frame p-6 md:p-7 bg-white space-y-5 mt-5">
        <div className="border-b border-line pb-4 flex items-center gap-2">
          <FileText size={18} className="text-azzurro-deep" aria-hidden />
          <div>
            <h2 className="text-lg font-semibold">Application forms (PDF)</h2>
            <p className="mt-1 text-sm text-ink-muted">The downloadable forms on the PLIDA page. Upload a new PDF to replace either — a blank field uses the built-in form.</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {([["adult", "Adult form (18+)"], ["junior", "Junior form"]] as const).map(([key, label]) => {
            const url = c.forms[key];
            const isDefault = url === PLIDA_FORMS[key];
            const name = url.split("/").pop() || url;
            return (
              <div key={key} className="rounded-xl border border-line p-4">
                <p className="text-sm font-medium">{label}</p>
                <p className="mt-1 text-xs text-ink-muted break-all">
                  {url ? <a href={url} target="_blank" rel="noreferrer" className="text-azzurro-deep hover:underline">{name}</a> : "No file"}
                  {isDefault && <span className="ml-1 text-ink-muted">(built-in)</span>}
                </p>
                <div className="mt-2 flex items-center gap-3">
                  <MediaPicker accept="all" label="Upload / choose PDF" onChange={(u) => setForms(key === "adult" ? { adult: u } : { junior: u })} />
                  {!isDefault && <button type="button" onClick={() => setForms(key === "adult" ? { adult: PLIDA_FORMS.adult } : { junior: PLIDA_FORMS.junior })} className="text-xs text-ink-muted hover:text-rosso">Reset to built-in</button>}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="frame p-6 md:p-7 bg-white space-y-5 mt-5">
        <div className="border-b border-line pb-4 flex items-center gap-2">
          <HelpCircle size={18} className="text-azzurro-deep" aria-hidden />
          <div>
            <h2 className="text-lg font-semibold">FAQ</h2>
            <p className="mt-1 text-sm text-ink-muted">The question-and-answer list near the bottom of the PLIDA page.</p>
          </div>
        </div>

        <div className="space-y-4">
          {c.faqs.map((f, i) => (
            <div key={f.id} className="rounded-xl border border-line p-4 space-y-3">
              <label className="block text-xs text-ink-muted">Question
                <input value={f.q} onChange={(e) => setFaqs((list) => list.map((x, idx) => (idx === i ? { ...x, q: e.target.value } : x)))} className="mt-1 w-full h-11 px-3 rounded-xl border border-line bg-white focus:outline-none focus:border-ink text-sm" />
              </label>
              <RichTextArea
                label={<span className="block text-xs text-ink-muted">Answer</span>}
                value={f.a}
                onChange={(e) => setFaqs((list) => list.map((x, idx) => (idx === i ? { ...x, a: e.target.value } : x)))}
                rows={3}
                wrapperClassName="block"
                className="mt-1 w-full px-3 py-2 rounded-xl border border-line bg-white focus:outline-none focus:border-ink text-sm resize-y"
              />
              <div className="flex justify-end">
                <div className="flex items-center gap-1 shrink-0">
                  <button type="button" disabled={i === 0} onClick={() => setFaqs((list) => move(list, i, i - 1))} aria-label="Move question up" className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-ink-muted hover:bg-cream-2 disabled:opacity-30"><ArrowUp size={14} /></button>
                  <button type="button" disabled={i === c.faqs.length - 1} onClick={() => setFaqs((list) => move(list, i, i + 1))} aria-label="Move question down" className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-ink-muted hover:bg-cream-2 disabled:opacity-30"><ArrowDown size={14} /></button>
                  <button type="button" onClick={() => setFaqs((list) => list.filter((_, idx) => idx !== i))} aria-label="Remove question" className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-ink-muted hover:bg-rosso/10 hover:text-rosso"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button type="button" onClick={() => setFaqs((list) => [...list, { id: newFaqId(), q: "", a: "" }])} className="text-xs text-azzurro-deep inline-flex items-center gap-1"><Plus size={12} /> Add question</button>
      </section>

      {/* Save */}
      <div className="mt-6 flex items-center gap-3">
        <button type="button" onClick={save} disabled={saving} className="btn btn-primary disabled:opacity-50">{saving ? "Saving…" : "Save changes"}</button>
        <span className={`text-sm inline-flex items-center gap-1 transition-opacity ${saved ? "opacity-100 text-azzurro-deep" : "opacity-0"}`}><Check size={14} /> Saved — live on the site.</span>
      </div>
      {err && <p className="mt-3 text-sm text-rosso">{err}</p>}
    </div>
  );
}

function move<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}
