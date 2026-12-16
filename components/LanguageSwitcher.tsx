"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getLocaleFromPath } from "@/lib/locale";
import { Languages } from "lucide-react";

// Chinese is turned OFF for the English-only launch (16 Dec 2026): the /zh pages
// are only partly translated (see zh-parity inventory). This hides the 中/EN
// toggle everywhere; /zh URLs are also 307-redirected to English in
// next.config.ts. To re-enable Chinese later, set this back to true (and remove
// the /zh redirects in next.config.ts).
const SHOW_LANGUAGE_SWITCHER = false;

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const pathname = usePathname() || "/";
  const locale = getLocaleFromPath(pathname);
  if (!SHOW_LANGUAGE_SWITCHER) return null;

  // Toggle between the same page in the other language
  const otherHref = locale === "zh"
    ? (pathname === "/zh" ? "/" : pathname.replace(/^\/zh/, "") || "/")
    : (pathname === "/" ? "/zh" : `/zh${pathname}`);
  const otherLabel = locale === "zh" ? "EN" : "中";
  const otherTitle = locale === "zh" ? "Switch to English" : "切換至繁體中文";

  return (
    <Link
      href={otherHref}
      title={otherTitle}
      aria-label={otherTitle}
      className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-line hover:border-ink hover:bg-ink hover:text-cream transition-colors text-[13px] font-medium ${className}`}
    >
      <Languages size={13} aria-hidden />
      <span>{otherLabel}</span>
    </Link>
  );
}
