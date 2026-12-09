import { redirect } from "next/navigation";

// The standalone Online landing page was removed (per Dante, 09/12/2026).
// Online classes are listed with the rest of the group courses.
export default function OnlinePage() {
  return redirect("/courses");
}
