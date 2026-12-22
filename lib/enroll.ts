// Where the "Enrol" buttons send people: La Dante's ScuolaSemplice public
// enrolment pages. They open in a new tab so the website stays open behind it.
//
// The office keeps THREE separate enrolment forms (so each list stays short):
//   • Italian  — all Italian adult + special courses (the original/default form)
//   • Latin    — all Latin courses
//   • Kids     — Kids & Teens (playgroup, children, teenagers)
// One place to change these if the office ever gets new ScuolaSemplice links.
export const ENROLL_URLS = {
  italian: "https://ladantehongkong.scuolasemplice.it/selling/public/bVnocBLzi8#/",
  latin: "https://ladantehongkong.scuolasemplice.it/selling/public/yma0gTJTDO#/",
  kids: "https://ladantehongkong.scuolasemplice.it/selling/public/Ec4ifIRiqQ#/",
} as const;

// The default form (Italian adult + special) — used by generic "Enrol" buttons
// that aren't tied to a specific course (nav bar, placement-test result, etc.).
export const ENROLL_URL = ENROLL_URLS.italian;

// Pick the right form for a course. Language wins first, because a Latin course
// can be stored with any `type` (e.g. latin / adult-group) and must still go to
// the Latin form. Then Kids & Teens by type. Everything else → the Italian form.
export function enrolUrlForCourse(course: { type?: string | null; language?: string | null }): string {
  if (course.language === "latin" || course.type === "latin-group") return ENROLL_URLS.latin;
  if (course.type === "kids") return ENROLL_URLS.kids;
  return ENROLL_URLS.italian;
}

// Spread onto a Link/anchor to open an enrolment page in a new tab safely.
function linkProps(href: string) {
  return { href, target: "_blank" as const, rel: "noopener noreferrer" };
}

// Generic (default Italian form) — for buttons with no specific course.
export const enrolLinkProps = linkProps(ENROLL_URL);

// Per-course — routes to the form that matches the course's language/type.
export function enrolLinkPropsFor(course: { type?: string | null; language?: string | null }) {
  return linkProps(enrolUrlForCourse(course));
}
