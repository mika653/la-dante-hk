"use client";
import { usePathname } from "next/navigation";
import { useSiteContent } from "@/lib/site-content";

// The banner heading + subtitle, with the office's per-page text override applied
// when one exists for this path (Admin → Content → Page text); otherwise the
// page's built-in wording. Keyed by the full path, so an English edit never
// changes the Chinese page. Matches the hero's defaults→live swap behaviour.
export default function EditableHeaderText({ title, subtitle }: { title: string; subtitle?: string }) {
  const { pageText } = useSiteContent();
  const path = (usePathname() || "/").replace(/\/+$/, "") || "/";
  const o = pageText[path];
  const t = o?.title?.trim() || title;
  const sub = o?.subtitle?.trim() || subtitle;
  return (
    <>
      <h1 className="mt-3 text-4xl md:text-6xl max-w-3xl text-ink">{t}</h1>
      {sub && <p className="mt-5 max-w-2xl text-lg text-ink/70">{sub}</p>}
    </>
  );
}
