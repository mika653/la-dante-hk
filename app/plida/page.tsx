import PlidaView from "./PlidaView";
import { getPlidaContent } from "@/lib/plida-content";

export default async function PLIDA() {
  // Exam sittings + FAQ are editable in Admin → Content → PLIDA (cached read, so
  // this page stays static); the date-dependent parts render in the browser.
  const content = await getPlidaContent();
  return <PlidaView content={content} locale="en" />;
}
