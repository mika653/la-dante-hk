import PageHeader from "@/components/PageHeader";
import EnquiryForm from "@/components/EnquiryForm";
import SpecialOffersList from "@/app/special-offers/SpecialOffersList";

export const metadata = { title: "優惠 — 香港但丁協會" };

// Same live list as /special-offers (editable in Admin → Content → Special
// offers); each offer shows its 繁中 text where filled in, otherwise the English.
export default function SpecialOffersZh() {
  return (
    <>
      <PageHeader
        eyebrow="優惠"
        title="Offerte speciali."
        subtitle="香港但丁協會現有的課程、會員及文化活動優惠。"
        crumbs={[{ label: "主頁", href: "/zh" }, { label: "優惠" }]}
      />

      <SpecialOffersList />

      <section id="enquire" className="bg-paper py-14 md:py-20 scroll-mt-24">
        <div className="container-xl max-w-2xl">
          <EnquiryForm type="general" />
        </div>
      </section>
    </>
  );
}
