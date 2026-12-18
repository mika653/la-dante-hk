"use server";
// Read/write for the editable Adult Groups page content. Read is open (the
// public page needs it); the save is role-gated to a signed-in owner/manager.

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { siteConfig } from "@/lib/db/schema";
import { requireAdminFresh } from "@/lib/auth-guards";
import { defaultAdultGroups, normaliseAdultGroups, type AdultGroupsContent } from "@/lib/adult-groups-content-shared";

const KEY = "adult-groups";

export async function getAdultGroupsContent(): Promise<AdultGroupsContent> {
  try {
    const [row] = await db.select().from(siteConfig).where(eq(siteConfig.key, KEY));
    return row ? normaliseAdultGroups(row.data) : defaultAdultGroups;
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
