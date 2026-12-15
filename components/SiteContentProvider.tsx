"use client";
import { createContext, useContext } from "react";
import type { SiteContent } from "@/lib/site-content-shared";

// Carries the server-rendered site content down to every client component that
// calls useSiteContent(). Because the real content is provided from the server,
// the first paint already shows the real photos — there is no defaults→live
// swap (which was the "sample pictures load first" flash). No client fetch here;
// an admin save refreshes it via revalidatePath("/", "layout").
const SiteContentContext = createContext<SiteContent | null>(null);

export function SiteContentProvider({ initial, children }: { initial: SiteContent; children: React.ReactNode }) {
  return <SiteContentContext.Provider value={initial}>{children}</SiteContentContext.Provider>;
}

export function useSiteContentContext(): SiteContent | null {
  return useContext(SiteContentContext);
}
