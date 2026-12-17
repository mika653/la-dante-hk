"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Check, Lock, Search, Languages } from "lucide-react";
import { getTranslationEntries, saveTranslationOverrides, type TransEntry } from "@/lib/translate-actions";

export default function TranslationsEditor() {
  const [entries, setEntries] = useState<TransEntry[] | null>(null);
  const [edited, setEdited] = useState<Record<string, string>>({});
  const [denied, setDenied] = useState(false);
  const [loadErr, setLoadErr] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    getTranslationEntries()
      .then((res) => {
        if (res.ok && res.entries) {
          setEntries(res.entries);
          setEdited(Object.fromEntries(res.entries.map((e) => [e.en, e.override])));
        } else if (res.error === "Not authorised") setDenied(true);
        else setLoadErr("Couldn't load the translations. Please refresh.");
      })
      .catch(() => setLoadErr("Couldn't load the translations. Please refresh."));
  }, []);

  const shown = useMemo(() => {
    if (!entries) return [];
    const needle = q.trim().toLowerCase();
    if (!needle) return entries;
    return entries.filter((e) => e.en.toLowerCase().includes(needle) || e.auto.toLowerCase().includes(needle) || (edited[e.en] ?? "").toLowerCase().includes(needle));
  }, [entries, q, edited]);

  const changedCount = useMemo(() => {
    if (!entries) return 0;
    return entries.filter((e) => (edited[e.en] ?? "") !== e.override).length;
  }, [entries, edited]);

  async function save() {
    setSaving(true); setErr(null);
    try {
      const res = await saveTranslationOverrides(edited);
      if (!res.ok) { setErr(res.error ?? "Couldn't save."); return; }
      setSaved(true);
      setEntries((prev) => prev?.map((e) => ({ ...e, override: edited[e.en] ?? "" })) ?? prev);
      setTimeout(() => setSaved(false), 3000);
    } finally { setSaving(false); }
  }

  if (denied) {
    return (
      <div className="max-w-3xl">
        <Link href="/admin/content" className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-azzurro-deep mb-6"><ArrowLeft size={14} /> Back to content</Link>
        <div className="frame p-8 bg-white text-center">
          <Lock size={26} className="mx-auto text-ink-muted mb-3" />
          <p className="font-medium">Admins only</p>
          <p className="text-sm text-ink-muted mt-1">You need to be signed in as an admin to edit translations.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl">
      <Link href="/admin/content" className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-azzurro-deep mb-6"><ArrowLeft size={14} /> Back to content</Link>
      <p className="eyebrow">Admin · Content · Chinese</p>
      <h1 className="mt-2 text-3xl md:text-4xl">Chinese translations.</h1>
      <p className="mt-3 text-ink-muted max-w-2xl">The Chinese pages are auto-translated from the English. Here you can <strong>correct any translation</strong> — type a better 繁體中文 version in the box and it will replace the automatic one. Leave a box blank to keep the automatic translation.</p>

      <div className="mt-4 frame p-4 bg-azzurro-soft text-sm">
        Strings appear here once their Chinese page has been viewed at least once (that&apos;s when they get auto-translated). As more Chinese pages go live, more will show up.
      </div>

      {!entries ? (
        loadErr ? <p className="mt-8 text-sm text-rosso">{loadErr}</p> : <p className="mt-8 text-sm text-ink-muted">Loading…</p>
      ) : entries.length === 0 ? (
        <p className="mt-8 text-sm text-ink-muted">No translations yet. View a Chinese page (e.g. <code className="font-mono text-xs bg-cream-2 px-1 py-0.5 rounded">/zh-preview</code> → PLIDA) to generate some, then come back.</p>
      ) : (
        <>
          <div className="mt-6 sticky top-0 z-10 bg-paper py-3 flex items-center gap-3 flex-wrap">
            <div className="relative flex-1 min-w-[16rem]">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" aria-hidden />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search English or Chinese…" className="w-full h-11 pl-9 pr-3 rounded-xl border border-line bg-white focus:outline-none focus:border-ink text-sm" />
            </div>
            <button type="button" onClick={save} disabled={saving || changedCount === 0} className="btn btn-primary disabled:opacity-50">
              {saving ? "Saving…" : changedCount > 0 ? `Save ${changedCount} change${changedCount === 1 ? "" : "s"}` : "Saved"}
            </button>
            <span className={`text-sm inline-flex items-center gap-1 transition-opacity ${saved ? "opacity-100 text-azzurro-deep" : "opacity-0"}`}><Check size={14} /> Live on the site.</span>
          </div>
          {err && <p className="text-sm text-rosso">{err}</p>}

          <div className="mt-2 space-y-3">
            {shown.map((e) => {
              const val = edited[e.en] ?? "";
              const isOverridden = val.trim().length > 0;
              return (
                <div key={e.en} className="frame p-4 bg-white">
                  <p className="text-[11px] uppercase tracking-wider text-ink-muted font-semibold">English</p>
                  <p className="mt-1 text-sm text-ink whitespace-pre-line">{e.en}</p>

                  <div className="mt-3 grid md:grid-cols-2 gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-ink-muted font-semibold inline-flex items-center gap-1"><Languages size={11} /> Automatic</p>
                      <p className={`mt-1 text-sm whitespace-pre-line ${isOverridden ? "text-ink-muted line-through decoration-ink/30" : "text-ink"}`}>{e.auto || "—"}</p>
                    </div>
                    <div>
                      <label className="text-[11px] uppercase tracking-wider text-azzurro-deep font-semibold">Your correction (繁體中文)</label>
                      <textarea
                        value={val}
                        onChange={(ev) => setEdited((m) => ({ ...m, [e.en]: ev.target.value }))}
                        rows={Math.min(5, Math.max(2, Math.ceil((e.auto.length || 20) / 24)))}
                        placeholder="Leave blank to keep the automatic translation"
                        className="mt-1 w-full px-3 py-2 rounded-xl border border-line bg-white focus:outline-none focus:border-ink text-sm"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
            {shown.length === 0 && <p className="text-sm text-ink-muted">No strings match &ldquo;{q}&rdquo;.</p>}
          </div>
        </>
      )}
    </div>
  );
}
