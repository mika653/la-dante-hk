"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Trash2, Eye, EyeOff, Star, Check, ExternalLink, Pencil } from "lucide-react";
import { getReviews, addReview, updateReview, removeReview, type Review } from "@/lib/use-reviews";

function errText(e: unknown) {
  const m = e instanceof Error ? e.message : String(e);
  return /Not authorised/i.test(m) ? "You need to be signed in as an owner or manager to change reviews. Please sign in first." : m;
}

export default function AdminReviewsPage() {
  const [list, setList] = useState<Review[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const [quote, setQuote] = useState("");
  const [name, setName] = useState("");
  const [level, setLevel] = useState("B1 student");
  const [year, setYear] = useState(new Date().getFullYear());
  const [published, setPublished] = useState(true);

  const [err, setErr] = useState<string | null>(null);
  // Inline edit of an existing review
  const [editId, setEditId] = useState<string | null>(null);
  const [draft, setDraft] = useState<{ quote: string; name: string; level: string; year: number }>({ quote: "", name: "", level: "", year: 0 });
  const [savingEdit, setSavingEdit] = useState(false);

  function startEdit(r: Review) {
    setEditId(r.id);
    setDraft({ quote: r.quote, name: r.name, level: r.level, year: r.year });
  }
  async function saveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editId) return;
    setErr(null); setSavingEdit(true);
    try { await updateReview(editId, draft); setEditId(null); await refresh(); }
    catch (e) { setErr(errText(e)); }
    finally { setSavingEdit(false); }
  }
  const refresh = () => getReviews().then(setList).catch((e) => setErr(errText(e)));
  useEffect(() => { refresh(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    try {
      await addReview({ quote, name, level, year, published });
      setQuote(""); setName(""); setLevel("B1 student"); setYear(new Date().getFullYear()); setPublished(true);
      setShowForm(false);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 4000);
      await refresh();
    } catch (e) { setErr(errText(e)); }
  }

  async function del(id: string) {
    if (!confirm("Remove this review from the site? You can re-seed the demo reviews to restore them.")) return;
    setErr(null);
    try { await removeReview(id); await refresh(); } catch (e) { setErr(errText(e)); }
  }
  async function togglePublish(r: Review) {
    setErr(null);
    try { await updateReview(r.id, { published: !r.published }); await refresh(); } catch (e) { setErr(errText(e)); }
  }

  return (
    <div className="max-w-5xl">
      <div className="flex items-end justify-between flex-wrap gap-3 mb-6">
        <div>
          <p className="eyebrow">Admin · Reviews</p>
          <h1 className="mt-2 text-3xl md:text-4xl">Student testimonials.</h1>
          <p className="mt-2 text-ink-muted">Add, edit, and toggle visibility of the quotes that appear in the homepage carousel.</p>
        </div>
        {!showForm && <button type="button" onClick={() => setShowForm(true)} className="btn btn-primary"><Plus size={16} /> New review</button>}
      </div>

      {err && <div className="frame p-4 bg-rosso/10 text-rosso text-sm mb-6">{err}</div>}

      {justAdded && (
        <div className="frame p-4 bg-sole mb-6 flex items-start gap-3">
          <Check size={18} className="text-ink shrink-0 mt-0.5" aria-hidden />
          <div className="flex-1 text-sm">
            <p className="font-medium">Review published.</p>
            <p className="text-ink/80">It&apos;s now rotating on the homepage testimonial carousel.</p>
          </div>
          <Link href="/#reviews" target="_blank" rel="noopener" className="text-azzurro-deep text-sm font-medium underline inline-flex items-center gap-1">View on site <ExternalLink size={12} /></Link>
        </div>
      )}

      {showForm && (
        <form onSubmit={submit} className="frame p-6 md:p-8 bg-white mb-6 space-y-4">
          <h2 className="text-lg font-semibold">New review</h2>
          <label className="block text-sm font-medium">Quote
            <textarea required value={quote} onChange={(e) => setQuote(e.target.value)} rows={3} placeholder="Two or three sentences work best." className="mt-1 w-full p-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" />
          </label>
          <div className="grid md:grid-cols-3 gap-4">
            <label className="text-sm font-medium md:col-span-1">Student name<input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" /></label>
            <label className="text-sm font-medium md:col-span-1">Level / role<input required value={level} onChange={(e) => setLevel(e.target.value)} placeholder="e.g. B1 student" className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" /></label>
            <label className="text-sm font-medium md:col-span-1">Year<input required type="number" value={year} onChange={(e) => setYear(Number(e.target.value))} className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" /></label>
          </div>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} className="accent-azzurro-deep" />
            Publish immediately (appears in the homepage carousel)
          </label>
          <div className="pt-3 border-t border-line flex items-center justify-between">
            <button type="button" onClick={() => setShowForm(false)} className="btn btn-ghost">Cancel</button>
            <button type="submit" className="btn btn-primary">Publish review</button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {list.length === 0 && <div className="frame p-10 bg-white text-center text-ink-muted">No reviews yet. Add the first one.</div>}
        {list.map((r) => (
          <div key={r.id} className={`frame p-5 md:p-6 ${r.published || editId === r.id ? "bg-white" : "bg-cream-2/60 opacity-75"}`}>
            {editId === r.id ? (
              <form onSubmit={saveEdit} className="space-y-4">
                <h2 className="text-lg font-semibold">Edit review</h2>
                <label className="block text-sm font-medium">Quote
                  <textarea required value={draft.quote} onChange={(e) => setDraft({ ...draft, quote: e.target.value })} rows={3} className="mt-1 w-full p-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" />
                </label>
                <div className="grid md:grid-cols-3 gap-4">
                  <label className="text-sm font-medium">Student name<input required value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" /></label>
                  <label className="text-sm font-medium">Level / role<input required value={draft.level} onChange={(e) => setDraft({ ...draft, level: e.target.value })} className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" /></label>
                  <label className="text-sm font-medium">Year<input required type="number" value={draft.year} onChange={(e) => setDraft({ ...draft, year: Number(e.target.value) })} className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" /></label>
                </div>
                <div className="pt-3 border-t border-line flex items-center justify-between">
                  <button type="button" onClick={() => setEditId(null)} className="btn btn-ghost">Cancel</button>
                  <button type="submit" disabled={savingEdit} className="btn btn-primary disabled:opacity-50">{savingEdit ? "Saving…" : "Save changes"}</button>
                </div>
              </form>
            ) : (
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <Star size={14} className="text-sole fill-sole" aria-hidden />
                <blockquote className="mt-2 text-[15px] leading-relaxed italic">“{r.quote}”</blockquote>
                <p className="mt-2 text-sm text-ink-muted"><strong className="text-ink">{r.name}</strong> · {r.level} · {r.year}</p>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <button type="button" onClick={() => startEdit(r)} title="Edit" className="w-9 h-9 rounded-lg hover:bg-cream-2 inline-flex items-center justify-center text-ink-muted"><Pencil size={14} /></button>
                <button type="button" onClick={() => togglePublish(r)} title={r.published ? "Unpublish" : "Publish"} className="w-9 h-9 rounded-lg hover:bg-cream-2 inline-flex items-center justify-center text-ink-muted">
                  {r.published ? <Eye size={14} /> : <EyeOff size={14} />}
                </button>
                <button type="button" onClick={() => del(r.id)} title="Delete" className="w-9 h-9 rounded-lg hover:bg-rosso/10 hover:text-rosso inline-flex items-center justify-center text-ink-muted"><Trash2 size={14} /></button>
              </div>
            </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
