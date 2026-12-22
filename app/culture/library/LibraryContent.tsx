import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Users,
  Feather,
  Film,
  MapPin,
  ImageIcon,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import type { Locale } from "@/lib/locale";
import type { LibraryCopy } from "@/lib/library-content-shared";

// Library landing page, shared by /culture/library and /zh/culture/library so
// both languages always have the same sections. The text is editable in
// Admin → Content → Library page; icons, crumbs and layout stay here.
// Three offerings: "Borrow a book", the "Il Salotto di Dante" book club, and
// "Presidio Letterario".

type Copy = LibraryCopy;

// Offering id → icon (ids are fixed in the stored content).
const OFFERING_ICON: Record<string, typeof BookOpen> = { borrow: BookOpen, bookclub: Users, presidio: Feather };


const SHELF_ICONS = [BookOpen, Feather, BookOpen, BookOpen, BookOpen, Film];

// A clearly-marked placeholder for imagery the client will supply.
function ImagePlaceholder({ label, c }: { label: string; c: Copy["placeholder"] }) {
  return (
    <div
      aria-hidden
      title={c.title}
      className="relative aspect-[4/3] frame bg-sole-soft border border-dashed border-ink/20 flex flex-col items-center justify-center gap-3 text-ink-soft"
    >
      <ImageIcon size={40} strokeWidth={1.5} />
      <span className="font-heading font-semibold text-sm uppercase tracking-wider">
        {label}
      </span>
      <span className="text-[11px] uppercase tracking-widest text-ink-soft/80">
        {c.label}
      </span>
    </div>
  );
}

export default function LibraryContent({ copy, locale }: { copy: LibraryCopy; locale: Locale }) {
  const c = copy;
  const home = locale === "zh" ? "/zh" : "";
  const crumbs = locale === "zh"
    ? [{ label: "主頁", href: "/zh" }, { label: "文化", href: "/zh/culture" }, { label: "圖書館" }]
    : [{ label: "Home", href: "/" }, { label: "Culture", href: "/culture" }, { label: "Library" }];
  return (
    <>
      <PageHeader
        eyebrow={c.header.eyebrow}
        title={c.header.title}
        subtitle={c.header.subtitle}
        crumbs={crumbs}
      />

      {/* Intro — the heart of community, with quick jumps to each offering */}
      <section className="bg-cream py-16 md:py-24">
        <div className="container-xl">
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-center">
            <div>
              <p className="eyebrow">{c.intro.eyebrow}</p>
              <h2 className="mt-3 text-3xl md:text-5xl text-balance">
                {c.intro.title}
              </h2>
              <p className="mt-5 text-ink-muted max-w-xl">{c.intro.body}</p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {c.offerings.map((o) => {
                  const Icon = OFFERING_ICON[o.id] ?? BookOpen;
                  return (
                    <a
                      key={o.id}
                      href={`#${o.id}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-line text-sm font-medium hover:border-ink transition-colors"
                    >
                      <Icon size={15} className="text-azzurro-deep" />
                      {o.kicker}
                    </a>
                  );
                })}
              </div>
              <div className="mt-6 flex items-center gap-2 text-sm text-ink-muted">
                <MapPin size={15} className="text-azzurro-deep shrink-0" />
                <span>
                  {c.intro.where}{" "}
                  <span className="text-ink-soft">{c.intro.hours}</span>
                </span>
              </div>
            </div>
            <ImagePlaceholder label={c.intro.image} c={c.placeholder} />
          </div>
        </div>
      </section>

      {/* The three offerings — alternating feature rows */}
      {c.offerings.map((o, i) => {
        const reversed = i % 2 === 1;
        const band = i % 2 === 1 ? "bg-paper" : "bg-white";
        const Icon = OFFERING_ICON[o.id] ?? BookOpen;
        return (
          <section
            key={o.id}
            id={o.id}
            className={`${band} py-16 md:py-24 border-t border-line scroll-mt-24`}
          >
            <div className="container-xl">
              <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                <div className={reversed ? "lg:order-2" : ""}>
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-sole text-ink mb-5">
                    <Icon size={22} strokeWidth={1.75} />
                  </span>
                  <p className="eyebrow">{o.kicker}</p>
                  <h2 className="mt-3 text-3xl md:text-5xl text-balance">
                    {o.title}
                  </h2>
                  <p className="mt-5 text-ink-muted max-w-xl">{o.lead}</p>
                  <ul className="mt-6 space-y-2.5">
                    {o.points.map((p) => (
                      <li key={p} className="flex items-start gap-3">
                        <span
                          aria-hidden
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-azzurro-deep shrink-0"
                        />
                        <span className="text-[15px]">{p}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={o.ctaHref} className="btn btn-primary mt-8">
                    {o.ctaLabel} <ArrowRight size={16} />
                  </Link>
                </div>
                <div className={reversed ? "lg:order-1" : ""}>
                  <ImagePlaceholder label={o.imageLabel} c={c.placeholder} />
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* On-the-shelves strip — a light taste of the collection */}
      <section className="bg-azzurro-soft py-16 md:py-20 border-t border-line">
        <div className="container-xl">
          <p className="eyebrow">{c.shelves.eyebrow}</p>
          <h2 className="mt-3 text-3xl md:text-4xl text-balance">
            {c.shelves.title}
          </h2>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {c.shelves.categories.map((label, i) => {
              const Icon = SHELF_ICONS[i] ?? BookOpen;
              return (
                <div
                  key={label}
                  className="frame bg-white p-5 flex flex-col items-center text-center gap-3"
                >
                  <Icon size={24} className="text-azzurro-deep" aria-hidden />
                  <span className="text-sm font-medium leading-snug">{label}</span>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-ink-muted">{c.shelves.note}</p>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-ink py-14 md:py-16">
        <div className="container-xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="text-cream! text-2xl md:text-3xl font-heading font-bold text-balance">
              {c.closing.title}
            </h2>
            <p className="mt-2 text-cream/70 max-w-xl">{c.closing.body}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href={`${home}/membership`} className="btn btn-yellow">
              {c.closing.member} <ArrowRight size={16} />
            </Link>
            <Link href={`${home}/culture`} className="btn btn-outline-white">
              {c.closing.back}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
