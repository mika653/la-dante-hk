"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Check, Plus, Trash2, Library as LibraryIcon } from "lucide-react";
import { getLibraryContent, saveLibraryContent } from "@/lib/library-content-actions";
import { type LibraryContent, type LibraryCopy } from "@/lib/library-content-shared";

type Lang = "en" | "zh";
const inputCls = "mt-1 w-full px-3 py-2 rounded-xl border border-line bg-white focus:outline-none focus:border-ink text-sm";

function Txt({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block text-sm font-medium">{label}
      <input value={value} onChange={(e) => onChange(e.target.value)} className={inputCls} />
    </label>
  );
}
function Area({ label, value, onChange, rows = 3 }: { label: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <label className="block text-sm font-medium">{label}
      <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={rows} className={`${inputCls} resize-y`} />
    </label>
  );
}
function ListField({ label, items, onChange }: { label: string; items: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="text-sm font-medium">{label}
      <div className="mt-1 space-y-2">
        {items.map((it, i) => (
          <div key={i} className="flex gap-2">
            <input value={it} onChange={(e) => onChange(items.map((x, idx) => (idx === i ? e.target.value : x)))} className={`${inputCls} mt-0`} />
            <button type="button" onClick={() => onChange(items.filter((_, idx) => idx !== i))} aria-label="Remove" className="shrink-0 w-9 h-9 rounded-lg inline-flex items-center justify-center text-ink-muted hover:bg-rosso/10 hover:text-rosso"><Trash2 size={14} /></button>
          </div>
        ))}
        <button type="button" onClick={() => onChange([...items, ""])} className="text-xs text-azzurro-deep inline-flex items-center gap-1"><Plus size={12} /> Add</button>
      </div>
    </div>
  );
}
function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="frame p-6 md:p-7 bg-white space-y-4 mt-5">
      <h2 className="text-lg font-semibold border-b border-line pb-3">{title}</h2>
      {children}
    </section>
  );
}

export default function LibraryEditor() {
  const [content, setContent] = useState<LibraryContent | null>(null);
  const [lang, setLang] = useState<Lang>("en");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => { getLibraryContent().then(setContent).catch(() => {}); }, []);
  if (!content) return <div className="container-xl py-16 text-ink-muted">Loading…</div>;
  const c = content[lang];

  const edit = (fn: (copy: LibraryCopy) => LibraryCopy) => { setContent((p) => (p ? { ...p, [lang]: fn(p[lang]) } : p)); setSaved(false); };
  const header = (patch: Partial<LibraryCopy["header"]>) => edit((x) => ({ ...x, header: { ...x.header, ...patch } }));
  const intro = (patch: Partial<LibraryCopy["intro"]>) => edit((x) => ({ ...x, intro: { ...x.intro, ...patch } }));
  const shelves = (patch: Partial<LibraryCopy["shelves"]>) => edit((x) => ({ ...x, shelves: { ...x.shelves, ...patch } }));
  const closing = (patch: Partial<LibraryCopy["closing"]>) => edit((x) => ({ ...x, closing: { ...x.closing, ...patch } }));
  const offering = (id: string, patch: Partial<LibraryCopy["offerings"][number]>) =>
    edit((x) => ({ ...x, offerings: x.offerings.map((o) => (o.id === id ? { ...o, ...patch } : o)) }));

  async function save() {
    if (!content) return;
    setSaving(true); setErr(null);
    const res = await saveLibraryContent(content);
    setSaving(false);
    if (res.ok) setSaved(true); else setErr(res.error || "Save failed");
  }

  const tab = (l: Lang, label: string) => (
    <button type="button" onClick={() => setLang(l)} className={`h-9 px-4 rounded-full text-sm font-medium border ${lang === l ? "bg-azzurro-deep text-cream border-azzurro-deep" : "bg-white text-ink border-line hover:border-ink"}`}>{label}</button>
  );

  return (
    <div className="container-xl py-10 max-w-3xl">
      <Link href="/admin/content" className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"><ArrowLeft size={14} /> Content</Link>
      <div className="mt-3 flex items-center gap-3">
        <LibraryIcon size={22} className="text-azzurro-deep" aria-hidden />
        <h1 className="text-2xl font-semibold">Library page</h1>
      </div>
      <p className="mt-2 text-ink-muted">Edit every text section of the Library page — including the <strong>Il Salotto di Dante</strong> book club. Switch language to edit the 繁中 version. Layout, icons and links stay fixed.</p>

      <div className="mt-5 flex items-center gap-2">{tab("en", "English")}{tab("zh", "繁中")}</div>

      <Card title="Page header">
        <Txt label="Eyebrow" value={c.header.eyebrow} onChange={(v) => header({ eyebrow: v })} />
        <Txt label="Title" value={c.header.title} onChange={(v) => header({ title: v })} />
        <Area label="Subtitle" value={c.header.subtitle} onChange={(v) => header({ subtitle: v })} />
      </Card>

      <Card title="Intro (Il Salotto di Dante)">
        <Txt label="Eyebrow" value={c.intro.eyebrow} onChange={(v) => intro({ eyebrow: v })} />
        <Txt label="Title" value={c.intro.title} onChange={(v) => intro({ title: v })} />
        <Area label="Body" value={c.intro.body} onChange={(v) => intro({ body: v })} />
        <Txt label="Where (location line)" value={c.intro.where} onChange={(v) => intro({ where: v })} />
        <Txt label="Hours / borrowing terms" value={c.intro.hours} onChange={(v) => intro({ hours: v })} />
        <Txt label="Image caption" value={c.intro.image} onChange={(v) => intro({ image: v })} />
      </Card>

      {c.offerings.map((o) => (
        <Card key={o.id} title={`Offering — ${o.title || o.id}`}>
          <Txt label="Kicker" value={o.kicker} onChange={(v) => offering(o.id, { kicker: v })} />
          <Txt label="Title" value={o.title} onChange={(v) => offering(o.id, { title: v })} />
          <Area label="Lead paragraph" value={o.lead} onChange={(v) => offering(o.id, { lead: v })} rows={4} />
          <ListField label="Points" items={o.points} onChange={(v) => offering(o.id, { points: v })} />
          <Txt label="Button label" value={o.ctaLabel} onChange={(v) => offering(o.id, { ctaLabel: v })} />
          <Txt label="Image caption" value={o.imageLabel} onChange={(v) => offering(o.id, { imageLabel: v })} />
        </Card>
      ))}

      <Card title="On the shelves">
        <Txt label="Eyebrow" value={c.shelves.eyebrow} onChange={(v) => shelves({ eyebrow: v })} />
        <Txt label="Title" value={c.shelves.title} onChange={(v) => shelves({ title: v })} />
        <ListField label="Categories" items={c.shelves.categories} onChange={(v) => shelves({ categories: v })} />
        <Area label="Note" value={c.shelves.note} onChange={(v) => shelves({ note: v })} rows={2} />
      </Card>

      <Card title="Closing band">
        <Txt label="Title" value={c.closing.title} onChange={(v) => closing({ title: v })} />
        <Area label="Body" value={c.closing.body} onChange={(v) => closing({ body: v })} rows={2} />
        <Txt label="Membership button label" value={c.closing.member} onChange={(v) => closing({ member: v })} />
        <Txt label="Back button label" value={c.closing.back} onChange={(v) => closing({ back: v })} />
      </Card>

      <div className="sticky bottom-4 mt-6 flex items-center gap-3">
        <button type="button" onClick={save} disabled={saving} className="btn btn-primary disabled:opacity-60">
          {saving ? "Saving…" : saved ? <><Check size={16} /> Saved</> : "Save changes"}
        </button>
        {err && <span className="text-sm text-rosso">{err}</span>}
      </div>
    </div>
  );
}
