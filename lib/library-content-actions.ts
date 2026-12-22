"use server";
// Read/write for the editable Library page content. Read is open (the public page
// needs it); the save is role-gated to a signed-in owner/manager.

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { siteConfig } from "@/lib/db/schema";
import { requireAdminFresh } from "@/lib/auth-guards";
import { defaultLibraryContent, normaliseLibraryContent, type LibraryContent } from "@/lib/library-content-shared";

const KEY = "library-content";

export async function getLibraryContent(): Promise<LibraryContent> {
  try {
    const [row] = await db.select().from(siteConfig).where(eq(siteConfig.key, KEY));
    return row ? normaliseLibraryContent(row.data) : defaultLibraryContent;
  } catch {
    return defaultLibraryContent;
  }
}

export async function saveLibraryContent(input: LibraryContent): Promise<{ ok: boolean; error?: string }> {
  try { await requireAdminFresh(); } catch { return { ok: false, error: "Not authorised" }; }
  const clean = normaliseLibraryContent(input);
  await db
    .insert(siteConfig)
    .values({ key: KEY, data: clean, updatedAt: new Date() })
    .onConflictDoUpdate({ target: siteConfig.key, set: { data: clean, updatedAt: new Date() } });
  revalidatePath("/culture/library");
  revalidatePath("/zh/culture/library");
  return { ok: true };
}
