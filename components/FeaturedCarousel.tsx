"use client";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, CalendarDays, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useT, localizePath } from "@/lib/locale";
import { useSiteContent } from "@/lib/site-content";
import { useEvents } from "@/lib/use-events";
import { useToday } from "@/lib/use-today";
import { formatDMY } from "@/lib/utils";
import PhotoMosaic from "@/components/PhotoMosaic";
import WaveEdge from "@/components/WaveEdge";
import type { Tone } from "@/components/WaveDivider";

// "Happening at Dante" — the real published events from Admin → Events (editable
// in the dashboard), soonest-upcoming first, behind the tilted photo collage.
type DisplayEvent = { key: string; type: string; title: string; when: string; place: string };

export default function FeaturedCarousel({ above = "white", below = "white" }: { above?: Tone; below?: Tone } = {}) {
  const { t, locale } = useT();
  const { sectionPhotos } = useSiteContent();
  const isZh = locale === "zh";
  const allEvents = useEvents(true);
  const today = useToday();
  // Upcoming events (today onward), soonest first, capped — editable in Admin → Events.
  const displayEvents: DisplayEvent[] = allEvents
    .filter((e) => !today || e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 8)
    .map((e) => ({
      key: e.id,
      type: isZh && e.zh?.kind ? e.zh.kind : e.kind,
      title: isZh && e.zh?.title ? e.zh.title : e.title,
      when: formatDMY(e.date),
      place: isZh && e.zh?.location ? e.zh.location : e.location,
    }));
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);
  const rsvp = isZh ? "立即報名" : "RSVP";

  function updateArrows() {
    const el = scrollRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }
  useEffect(() => {
    updateArrows();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => { el.removeEventListener("scroll", updateArrows); window.removeEventListener("resize", updateArrows); };
  }, []);
  function scrollBy(direction: 1 | -1) {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 340, behavior: "smooth" });
  }

  const eventsHref = localizePath("/culture", locale);

  // One reusable event tile.
  const EventTile = ({ ev }: { ev: DisplayEvent }) => (
    <Link href={eventsHref} className="frame shrink-0 w-[300px] lg:w-[320px] p-6 bg-white flex flex-col justify-between min-h-[220px]" style={{ scrollSnapAlign: "start" }}>
      <div>
        <p className="eyebrow !text-azzurro-deep">{ev.type}</p>
        <h3 className="mt-3 text-xl lg:text-2xl font-semibold leading-tight">{ev.title}</h3>
        <div className="mt-3 space-y-1.5 text-[13px] text-ink-muted">
          <p className="flex items-center gap-1.5"><CalendarDays size={14} className="text-azzurro-deep shrink-0" aria-hidden /> {ev.when}</p>
          {ev.place && <p className="flex items-center gap-1.5"><MapPin size={14} className="text-azzurro-deep shrink-0" aria-hidden /> {ev.place}</p>}
        </div>
      </div>
      <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-azzurro-deep">{rsvp} <ArrowRight size={14} /></span>
    </Link>
  );

  return (
    <section className="relative overflow-hidden bg-sole pt-24 pb-24 md:pt-32 md:pb-32">
      {/* Waves drawn over the collage so the photos meet the wave line exactly */}
      <WaveEdge edge="top" tone={above} />
      <WaveEdge edge="bottom" tone={below} />

      {/* Tilted photo collage bleeding off the right edge, behind the tiles */}
      <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-[52%] overflow-hidden" aria-hidden>
        <div className="absolute inset-0 flex items-center justify-end -mr-10">
          <PhotoMosaic rotate={-11} tile={164} images={sectionPhotos.mosaicEvents.length ? sectionPhotos.mosaicEvents : sectionPhotos.mosaic} />
        </div>
        <div className="absolute inset-y-0 left-0 w-56 bg-gradient-to-r from-sole to-transparent" />
      </div>

      {/* Desktop controls */}
      <div className="container-xl relative z-10 hidden md:flex items-center justify-end gap-3 mb-6">
        <div className="flex items-center gap-1 ml-1">
          <button type="button" onClick={() => scrollBy(-1)} aria-label="Previous" disabled={!canLeft}
            className="w-10 h-10 rounded-full border border-ink/25 bg-cream/70 hover:bg-ink hover:text-cream hover:border-ink inline-flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-cream/70 disabled:hover:text-ink"><ChevronLeft size={16} /></button>
          <button type="button" onClick={() => scrollBy(1)} aria-label="Next" disabled={!canRight}
            className="w-10 h-10 rounded-full border border-ink/25 bg-cream/70 hover:bg-ink hover:text-cream hover:border-ink inline-flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-cream/70 disabled:hover:text-ink"><ChevronRight size={16} /></button>
        </div>
      </div>

      {/* Mobile: title then stacked event tiles */}
      <div className="md:hidden container-xl relative z-10">
        <p className="eyebrow">{t.featured.eyebrow}</p>
        <h2 className="mt-1 text-3xl font-heading font-bold text-ink">{t.featured.tag}</h2>
        <p className="mt-1 text-ink/70">{t.featured.title}</p>
        <div className="mt-6 space-y-3">
          {displayEvents.length === 0 ? (
            <Link href={eventsHref} className="frame p-5 bg-white block text-sm text-ink-muted">
              {isZh ? "更多活動即將公佈 — 查看文化活動頁面。" : "More events coming soon — see what's on."}
            </Link>
          ) : displayEvents.map((ev) => (
            <Link key={ev.key} href={eventsHref} className="frame p-5 bg-white block">
              <p className="eyebrow !text-azzurro-deep">{ev.type}</p>
              <h3 className="mt-2 text-lg font-semibold leading-snug">{ev.title}</h3>
              <p className="mt-2 text-[13px] text-ink-muted flex items-center gap-1.5"><CalendarDays size={14} className="text-azzurro-deep" aria-hidden /> {ev.when}{ev.place ? ` · ${ev.place}` : ""}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Desktop + tablet: title tile + event tiles, floating over the collage */}
      <div className="hidden md:block relative z-10">
        <div ref={scrollRef} className="overflow-x-auto no-scrollbar scroll-smooth" style={{ scrollSnapType: "x mandatory" }}>
          <div className="flex gap-5 px-8 py-1 items-stretch">
            {/* Title tile */}
            <div className="frame shrink-0 w-[300px] lg:w-[320px] p-6 bg-white flex flex-col justify-between min-h-[220px]" style={{ scrollSnapAlign: "start" }}>
              <div>
                <p className="eyebrow">{t.featured.eyebrow}</p>
                <h2 className="mt-2 text-3xl lg:text-4xl font-heading font-bold text-ink leading-tight">{t.featured.tag}</h2>
                <p className="mt-2 text-[15px] text-ink-muted">{t.featured.title}</p>
              </div>
              <Link href={eventsHref} className="inline-flex items-center gap-2 text-[14px] font-medium text-azzurro-deep">{t.featured.seeAll}</Link>
            </div>
            {displayEvents.length === 0 ? (
              <div className="frame shrink-0 w-[300px] lg:w-[320px] p-6 bg-white flex items-center text-sm text-ink-muted" style={{ scrollSnapAlign: "start" }}>
                {isZh ? "更多活動即將公佈。" : "More events coming soon."}
              </div>
            ) : displayEvents.map((ev) => <EventTile key={ev.key} ev={ev} />)}
            <div className="shrink-0 w-8" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
