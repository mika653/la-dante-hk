"use client";
import { useT } from "@/lib/locale";
import { useAdultGroupsContent } from "@/lib/use-adult-groups-content";

// "Adult Courses" eyebrow + "Course options" list + "Where" line, on both the en
// and zh adult-groups pages. Editable in Admin → Content → Adult courses page.
// While "show both languages" is on, each line carries the other language in
// small print underneath.
export function AdultCoursesEyebrow() {
  const { locale } = useT();
  const { showBilingual } = useAdultGroupsContent();
  if (locale === "zh") return <p className="eyebrow">成人班級</p>;
  return <p className="eyebrow">Adult Courses{showBilingual ? " · 成人班級" : ""}</p>;
}

export default function CourseOptions() {
  const { locale } = useT();
  const zh = locale === "zh";
  const c = useAdultGroupsContent();
  return (
    <div>
      <p className="eyebrow">{zh ? "課程選擇" : `Course options${c.showBilingual ? " · 課程選擇" : ""}`}</p>
      <ul className="mt-4 space-y-4 text-[15px] leading-relaxed">
        {c.options.map((o, i) => {
          const main = zh
            ? { label: o.labelZh || o.label, text: o.textZh || o.text, sep: "：" }
            : { label: o.label, text: o.text, sep: ": " };
          const alt = zh ? `${o.label}: ${o.text}` : o.labelZh || o.textZh ? `${o.labelZh}${o.labelZh ? "：" : ""}${o.textZh}` : "";
          return (
            <li key={i}>
              {main.label && <span className="font-medium text-ink">{main.label}{main.sep.trim()}</span>}{main.label && !zh ? " " : ""}{main.text}
              {c.showBilingual && alt && <span className="block text-[13px] text-ink-muted mt-0.5">{alt}</span>}
            </li>
          );
        })}
      </ul>
      {(zh ? c.whereZh || c.where : c.where) && (
        <p className="mt-6 text-[15px] leading-relaxed">
          <span className="font-medium text-ink">{zh ? "上課方式：" : "Where:"}</span>{zh ? "" : " "}{zh ? c.whereZh || c.where : c.where}
        </p>
      )}
    </div>
  );
}
