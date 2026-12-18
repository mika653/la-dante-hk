import { NextResponse } from "next/server";
import { eq, desc } from "drizzle-orm";
import { db } from "@/lib/db";
import { reviews } from "@/lib/db/schema";
import { localizeTexts } from "@/lib/translate";
import { REVIEW_ZH_FIELDS, type ReviewZh } from "@/lib/reviews-shared";

export const revalidate = 3600;

// Machine-translate each review's quote + level into 繁中 for the /zh pages and
// attach it as `zh` in the one shared feed (the English pages ignore it). Names
// and years are left as-is; a clean no-op when the API key is absent.
type RvItem = { quote: string; level: string; zh?: ReviewZh };
async function fillReviewsZh(items: RvItem[]): Promise<void> {
  const todo = new Set<string>();
  for (const r of items) for (const f of REVIEW_ZH_FIELDS) { const en = r[f]?.trim(); if (en && !r.zh?.[f]?.trim()) todo.add(en); }
  if (todo.size === 0) return;
  const uniq = [...todo];
  const translated = await localizeTexts(uniq, "zh");
  const map = new Map<string, string>();
  uniq.forEach((en, i) => map.set(en, translated[i]));
  for (const r of items) {
    const zh: ReviewZh = { ...(r.zh ?? {}) };
    let touched = false;
    for (const f of REVIEW_ZH_FIELDS) {
      const en = r[f]?.trim();
      const mt = en ? map.get(en) : undefined;
      if (en && !zh[f]?.trim() && mt && mt !== en) { zh[f] = mt; touched = true; }
    }
    if (touched) r.zh = zh;
  }
}

export async function GET() {
  try {
    const rows = await db.select().from(reviews).where(eq(reviews.published, true)).orderBy(desc(reviews.year));
    const items = rows.map((r) => ({ id: r.id, quote: r.quote, name: r.name, level: r.level, year: r.year, published: r.published }));
    await fillReviewsZh(items);
    return NextResponse.json({ reviews: items });
  } catch {
    return NextResponse.json({ reviews: null, error: "unavailable" }, { status: 503 });
  }
}
