import PageHeader from "@/components/PageHeader";
import LegalDoc from "@/components/LegalDoc";
import { privacySectionsZh, LEGAL_ZH_NOTICE } from "@/lib/legal-content";

// Chinese translation of /privacy. TODO(before Chinese launch): the translation
// (lib/legal-content.ts privacySectionsZh) must be reviewed by the school; the
// English version prevails in case of any discrepancy.
export const metadata = { title: "私隱政策 — La Dante HK" };

export default function PrivacyZh() {
  return (
    <>
      <PageHeader
        eyebrow="法律條款"
        title="私隱政策。"
        subtitle="香港但丁協會如何根據《個人資料（私隱）條例》收集、使用及保障你的個人資料。"
        crumbs={[{ label: "主頁", href: "/zh" }, { label: "私隱政策" }]}
      />
      <LegalDoc sections={privacySectionsZh} locale="zh" notice={LEGAL_ZH_NOTICE} englishHref="/privacy" />
    </>
  );
}
