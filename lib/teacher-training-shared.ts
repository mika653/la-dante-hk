// Editable body of the Teacher Training page (/courses/teacher-training and the
// Chinese twin) — the heading + description above the enquiry form. Stored in
// site_config (key "teacher-training"). The office edits it in Admin → Content →
// Teacher training, e.g. to announce an upcoming course. Pure / storage-agnostic.

export type TeacherTrainingContent = {
  heading: string;       // EN heading above the form
  headingZh: string;     // 繁中 heading
  description: string;   // EN body — supports **bold**, *italic*, line breaks
  descriptionZh: string; // 繁中 body
};

export const defaultTeacherTraining: TeacherTrainingContent = {
  heading: "Register for our teacher training.",
  headingZh: "報名參加我們的師資培訓。",
  description: "Leave your details below and the office will be in touch with the course dates and details.",
  descriptionZh: "請在下方留下你的資料，辦公室會與你聯絡，告知課程日期及詳情。",
};

export function normaliseTeacherTraining(parsed: unknown): TeacherTrainingContent {
  const p = (parsed ?? {}) as Partial<TeacherTrainingContent>;
  const str = (v: unknown, max: number) => String(v ?? "").slice(0, max);
  return {
    heading: p.heading !== undefined ? str(p.heading, 200) : defaultTeacherTraining.heading,
    headingZh: p.headingZh !== undefined ? str(p.headingZh, 200) : defaultTeacherTraining.headingZh,
    description: p.description !== undefined ? str(p.description, 3000) : defaultTeacherTraining.description,
    descriptionZh: p.descriptionZh !== undefined ? str(p.descriptionZh, 3000) : defaultTeacherTraining.descriptionZh,
  };
}
