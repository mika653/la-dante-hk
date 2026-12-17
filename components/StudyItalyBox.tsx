import Link from "next/link";
import { Check } from "lucide-react";
import { RichText } from "@/components/RichText";
import type { StudyItalyContent } from "@/lib/study-italy-shared";

// The editable panel on the Study in Italy page (EN + 中文). Content comes from
// Admin → Content → Study in Italy.
export default function StudyItalyBox({ c }: { c: StudyItalyContent }) {
  return (
    <div className="container-xl frame p-8 md:p-10 bg-white max-w-2xl mx-auto">
      <div className="text-center">
        {c.eyebrow && <p className="eyebrow">{c.eyebrow}</p>}
        {c.title && <h2 className="mt-3 text-2xl">{c.title}</h2>}
      </div>
      {c.points.length > 0 && (
        <ul className="mt-6 space-y-4 text-left">
          {c.points.map((p, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-0.5 w-6 h-6 shrink-0 rounded-full bg-azzurro-soft text-azzurro-deep inline-flex items-center justify-center"><Check size={14} aria-hidden /></span>
              <p className="text-[15px] leading-relaxed">
                {p.title && <strong className="font-semibold">{p.title}{p.body ? ": " : ""}</strong>}
                {p.body && <RichText text={p.body} className="text-ink-muted" />}
              </p>
            </li>
          ))}
        </ul>
      )}
      <div className="text-center">
        {c.note && <p className="mt-6 text-ink-muted">{c.note}</p>}
        <div className="mt-6"><Link href={c.ctaHref} className="btn btn-primary">{c.ctaLabel}</Link></div>
      </div>
    </div>
  );
}
