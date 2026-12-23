"use client";
import { useEffect } from "react";
import Link from "next/link";
import { Calendar, Clock, MapPin, User, CalendarOff } from "lucide-react";
import { useCourses } from "@/lib/use-courses";
import { useToday } from "@/lib/use-today";
import { upcomingCourses } from "@/lib/course-visibility";
import { useClosures } from "@/lib/use-closures";
import { courseSkippedDates } from "@/lib/course-schedule";
import { localizeHolidayName } from "@/lib/holiday-names-zh";
import { levelOutcomes, type Course } from "@/lib/data";
import { SUB_LEVELS } from "@/lib/adult-groups-syllabus";
import { useAdultGroupsContent } from "@/lib/use-adult-groups-content";
import { formatDateRange, formatHKD, formatDMY } from "@/lib/utils";
import { enrolLinkPropsFor } from "@/lib/enroll";
import { useT, localizePath } from "@/lib/locale";

const LEVEL_ORDER: Array<{ key: string; prefix: string }> = [
  { key: "A1", prefix: "A1" },
  { key: "A2", prefix: "A2" },
  { key: "B1", prefix: "B1" },
  { key: "B2", prefix: "B2" },
  { key: "C1", prefix: "C1" },
  { key: "C2", prefix: "C2" },
];

function cefrMatch(course: Course, prefix: string) {
  if (typeof course.level !== "string") return false;
  return course.level.startsWith(prefix);
}

type LevelInfo = (typeof levelOutcomes)[string];

// UI strings for both locales (this component renders on the en and zh
// adult-groups pages). Course titles, times, venues, teachers and holiday names
// come from the course database and stay as entered by the office.
const COPY = {
  en: {
    journey: "Your journey",
    level: (key: string, info?: LevelInfo) => <>Level {info?.tier} {key} <span className="font-normal text-ink-muted">({info?.stage})</span></>,
    courseCount: (n: number) => `${n} course${n === 1 ? "" : "s"} this term`,
    outcomes: "At the end of the course, you will be able to",
    outcomesAlt: "在完成該課程後，你能夠：",
    grammar: "Grammar:",
    grammarAlt: "文法：",
    noClasses: "No scheduled classes this term.",
    requestOne: "Request one →",
    noLesson: "No lesson",
    waitlist: "Waitlist",
    left: (n: number) => `${n} left`,
    earlyBird: (d: string) => `Early bird until ${d}`,
    joinWaitlist: "Join waitlist",
    enrol: "Enrol",
    cantFind: "Can't find a suitable time?",
    requestNew: "Request a new class →",
  },
  zh: {
    journey: "你的學習旅程",
    level: (key: string, info?: LevelInfo) => <>{info?.labelZh ?? key}</>,
    courseCount: (n: number) => `本學期共 ${n} 個課程`,
    outcomes: "在完成該課程後，你能夠：",
    outcomesAlt: "At the end of the course, you will be able to",
    grammar: "文法：",
    grammarAlt: "Grammar:",
    noClasses: "本學期暫未有已排期的班級。",
    requestOne: "申請開班 →",
    noLesson: "停課",
    waitlist: "已滿額",
    left: (n: number) => `尚餘 ${n} 個名額`,
    earlyBird: (d: string) => `早鳥優惠截至 ${d}`,
    joinWaitlist: "加入輪候名單",
    enrol: "報名",
    cantFind: "找不到合適的上課時間？",
    requestNew: "申請開辦新班 →",
  },
};

// Short Chinese stage names for the journey strip (pairs with levelOutcomes.label).
const LABEL_ZH: Record<string, string> = { A1: "入門級", A2: "初級", B1: "中級", B2: "中高級", C1: "高級", C2: "精通級" };

// DD/MM for the no-lesson dates, grouped by holiday name (mirrors CourseListView).
function dm(iso: string) { const [, m, d] = iso.split("-"); return `${d}/${m}`; }
function groupSkips(skips: { date: string; name: string }[]) {
  const groups: { name: string; dates: string[] }[] = [];
  for (const s of skips) { const g = groups.find((x) => x.name === s.name); if (g) g.dates.push(s.date); else groups.push({ name: s.name, dates: [s.date] }); }
  return groups;
}

export default function LevelAccordions() {
  const { locale } = useT();
  const zh = locale === "zh";
  const t = COPY[locale];
  const today = useToday();
  const all = useCourses();
  // Syllabus text + "show both languages" switch: Admin → Content → Adult courses page.
  const { syllabus, showBilingual } = useAdultGroupsContent();
  const { holidays } = useClosures();
  const adultCourses = upcomingCourses(all, today).filter((c) => c.language === "italian" && c.type === "adult-group");

  // Open the level's accordion and bring it into view. Also used for links that
  // arrive with a hash (e.g. /courses/italian/adult-groups#B1 or the Syllabus button).
  function openLevel(key: string, smooth = true) {
    const el = document.getElementById(key);
    if (!(el instanceof HTMLDetailsElement)) return;
    el.open = true;
    el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    if (window.location.hash !== `#${key}`) history.replaceState(null, "", `#${key}`);
  }
  useEffect(() => {
    const fromHash = () => {
      const key = decodeURIComponent(window.location.hash.slice(1));
      if (LEVEL_ORDER.some((l) => l.key === key)) openLevel(key, false);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  return (
    <>
      {/* CEFR journey strip — six equal columns on one connector line, so the
          circles and labels always line up (per Giulia). Clicking a level opens
          its accordion and scrolls to it. */}
      <section className="bg-white py-10 border-b border-line">
        <div className="container-xl">
          <p className="eyebrow">{t.journey}</p>
          <div className="mt-5 overflow-x-auto no-scrollbar">
            <ol className="relative grid grid-cols-6 min-w-[480px]">
              <span className="absolute top-5 md:top-6 left-[8.333%] right-[8.333%] h-px bg-line" aria-hidden />
              {LEVEL_ORDER.map((l) => (
                <li key={l.key} className="relative flex justify-center">
                  <a href={`#${l.key}`} onClick={(e) => { e.preventDefault(); openLevel(l.key); }} className="group flex flex-col items-center text-center">
                    <span className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-azzurro-deep bg-white text-azzurro-deep font-heading font-bold inline-flex items-center justify-center group-hover:bg-azzurro-deep group-hover:text-cream transition-colors">
                      {l.key}
                    </span>
                    <span className="mt-2 text-xs md:text-sm font-medium text-ink-muted group-hover:text-azzurro-deep leading-tight">
                      {zh ? LABEL_ZH[l.key] : levelOutcomes[l.key]?.label}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Level accordions */}
      <section className="bg-cream py-14 md:py-20">
        <div className="container-xl space-y-6">
          {LEVEL_ORDER.map((l) => {
            const matching = adultCourses.filter((c) => cefrMatch(c, l.prefix));
            const info = levelOutcomes[l.key];
            return (
              <details key={l.key} id={l.key} open={l.key === "A1"} className="frame bg-white overflow-hidden group scroll-mt-28">
                <summary className="list-none cursor-pointer p-6 md:p-8 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 md:gap-6">
                    <span className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-sole text-ink font-heading font-extrabold text-xl inline-flex items-center justify-center shrink-0">{l.key}</span>
                    <div>
                      <h2 className="text-xl md:text-2xl font-semibold">
                        {t.level(l.key, info)}
                      </h2>
                      {showBilingual && <p className="text-[13px] text-ink-muted">{zh ? `Level ${info?.tier} ${l.key} (${info?.stage})` : info?.labelZh}</p>}
                      <p className="mt-1 text-sm text-ink-muted">{t.courseCount(matching.length)}</p>
                    </div>
                  </div>
                  <span className="w-10 h-10 rounded-full border border-line inline-flex items-center justify-center text-ink-muted shrink-0">
                    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="transition-transform group-open:rotate-45">
                      <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>

                <div className="border-t border-line px-6 md:px-8 py-6 md:py-8 space-y-8">
                  {SUB_LEVELS[l.key]?.map((subKey) => {
                    const sub = syllabus[subKey];
                    if (!sub) return null;
                    const subMatching = adultCourses.filter((c) => c.level === subKey);
                    return (
                      <div key={subKey} className="pt-6 first:pt-0 border-t border-line first:border-t-0 grid md:grid-cols-[1fr_300px] gap-6">
                        <div>
                          <h3 className="font-heading text-lg font-bold">{subKey}</h3>

                          <p className="mt-3 eyebrow">{t.outcomes}</p>
                          <ul className="mt-2 space-y-1">
                            {(zh && sub.outcomesZh.length ? sub.outcomesZh : sub.outcomes).map((o) => (
                              <li key={o} className="flex gap-2 text-[15px]">
                                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-azzurro shrink-0" aria-hidden />{o}
                              </li>
                            ))}
                          </ul>

                          {showBilingual && (zh ? sub.outcomes : sub.outcomesZh).length > 0 && (
                            <>
                              <p className="mt-3 text-[13px] text-ink-muted">{t.outcomesAlt}</p>
                              <ul className="mt-1 space-y-1">
                                {(zh ? sub.outcomes : sub.outcomesZh).map((o) => (
                                  <li key={o} className="flex gap-2 text-[13px] text-ink-muted">
                                    <span className="mt-1.5 w-1 h-1 rounded-full bg-ink-soft shrink-0" aria-hidden />{o}
                                  </li>
                                ))}
                              </ul>
                            </>
                          )}

                          {(zh ? sub.grammarZh || sub.grammar : sub.grammar) && (
                            <p className="mt-4 text-[13px] text-ink-muted"><span className="font-medium text-ink">{t.grammar}</span>{zh ? "" : " "}{zh ? sub.grammarZh || sub.grammar : sub.grammar}</p>
                          )}
                          {showBilingual && (zh ? sub.grammar : sub.grammarZh) && (
                            <p className="text-[13px] text-ink-muted mt-1">{t.grammarAlt}{zh ? " " : ""}{zh ? sub.grammar : sub.grammarZh}</p>
                          )}
                        </div>

                        <div className="space-y-3">
                          {subMatching.length === 0 ? (
                            <div className="p-4 rounded-2xl bg-cream-2 border border-line text-[13px] text-ink-muted">
                              {t.noClasses} <Link href={localizePath("/contact", locale)} className="text-azzurro-deep underline">{t.requestOne}</Link>
                            </div>
                          ) : subMatching.map((c) => {
                            const skips = groupSkips(courseSkippedDates(c, holidays));
                            const hasEarlyBird = typeof c.earlyBirdFeeHKD === "number" && !!c.earlyBirdDueISO;
                            return (
                            <div key={c.id} className="p-4 rounded-2xl border border-line bg-cream-2/50">
                              <p className="text-[11px] font-mono uppercase tracking-widest text-azzurro-deep">
                                {c.level}{c.courseCode ? <span className="text-ink-muted"> · {c.courseCode}</span> : null}
                              </p>
                              <h4 className="mt-1 font-semibold text-[15px]">{c.title}</h4>
                              <div className="mt-2 space-y-1 text-[13px] text-ink-muted">
                                <div className="flex items-center gap-1.5"><Calendar size={13} aria-hidden />{formatDateRange(c.startISO, c.endISO)}</div>
                                <div className="flex items-center gap-1.5"><Clock size={13} aria-hidden />{c.dayLabel}</div>
                                <div className="flex items-center gap-1.5"><MapPin size={13} aria-hidden />{c.location}</div>
                                <div className="flex items-center gap-1.5"><User size={13} aria-hidden />{c.teacher}</div>
                              </div>
                              {skips.length > 0 && (
                                <p className="mt-2 flex items-start gap-1.5 text-[12px] text-rosso">
                                  <CalendarOff size={13} className="mt-0.5 shrink-0" aria-hidden />
                                  <span><span className="font-medium">{t.noLesson}</span>{" "}{skips.map((g, i) => (<span key={g.name}>{i > 0 && <span className="text-rosso/50"> · </span>}{g.dates.map(dm).join(", ")} <span className="text-rosso/70">({localizeHolidayName(g.name, locale)})</span></span>))}</span>
                                </p>
                              )}
                              <div className="mt-3 flex items-center justify-between gap-3">
                                {hasEarlyBird ? (
                                  <span className="min-w-0">
                                    <span className="text-lg font-heading font-bold text-azzurro-deep">{formatHKD(c.earlyBirdFeeHKD!)}</span>
                                    <span className="ml-1.5 text-xs text-ink-muted line-through">{formatHKD(c.priceHKD)}</span>
                                  </span>
                                ) : (
                                  <span className="text-lg font-heading font-bold">{formatHKD(c.priceHKD)}</span>
                                )}
                                <span className={`shrink-0 text-xs px-2.5 py-1 rounded-full ${c.enrolled >= c.seats ? "bg-rosso/10 text-rosso" : "bg-azzurro/10 text-azzurro-deep"}`}>
                                  {c.enrolled >= c.seats ? t.waitlist : t.left(c.seats - c.enrolled)}
                                </span>
                              </div>
                              {hasEarlyBird && (
                                <p className="mt-1 text-[11px] text-ink-muted">{t.earlyBird(formatDMY(c.earlyBirdDueISO!))}</p>
                              )}
                              {c.enrolled >= c.seats ? (
                                <Link href="#enquire" className="btn btn-ghost text-sm h-10 px-5 w-full mt-3">{t.joinWaitlist}</Link>
                              ) : (
                                <a {...enrolLinkPropsFor(c)} className="btn btn-primary text-sm h-10 px-5 w-full mt-3">{t.enrol}</a>
                              )}
                            </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}

                  <div className="pt-2 text-sm text-ink-muted">
                    {t.cantFind} <Link href={localizePath("/contact", locale)} className="text-azzurro-deep underline">{t.requestNew}</Link>
                  </div>
                </div>
              </details>
            );
          })}
        </div>
      </section>
    </>
  );
}
