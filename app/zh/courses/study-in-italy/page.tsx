import PageHeader from "@/components/PageHeader";
import StudyItalyBox from "@/components/StudyItalyBox";
import { getStudyItaly } from "@/lib/study-italy-actions";
import { localizeTexts } from "@/lib/translate";

// Rendered per request so auto-translations + office overrides apply immediately
// (zh is preview-only, so there's no public-traffic cost to this).
export const dynamic = "force-dynamic";

export default async function StudyInItaly() {
  // Same editable panel as the English page (Admin → Content → Study in Italy),
  // auto-translated (cached + overridable).
  const c = await getStudyItaly();
  const src = [c.eyebrow, c.title, c.note, c.ctaLabel, ...c.points.flatMap((p) => [p.title, p.body])];
  const zh = await localizeTexts(src, "zh");
  const content = {
    eyebrow: zh[0], title: zh[1], note: zh[2], ctaLabel: zh[3],
    ctaHref: c.ctaHref.startsWith("/") && !c.ctaHref.startsWith("/zh") ? `/zh${c.ctaHref}` : c.ctaHref,
    points: c.points.map((_, i) => ({ title: zh[4 + i * 2], body: zh[5 + i * 2] })),
  };
  return (
    <>
      <PageHeader
        eyebrow="海外"
        title="留學意大利。"
        subtitle="暑期課程、大學升學準備,以及學生簽證指引。我們與羅馬、米蘭、佛羅倫斯及佩魯賈的院校合作。"
        crumbs={[{ label: "主頁", href: "/zh" }, { label: "課程", href: "/zh/courses" }, { label: "留學意大利" }]}
      />
      <section className="bg-cream py-14">
        <StudyItalyBox c={content} />
      </section>
    </>
  );
}
