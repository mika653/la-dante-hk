import PageHeader from "@/components/PageHeader";
import LegalDoc from "@/components/LegalDoc";
import { cookieSectionsZh, LEGAL_ZH_NOTICE } from "@/lib/legal-content";

// Chinese translation of /cookie-policy. TODO(before Chinese launch): the
// translation (lib/legal-content.ts cookieSectionsZh) must be reviewed by the
// school; the English version prevails in case of any discrepancy.
export const metadata = { title: "Cookie 政策 — La Dante HK" };

export default function CookiePolicyZh() {
  return (
    <>
      <PageHeader
        eyebrow="法律條款"
        title="Cookie 政策。"
        subtitle="本網站使用的 Cookie 及類似技術，以及你可如何管理它們。"
        crumbs={[{ label: "主頁", href: "/zh" }, { label: "Cookie 政策" }]}
      />
      <LegalDoc sections={cookieSectionsZh} locale="zh" notice={LEGAL_ZH_NOTICE} englishHref="/cookie-policy" />
    </>
  );
}
