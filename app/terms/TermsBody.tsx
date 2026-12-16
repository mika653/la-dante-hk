import Link from "next/link";
import { FileText, Shield, Cookie, CloudRain } from "lucide-react";
import { LegalTranslationNotice } from "@/components/LegalDoc";
import { LEGAL_ZH_NOTICE } from "@/lib/legal-content";
import type { Locale } from "@/lib/locale";

// Body of the Terms & conditions page, shared by /terms and /zh/terms so both
// stay in sync. TODO(before Chinese launch): the zh wording must be reviewed by
// the school; the English version prevails in case of any discrepancy.
const COPY = {
  en: {
    heading: "Full terms available on request",
    lead: "Our complete terms and conditions — covering enrolment, fees, cancellations and refunds, membership, and use of our premises and services — are being finalised for publication. In the meantime, the office will provide the current terms on request. Email",
    or: "or call",
    end: ".",
    related: "Related policies",
    policies: [
      { href: "/privacy", icon: Shield, title: "Privacy policy", blurb: "How we collect, use and protect your personal data under the PDPO." },
      { href: "/cookie-policy", icon: Cookie, title: "Cookie policy", blurb: "The cookies we use and how to manage them." },
      { href: "/bad-weather", icon: CloudRain, title: "Bad weather arrangement", blurb: "What happens to classes and exams during a typhoon or rainstorm." },
    ],
  },
  zh: {
    heading: "完整條款可應要求提供",
    lead: "我們完整的條款及細則（涵蓋報名、費用、取消及退款、會籍，以及使用本會場地及服務）正在落實，稍後將會公布。在此期間，辦公室可應要求提供現行條款。請電郵至",
    or: "或致電",
    end: "。",
    related: "相關政策",
    policies: [
      { href: "/privacy", icon: Shield, title: "私隱政策", blurb: "我們如何根據《私隱條例》收集、使用及保障你的個人資料。" },
      { href: "/cookie-policy", icon: Cookie, title: "Cookie 政策", blurb: "我們使用的 Cookie 及管理方法。" },
      { href: "/bad-weather", icon: CloudRain, title: "惡劣天氣安排", blurb: "颱風或暴雨期間課堂及考試的安排。" },
    ],
  },
} as const;

export default function TermsBody({ locale = "en" }: { locale?: Locale }) {
  const c = COPY[locale];
  return (
    <section className="bg-cream py-14 md:py-20">
      <div className="container-xl max-w-3xl space-y-6">
        {locale === "zh" && <LegalTranslationNotice text={LEGAL_ZH_NOTICE} englishHref="/terms" />}
        <div className="frame bg-white p-7 md:p-8">
          <FileText size={22} className="text-azzurro-deep" aria-hidden />
          <h2 className="mt-3 text-xl font-heading font-bold">{c.heading}</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
            {c.lead}{" "}
            <a href="mailto:dantealighieri@ladante.cc" className="text-azzurro-deep underline">dantealighieri@ladante.cc</a>{" "}
            {c.or} <a href="tel:+85228329799" className="text-azzurro-deep underline">+852 2832 9799</a>{c.end}
          </p>
        </div>

        <div>
          <p className="eyebrow">{c.related}</p>
          <div className="mt-3 grid sm:grid-cols-3 gap-3">
            {c.policies.map((p) => (
              <Link key={p.href} href={locale === "zh" ? `/zh${p.href}` : p.href} className="frame bg-white p-5 hover:border-ink-muted transition-colors">
                <p.icon size={18} className="text-azzurro-deep" aria-hidden />
                <h3 className="mt-2 font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{p.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
