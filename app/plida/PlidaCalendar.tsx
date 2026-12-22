"use client";
import { ArrowRight, CalendarClock, Download } from "lucide-react";
import { useToday } from "@/lib/use-today";
import { useT } from "@/lib/locale";
import {
  PLIDA_SESSIONS, PLIDA_LEVELS, PLIDA_FORMS,
  nextPlidaSession, fmtPlidaDate, plidaLastYear, type PlidaSession,
} from "@/lib/plida-sessions";

// UI copy for both site languages (the zh page reuses these same components).
const COPY = {
  en: {
    nextExam: "Next exam date",
    levels: "Levels",
    junior: "Junior (13–18)",
    deadline: "Application deadline",
    closedNote: "Applications for this session have closed",
    tbaTitle: (y: number) => `${y} dates to be announced`,
    tbaBody: (y: number) => `The ${y} PLIDA calendar hasn't been released by headquarters yet. Send us an enquiry below and we'll let you know as soon as it is.`,
    registerNow: "Register now",
    getNotified: "Get notified",
    eyebrow: "Sessions",
    heading: "Session calendar.",
    intro: "Applications must reach our office by the deadline — late applications can't be accepted. Candidates must be members of the Società Dante Alighieri.",
    formAdult: "Application form (18+)",
    formJunior: "Junior form (13–18)",
    examDate: "Exam date",
    status: "Status",
    available: (l: string) => `${l} available`,
    notAvailable: "not available",
    juniorTag: "Junior",
    held: "Held",
    closed: "Closed",
    next: "Next",
    open: "Open",
    applyBy: "Apply by",
    nextYearTitle: (y: number) => `${y} sessions: dates to be announced.`,
    nextYearBody: (y: number) => `The ${y} PLIDA calendar has not been released by headquarters yet — new dates will be published here as soon as they are confirmed.`,
  },
  zh: {
    nextExam: "下一次考試日期",
    levels: "級別",
    junior: "青少年組（13–18 歲）",
    deadline: "報名截止日期",
    closedNote: "此考期報名已截止",
    tbaTitle: (y: number) => `${y} 年考期待公佈`,
    tbaBody: (y: number) => `PLIDA 總部尚未公佈 ${y} 年的考試日程。歡迎在下方提交查詢，日程一經公佈我們便會通知你。`,
    registerNow: "立即報名",
    getNotified: "接收通知",
    eyebrow: "考期",
    heading: "考試日程。",
    intro: "報名表格必須於截止日期前送達本會辦公室 — 逾期報名恕不受理。考生必須為 Società Dante Alighieri 會員。",
    formAdult: "報名表格（18 歲或以上）",
    formJunior: "青少年報名表格（13–18 歲）",
    examDate: "考試日期",
    status: "狀態",
    available: (l: string) => `提供 ${l} 級別`,
    notAvailable: "不提供",
    juniorTag: "青少年",
    held: "已舉行",
    closed: "已截止",
    next: "下一場",
    open: "接受報名",
    applyBy: "報名截止",
    nextYearTitle: (y: number) => `${y} 年考期：日期待公佈。`,
    nextYearBody: (y: number) => `PLIDA 總部尚未公佈 ${y} 年的考試日程 — 新日期一經確認，便會在此公佈。`,
  },
};

// "Next exam date" banner. Computed in the browser from the (editable) calendar,
// so it moves on by itself as sessions pass (no rebuild needed).
export function PlidaNextExam({ sessions = PLIDA_SESSIONS }: { sessions?: PlidaSession[] }) {
  const { locale } = useT();
  const c = COPY[locale];
  const today = useToday();
  const next = today ? nextPlidaSession(today, sessions) : null;
  const nextYear = plidaLastYear(sessions) + 1;

  return (
    <div className="relative overflow-hidden rounded-frame border border-white/10 bg-ink p-6 text-cream shadow-frame md:p-8">
      <div className="absolute -top-20 -right-16 h-52 w-52 rounded-full bg-azzurro/20 blur-[2px]" aria-hidden />
      <div className="relative grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="eyebrow !text-sole inline-flex items-center gap-2">
            <CalendarClock size={14} aria-hidden /> {c.nextExam}
          </p>
          {!today ? (
            <p className="mt-3 font-heading text-3xl font-bold leading-none text-cream md:text-5xl">…</p>
          ) : next ? (
            <>
              <p className="mt-3 text-balance font-heading text-3xl font-bold leading-none text-cream md:text-5xl">
                {fmtPlidaDate(next.session.date, locale, true)}
              </p>
              <p className="mt-3 text-sm text-cream/75">
                {c.levels} <strong className="text-cream">{next.session.levels.join(" · ")}</strong>
                {next.session.junior && <> · <strong className="text-sole">{c.junior}</strong></>}
                <span className="mx-2 text-cream/40" aria-hidden>·</span>
                {next.open
                  ? <>{c.deadline} <strong className="text-cream">{fmtPlidaDate(next.session.deadline, locale)}</strong></>
                  : <>{c.closedNote}</>}
              </p>
            </>
          ) : (
            <>
              <p className="mt-3 text-balance font-heading text-2xl font-bold text-cream md:text-3xl">{c.tbaTitle(nextYear)}</p>
              <p className="mt-2 text-sm text-cream/75 max-w-xl">{c.tbaBody(nextYear)}</p>
            </>
          )}
        </div>
        <a href="#plida-enquiry" className="btn btn-yellow w-full md:mb-1 md:w-auto">
          {next?.open ? c.registerNow : c.getNotified} <ArrowRight size={16} aria-hidden />
        </a>
      </div>
    </div>
  );
}

// Full session calendar: exam date · levels · application deadline, plus the
// downloadable application forms (adult + junior).
export function PlidaSessionCalendar({ sessions = PLIDA_SESSIONS, forms }: { sessions?: PlidaSession[]; forms?: { adult: string; junior: string } }) {
  const { locale } = useT();
  const c = COPY[locale];
  const today = useToday();
  const next = today ? nextPlidaSession(today, sessions) : null;
  const years = Array.from(new Set(sessions.map((s) => s.date.slice(0, 4)))).sort();
  const nextYear = plidaLastYear(sessions) + 1;
  const adultForm = forms?.adult || PLIDA_FORMS.adult;
  const juniorForm = forms?.junior || PLIDA_FORMS.junior;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow !text-azzurro-deep">{c.eyebrow}</p>
          <h2 className="mt-2 text-balance text-2xl md:text-3xl">{c.heading}</h2>
          <p className="mt-2 text-sm text-ink-muted max-w-xl">{c.intro}</p>
        </div>
        <div className="flex flex-wrap gap-2 sm:justify-end">
          <a href={adultForm} download className="btn btn-blue">
            <Download size={16} aria-hidden /> {c.formAdult}
          </a>
          <a href={juniorForm} download className="btn btn-ghost">
            <Download size={16} aria-hidden /> {c.formJunior}
          </a>
        </div>
      </div>

      {years.map((year) => (
        <div key={year} className="mt-8">
          <h3 className="font-heading font-bold text-xl">{year}</h3>

          {/* Table — tablet and desktop */}
          <div className="mt-3 frame bg-white overflow-x-auto hidden md:block">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-line text-left text-[11px] uppercase tracking-wider text-ink-muted">
                  <th className="px-5 py-3 font-semibold">{c.examDate}</th>
                  {PLIDA_LEVELS.map((l) => <th key={l} className="px-2 py-3 font-semibold text-center">{l}</th>)}
                  <th className="px-5 py-3 font-semibold">{c.deadline}</th>
                  <th className="px-5 py-3 font-semibold text-right"><span className="sr-only">{c.status}</span></th>
                </tr>
              </thead>
              <tbody>
                {sessions.filter((s) => s.date.startsWith(year)).map((s) => {
                  const past = !!today && s.date < today;
                  const closed = !!today && !past && s.deadline < today;
                  const isNext = !!next && next.session.date === s.date;
                  return (
                    <tr key={s.date} className={`border-b border-line last:border-0 ${past ? "text-ink-soft" : ""} ${isNext ? "bg-sole" : ""}`}>
                      <td className="px-5 py-3 font-medium whitespace-nowrap">
                        {fmtPlidaDate(s.date, locale, true)}
                        {s.junior && <span className="ml-2 rounded-full bg-rosso/10 text-rosso px-2 py-0.5 text-[11px] font-semibold">{c.juniorTag}</span>}
                      </td>
                      {PLIDA_LEVELS.map((l) => (
                        <td key={l} className="px-2 py-3 text-center">
                          {s.levels.includes(l)
                            ? <span className={`inline-block w-3 h-3 rounded-full ${past ? "bg-ink-soft" : "bg-azzurro-deep"}`} aria-label={c.available(l)} />
                            : <span className="sr-only">{c.notAvailable}</span>}
                        </td>
                      ))}
                      <td className="px-5 py-3 whitespace-nowrap">{fmtPlidaDate(s.deadline, locale, true)}</td>
                      <td className="px-5 py-3 text-right whitespace-nowrap text-xs font-semibold uppercase tracking-wider">
                        {past ? c.held : closed ? <span className="text-ink-muted">{c.closed}</span> : isNext ? <span>{c.next}</span> : <span className="text-azzurro-deep">{c.open}</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Cards — mobile (no horizontal scroll, per Dante 14/12) */}
          <div className="mt-3 space-y-3 md:hidden">
            {sessions.filter((s) => s.date.startsWith(year)).map((s) => {
              const past = !!today && s.date < today;
              const closed = !!today && !past && s.deadline < today;
              const isNext = !!next && next.session.date === s.date;
              return (
                <div key={s.date} className={`frame bg-white p-4 ${past ? "opacity-70" : ""} ${isNext ? "ring-2 ring-sole" : ""}`}>
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-heading font-bold text-[15px]">
                      {fmtPlidaDate(s.date, locale, true)}
                      {s.junior && <span className="ml-2 rounded-full bg-rosso/10 text-rosso px-2 py-0.5 text-[11px] font-semibold align-middle">{c.juniorTag}</span>}
                    </p>
                    <span className="shrink-0 text-xs font-semibold uppercase tracking-wider">
                      {past ? <span className="text-ink-soft">{c.held}</span> : closed ? <span className="text-ink-muted">{c.closed}</span> : isNext ? <span className="text-ink">{c.next}</span> : <span className="text-azzurro-deep">{c.open}</span>}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {s.levels.map((l) => (
                      <span key={l} className="rounded-full bg-azzurro/15 text-azzurro-deep px-2 py-0.5 text-xs font-semibold">{l}</span>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-ink-muted">{c.applyBy} {fmtPlidaDate(s.deadline, locale, true)}</p>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Next year — not yet released by headquarters */}
      <div className="mt-5 flex items-start gap-3 rounded-frame border border-line bg-paper p-5">
        <CalendarClock size={20} className="mt-0.5 shrink-0 text-azzurro-deep" aria-hidden />
        <p className="text-sm text-ink">
          <strong>{c.nextYearTitle(nextYear)}</strong> {c.nextYearBody(nextYear)}
        </p>
      </div>
    </div>
  );
}
