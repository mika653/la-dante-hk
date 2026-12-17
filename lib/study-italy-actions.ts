"use server";
// Read/write for the editable Study in Italy box. Read is open (the public page
// needs it); the save is role-gated to a signed-in owner/manager.

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { siteConfig } from "@/lib/db/schema";
import { requireAdminFresh } from "@/lib/auth-guards";
import { defaultStudyItaly, normaliseStudyItaly, type StudyItalyContent } from "@/lib/study-italy-shared";

const KEY = "study-italy";

export async function getStudyItaly(): Promise<StudyItalyContent> {
  try {
    const [row] = await db.select().from(siteConfig).where(eq(siteConfig.key, KEY));
    return row ? normaliseStudyItaly(row.data) : defaultStudyItaly;
  } catch {
    return defaultStudyItaly;
  }
}

export async function saveStudyItaly(input: StudyItalyContent): Promise<{ ok: boolean; error?: string }> {
  try { await requireAdminFresh(); } catch { return { ok: false, error: "Not authorised" }; }
  const clean = normaliseStudyItaly(input);
  await db
    .insert(siteConfig)
    .values({ key: KEY, data: clean, updatedAt: new Date() })
    .onConflictDoUpdate({ target: siteConfig.key, set: { data: clean, updatedAt: new Date() } });
  revalidatePath("/courses/study-in-italy");
  revalidatePath("/zh/courses/study-in-italy");
  return { ok: true };
}
