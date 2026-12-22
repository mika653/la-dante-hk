import LibraryContent from "./LibraryContent";
import { getLibraryContent } from "@/lib/library-content-actions";

export const metadata = { title: "The Italian Library — La Dante HK" };

// Content is edited in Admin → Content → Library page; saving re-renders both
// language pages. The hourly revalidate is a safety net.
export const revalidate = 3600;

export default async function Library() {
  const content = await getLibraryContent();
  return <LibraryContent copy={content.en} locale="en" />;
}
