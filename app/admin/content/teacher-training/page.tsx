"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Check, ExternalLink } from "lucide-react";
import { getTeacherTraining, saveTeacherTraining } from "@/lib/teacher-training-actions";
import { defaultTeacherTraining, type TeacherTrainingContent } from "@/lib/teacher-training-shared";
import RichTextArea from "@/components/admin/RichTextArea";

const field = "mt-1 w-full h-11 px-3 rounded-xl border border-line bg-white focus:outline-none focus:border-ink text-sm";

export default function TeacherTrainingEditor() {
  const [data, setData] = useState<TeacherTrainingContent>(defaultTeacherTraining);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => { getTeacherTraining().then(setData).catch(() => { /* keep defaults */ }); }, []);

  const set = (p: Partial<TeacherTrainingContent>) => setData((d) => ({ ...d, ...p }));

  async function save() {
    setErr(null); setSaving(true); setSaved(false);
    try {
      const res = await saveTeacherTraining(data);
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
          <p className="eyebrow">Admin · Content · Teacher training</p>
          <h1 className="mt-2 text-3xl md:text-4xl">Teacher training.</h1>
          <p className="mt-2 text-ink-muted">The heading and description above the enquiry form on the Teacher Training page — e.g. to announce an upcoming course. Changes go live when you save.</p>
          <p className="mt-1 text-xs text-ink-muted">Formatting in the description: <code className="bg-cream-2 px-1 rounded">**bold**</code>, <code className="bg-cream-2 px-1 rounded">*italic*</code>, and line breaks are respected.</p>
        </div>
        <Link href="/courses/teacher-training" target="_blank" rel="noopener" className="btn btn-ghost text-sm">View page <ExternalLink size={13} /></Link>
      </div>

      <div className="frame bg-white p-5 space-y-4">
        <p className="text-sm font-semibold">English</p>
        <label className="block text-sm font-medium">Heading
          <input value={data.heading} onChange={(e) => set({ heading: e.target.value })} className={field} />
        </label>
        <label className="block text-sm font-medium">Description
          <RichTextArea value={data.description} onChange={(e) => set({ description: e.target.value })} rows={5} placeholder="e.g. Our next CEDILS prep course starts 15 Jan 2027…" />
        </label>
      </div>

      <div className="frame bg-white p-5 space-y-4 mt-4">
        <p className="text-sm font-semibold">繁體中文 (Chinese)</p>
        <label className="block text-sm font-medium">Heading
          <input value={data.headingZh} onChange={(e) => set({ headingZh: e.target.value })} className={field} />
        </label>
        <label className="block text-sm font-medium">Description
          <RichTextArea value={data.descriptionZh} onChange={(e) => set({ descriptionZh: e.target.value })} rows={5} />
        </label>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button type="button" onClick={save} disabled={saving} className="btn btn-primary disabled:opacity-50">{saving ? "Saving…" : "Save changes"}</button>
        <span className={`text-sm inline-flex items-center gap-1 transition-opacity ${saved ? "opacity-100 text-azzurro-deep" : "opacity-0"}`}><Check size={14} /> Live on the site.</span>
      </div>
      {err && <p className="mt-3 text-sm text-rosso">{err}</p>}
    </div>
  );
}
