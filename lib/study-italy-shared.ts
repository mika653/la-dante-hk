// Editable "Study in Italy" box (the panel on /courses/study-in-italy), stored in
// site_config (key "study-italy"). The office edits it in Admin → Content →
// Study in Italy, e.g. to list the 2027 scholarships. Pure / storage-agnostic.

export type StudyItalyPoint = { title: string; body: string }; // body supports **bold** / *italic*

export type StudyItalyContent = {
  eyebrow: string;
  title: string;            // optional heading; blank hides it
  points: StudyItalyPoint[];
  note: string;             // small line above the button
  ctaLabel: string;
  ctaHref: string;
};

export const defaultStudyItaly: StudyItalyContent = {
  eyebrow: "Coming soon",
  title: "",
  points: [
    { title: "Trusted Partner Network", body: "Hand-picked, accredited Italian language schools across Italy." },
    { title: "Exclusive Discounts & Scholarships", body: "Special tuition reductions and *Borse di studio/Scholarships* reserved strictly for active Dante Alighieri HK students and members." },
    { title: "Seamless Level Continuity", body: "Transition smoothly from your current A1–C2 class in Hong Kong into an immersive program in Italy." },
  ],
  note: "Register your interest and we'll tell you first.",
  ctaLabel: "I'm interested",
  ctaHref: "/contact",
};

export function normaliseStudyItaly(parsed: unknown): StudyItalyContent {
  const p = (parsed ?? {}) as Partial<StudyItalyContent>;
  const str = (v: unknown, max: number) => String(v ?? "").slice(0, max);
  const points = Array.isArray(p.points)
    ? p.points
        .map((pt) => ({ title: str((pt as StudyItalyPoint)?.title, 160), body: str((pt as StudyItalyPoint)?.body, 1200) }))
        .filter((pt) => pt.title.trim() || pt.body.trim())
        .slice(0, 20)
    : defaultStudyItaly.points;
  return {
    eyebrow: p.eyebrow !== undefined ? str(p.eyebrow, 60) : defaultStudyItaly.eyebrow,
    title: p.title !== undefined ? str(p.title, 200) : defaultStudyItaly.title,
    points,
    note: p.note !== undefined ? str(p.note, 400) : defaultStudyItaly.note,
    ctaLabel: str(p.ctaLabel, 60) || defaultStudyItaly.ctaLabel,
    ctaHref: str(p.ctaHref, 300) || defaultStudyItaly.ctaHref,
  };
}
