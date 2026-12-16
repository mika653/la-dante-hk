import PageHeader from "@/components/PageHeader";
import { getLevelProgressionImage } from "@/lib/course-defaults-actions";
import LevelProgressionView from "./LevelProgressionView";

export default async function LevelProgressionPage() {
  const customImage = await getLevelProgressionImage();
  return (
    <>
      <PageHeader
        eyebrow="Italian · Level Progression"
        title="Six levels. One journey."
        crumbs={[{ label: "Home", href: "/" }, { label: "Courses", href: "/courses" }, { label: "Italian" }, { label: "Level Progression" }]}
        tone="sole-soft"
      />
      <LevelProgressionView customImage={customImage} />
    </>
  );
}
