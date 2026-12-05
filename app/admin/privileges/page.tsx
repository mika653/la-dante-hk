"use client";
import { useActionState, useEffect, useMemo, useState } from "react";
import { Plus, Trash2, X, ExternalLink, Upload, Pencil } from "lucide-react";
import {
  listPrivileges,
  createPrivilege,
  updatePrivilege,
  deletePrivilege,
  type SaveState,
} from "@/lib/privilege-actions";
import type { PrivilegeRow, Social } from "@/lib/db/schema";
import Drawer from "@/components/admin/Drawer";
import ImageSizeHint from "@/components/admin/ImageSizeHint";

const SEED_CATEGORIES = ["Dining", "E-Shop", "Wines", "Shopping", "Culture & travel", "Services"];
const SOCIAL_PLATFORMS = [
  "Facebook", "Instagram", "WhatsApp", "YouTube", "LinkedIn", "X (Twitter)",
  "TikTok", "WeChat", "Threads", "Telegram", "Pinterest", "Snapchat",
  "Weibo", "Xiaohongshu (RED)", "LINE", "Spotify",
];
const OTHER = "Other…";
const MAX_LOGO_BYTES = 1_000_000; // 1 MB before base64

export default function AdminPrivileges() {
  const [rows, setRows] = useState<PrivilegeRow[]>([]);
  const [loadErr, setLoadErr] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<PrivilegeRow | null>(null);

  const reload = () =>
    listPrivileges()
      .then((r) => { setRows(r); setLoadErr(null); })
      .catch((e) => setLoadErr(/Not authorised/i.test(String(e?.message ?? e))
        ? "Sign in as an owner or manager (via /login) to manage privileges."
        : String(e?.message ?? e)));

  useEffect(() => { reload(); }, []);

  // Categories staff have used before — offered as suggestions, but they can type a new one.
  const knownCategories = useMemo(() => {
    const set = new Set(SEED_CATEGORIES);
    for (const r of rows) if (r.category) set.add(r.category);
    return [...set];
  }, [rows]);

  async function del(id: string, brand: string) {
    if (!confirm(`Remove “${brand}” from member perks?`)) return;
    const res = await deletePrivilege(id);
    if (res.error) alert(res.error);
    else reload();
  }

  return (
    <div className="max-w-5xl">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div className="min-w-0 flex-1 basis-80">
          <p className="eyebrow">Admin · Privileges</p>
          <h1 className="mt-2 text-3xl md:text-4xl">Privileges.</h1>
          <p className="mt-3 text-ink-muted">Partner brands and the discounts members get. These power the perks directory on the membership page.</p>
        </div>
        <button type="button" onClick={() => { setEditing(null); setShowForm(true); }} className="btn btn-primary shrink-0">
          <Plus size={16} /> Add privilege
        </button>
      </div>

      {showForm && (
        <PrivilegeForm
          key={editing?.id ?? "new"}
          editing={editing}
          categories={knownCategories}
          onDone={() => { setShowForm(false); setEditing(null); reload(); }}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      )}

      {loadErr && <p className="mt-8 text-sm text-rosso">{loadErr}</p>}

      <div className="mt-8 grid gap-3">
        {rows.length === 0 && !loadErr && (
          <p className="text-ink-muted text-sm">No privileges yet. Add your first partner with the button above.</p>
        )}
        {rows.map((p) => (
          // Phones: logo + actions on top, brand/discount below at full width.
          // sm+: one row, discount clamped to two lines.
          <div key={p.id} className="frame bg-white p-4 grid grid-cols-[auto_1fr] sm:grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2">
            <Logo logo={p.logo} brand={p.brand} />
            <div className="col-span-2 row-start-2 sm:col-span-1 sm:row-start-1 sm:col-start-2 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-medium wrap-break-word">{p.brand}</span>
                <span className="text-[11px] uppercase tracking-wider text-azzurro-deep bg-azzurro-soft rounded px-1.5 py-0.5">{p.category}</span>
              </div>
              <p className="mt-0.5 text-sm text-ink-muted line-clamp-2 wrap-break-word">{p.discount}</p>
            </div>
            <div className="col-start-2 row-start-1 sm:col-start-3 justify-self-end flex items-center gap-1 shrink-0">
              {p.website && (
                <a href={p.website} target="_blank" rel="noopener noreferrer" title="Open website" aria-label="Open website" className="w-9 h-9 rounded-lg hover:bg-cream-2 inline-flex items-center justify-center text-ink-muted hover:text-ink">
                  <ExternalLink size={16} />
                </a>
              )}
              <button type="button" onClick={() => { setEditing(p); setShowForm(true); }} title="Edit" aria-label="Edit" className="w-9 h-9 rounded-lg hover:bg-cream-2 inline-flex items-center justify-center text-ink-muted hover:text-azzurro-deep">
                <Pencil size={16} />
              </button>
              <button type="button" onClick={() => del(p.id, p.brand)} title="Delete" aria-label="Delete" className="w-9 h-9 rounded-lg hover:bg-rosso/10 inline-flex items-center justify-center text-ink-muted hover:text-rosso">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Logo({ logo, brand }: { logo: string | null; brand: string }) {
  const initials = brand.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  if (logo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={logo} alt="" className="w-11 h-11 rounded-full object-contain bg-white border border-line shrink-0" />;
  }
  return (
    <span className="w-11 h-11 rounded-full bg-ink text-cream inline-flex items-center justify-center text-xs font-semibold shrink-0">
      {initials}
    </span>
  );
}

function PrivilegeForm({ editing, categories, onDone, onCancel }: { editing: PrivilegeRow | null; categories: string[]; onDone: () => void; onCancel: () => void }) {
  const saveAction = editing ? updatePrivilege.bind(null, editing.id) : createPrivilege;
  const [state, action, pending] = useActionState<SaveState, FormData>(saveAction, {});
  const [logo, setLogo] = useState<string>(editing?.logo ?? "");     // data URL
  const [logoErr, setLogoErr] = useState<string | null>(null);
  const [socials, setSocials] = useState<Social[]>(editing?.socials ?? []);

  useEffect(() => { if (state.ok) onDone(); }, [state.ok]); // eslint-disable-line react-hooks/exhaustive-deps

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setLogoErr(null);
    if (!file) return;
    if (!file.type.startsWith("image/")) { setLogoErr("Please choose an image file."); return; }
    if (file.size > MAX_LOGO_BYTES) { setLogoErr("Image is too large — keep it under 1 MB."); return; }
    const reader = new FileReader();
    reader.onload = () => setLogo(String(reader.result || ""));
    reader.readAsDataURL(file);
  }

  const addSocial = () => setSocials((s) => [...s, { platform: SOCIAL_PLATFORMS[0], url: "" }]);
  const setSocial = (i: number, patch: Partial<Social>) => setSocials((s) => s.map((v, idx) => (idx === i ? { ...v, ...patch } : v)));
  const removeSocial = (i: number) => setSocials((s) => s.filter((_, idx) => idx !== i));

  const cleanSocials = socials.filter((s) => s.platform.trim() && s.url.trim());

  return (
    <Drawer
      title={editing ? "Edit privilege" : "New privilege"}
      onClose={onCancel}
      formProps={{ action }}
      footer={<>
        <button type="button" onClick={onCancel} className="btn btn-ghost">Cancel</button>
        <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-50">{pending ? "Saving…" : editing ? "Save changes" : "Save privilege"}</button>
      </>}
    >

      {/* Hidden inputs carrying the logo data URL + serialised socials into the action */}
      <input type="hidden" name="logo" value={logo} />
      <input type="hidden" name="socials" value={JSON.stringify(cleanSocials)} />

      <div className="grid sm:grid-cols-2 gap-4">
        {/* Logo upload */}
        <div className="sm:col-span-2">
          <p className="text-sm font-medium">Logo</p>
          <div className="mt-1 flex flex-wrap items-center gap-4">
            <LogoPreview logo={logo} />
            <div>
              <label className="btn btn-ghost cursor-pointer py-2!">
                <Upload size={15} /> {logo ? "Replace" : "Upload logo"}
                <input type="file" accept="image/*" onChange={onFile} className="sr-only" />
              </label>
              {logo && <button type="button" onClick={() => setLogo("")} className="ml-3 text-sm text-ink-muted hover:text-rosso">Remove</button>}
              <ImageSizeHint className="mt-1" src={logo} minWidth={200} minHeight={200} guideline="Square PNG or JPG, at least 300 × 300 px, under 1 MB." />
            </div>
          </div>
          {logoErr && <p className="mt-2 text-sm text-rosso">{logoErr}</p>}
        </div>

        <Field label="Brand name *" name="brand" required placeholder="Alice Pizza" defaultValue={editing?.brand} />
        <CategoryField categories={categories} initial={editing?.category} />

        <Field label="Discount details *" name="discount" required multiline rows={3} placeholder={"10% discount on à la carte menu\n15% on takeaway orders"} className="sm:col-span-2" defaultValue={editing?.discount} />
        <Field label="Fine print (optional)" name="note" multiline rows={2} placeholder="The offer cannot be combined with other promotions" className="sm:col-span-2" defaultValue={editing?.note ?? ""} />
        <p className="sm:col-span-2 -mt-2 text-xs text-ink-muted">
          Press <strong>Enter</strong> for a new line. You can also use <code>**bold**</code> and <code>*italic*</code>. These show as separate lines on the membership page.
        </p>
        <Field label="Address" name="address" placeholder="G/F, 92 Queen's Road East, Wan Chai" className="sm:col-span-2" defaultValue={editing?.address ?? ""} />
        <Field label="Contact number" name="phone" placeholder="+852 2518 3502" defaultValue={editing?.phone ?? ""} />
        <Field label="Website" name="website" placeholder="https://www.alicepizzahk.com" defaultValue={editing?.website ?? ""} />

        {/* Social links */}
        <div className="sm:col-span-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Social media</p>
            <button type="button" onClick={addSocial} className="text-sm text-azzurro-deep hover:underline inline-flex items-center gap-1"><Plus size={14} /> Add social</button>
          </div>
          {socials.length === 0 && <p className="mt-1 text-xs text-ink-muted">Add Facebook, Instagram, or any other platform.</p>}
          <div className="mt-2 space-y-2">
            {socials.map((s, i) => {
              const isCustom = !SOCIAL_PLATFORMS.includes(s.platform);
              return (
                <div key={i} className="flex gap-2 flex-wrap items-center rounded-xl sm:rounded-none border border-line sm:border-0 p-2 sm:p-0">
                  <select
                    value={isCustom ? OTHER : s.platform}
                    onChange={(e) => setSocial(i, { platform: e.target.value === OTHER ? "" : e.target.value })}
                    className="flex-1 sm:flex-none min-w-0 sm:w-40 h-11 px-3 rounded-xl border border-line bg-white focus:outline-none focus:border-ink text-sm"
                  >
                    {SOCIAL_PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
                    <option value={OTHER}>{OTHER}</option>
                  </select>
                  {isCustom && (
                    <input
                      value={s.platform}
                      onChange={(e) => setSocial(i, { platform: e.target.value })}
                      placeholder="Platform name"
                      className="flex-1 sm:flex-none min-w-0 sm:w-40 h-11 px-3 rounded-xl border border-line bg-white focus:outline-none focus:border-ink text-sm"
                    />
                  )}
                  <input
                    value={s.url}
                    onChange={(e) => setSocial(i, { url: e.target.value })}
                    placeholder="https://…"
                    className="order-3 sm:order-0 flex-1 basis-full sm:basis-auto min-w-0 sm:min-w-48 h-11 px-3 rounded-xl border border-line bg-white focus:outline-none focus:border-ink text-sm"
                  />
                  <button type="button" onClick={() => removeSocial(i)} className="order-2 sm:order-0 w-9 h-9 shrink-0 rounded-lg hover:bg-rosso/10 inline-flex items-center justify-center text-ink-muted hover:text-rosso" aria-label="Remove social"><X size={16} /></button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {state.error && <p className="mt-4 rounded-xl p-3 bg-rosso/10 text-sm text-rosso">{state.error}</p>}
    </Drawer>
  );
}

function LogoPreview({ logo }: { logo: string }) {
  if (logo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={logo} alt="Logo preview" className="w-14 h-14 rounded-full object-contain bg-white border border-line shrink-0" />;
  }
  return <span className="w-14 h-14 rounded-full border border-dashed border-line inline-flex items-center justify-center text-ink-soft shrink-0"><Upload size={18} /></span>;
}

const NEW_CATEGORY = "+ Add new category…";

function CategoryField({ categories, initial }: { categories: string[]; initial?: string }) {
  const [value, setValue] = useState(initial || categories[0] || "Dining");
  // A saved category that isn't in the known list still needs to be selectable.
  const [adding, setAdding] = useState(!!initial && !categories.includes(initial));

  return (
    <label className="text-sm font-medium">
      Category *
      {/* Always submits the resolved category value */}
      <input type="hidden" name="category" value={value} />
      <select
        value={adding ? NEW_CATEGORY : value}
        onChange={(e) => {
          if (e.target.value === NEW_CATEGORY) { setAdding(true); setValue(""); }
          else { setAdding(false); setValue(e.target.value); }
        }}
        className="mt-1 w-full h-11 px-3 rounded-xl border border-line bg-white focus:outline-none focus:border-ink"
      >
        {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        <option value={NEW_CATEGORY}>{NEW_CATEGORY}</option>
      </select>
      {adding && (
        <input
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="New category name"
          className="mt-2 w-full h-11 px-3 rounded-xl border border-line bg-white focus:outline-none focus:border-ink"
        />
      )}
    </label>
  );
}

function Field({ label, name, required, placeholder, className = "", defaultValue, multiline, rows = 3 }: { label: string; name: string; required?: boolean; placeholder?: string; className?: string; defaultValue?: string; multiline?: boolean; rows?: number }) {
  return (
    <label className={`text-sm font-medium ${className}`}>
      {label}
      {multiline ? (
        <textarea name={name} required={required} placeholder={placeholder} defaultValue={defaultValue} rows={rows} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-line bg-white focus:outline-none focus:border-ink leading-relaxed resize-y" />
      ) : (
        <input name={name} required={required} placeholder={placeholder} defaultValue={defaultValue} className="mt-1 w-full h-11 px-3 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" />
      )}
    </label>
  );
}
