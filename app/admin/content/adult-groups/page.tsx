"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Check, ExternalLink, Plus, Trash2, ArrowUp, ArrowDown, RotateCcw } from "lucide-react";
import { getAdultGroupsContent, saveAdultGroupsContent } from "@/lib/adult-groups-content-actions";
import { defaultAdultGroups, type AdultGroupsContent, type CourseOption } from "@/lib/adult-groups-content-shared";
import { SUB_LEVELS, type SubLevelInfo } from "@/lib/adult-groups-syllabus";

const field = "mt-1 w-full h-11 px-3 rounded-xl border border-line bg-white focus:outline-none focus:border-ink text-sm";
const area = "mt-1 w-full p-3 rounded-xl border border-line bg-white focus:outline-none focus:border-ink text-sm resize-y";

// Outcomes are edited one per line; blank lines are dropped on save.
const toLines = (s: string) => s.split("\n");
const fromLines = (a: string[]) => a.join("\n");

export default function AdultGroupsEditor() {
  const [data, setData] = useState<AdultGroupsContent>(defaultAdultGroups);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => { getAdultGroupsContent().then(setData).catch(() => { /* keep defaults */ }); }, []);

  const set = (p: Partial<AdultGroupsContent>) => setData((d) => ({ ...d, ...p }));
  function patchOption(i: number, p: Partial<CourseOption>) {
    setData((d) => ({ ...d, options: d.options.map((o, n) => (n === i ? { ...o, ...p } : o)) }));
  }
  function moveOption(i: number, dir: -1 | 1) {
    setData((d) => {
      const j = i + dir;
      if (j < 0 || j >= d.options.length) return d;
      const options = d.options.slice();
      [options[i], options[j]] = [options[j], options[i]];
      return { ...d, options };
    });
  }
  function patchSub(key: string, p: Partial<SubLevelInfo>) {
    setData((d) => ({ ...d, syllabus: { ...d.syllabus, [key]: { ...d.syllabus[key], ...p } } }));
  }

  async function save() {
    setErr(null); setSaving(true); setSaved(false);
    try {
      const res = await saveAdultGroupsContent(data);
      if (!res.ok) { setErr(res.error === "Not authorised" ? "Sign in as an owner or manager to save." : (res.error ?? "Couldn't save.")); return; }
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally { setSaving(false); }
  }

  return (
    <div className="max-w-4xl">
      <Link href="/admin/content" className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-azzurro-deep mb-6"><ArrowLeft size={14} /> Back to content</Link>
      <div className="flex items-end justify-between flex-wrap gap-3 mb-6">
        <div>
          <p className="eyebrow">Admin · Content · Adult courses page</p>
          <h1 className="mt-2 text-3xl md:text-4xl">Adult courses page.</h1>
          <p className="mt-2 text-ink-muted">The course options and the A1–C2 syllabus (what students will be able to do + grammar) on the Adult Groups page. Changes go live when you save.</p>
          <p className="mt-1 text-xs text-ink-muted">Class dates, times, teachers and prices come from Admin → Courses.</p>
        </div>
        <Link href="/courses/italian/adult-groups" target="_blank" rel="noopener" className="btn btn-ghost text-sm">View page <ExternalLink size={13} /></Link>
      </div>

      <label className="frame bg-white p-5 flex items-start gap-3 cursor-pointer">
        <input type="checkbox" checked={data.showBilingual} onChange={(e) => set({ showBilingual: e.target.checked })} className="mt-1 accent-azzurro-deep" />
        <span className="text-sm">
          <span className="font-medium">Show the Chinese translation on the English page</span>
          <span className="block text-ink-muted mt-0.5">Keep this on until the Chinese version of the site is ready, then untick it so the English page shows English only (and the Chinese page Chinese only).</span>
        </span>
      </label>

      {/* Course options */}
      <h2 className="mt-10 mb-3 text-xl font-semibold">Course options</h2>
      <div className="space-y-4">
        {data.options.map((o, i) => (
          <div key={i} className="frame bg-white p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-sm font-medium">Option {i + 1}</span>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => moveOption(i, -1)} disabled={i === 0} aria-label="Move up" className="w-8 h-8 rounded-lg hover:bg-cream-2 disabled:opacity-30 inline-flex items-center justify-center text-ink-muted"><ArrowUp size={14} /></button>
                <button type="button" onClick={() => moveOption(i, 1)} disabled={i === data.options.length - 1} aria-label="Move down" className="w-8 h-8 rounded-lg hover:bg-cream-2 disabled:opacity-30 inline-flex items-center justify-center text-ink-muted"><ArrowDown size={14} /></button>
                <button type="button" onClick={() => set({ options: data.options.filter((_, n) => n !== i) })} aria-label="Remove" className="w-8 h-8 rounded-lg hover:bg-rosso/10 hover:text-rosso inline-flex items-center justify-center text-ink-muted"><Trash2 size={14} /></button>
              </div>
            </div>
            <div className="grid md:grid-cols-[200px_1fr] gap-3">
              <label className="text-sm font-medium">Name<input value={o.label} onChange={(e) => patchOption(i, { label: e.target.value })} placeholder="Regular course" className={field} /></label>
              <label className="text-sm font-medium">Description<input value={o.text} onChange={(e) => patchOption(i, { text: e.target.value })} className={field} /></label>
              <label className="text-sm font-medium">Name 繁中<input value={o.labelZh} onChange={(e) => patchOption(i, { labelZh: e.target.value })} className={field} /></label>
              <label className="text-sm font-medium">Description 繁中<input value={o.textZh} onChange={(e) => patchOption(i, { textZh: e.target.value })} className={field} /></label>
            </div>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => set({ options: [...data.options, { label: "", text: "", labelZh: "", textZh: "" }] })} className="btn btn-ghost mt-4"><Plus size={16} /> Add option</button>

      <div className="frame bg-white p-5 mt-4 grid md:grid-cols-2 gap-3">
        <label className="text-sm font-medium">“Where:” line<textarea value={data.where} onChange={(e) => set({ where: e.target.value })} rows={3} className={area} /></label>
        <label className="text-sm font-medium">“上課方式：” line 繁中<textarea value={data.whereZh} onChange={(e) => set({ whereZh: e.target.value })} rows={3} className={area} /></label>
      </div>

      {/* Syllabus */}
      <h2 className="mt-10 mb-1 text-xl font-semibold">Syllabus</h2>
      <p className="mb-3 text-sm text-ink-muted">“At the end of the course, you will be able to” — one point per line. Leave the 繁中 boxes empty to show English only.</p>
      <div className="space-y-4">
        {Object.entries(SUB_LEVELS).map(([level, subs]) => (
          <details key={level} className="frame bg-white overflow-hidden">
            <summary className="cursor-pointer p-5 font-heading font-bold text-lg">{level} <span className="text-sm font-normal text-ink-muted">({subs.join(", ")})</span></summary>
            <div className="border-t border-line p-5 space-y-6">
              {subs.map((key) => {
                const s = data.syllabus[key];
                if (!s) return null;
                return (
                  <div key={key} className="pt-5 first:pt-0 border-t border-line first:border-t-0">
                    <h3 className="font-heading font-bold">{key}</h3>
                    <div className="mt-2 grid md:grid-cols-2 gap-3">
                      <label className="text-sm font-medium">You will be able to (one per line)
                        <textarea value={fromLines(s.outcomes)} onChange={(e) => patchSub(key, { outcomes: toLines(e.target.value) })} rows={4} className={area} />
                      </label>
                      <label className="text-sm font-medium">你能夠 繁中 (one per line)
                        <textarea value={fromLines(s.outcomesZh)} onChange={(e) => patchSub(key, { outcomesZh: toLines(e.target.value) })} rows={4} className={area} />
                      </label>
                      <label className="text-sm font-medium">Grammar
                        <textarea value={s.grammar} onChange={(e) => patchSub(key, { grammar: e.target.value })} rows={3} className={area} />
                      </label>
                      <label className="text-sm font-medium">文法 繁中
                        <textarea value={s.grammarZh} onChange={(e) => patchSub(key, { grammarZh: e.target.value })} rows={3} className={area} />
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>
          </details>
        ))}
      </div>

      {err && <div className="frame p-4 bg-rosso/10 text-rosso text-sm mt-6">{err}</div>}

      <div className="sticky bottom-0 mt-6 py-4 bg-cream/90 backdrop-blur flex items-center justify-between gap-3">
        <button type="button" onClick={() => { if (confirm("Reset everything on this page to the original content? (Not saved until you press Save.)")) setData(defaultAdultGroups); }} className="btn btn-ghost text-sm"><RotateCcw size={14} /> Reset to default</button>
        <button type="button" onClick={save} disabled={saving} className="btn btn-primary disabled:opacity-50">
          {saved ? <><Check size={16} /> Saved</> : saving ? "Saving…" : "Save"}
        </button>
      </div>
    </div>
  );
}
