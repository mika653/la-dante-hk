"use server";
// PLIDA page content read/write (exam sessions + FAQ). The public read is cached
// (lib/plida-content.ts); these actions give the admin editor a fresh read and a
// role-gated save that busts the cache and re-renders the PLIDA page + homepage.

import { revalidatePath, revalidateTag } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { siteConfig } from "@/lib/db/schema";
import { requireAdminFresh } from "@/lib/auth-guards";
import { normalisePlidaContent, type PlidaContent } from "@/lib/plida-content-shared";
import { readPlidaContent, PLIDA_CONTENT_KEY, PLIDA_CONTENT_TAG } from "@/lib/plida-content";

export async function getPlidaContentForEditor(): Promise<PlidaContent> {
  return readPlidaContent();
}

export async function savePlidaContent(input: PlidaContent): Promise<{ ok: boolean; error?: string }> {
  try { await requireAdminFresh(); } catch { return { ok: false, error: "Not authorised" }; }
  const clean = normalisePlidaContent(input);
  try {
    await db
      .insert(siteConfig)
      .values({ key: PLIDA_CONTENT_KEY, data: clean, updatedAt: new Date() })
      .onConflictDoUpdate({ target: siteConfig.key, set: { data: clean, updatedAt: new Date() } });
  } catch {
    return { ok: false, error: "Couldn't save — please try again." };
  }
  revalidateTag(PLIDA_CONTENT_TAG, { expire: 0 }); // bust the cached read immediately
  revalidatePath("/plida");
  revalidatePath("/");
  return { ok: true };
}
