"use client";
import { type Course } from "@/lib/data";
import { formatDateRange, formatHKD, formatDMY } from "@/lib/utils";
import Link from "next/link";
import { Calendar, Clock, MapPin, User, BookOpen, CalendarOff } from "lucide-react";
import { enrolLinkPropsFor } from "@/lib/enroll";
import { useClosures } from "@/lib/use-closures";
import { courseSkippedDates } from "@/lib/course-schedule";
import { localizeHolidayName } from "@/lib/holiday-names-zh";
import { useT, localizePath } from "@/lib/locale";

const LABELS = {
  en: { empty: "No classes scheduled — please check back soon.", request: "Request a class", noLesson: "No lesson", details: "Course details", earlyBird: "Early bird until", enrol: "Enrol" },
  zh: { empty: "暫未有課程安排 — 請稍後再回來查看。", request: "查詢開班", noLesson: "停課", details: "課程詳情", earlyBird: "早鳥優惠截止", enrol: "報名" },
};

// DD/MM — the term's full date range is already shown above, so the day+month is
// enough to point a student at the week that's off.
function dm(iso: string) { const [, m, d] = iso.split("-"); return `${d}/${m}`; }

// Group consecutive skips that share a name (e.g. a 3-day Lunar New Year break)
// into one "19/02, 20/02 (Lunar New Year)" entry.
function groupSkips(skips: { date: string; name: string }[]) {
  const groups: { name: string; dates: string[] }[] = [];
  for (const s of skips) {
    const g = groups.find((x) => x.name === s.name);
    if (g) g.dates.push(s.date);
    else groups.push({ name: s.name, dates: [s.date] });
  }
  return groups;
}

// Order so a continuation (e.g. A1.2) sits directly under its original (A1.1).
function orderByContinuation(courses: Course[]): Course[] {
  const ids = new Set(courses.map((c) => c.id));
  const kids = new Map<string, Course[]>();
  for (const c of courses) {
    if (c.continuationOf && ids.has(c.continuationOf)) {
      const arr = kids.get(c.continuationOf) ?? [];
      arr.push(c);
      kids.set(c.continuationOf, arr);
    }
  }
  const out: Course[] = [];
  const seen = new Set<string>();
  const visit = (c: Course) => {
    if (seen.has(c.id)) return;
    seen.add(c.id);
    out.push(c);
    for (const child of kids.get(c.id) ?? []) visit(child);
  };
  for (const c of courses) if (!c.continuationOf || !ids.has(c.continuationOf)) visit(c);
  for (const c of courses) if (!seen.has(c.id)) { seen.add(c.id); out.push(c); } // stragglers
  return out;
}

export default function CourseListView({ courses, emptyMessage }: { courses: Course[]; emptyMessage?: string }) {
  const { holidays } = useClosures();
  const { locale } = useT();
  const L = LABELS[locale];
  if (courses.length === 0) {
    return (
      <div className="frame p-10 bg-white text-center text-ink-muted">
        {emptyMessage ?? L.empty}
        <div className="mt-4"><Link href={localizePath("/contact", locale)} className="btn btn-ghost">{L.request}</Link></div>
      </div>
    );
  }
  return (
    <div className="grid gap-4">
      {orderByContinuation(courses).map((c) => {
        const hasEarlyBird = typeof c.earlyBirdFeeHKD === "number" && !!c.earlyBirdDueISO;
        const skips = groupSkips(courseSkippedDates(c, holidays));
        return (
          <div key={c.id} className={`frame p-5 md:p-6 bg-white grid gap-4 md:gap-6 items-center ${c.coverImage ? "md:grid-cols-[200px_1fr_auto]" : "md:grid-cols-[1fr_auto]"}`}>
            {c.coverImage && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={c.coverImage} alt="" className="w-full md:w-[200px] aspect-video md:aspect-[4/3] object-cover rounded-xl border border-line self-start md:self-center" loading="lazy" />
            )}
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-azzurro-deep">{typeof c.level === "string" ? c.level : ""}</p>
              <h3 className="mt-1 text-lg md:text-xl font-semibold">{c.title}</h3>
              <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-ink-muted">
                <span className="inline-flex items-center gap-1.5"><Calendar size={13} aria-hidden />{formatDateRange(c.startISO, c.endISO)}</span>
                <span className="inline-flex items-center gap-1.5"><Clock size={13} aria-hidden />{c.dayLabel}</span>
                <span className="inline-flex items-center gap-1.5"><MapPin size={13} aria-hidden />{c.location}</span>
                <span className="inline-flex items-center gap-1.5"><User size={13} aria-hidden />{c.teacher}</span>
                {c.textbook && <span className="inline-flex items-center gap-1.5"><BookOpen size={13} aria-hidden />{c.textbook}</span>}
              </div>
              {skips.length > 0 && (
                <p className="mt-2 flex items-start gap-1.5 text-[12px] text-rosso">
                  <CalendarOff size={13} className="mt-0.5 shrink-0" aria-hidden />
                  <span>
                    <span className="font-medium">{L.noLesson}</span>{" "}
                    {skips.map((g, i) => (
                      <span key={g.name}>
                        {i > 0 && <span className="text-rosso/50"> · </span>}
                        {g.dates.map(dm).join(", ")} <span className="text-rosso/70">({localizeHolidayName(g.name, locale)})</span>
                      </span>
                    ))}
                  </span>
                </p>
              )}
              {c.description && (
                <details className="mt-3 group">
                  <summary className="cursor-pointer list-none text-[13px] font-medium text-azzurro-deep hover:underline">{L.details}</summary>
                  <p className="mt-2 text-[14px] text-ink-muted leading-relaxed whitespace-pre-line">{c.description}</p>
                </details>
              )}
            </div>
            <div className="flex items-center gap-3 md:flex-col md:items-end">
              {hasEarlyBird ? (
                <div className="md:text-right">
                  <span className="text-xl md:text-lg font-heading font-bold text-azzurro-deep">{formatHKD(c.earlyBirdFeeHKD!)}</span>
                  <span className="ml-2 text-sm text-ink-muted line-through">{formatHKD(c.priceHKD)}</span>
                  <p className="text-[11px] text-ink-muted mt-0.5">{L.earlyBird} {formatDMY(c.earlyBirdDueISO!)}</p>
                </div>
              ) : (
                <span className="text-xl md:text-lg font-heading font-bold">{formatHKD(c.priceHKD)}</span>
              )}
              <a {...enrolLinkPropsFor(c)} className="btn btn-primary text-sm h-10 px-5 whitespace-nowrap">{L.enrol}</a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
