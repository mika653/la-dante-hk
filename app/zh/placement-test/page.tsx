import PageHeader from "@/components/PageHeader";
import PlacementV2Client from "@/app/placement-test/PlacementV2Client";

export const metadata = { title: "分級測試 — La Dante HK" };

// Chinese twin of /placement-test: same test component (it reads the locale from
// the path), Chinese header. The questions themselves stay in Italian.
export default function PlacementTestPageZh() {
  return (
    <>
      <PageHeader
        eyebrow="免費 · 約 10 分鐘 · 對應 CEFR 等級"
        title="找出你的意大利文程度。"
        subtitle="題目會逐步加深——當題目對你來說太難時，測試便會自動結束，並為你推薦最合適的課程。"
        crumbs={[{ label: "主頁", href: "/zh" }, { label: "分級測試" }]}
        tone="sole-soft"
      />
      <PlacementV2Client />
    </>
  );
}
