import PlidaView from "@/app/plida/PlidaView";
import { getPlidaContent } from "@/lib/plida-content";

// Same sections + live exam calendar as /plida (editable in Admin → Content →
// PLIDA), with the Chinese copy.
export default async function PLIDA() {
  const content = await getPlidaContent();
  return <PlidaView content={content} locale="zh" />;
}
