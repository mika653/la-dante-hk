import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import WorkshopsGrid from "@/components/WorkshopsGrid";
import PastEventsSlideshow from "@/components/PastEventsSlideshow";
import EnquiryForm from "@/components/EnquiryForm";
import CultureEventsClient from "../../culture/CultureEventsClient";

export default function Culture() {
  return (
    <>
      <PageHeader
        eyebrow="文化"
        title="活動、工作坊、圖書館。"
        subtitle="課本以外的意大利。電影放映、aperitivi、讀書會與工作坊 — 會員及非會員均歡迎參加。"
        crumbs={[{ label: "主頁", href: "/zh" }, { label: "文化" }]}
      />
      <CultureEventsClient />
      <PastEventsSlideshow />
      <WorkshopsGrid />

      {/* 圖書館簡介 — 連結至圖書館專頁 */}
      <section className="bg-sole py-14 md:py-16">
        <div className="container-xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <p className="eyebrow inline-flex items-center gap-2">
              <BookOpen size={15} /> 圖書館
            </p>
            <h2 className="mt-3 text-2xl md:text-4xl text-balance">
              1,400+ 本藏書、讀書會,以及 Presidio&nbsp;Letterario。
            </h2>
            <p className="mt-3 text-ink/70 max-w-xl">
              借閱意大利文書籍及 DVD、加入 Il Salotto di Dante,並投入我們豐富的文學活動。
            </p>
          </div>
          <Link href="/zh/culture/library" className="btn btn-primary shrink-0">
            探索圖書館 <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* 找不到合適的活動?告訴我們你想參加甚麼。 */}
      <section id="enquire" className="bg-cream py-14 md:py-20 scroll-mt-24">
        <div className="container-xl max-w-2xl">
          <EnquiryForm type="event" />
        </div>
      </section>
    </>
  );
}
