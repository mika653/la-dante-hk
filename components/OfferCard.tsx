"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Tag, ChevronDown } from "lucide-react";
import { RichText } from "@/components/RichText";

// One special-offer box. The body collapses to three lines with a Read-more /
// Show-less toggle (shown only when the text actually overflows), so every box
// is the same compact height and "extendable" (per Dante, 09/12). Used by both
// the English list and the 中文 page.
export default function OfferCard({
  icon, tag, title, body, href, cta, locale = "en",
}: {
  icon: React.ReactNode;
  tag?: string;
  title: string;
  body: string;
  href?: string;
  cta?: string;
  locale?: "en" | "zh";
}) {
  const [open, setOpen] = useState(false);
  const [clamped, setClamped] = useState(false);
  const bodyRef = useRef<HTMLParagraphElement>(null);

  // Only offer the toggle when the collapsed body is actually cut off.
  useEffect(() => {
    const el = bodyRef.current;
    if (el) setClamped(el.scrollHeight > el.clientHeight + 2);
  }, [body]);

  const more = locale === "zh" ? "展開更多" : "Read more";
  const less = locale === "zh" ? "收起" : "Show less";

  return (
    <div className="frame bg-white p-7 md:p-8 flex flex-col">
      <div className="flex items-center gap-3">
        <span className="w-12 h-12 rounded-full bg-sole inline-flex items-center justify-center shrink-0">{icon}</span>
        {tag && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paper text-xs font-semibold uppercase tracking-wider text-azzurro-deep">
            <Tag size={11} aria-hidden /> {tag}
          </span>
        )}
      </div>

      <h2 className="mt-5 text-2xl font-heading font-bold">{title}</h2>
      <p ref={bodyRef} className={`mt-2 text-[15px] leading-relaxed text-ink-muted ${open ? "" : "line-clamp-3"}`}>
        <RichText text={body} />
      </p>

      {(clamped || open) && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="mt-2 self-start inline-flex items-center gap-1 text-[13px] font-semibold text-azzurro-deep hover:underline"
        >
          {open ? less : more}
          <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
        </button>
      )}

      <div className="flex-1" />

      {href && cta && (
        <Link href={href} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-azzurro-deep hover:underline">
          {cta} <ArrowRight size={14} aria-hidden />
        </Link>
      )}
    </div>
  );
}
