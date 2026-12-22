"use server";
// Read/write for the editable Adult Groups page content. Read is open (the
// public page needs it); the save is role-gated to a signed-in owner/manager.

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { siteConfig } from "@/lib/db/schema";
import { requireAdminFresh } from "@/lib/auth-guards";
import { fillZh } from "@/lib/translate-fill";
import { localizeTexts } from "@/lib/translate";
import { defaultAdultGroups, normaliseAdultGroups, type AdultGroupsContent } from "@/lib/adult-groups-content-shared";

const KEY = "adult-groups";

// For 繁中: auto-fill any blank Chinese field from the English. fillZh covers the
// string pairs (grammarZh, labelZh, textZh, whereZh); the per-sub-level `outcomes`
// are ARRAYS, which fillZh doesn't touch, so we fill `outcomesZh` from `outcomes`
// here. Only fills where Chinese is blank — a hand-written zh always wins.
async function fillAdultGroupsZh(content: AdultGroupsContent): Promise<AdultGroupsContent> {
  const out = await fillZh(content, "zh");
  const todo = new Set<string>();
  for (const s of Object.values(out.syllabus)) {
    if (s && (!s.outcomesZh || s.outcomesZh.length === 0) && s.outcomes?.length) {
      for (const o of s.outcomes) if (o.trim()) todo.add(o);
    }
  }
  if (todo.size === 0) return out;
  const uniq = [...todo];
  const translated = await localizeTexts(uniq, "zh");
  const map = new Map<string, string>();
  uniq.forEach((en, i) => map.set(en, translated[i]));
  const syllabus = { ...out.syllabus };
  for (const [k, s] of Object.entries(syllabus)) {
    if (s && (!s.outcomesZh || s.outcomesZh.length === 0) && s.outcomes?.length) {
      syllabus[k] = { ...s, outcomesZh: s.outcomes.map((o) => { const mt = map.get(o); return o.trim() && mt && mt !== o ? mt : o; }) };
    }
  }
  return { ...out, syllabus };
}

export async function getAdultGroupsContent(locale?: string): Promise<AdultGroupsContent> {
  try {
    const [row] = await db.select().from(siteConfig).where(eq(siteConfig.key, KEY));
    const content = row ? normaliseAdultGroups(row.data) : defaultAdultGroups;
    return locale === "zh" ? await fillAdultGroupsZh(content) : content;
  } catch {
    return defaultAdultGroups;
  }
}

export async function saveAdultGroupsContent(input: AdultGroupsContent): Promise<{ ok: boolean; error?: string }> {
  try { await requireAdminFresh(); } catch { return { ok: false, error: "Not authorised" }; }
  const clean = normaliseAdultGroups(input);
  await db
    .insert(siteConfig)
    .values({ key: KEY, data: clean, updatedAt: new Date() })
    .onConflictDoUpdate({ target: siteConfig.key, set: { data: clean, updatedAt: new Date() } });
  revalidatePath("/courses/italian/adult-groups");
  revalidatePath("/zh/courses/italian/adult-groups");
  return { ok: true };
}
