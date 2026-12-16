import LibraryContent from "./LibraryContent";

export const metadata = { title: "The Italian Library — La Dante HK" };

// Content and layout live in LibraryContent (shared with /zh/culture/library).
export default function Library() {
  return <LibraryContent locale="en" />;
}
