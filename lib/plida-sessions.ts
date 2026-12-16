// Official PLIDA Hong Kong exam calendar — the single source for the PLIDA page
// calendar and the homepage "next exam date". Copied from
// https://ladante.cc/language/plida-exam/plida-application/ (Nov 2026).
// The 2027 calendar has not been released by PLIDA headquarters yet; add the
// 2027 rows here when it is. Everything "next" is computed from today's date.

export type PlidaLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
export type PlidaSession = {
  date: string;        // exam day, ISO yyyy-mm-dd
  deadline: string;    // application deadline, ISO yyyy-mm-dd
  levels: PlidaLevel[];
  junior?: boolean;    // PLIDA Juniores (ages 13–18)
};

export const PLIDA_LEVELS: PlidaLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

export const PLIDA_SESSIONS: PlidaSession[] = [
  { date: "2026-02-11", deadline: "2026-01-28", levels: ["A2", "B1"] },
  { date: "2026-03-18", deadline: "2026-03-04", levels: ["B2", "C1"] },
  { date: "2026-04-15", deadline: "2026-04-01", levels: ["A1"] },
  { date: "2026-05-20", deadline: "2026-05-06", levels: ["A2", "C2"] },
  { date: "2026-06-10", deadline: "2026-05-27", levels: ["B1", "B2", "C1"] },
  { date: "2026-06-20", deadline: "2026-06-06", levels: ["A1", "A2", "B1", "B2"], junior: true },
  { date: "2026-09-09", deadline: "2026-08-26", levels: ["A2", "B1"] },
  { date: "2026-09-30", deadline: "2026-09-16", levels: ["A1"] },
  { date: "2026-10-17", deadline: "2026-10-03", levels: ["A1", "A2", "B1", "B2"], junior: true },
  { date: "2026-11-18", deadline: "2026-11-04", levels: ["A2", "B1"] },
  { date: "2026-11-19", deadline: "2026-11-05", levels: ["B2", "C1", "C2"] },
];

/** Latest year with a published calendar (used for the "next year TBA" note). */
export const PLIDA_LAST_PUBLISHED_YEAR = Math.max(...PLIDA_SESSIONS.map((s) => Number(s.date.slice(0, 4))));

export const PLIDA_FORMS = {
  adult: "/plida/PLIDA-application-form-adult-2026.pdf",
  junior: "/plida/PLIDA-application-form-junior.pdf",
};

/** Sessions on or after `todayISO`, soonest first. Pass the editable sessions
 *  (from Admin → Content → PLIDA) or omit to use the built-in default calendar. */
export function upcomingPlidaSessions(todayISO: string, sessions: PlidaSession[] = PLIDA_SESSIONS): PlidaSession[] {
  return sessions.filter((s) => s.date >= todayISO).sort((a, b) => a.date.localeCompare(b.date));
}

/** The next exam whose application window is still open, else the next exam at all. */
export function nextPlidaSession(todayISO: string, sessions: PlidaSession[] = PLIDA_SESSIONS): { session: PlidaSession; open: boolean } | null {
  const upcoming = upcomingPlidaSessions(todayISO, sessions);
  const open = upcoming.find((s) => s.deadline >= todayISO);
  if (open) return { session: open, open: true };
  return upcoming[0] ? { session: upcoming[0], open: false } : null;
}

/** Latest year present in a (possibly edited) session list. */
export function plidaLastYear(sessions: PlidaSession[] = PLIDA_SESSIONS): number {
  return sessions.length ? Math.max(...sessions.map((s) => Number(s.date.slice(0, 4)))) : new Date().getFullYear();
}


function parts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m, d, dow: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
}
// Dates are shown as DD/MM/YYYY everywhere on the site (per the client), so PLIDA
// uses the same numeric format in both locales. The locale/withDay params are kept
// for call-site compatibility but no longer change the format.
export function fmtPlidaDate(iso: string, _locale: "en" | "zh" = "en", _withDay = false): string {
  const { y, m, d } = parts(iso);
  return `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y}`;
}
