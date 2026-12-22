import LibraryContent from "../../../culture/library/LibraryContent";
import { getLibraryContent } from "@/lib/library-content-actions";

export const metadata = { title: "意大利圖書館 — La Dante HK" };

// Same sections as the English page — content edited in Admin → Content → Library.
export const revalidate = 3600;

export default async function Library() {
  const content = await getLibraryContent();
  return <LibraryContent copy={content.zh} locale="zh" />;
}
