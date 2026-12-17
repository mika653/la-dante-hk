import PlidaView from "@/app/plida/PlidaView";
import { getPlidaContent } from "@/lib/plida-content";
import { localizeTexts } from "@/lib/translate";

// Rendered per request so auto-translations + office overrides apply immediately
// (zh is preview-only, so there's no public-traffic cost to this).
export const dynamic = "force-dynamic";

// Same sections + live exam calendar as /plida (editable in Admin → Content →
// PLIDA). The page chrome is already in 繁中; the FAQ is editable English content,
// so auto-translate it (cached + overridable) for the Chinese page.
export default async function PLIDA() {
  const content = await getPlidaContent();
  const qa = content.faqs.flatMap((f) => [f.q, f.a]);
  const zh = await localizeTexts(qa, "zh");
  const faqs = content.faqs.map((f, i) => ({ ...f, q: zh[i * 2], a: zh[i * 2 + 1] }));
  return <PlidaView content={{ ...content, faqs }} locale="zh" />;
}
