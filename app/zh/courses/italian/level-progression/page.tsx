import PageHeader from "@/components/PageHeader";
import { getLevelProgressionImage } from "@/lib/course-defaults-actions";
import LevelProgressionView from "@/app/courses/italian/level-progression/LevelProgressionView";

export const metadata = { title: "級別進程 — La Dante HK" };

export default async function LevelProgressionPageZh() {
  const customImage = await getLevelProgressionImage();
  return (
    <>
      <PageHeader
        eyebrow="意大利文 · 級別進程"
        title="六個級別，一段旅程。"
        crumbs={[{ label: "主頁", href: "/zh" }, { label: "課程", href: "/zh/courses" }, { label: "意大利文" }, { label: "級別進程" }]}
        tone="sole-soft"
      />
      <LevelProgressionView locale="zh" customImage={customImage} />
    </>
  );
}
