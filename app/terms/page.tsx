import PageHeader from "@/components/PageHeader";
import TermsBody from "./TermsBody";

export const metadata = { title: "Terms & conditions — La Dante HK" };

export default function Terms() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms & conditions."
        subtitle="The agreement between you and the Dante Alighieri Society of Hong Kong when you enrol, attend, or use this site."
        crumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}
      />
      <TermsBody />
    </>
  );
}
