// Editable content of the Adult Groups page (/courses/italian/adult-groups):
// the "Course options" list + "Where" line, and the per-sub-level syllabus
// (outcomes + grammar, English + 繁中). Stored in site_config (key
// "adult-groups"); defaults are what the page shipped with. Pure / storage-agnostic.
import { SUB_LEVELS, subLevelSyllabus, type SubLevelInfo } from "@/lib/adult-groups-syllabus";

export type CourseOption = { label: string; text: string; labelZh: string; textZh: string };

export type AdultGroupsContent = {
  // While the Chinese site isn't live, each page shows the other language
  // underneath (EN page → small 繁中 lines). Turn off once the Chinese version
  // launches, so each page is single-language.
  showBilingual: boolean;
  options: CourseOption[];
  where: string;
  whereZh: string;
  syllabus: Record<string, SubLevelInfo>;
};

export const ALL_SUB_LEVELS: string[] = Object.values(SUB_LEVELS).flat();

export const defaultAdultGroups: AdultGroupsContent = {
  showBilingual: true,
  options: [
    { label: "Regular course", text: "2 hours class once a week for 15 weeks (30h)", labelZh: "常規課程", textZh: "每星期授課一堂，每堂 2 小時，共 15 星期（30 小時）" },
    { label: "Saturday course", text: "3 hours class once a week for 10 weeks, or 2 hours class once a week for 15 weeks (30h)", labelZh: "星期六課程", textZh: "每星期六授課一堂，每堂 3 小時，共 10 星期（30 小時）" },
    { label: "Intensive course", text: "2 hours, twice a week for 15 lessons (30h)", labelZh: "速成課程", textZh: "每星期授課兩堂，每堂 2 小時，共 15 節課（30 小時）" },
  ],
  where: "In person, with blended mode available upon request. Specific courses may be entirely online. Check our upcoming courses below! 📚",
  whereZh: "以實體授課為主,可按需要提供混合模式。部分課程或會全程網上進行。立即查看下方即將開班的課程！📚",
  syllabus: subLevelSyllabus,
};

const str = (v: unknown, max: number) => String(v ?? "").slice(0, max);
const lines = (v: unknown): string[] =>
  Array.isArray(v) ? v.map((x) => str(x, 400).trim()).filter(Boolean).slice(0, 30) : [];

export function normaliseAdultGroups(parsed: unknown): AdultGroupsContent {
  const p = (parsed ?? {}) as Partial<AdultGroupsContent>;
  const options = Array.isArray(p.options)
    ? p.options
        .map((o): CourseOption => ({
          label: str((o as CourseOption)?.label, 120),
          text: str((o as CourseOption)?.text, 600),
          labelZh: str((o as CourseOption)?.labelZh, 120),
          textZh: str((o as CourseOption)?.textZh, 600),
        }))
        .filter((o) => o.label.trim() || o.text.trim())
        .slice(0, 12)
    : defaultAdultGroups.options;
  const srcSyl = (p.syllabus && typeof p.syllabus === "object" ? p.syllabus : {}) as Record<string, Partial<SubLevelInfo>>;
  const syllabus: Record<string, SubLevelInfo> = {};
  for (const key of ALL_SUB_LEVELS) {
    const s = srcSyl[key];
    const def = defaultAdultGroups.syllabus[key];
    syllabus[key] = s
      ? { outcomes: lines(s.outcomes), outcomesZh: lines(s.outcomesZh), grammar: str(s.grammar, 2000), grammarZh: str(s.grammarZh, 2000) }
      : def;
  }
  return {
    showBilingual: p.showBilingual !== undefined ? !!p.showBilingual : defaultAdultGroups.showBilingual,
    options,
    where: p.where !== undefined ? str(p.where, 1000) : defaultAdultGroups.where,
    whereZh: p.whereZh !== undefined ? str(p.whereZh, 1000) : defaultAdultGroups.whereZh,
    syllabus,
  };
}
