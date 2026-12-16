import PageHeader from "@/components/PageHeader";
import SponsorshipSection from "@/app/membership/SponsorshipSection";

export const metadata = { title: "贊助 — La Dante HK" };

export default function Sponsorship() {
  return (
    <>
      <PageHeader
        eyebrow="服務"
        title="成為贊助商。"
        subtitle="讓你的品牌與香港九十年的意大利文化同行 — 設有銀級、金級及鑽石級贊助,另可贊助課室。"
        crumbs={[{ label: "主頁", href: "/zh" }, { label: "服務" }, { label: "贊助" }]}
        tone="azzurro"
      />
      <SponsorshipSection />
    </>
  );
}
