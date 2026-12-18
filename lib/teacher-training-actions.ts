"use server";
// Read/write for the editable Teacher Training body. Read is open (the public
// pages need it); the save is role-gated to a signed-in owner/manager.

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { siteConfig } from "@/lib/db/schema";
import { requireAdminFresh } from "@/lib/auth-guards";
import { defaultTeacherTraining, normaliseTeacherTraining, type TeacherTrainingContent } from "@/lib/teacher-training-shared";

const KEY = "teacher-training";

export async function getTeacherTraining(): Promise<TeacherTrainingContent> {
  try {
    const [row] = await db.select().from(siteConfig).where(eq(siteConfig.key, KEY));
    return row ? normaliseTeacherTraining(row.data) : defaultTeacherTraining;
  } catch {
    return defaultTeacherTraining;
  }
}

export async function saveTeacherTraining(input: TeacherTrainingContent): Promise<{ ok: boolean; error?: string }> {
  try { await requireAdminFresh(); } catch { return { ok: false, error: "Not authorised" }; }
  const clean = normaliseTeacherTraining(input);
  await db
    .insert(siteConfig)
    .values({ key: KEY, data: clean, updatedAt: new Date() })
    .onConflictDoUpdate({ target: siteConfig.key, set: { data: clean, updatedAt: new Date() } });
  revalidatePath("/courses/teacher-training");
  revalidatePath("/zh/courses/teacher-training");
  return { ok: true };
}
