// Pure leave helpers — no database, no React, no storage. Safe to import from
// server actions, server components and the client alike.

import type { Role, LeaveType, LeaveStatus } from "@/lib/db/schema";

export const roleLabel: Record<Role, string> = {
  owner: "Owner",
  manager: "Manager",
  teacher: "Teacher",
};

export const statusStyle: Record<LeaveStatus, string> = {
  pending: "bg-sole/40 text-ink",
  approved: "bg-green-100 text-green-800",
  declined: "bg-rosso/10 text-rosso",
  cancelled: "bg-ink/5 text-ink-muted",
};

export function currentYear(): number {
  return new Date().getFullYear();
}

/** Count Mon–Fri days between two ISO dates, inclusive. Weekends don't cost leave. */
export function workingDays(startISO: string, endISO: string): number {
  if (!startISO || !endISO || endISO < startISO) return 0;
  const [ys, ms, ds] = startISO.split("-").map(Number);
  const [ye, me, de] = endISO.split("-").map(Number);
  if (!ys || !ms || !ds || !ye || !me || !de) return 0;
  const cur = new Date(ys, ms - 1, ds);
  const end = new Date(ye, me - 1, de);
  let n = 0;
  while (cur <= end) {
    const d = cur.getDay();
    if (d !== 0) n++; // La Dante works Mon–Sat; only Sunday is a non-working day
    cur.setDate(cur.getDate() + 1);
  }
  return n;
}

export type LeaveLike = {
  userId: string;
  type: LeaveType;
  startDate: string;
  days: number;
  status: LeaveStatus;
};

export type Balance = { entitlement: number; approved: number; pending: number; remaining: number };

/**
 * Leave standing for one person, one type, one year.
 * `remaining` counts only approved days — pending requests are shown separately
 * so nobody's balance silently drops before a manager has decided.
 */
export function balanceFor(
  userId: string,
  type: LeaveType,
  entitlement: number,
  leave: LeaveLike[],
  year = currentYear(),
): Balance {
  const mine = leave.filter(
    (l) => l.userId === userId && l.type === type && Number(l.startDate.slice(0, 4)) === year,
  );
  const approved = mine.filter((l) => l.status === "approved").reduce((s, l) => s + l.days, 0);
  const pending = mine.filter((l) => l.status === "pending").reduce((s, l) => s + l.days, 0);
  return { entitlement, approved, pending, remaining: Math.max(0, entitlement - approved) };
}

/**
 * Days in lieu: the school grants one extra ANNUAL leave day for each public
 * holiday that falls on the person's weekly rest day(s). Rest days are weekday
 * numbers 1=Mon … 6=Sat; Sunday (0) is everyone's day off and never counts.
 * Pass the expanded holiday dates (e.g. [...holidaySet(list)]); only holidays in
 * `year` count, and a multi-day break contributes one per matching day.
 */
export function restDayHolidaysInLieu(holidayDates: Iterable<string>, restDays: number[] | null | undefined, year = currentYear()): number {
  const days = new Set((restDays ?? []).filter((d) => d >= 1 && d <= 6)); // never Sunday
  if (days.size === 0) return 0;
  let n = 0;
  for (const iso of holidayDates) {
    const [y, m, d] = iso.split("-").map(Number);
    if (!y || !m || !d || y !== year) continue;
    if (days.has(new Date(y, m - 1, d).getDay())) n++;
  }
  return n;
}

/** "2026-08-03" → "3/8/2026" (day/month/year, as Hong Kong reads it). */
export function fmtDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y}`;
}

export const ROLES: Role[] = ["teacher", "manager", "owner"];

/**
 * Who may act on whom. The owner is above everyone and may manage anyone,
 * including other owners. A manager runs the back office — they may add and
 * manage teachers and other managers — but only an owner can create, change or
 * remove an OWNER account, so the owner always stays above the managers. The
 * per-action guards in leave-actions still hold (you can't change your own role
 * or deactivate yourself, and the last active owner can't be demoted or removed).
 * Mirrored on the server — never trust this alone.
 */
export function canManageUser(actor: Role, target: Role): boolean {
  if (actor === "owner") return true;
  if (actor === "manager") return target !== "owner";
  return false;
}

/** The roles `actor` is allowed to assign — drives the role dropdowns. */
export function assignableRoles(actor: Role): Role[] {
  return ROLES.filter((r) => canManageUser(actor, r));
}

/** Nobody signs off their own leave except the owner, who has nobody above them. */
export function canDecide(actor: Role, actorId: string, requestUserId: string): boolean {
  if (actor === "owner") return true;
  if (actor === "manager") return actorId !== requestUserId;
  return false;
}
