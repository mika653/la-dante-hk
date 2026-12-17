"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Check, ExternalLink, Plus, Trash2, ArrowUp, ArrowDown, RotateCcw } from "lucide-react";
import { getStudyItaly, saveStudyItaly } from "@/lib/study-italy-actions";
import { defaultStudyItaly, type StudyItalyContent, type StudyItalyPoint } from "@/lib/study-italy-shared";
import RichTextArea from "@/components/admin/RichTextArea";

const field = "mt-1 w-full h-11 px-3 rounded-xl border border-line bg-white focus:outline-none focus:border-ink text-sm";

export default function StudyItalyEditor() {
  const [data, setData] = useState<StudyItalyContent>(defaultStudyItaly);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => { getStudyItaly().then(setData).catch(() => { /* keep defaults */ }); }, []);

  const set = (p: Partial<StudyItalyContent>) => setData((d) => ({ ...d, ...p }));
  function patchPoint(i: number, p: Partial<StudyItalyPoint>) {
    setData((d) => ({ ...d, points: d.points.map((pt, n) => (n === i ? { ...pt, ...p } : pt)) }));
  }
  function move(i: number, dir: -1 | 1) {
    setData((d) => {
      const j = i + dir;
      if (j < 0 || j >= d.points.length) return d;
      const points = d.points.slice();
      [points[i], points[j]] = [points[j], points[i]];
      return { ...d, points };
    });
  }

  async function save() {
    setErr(null); setSaving(true); setSaved(false);
    try {
      const res = await saveStudyItaly(data);
      if (!res.ok) { setErr(res.error === "Not authorised" ? "Sign in as an owner or manager to save." : (res.error ?? "Couldn't save.")); return; }
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally { setSaving(false); }
  }

  return (
    <div className="max-w-3xl">
      <Link href="/admin/content" className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-azzurro-deep mb-6"><ArrowLeft size={14} /> Back to content</Link>
      <div className="flex items-end justify-between flex-wrap gap-3 mb-6">
        <div>
          <p className="eyebrow">Admin · Content · Study in Italy</p>
          <h1 className="mt-2 text-3xl md:text-4xl">Study in Italy box.</h1>
          <p className="mt-2 text-ink-muted">The panel on the Study in Italy page — e.g. the scholarships available for 2027. Changes go live when you save.</p>
          <p className="mt-1 text-xs text-ink-muted">Formatting in the point text: <code className="bg-cream-2 px-1 rounded">**bold**</code>, <code className="bg-cream-2 px-1 rounded">*italic*</code>, and line breaks are respected.</p>
        </div>
        <Link href="/courses/study-in-italy" target="_blank" rel="noopener" className="btn btn-ghost text-sm">View page <ExternalLink size={13} /></Link>
      </div>

      <div className="frame bg-white p-5 grid md:grid-cols-2 gap-3">
        <label className="text-sm font-medium">Small label <span className="text-ink-muted font-normal">(e.g. “Coming soon”)</span>
          <input value={data.eyebrow} onChange={(e) => set({ eyebrow: e.target.value })} className={field} />
        </label>
        <label className="text-sm font-medium">Heading <span className="text-ink-muted font-normal">(optional — blank hides it)</span>
          <input value={data.title} onChange={(e) => set({ title: e.target.value })} className={field} />
        </label>
      </div>

      <h2 className="mt-8 mb-3 text-lg font-semibold">Points</h2>
      <div className="space-y-4">
        {data.points.map((p, i) => (
          <div key={i} className="frame bg-white p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-sm font-medium">Point {i + 1}</span>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up" className="w-8 h-8 rounded-lg hover:bg-cream-2 disabled:opacity-30 inline-flex items-center justify-center text-ink-muted"><ArrowUp size={14} /></button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === data.points.length - 1} aria-label="Move down" className="w-8 h-8 rounded-lg hover:bg-cream-2 disabled:opacity-30 inline-flex items-center justify-center text-ink-muted"><ArrowDown size={14} /></button>
                <button type="button" onClick={() => set({ points: data.points.filter((_, n) => n !== i) })} aria-label="Remove" className="w-8 h-8 rounded-lg hover:bg-rosso/10 hover:text-rosso inline-flex items-center justify-center text-ink-muted"><Trash2 size={14} /></button>
              </div>
            </div>
            <label className="block text-sm font-medium">Title <span className="text-ink-muted font-normal">(shown in bold)</span>
              <input value={p.title} onChange={(e) => patchPoint(i, { title: e.target.value })} className={field} />
            </label>
            <RichTextArea
              label="Text"
              value={p.body}
              onChange={(e) => patchPoint(i, { body: e.target.value })}
              rows={2}
              wrapperClassName="block text-sm font-medium mt-3"
              className="w-full p-3 rounded-xl border border-line bg-white focus:outline-none focus:border-ink text-sm resize-y"
            />
          </div>
        ))}
      </div>
      <button type="button" onClick={() => set({ points: [...data.points, { title: "", body: "" }] })} className="btn btn-ghost mt-4"><Plus size={16} /> Add point</button>

      <div className="frame bg-white p-5 mt-6 space-y-3">
        <label className="block text-sm font-medium">Line above the button <span className="text-ink-muted font-normal">(optional)</span>
          <input value={data.note} onChange={(e) => set({ note: e.target.value })} className={field} />
        </label>
        <div className="grid md:grid-cols-2 gap-3">
          <label className="text-sm font-medium">Button label
            <input value={data.ctaLabel} onChange={(e) => set({ ctaLabel: e.target.value })} className={field} />
          </label>
          <label className="text-sm font-medium">Button link
            <input value={data.ctaHref} onChange={(e) => set({ ctaHref: e.target.value })} placeholder="/contact or https://…" className={`${field} font-mono text-xs`} />
          </label>
        </div>
      </div>

      {err && <div className="frame p-4 bg-rosso/10 text-rosso text-sm mt-6">{err}</div>}

      <div className="mt-6 flex items-center justify-between gap-3">
        <button type="button" onClick={() => { if (confirm("Reset the box to the original wording? (Not saved until you press Save.)")) setData(defaultStudyItaly); }} className="btn btn-ghost text-sm"><RotateCcw size={14} /> Reset to default</button>
        <button type="button" onClick={save} disabled={saving} className="btn btn-primary disabled:opacity-50">
          {saved ? <><Check size={16} /> Saved</> : saving ? "Saving…" : "Save"}
        </button>
      </div>
    </div>
  );
}
