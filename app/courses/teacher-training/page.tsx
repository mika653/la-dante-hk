import PageHeader from "@/components/PageHeader";
import EnquiryForm from "@/components/EnquiryForm";
import { RichText } from "@/components/RichText";
import { getTeacherTraining } from "@/lib/teacher-training-actions";

// Heading + description above the form are editable in Admin → Content → Teacher
// training (e.g. to announce an upcoming course). Rendered per-request so edits
// show immediately (low-traffic page, so no caching cost worth keeping).
export const dynamic = "force-dynamic";

export default async function TeacherTraining() {
  const c = await getTeacherTraining();
  return (
    <>
      <PageHeader
        eyebrow="Professional"
        title="Teacher training."
        subtitle="Training and certification support for current and aspiring teachers of Italian as a foreign language."
        crumbs={[{ label: "Home", href: "/" }, { label: "Courses", href: "/courses" }, { label: "Teacher Training" }]}
      />

      <section id="enquire" className="bg-cream py-14 md:py-20 scroll-mt-24">
        <div className="container-xl max-w-2xl">
          <p className="eyebrow">Register your interest · 報名查詢</p>
          {c.heading && <h2 className="mt-2 text-2xl md:text-3xl text-balance">{c.heading}</h2>}
          {c.description && (
            <div className="mt-3 text-[15px] leading-relaxed text-ink-muted"><RichText text={c.description} /></div>
          )}
          <div className="mt-8">
            <EnquiryForm type="training" />
          </div>
        </div>
      </section>
    </>
  );
}
