import PageHeader from "@/components/PageHeader";
import EnquiryForm from "@/components/EnquiryForm";

export default function TeacherTraining() {
  return (
    <>
      <PageHeader
        eyebrow="專業進修"
        title="師資培訓。"
        subtitle="為現職及有志投身意大利文對外教學的教師,提供培訓及認證支援。"
        crumbs={[{ label: "主頁", href: "/zh" }, { label: "課程", href: "/zh/courses" }, { label: "師資培訓" }]}
      />

      <section id="enquire" className="bg-cream py-14 md:py-20 scroll-mt-24">
        <div className="container-xl max-w-2xl">
          <p className="eyebrow">報名查詢</p>
          <h2 className="mt-2 text-2xl md:text-3xl text-balance">報名參加我們的師資培訓。</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
            請在下方留下你的資料,辦公室會與你聯絡,告知課程日期及詳情。
          </p>
          <div className="mt-8">
            <EnquiryForm type="training" />
          </div>
        </div>
      </section>
    </>
  );
}
