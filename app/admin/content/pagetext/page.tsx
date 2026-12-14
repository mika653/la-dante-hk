"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Check, ExternalLink } from "lucide-react";
import { EDITABLE_TEXT_PAGES, type PageTextMap } from "@/lib/site-content";
import { getSiteContent, saveSiteContent } from "@/lib/site-content-actions";

// Edit the banner heading + subtitle on the PLIDA and Courses pages (incl. the
// nav drop-down pages). Leaving a field blank keeps the page's built-in wording.
// Saves into the shared site content, so an edit is live for everyone.
export default function PageTextEditor() {
  const [pageText, setPageText] = useState<PageTextMap>({});
  const [loaded, setLoaded] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    getSiteContent().then((c) => { setPageText(c.pageText ?? {}); setLoaded(true); }).catch(() => setLoaded(true));
  }, []);

  const set = (path: string, field: "title" | "subtitle", v: string) =>
    setPageText((m) => ({ ...m, [path]: { ...m[path], [field]: v } }));

  async function save() {
    setErr(null); setSaving(true);
    try {
      const current = await getSiteContent();
      const res = await saveSiteContent({ ...current, pageText });
      if (!res.ok) { setErr(res.error === "Not authorised" ? "You need to be signed in as an owner or manager to save." : (res.error ?? "Couldn't save.")); return; }
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally { setSaving(false); }
  }

  return (
    <div className="max-w-4xl">
      <Link href="/admin/content" className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-azzurro-deep mb-6"><ArrowLeft size={14} /> Back to content</Link>
      <div className="flex items-end justify-between flex-wrap gap-3 mb-6">
        <div>
          <p className="eyebrow">Admin · Content · Page text</p>
          <h1 className="mt-2 text-3xl md:text-4xl">PLIDA &amp; Courses page text.</h1>
          <p className="mt-2 text-ink-muted max-w-2xl">Edit the big heading and the sentence under it on the PLIDA and Courses pages. Leave a box empty to keep the current wording. (English pages; the Chinese pages keep their own text.)</p>
        </div>
      </div>

      {!loaded ? (
        <div className="frame p-8 bg-white text-center text-ink-muted">Loading…</div>
      ) : (
        <div className="space-y-4">
          {EDITABLE_TEXT_PAGES.map(({ path, label }) => {
            const entry = pageText[path] ?? {};
            return (
              <div key={path} className="frame p-5 bg-white">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <p className="font-semibold">{label}</p>
                  <Link href={path} target="_blank" rel="noopener" className="text-xs text-ink-muted hover:text-azzurro-deep inline-flex items-center gap-1">{path} <ExternalLink size={11} /></Link>
                </div>
                <label className="mt-3 block text-sm font-medium">Heading
                  <input
                    value={entry.title ?? ""}
                    onChange={(e) => set(path, "title", e.target.value)}
                    maxLength={200}
                    placeholder="Leave blank to keep the current heading"
                    className="mt-1 w-full h-11 px-3 rounded-lg border border-line bg-white focus:outline-none focus:border-ink text-sm"
                  />
                </label>
                <label className="mt-3 block text-sm font-medium">Subtitle
                  <textarea
                    value={entry.subtitle ?? ""}
                    onChange={(e) => set(path, "subtitle", e.target.value)}
                    rows={2}
                    maxLength={600}
                    placeholder="Leave blank to keep the current subtitle"
                    className="mt-1 w-full px-3 py-2 rounded-lg border border-line bg-white focus:outline-none focus:border-ink text-sm resize-y"
                  />
                </label>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-8 flex items-center justify-end gap-3 sticky bottom-4">
        <span className={`text-sm transition-opacity ${saved ? "opacity-100 text-azzurro-deep" : "opacity-0"}`}>
          <Check size={14} className="inline -mt-1 mr-1" /> Saved. It&apos;s live on the site.
        </span>
        {err && <span className="text-sm text-rosso">{err}</span>}
        <button type="button" onClick={save} disabled={saving} className="btn btn-primary disabled:opacity-50 shadow-[var(--shadow-pop)]">{saving ? "Saving…" : "Save page text"}</button>
      </div>
    </div>
  );
}
