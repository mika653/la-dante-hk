import "server-only";
import { unstable_cache } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { siteConfig } from "@/lib/db/schema";
import { defaultSiteContent, normaliseSiteContent, type SiteContent } from "@/lib/site-content-shared";

const KEY = "content";

async function readSiteContent(): Promise<SiteContent> {
  try {
    const [row] = await db.select().from(siteConfig).where(eq(siteConfig.key, KEY));
    return row ? normaliseSiteContent(row.data) : defaultSiteContent;
  } catch {
    return defaultSiteContent;
  }
}

// Cached server read of the public site content for the root layout, so the real
// hero / section photos are in the initial HTML — no "sample photos first" flash
// on first paint. A 60s revalidate keeps pages statically renderable; an admin
// save also busts it via revalidatePath("/", "layout") in saveSiteContent.
export const getSiteContentForLayout = unstable_cache(readSiteContent, ["site-content-layout"], {
  revalidate: 60,
});
