"use client";
// Loads the editable Adult Groups content once per page (shared by the course
// options block and the level accordions). Starts from the built-in defaults so
// the first paint matches what shipped, then swaps in the saved content.
import { useEffect, useState } from "react";
import { getAdultGroupsContent } from "@/lib/adult-groups-content-actions";
import { defaultAdultGroups, type AdultGroupsContent } from "@/lib/adult-groups-content-shared";

let pending: Promise<AdultGroupsContent> | null = null;

export function useAdultGroupsContent(): AdultGroupsContent {
  const [content, setContent] = useState<AdultGroupsContent>(defaultAdultGroups);
  useEffect(() => {
    let alive = true;
    if (!pending) pending = getAdultGroupsContent().finally(() => { setTimeout(() => { pending = null; }, 0); });
    pending.then((c) => { if (alive) setContent(c); }).catch(() => { /* keep defaults */ });
    return () => { alive = false; };
  }, []);
  return content;
}
