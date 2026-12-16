import "server-only";
import { unstable_cache } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { siteConfig } from "@/lib/db/schema";
import { defaultPlidaContent, normalisePlidaContent, type PlidaContent } from "@/lib/plida-content-shared";

export const PLIDA_CONTENT_KEY = "plida-content";
export const PLIDA_CONTENT_TAG = "plida-content";

// Raw read — used fresh by the admin editor. Never throws; degrades to defaults.
export async function readPlidaContent(): Promise<PlidaContent> {
  try {
    const [row] = await db.select().from(siteConfig).where(eq(siteConfig.key, PLIDA_CONTENT_KEY));
    return row ? normalisePlidaContent(row.data) : defaultPlidaContent;
  } catch {
    return defaultPlidaContent;
  }
}

// Cached read — used by the public PLIDA page and the homepage teaser so they stay
// static. Busted immediately on save via revalidateTag(PLIDA_CONTENT_TAG).
export const getPlidaContent = unstable_cache(readPlidaContent, ["plida-content"], {
  revalidate: 60,
  tags: [PLIDA_CONTENT_TAG],
});
