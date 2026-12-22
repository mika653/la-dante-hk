import type { Course } from "@/lib/data";

// A course is open for enrolment until the day it starts. Once its start date is
// in the past it has begun — we don't let students join mid-course, so it drops
// off the public lists (per Giulia: finished/started courses shouldn't still be
// enrollable). `todayISO` is null during SSR/hydration (useToday) — show all then,
// so nothing flickers before the client knows the date.
export function isUpcoming(c: Course, todayISO: string | null): boolean {
  if (!todayISO || !c.startISO) return true;
  return c.startISO >= todayISO;
}

export function upcomingCourses(courses: Course[], todayISO: string | null): Course[] {
  if (!todayISO) return courses;
  return courses.filter((c) => isUpcoming(c, todayISO));
}
