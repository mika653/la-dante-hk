import PageHeader from "@/components/PageHeader";
import StudyItalyBox from "@/components/StudyItalyBox";
import { getStudyItaly } from "@/lib/study-italy-actions";

export default async function StudyInItaly() {
  // The panel is editable in Admin → Content → Study in Italy (saving revalidates this page).
  const content = await getStudyItaly();
  return (
    <>
      <PageHeader
        eyebrow="Abroad"
        title="Study in Italy."
        subtitle="Summer schools, university prep, and student-visa guidance. We partner with institutions in Rome, Milan, Florence, and Perugia."
        crumbs={[{ label: "Home", href: "/" }, { label: "Courses", href: "/courses" }, { label: "Study in Italy" }]}
      />
      <section className="bg-cream py-14">
        <StudyItalyBox c={content} />
      </section>
    </>
  );
}
