import Link from "next/link";
import { Languages } from "lucide-react";
import type { LegalSection } from "@/lib/legal-content";
import type { Locale } from "@/lib/locale";

// Renders a legal document (privacy / cookie policy) from structured data.
// Known cross-references (see withLinks) become live links in either language.
// `notice` (zh pages) shows the "translation for reference only" caveat on top,
// with a link to the English original at `englishHref`.
export default function LegalDoc({
  sections,
  locale = "en",
  notice,
  englishHref,
}: {
  sections: LegalSection[];
  locale?: Locale;
  notice?: string;
  englishHref?: string;
}) {
  return (
    <section className="bg-cream py-14 md:py-20">
      <div className="container-xl max-w-3xl">
        {notice && <LegalTranslationNotice text={notice} englishHref={englishHref} />}
        <div className="frame bg-white p-7 md:p-10 space-y-8">
          {sections.map((s, i) => (
            <div key={i} className="space-y-3">
              {s.heading && <h2 className="text-xl md:text-2xl font-heading font-bold">{s.heading}</h2>}
              {s.blocks.map((b, j) =>
                "list" in b ? (
                  <ul key={j} className="list-disc pl-5 space-y-1.5 text-[15px] text-ink-muted marker:text-azzurro-deep">
                    {b.list.map((li, k) => <li key={k}>{withLinks(li, locale)}</li>)}
                  </ul>
                ) : (
                  <p key={j} className="text-[15px] leading-relaxed text-ink-muted">{withLinks(b.p, locale)}</p>
                ),
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// "This Chinese translation is for reference only; the English version prevails."
// Shown above the zh legal documents (and the zh terms page).
export function LegalTranslationNotice({ text, englishHref }: { text: string; englishHref?: string }) {
  return (
    <div className="mb-5 flex items-start gap-3 rounded-2xl border border-azzurro-deep/20 bg-azzurro-soft px-5 py-4 text-[14px] leading-relaxed text-ink">
      <Languages size={18} className="mt-0.5 shrink-0 text-azzurro-deep" aria-hidden />
      <p>
        {text}
        {englishHref && (
          <>
            {" "}
            <Link href={englishHref} className="text-azzurro-deep underline underline-offset-2 whitespace-nowrap">
              查看英文版本 (English)
            </Link>
          </>
        )}
      </p>
    </div>
  );
}

// Turn known cross-references and the contact email into real links, keeping the
// legal wording intact.
function withLinks(text: string, locale: Locale = "en"): React.ReactNode {
  const parts: React.ReactNode[] = [];
  const cls = "text-azzurro-deep underline underline-offset-2";
  const rules: { re: RegExp; render: (m: string, key: string) => React.ReactNode }[] = locale === "zh" ? [
    { re: /《Cookie 政策》/g, render: (m, key) => <Link key={key} href="/zh/cookie-policy" className={cls}>{m}</Link> },
    { re: /《私隱政策》/g, render: (m, key) => <Link key={key} href="/zh/privacy" className={cls}>{m}</Link> },
  ] : [
    { re: /Cookie Policy/g, render: (m, key) => <Link key={key} href="/cookie-policy" className={cls}>{m}</Link> },
    { re: /Privacy Policy/g, render: (m, key) => <Link key={key} href="/privacy" className={cls}>{m}</Link> },
  ];
  rules.push(
    { re: /dantealighieri@ladante\.cc/g, render: (m, key) => <a key={key} href={`mailto:${m}`} className={cls}>{m}</a> },
  );
  // Tokenise: find the earliest match across all rules, repeatedly.
  let rest = text;
  let guard = 0;
  while (rest && guard++ < 100) {
    let best: { idx: number; len: number; node: React.ReactNode } | null = null;
    for (const { re, render } of rules) {
      re.lastIndex = 0;
      const m = re.exec(rest);
      if (m && (best === null || m.index < best.idx)) {
        best = { idx: m.index, len: m[0].length, node: render(m[0], `${guard}-${m.index}`) };
      }
    }
    if (!best) { parts.push(rest); break; }
    if (best.idx > 0) parts.push(rest.slice(0, best.idx));
    parts.push(best.node);
    rest = rest.slice(best.idx + best.len);
  }
  return parts;
}
