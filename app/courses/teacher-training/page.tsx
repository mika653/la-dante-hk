import PageHeader from "@/components/PageHeader";
import EnquiryForm from "@/components/EnquiryForm";

export default function TeacherTraining() {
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
          <h2 className="mt-2 text-2xl md:text-3xl text-balance">Register for our teacher&nbsp;training.</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
            Leave your details below and the office will be in touch with the course dates and&nbsp;details.
          </p>
          <div className="mt-8">
            <EnquiryForm type="training" />
          </div>
        </div>
      </section>
    </>
  );
}
