"use client";
// Loads the editable Adult Groups content once per page (shared by the course
// options block and the level accordions). Starts from the built-in defaults so
// the first paint matches what shipped, then swaps in the saved content.
import { useEffect, useState } from "react";
import { useT } from "@/lib/locale";
import { getAdultGroupsContent } from "@/lib/adult-groups-content-actions";
import { defaultAdultGroups, type AdultGroupsContent } from "@/lib/adult-groups-content-shared";

// Dedupe concurrent reads per locale (the en and zh pages want different fills).
const pending: Record<string, Promise<AdultGroupsContent> | null> = {};

export function useAdultGroupsContent(): AdultGroupsContent {
  const { locale } = useT();
  const [content, setContent] = useState<AdultGroupsContent>(defaultAdultGroups);
  useEffect(() => {
    let alive = true;
    if (!pending[locale]) pending[locale] = getAdultGroupsContent(locale).finally(() => { setTimeout(() => { pending[locale] = null; }, 0); });
    pending[locale]!.then((c) => { if (alive) setContent(c); }).catch(() => { /* keep defaults */ });
    return () => { alive = false; };
  }, [locale]);
  return content;
}
