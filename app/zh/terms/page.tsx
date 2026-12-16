import PageHeader from "@/components/PageHeader";
import TermsBody from "@/app/terms/TermsBody";

// Chinese twin of /terms (shared body in app/terms/TermsBody.tsx).
// TODO(before Chinese launch): wording to be reviewed by the school; the
// English version prevails in case of any discrepancy.
export const metadata = { title: "條款及細則 — La Dante HK" };

export default function TermsZh() {
  return (
    <>
      <PageHeader
        eyebrow="法律條款"
        title="條款及細則。"
        subtitle="你在報讀課程、出席活動或使用本網站時，與香港但丁協會之間的協議。"
        crumbs={[{ label: "主頁", href: "/zh" }, { label: "條款及細則" }]}
      />
      <TermsBody locale="zh" />
    </>
  );
}
