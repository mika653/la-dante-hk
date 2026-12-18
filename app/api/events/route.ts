// Public events feed — published only. The client hook useEvents fetches this.
// Cached and refreshed only on an admin write (revalidatePath), so it stays live
// while keeping the database asleep on the free tier.

import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { events } from "@/lib/db/schema";
import { localizeTexts } from "@/lib/translate";
import { EVENT_ZH_FIELDS, type EventZh } from "@/lib/content-i18n";

export const revalidate = 3600;

// Auto-fill any blank 繁中 event field by machine-translating the English, so the
// /zh pages show Chinese even for events the office hasn't hand-translated. Only
// fills a field with no office-entered zh (manual zh always wins), and never
// writes back the English unchanged — so with no API key this is a clean no-op.
// The zh rides along in the one shared feed; the English pages ignore it.
type FeedItem = { title: string; kind: string; location: string; description?: string; zh?: EventZh };
async function fillEventsZh(items: FeedItem[]): Promise<void> {
  const todo = new Set<string>();
  for (const e of items) {
    for (const f of EVENT_ZH_FIELDS) {
      const en = e[f]?.trim();
      if (en && !e.zh?.[f]?.trim()) todo.add(en);
    }
  }
  if (todo.size === 0) return;
  const uniq = [...todo];
  const translated = await localizeTexts(uniq, "zh");
  const map = new Map<string, string>();
  uniq.forEach((en, i) => map.set(en, translated[i]));
  for (const e of items) {
    const zh: EventZh = { ...(e.zh ?? {}) };
    let touched = false;
    for (const f of EVENT_ZH_FIELDS) {
      const en = e[f]?.trim();
      const mt = en ? map.get(en) : undefined;
      if (en && !zh[f]?.trim() && mt && mt !== en) { zh[f] = mt; touched = true; }
    }
    if (touched) e.zh = zh;
  }
}

export async function GET() {
  try {
    const rows = await db.select().from(events).where(eq(events.published, true)).orderBy(events.date);
    const items = rows.map((r) => ({
      id: r.id, date: r.date, title: r.title, kind: r.kind, location: r.location,
      description: r.description ?? undefined, bookingUrl: r.bookingUrl ?? undefined, image: r.image ?? undefined, published: r.published,
      // Registration form config, so the public sign-up form matches what admin set.
      ...(Array.isArray(r.regFields) && r.regFields.length > 0 ? { regFields: r.regFields } : {}),
      ...(r.regLabels && Object.keys(r.regLabels).length > 0 ? { regLabels: r.regLabels } : {}),
      ...(Array.isArray(r.regSourceOptions) && r.regSourceOptions.length > 0 ? { regSourceOptions: r.regSourceOptions } : {}),
      ...(Array.isArray(r.customQuestions) && r.customQuestions.length > 0 ? { customQuestions: r.customQuestions } : {}),
      ...(r.zh ? { zh: r.zh as EventZh } : {}),
    }));
    await fillEventsZh(items);
    return NextResponse.json({ events: items });
  } catch {
    return NextResponse.json({ events: null, error: "unavailable" }, { status: 503 });
  }
}
