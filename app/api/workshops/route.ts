import { NextResponse } from "next/server";
import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { workshopsTable } from "@/lib/db/schema";
import { getWorkshopSettings } from "@/lib/workshop-actions";
import { localizeTexts } from "@/lib/translate";
import { WORKSHOP_ZH_FIELDS, type WorkshopZh } from "@/lib/content-i18n";

export const revalidate = 3600;

// Auto-fill any blank 繁中 workshop field by machine-translating the English, so
// the /zh pages show Chinese even for workshops the office hasn't hand-translated.
// Only fills a field with no office-entered zh (manual zh always wins), and never
// writes back the English unchanged — so with no API key this is a clean no-op.
type WsItem = { title: string; description: string; dateLabel?: string; timeLabel?: string; fee?: string; zh?: WorkshopZh };
async function fillWorkshopsZh(items: WsItem[]): Promise<void> {
  const todo = new Set<string>();
  for (const w of items) {
    for (const f of WORKSHOP_ZH_FIELDS) {
      const en = w[f]?.trim();
      if (en && !w.zh?.[f]?.trim()) todo.add(en);
    }
  }
  if (todo.size === 0) return;
  const uniq = [...todo];
  const translated = await localizeTexts(uniq, "zh");
  const map = new Map<string, string>();
  uniq.forEach((en, i) => map.set(en, translated[i]));
  for (const w of items) {
    const zh: WorkshopZh = { ...(w.zh ?? {}) };
    let touched = false;
    for (const f of WORKSHOP_ZH_FIELDS) {
      const en = w[f]?.trim();
      const mt = en ? map.get(en) : undefined;
      if (en && !zh[f]?.trim() && mt && mt !== en) { zh[f] = mt; touched = true; }
    }
    if (touched) w.zh = zh;
  }
}

// Public workshops feed — published only, in admin order, plus the homepage cap.
export async function GET() {
  try {
    const [rows, settings] = await Promise.all([
      db.select().from(workshopsTable).where(eq(workshopsTable.published, true)).orderBy(asc(workshopsTable.sortOrder), asc(workshopsTable.id)),
      getWorkshopSettings(),
    ]);
    const workshops = rows.map((r) => ({
      id: r.id, title: r.title, description: r.description, status: r.status,
      dateLabel: r.dateLabel ?? undefined, interested: r.interested ?? undefined, image: r.image,
      timeLabel: r.timeLabel ?? undefined, fee: r.fee ?? undefined,
      enrollUrl: r.enrollUrl ?? undefined,
      ...(r.zh ? { zh: r.zh as WorkshopZh } : {}),
    }));
    await fillWorkshopsZh(workshops);
    return NextResponse.json({ homeLimit: settings.homeLimit, workshops });
  } catch {
    return NextResponse.json({ workshops: null, error: "unavailable" }, { status: 503 });
  }
}
