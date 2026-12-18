import PageHeader from "@/components/PageHeader";
import EnquiryForm from "@/components/EnquiryForm";
import { RichText } from "@/components/RichText";
import { getTeacherTraining } from "@/lib/teacher-training-actions";

// 標題與說明可於 Admin → Content → Teacher training 編輯(與英文頁共用設定)。
export const dynamic = "force-dynamic";

export default async function TeacherTraining() {
  const c = await getTeacherTraining();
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
          {c.headingZh && <h2 className="mt-2 text-2xl md:text-3xl text-balance">{c.headingZh}</h2>}
          {c.descriptionZh && (
            <div className="mt-3 text-[15px] leading-relaxed text-ink-muted"><RichText text={c.descriptionZh} /></div>
          )}
          <div className="mt-8">
            <EnquiryForm type="training" />
          </div>
        </div>
      </section>
    </>
  );
}
