import { redirect } from "next/navigation";

// 獨立的網上課程頁面已移除(Dante,2026/12/09)。網上課堂與其他小組課程一同列出。
export default function OnlinePage() {
  return redirect("/zh/courses");
}
