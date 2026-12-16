import PageHeader from "@/components/PageHeader";
import PlacementV2Client from "./PlacementV2Client";

export const metadata = { title: "Placement test — La Dante HK" };

export default function PlacementTestPage() {
  return (
    <>
      <PageHeader
        eyebrow="Free · ~10 minutes · CEFR-aligned"
        title="Find your Italian level."
        subtitle="Answer questions that get progressively harder — the test stops on its own when they're too tough, then recommends the course that fits you."
        crumbs={[{ label: "Home", href: "/" }, { label: "Placement test" }]}
        tone="sole-soft"
      />
      <PlacementV2Client />
    </>
  );
}
