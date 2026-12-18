"use client";
import { useMemo, useState, useEffect } from "react";
import { Globe, Phone, MapPin, Link2, ArrowRight, X } from "lucide-react";
import { IconFacebook, IconInstagram, IconYoutube, IconLinkedin } from "@/components/SocialIcons";
import type { Social } from "@/lib/db/schema";
import { privilegeLogo } from "@/lib/privilege-logos";
import { RichText } from "@/components/RichText";
import { useT } from "@/lib/locale";

export type Perk = {
  id: string;
  brand: string;
  category: string;
  discount: string;
  note?: string | null;
  logo?: string | null;
  address?: string | null;
  phone?: string | null;
  website?: string | null;
  socials?: Social[] | null;
};

// Pick a recognisable icon for a social platform; anything unknown gets a link icon.
function socialIcon(platform: string) {
  const p = platform.toLowerCase();
  if (p.includes("facebook")) return IconFacebook;
  if (p.includes("instagram")) return IconInstagram;
  if (p.includes("youtube")) return IconYoutube;
  if (p.includes("linkedin")) return IconLinkedin;
  return Link2;
}

// Chinese labels for the standard privilege categories (stored in English).
// Categories the office types in themselves are shown as entered.
const CATEGORY_ZH: Record<string, string> = {
  All: "全部",
  Dining: "餐飲",
  "E-Shop": "網上商店",
  "E-Shop & In-person Shop": "網上及實體商店",
  Wines: "葡萄酒",
  "Olive Oil": "橄欖油",
  Insurance: "保險",
  School: "學校",
  Specialty: "特色商品",
  Services: "服務",
};
const categoryLabel = (c: string, locale: string) => (locale === "zh" ? CATEGORY_ZH[c] ?? c : c);

export default function PerksDirectory({ perks }: { perks: Perk[] }) {
  const { locale } = useT();
  const categories = useMemo(() => {
    const seen: string[] = [];
    for (const p of perks) if (p.category && !seen.includes(p.category)) seen.push(p.category);
    return seen;
  }, [perks]);

  const [active, setActive] = useState<string>("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const shown = active === "All" ? perks : perks.filter((p) => p.category === active);
  const openPerk = shown.find((p) => p.id === openId) ?? null;

  return (
    <div>
      {/* Category tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {["All", ...categories].map((c) => {
          const on = c === active;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              className={`px-6 py-2.5 rounded-full font-heading font-semibold uppercase tracking-wide text-sm transition-colors ${
                on ? "bg-ink text-cream" : "bg-azzurro text-ink hover:bg-azzurro-deep hover:text-cream"
              }`}
            >
              {categoryLabel(c, locale)}
            </button>
          );
        })}
      </div>

      {/* Partner cards */}
      {shown.length === 0 ? (
        <p className="text-center text-ink-muted">{locale === "zh" ? "此類別暫時未有優惠。" : "No perks in this category yet."}</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {shown.map((p) => (
            <PerkCard key={p.id} perk={p} onOpen={() => setOpenId(p.id)} />
          ))}
        </div>
      )}

      {openPerk && <PerkModal perk={openPerk} onClose={() => setOpenId(null)} />}
    </div>
  );
}

// Compact, uniform card: logo + brand + category + a short preview of the offer.
// The full offer and contact details live in the pop-up so nothing is cut off.
function PerkCard({ perk: p, onOpen }: { perk: Perk; onOpen: () => void }) {
  const { locale } = useT();
  const viewLabel = locale === "zh" ? "查看詳情" : "View details";
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group frame bg-white p-6 text-left w-full transition-shadow hover:shadow-(--shadow-card) focus:outline-none focus-visible:ring-2 focus-visible:ring-azzurro-deep"
    >
      <div className="flex items-center gap-4">
        <Logo url={privilegeLogo(p.brand, p.logo)} brand={p.brand} />
        <div className="min-w-0">
          <h3 className="text-lg font-heading font-bold leading-tight">{p.brand}</h3>
          <p className="text-sm text-azzurro-deep">{categoryLabel(p.category, locale)}</p>
        </div>
      </div>

      <div className="mt-4 rounded-lg bg-sole-soft/60 border-l-4 border-sole px-4 py-3">
        <p className="text-[15px] text-ink line-clamp-2"><RichText text={p.discount} /></p>
      </div>

      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-azzurro-deep group-hover:underline">
        {viewLabel} <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
      </span>
    </button>
  );
}

// Full perk details in a pop-up — mirrors the event registration modal (overlay
// scrolls, Escape / click-outside closes, body scroll locked while open).
function PerkModal({ perk: p, onClose }: { perk: Perk; onClose: () => void }) {
  const { locale } = useT();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);

  const hasContact = !!(p.address || p.phone || p.website || (p.socials && p.socials.length > 0));

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-ink/40" role="dialog" aria-modal="true" aria-label={p.brand} onClick={onClose}>
      <div className="flex min-h-full items-end md:items-center justify-center p-4">
        <div className="relative frame bg-white max-w-md w-full p-6 md:p-7" onClick={(e) => e.stopPropagation()}>
          <button type="button" onClick={onClose} aria-label={locale === "zh" ? "關閉" : "Close"} className="absolute top-3 right-3 w-8 h-8 rounded-full hover:bg-ink/10 inline-flex items-center justify-center">
            <X size={16} />
          </button>

          <div className="flex items-center gap-4 pr-8">
            <Logo url={privilegeLogo(p.brand, p.logo)} brand={p.brand} />
            <div className="min-w-0">
              <h3 className="text-xl font-heading font-bold leading-tight">{p.brand}</h3>
              <p className="text-sm text-azzurro-deep">{categoryLabel(p.category, locale)}</p>
            </div>
          </div>

          <div className="mt-5 rounded-lg bg-sole-soft/60 border-l-4 border-sole px-4 py-3">
            <p className="text-[15px] text-ink"><RichText text={p.discount} /></p>
            {p.note && <p className="mt-2 text-xs text-ink-muted"><RichText text={p.note} /></p>}
          </div>

          {hasContact && (
            <ul className="mt-5 space-y-2.5 text-sm text-ink-muted">
              {p.address && (
                <li className="flex gap-2.5"><MapPin size={15} className="shrink-0 mt-0.5 text-azzurro-deep" aria-hidden /><span>{p.address}</span></li>
              )}
              {p.phone && (
                <li className="flex gap-2.5"><Phone size={15} className="shrink-0 mt-0.5 text-azzurro-deep" aria-hidden /><a href={`tel:${p.phone.replace(/\s+/g, "")}`} className="hover:text-ink">{p.phone}</a></li>
              )}
              {p.website && (
                <li className="flex gap-2.5"><Globe size={15} className="shrink-0 mt-0.5 text-azzurro-deep" aria-hidden /><a href={hrefy(p.website)} target="_blank" rel="noopener noreferrer" className="hover:text-ink break-all">{cleanUrl(p.website)}</a></li>
              )}
              {p.socials?.map((s, i) => {
                const Icon = socialIcon(s.platform);
                return (
                  <li key={i} className="flex gap-2.5">
                    <Icon size={15} className="shrink-0 mt-0.5 text-azzurro-deep" aria-hidden />
                    <a href={hrefy(s.url)} target="_blank" rel="noopener noreferrer" className="hover:text-ink break-all">{s.platform}</a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function Logo({ url, brand }: { url: string | null | undefined; brand: string }) {
  const initials = brand.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  if (url) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url} alt="" className="w-16 h-16 rounded-full object-contain p-1 bg-white border border-line shrink-0" />;
  }
  return (
    <span className="w-16 h-16 rounded-full bg-azzurro-deep text-cream inline-flex items-center justify-center text-sm font-semibold shrink-0">
      {initials}
    </span>
  );
}

const hrefy = (u: string) => (/^https?:\/\//i.test(u) ? u : `https://${u}`);
const cleanUrl = (u: string) => u.replace(/^https?:\/\//i, "").replace(/\/$/, "");
