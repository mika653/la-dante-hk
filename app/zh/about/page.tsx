import AboutView from "@/app/about/AboutView";
import { getAboutContent } from "@/lib/about-content-actions";
import { fillZh } from "@/lib/translate-fill";

// Content is edited in Admin → Content → About page (繁中 fields); saving
// re-renders this page. The hourly revalidate is a safety net. Any 繁中 field left
// blank is auto-filled from the English (the office can refine it in the editor).
export const revalidate = 3600;

export default async function AboutZh() {
  const content = await fillZh(await getAboutContent(), "zh");
  return <AboutView content={content} locale="zh" />;
}
