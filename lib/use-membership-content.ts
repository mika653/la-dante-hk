"use client";
// Loads the editable membership/sponsorship copy once for the public components.
// Starts from the built-in defaults (so the first paint matches what shipped),
// then swaps in the saved copy if the office has changed any.
import { useEffect, useState } from "react";
import { useT } from "@/lib/locale";
import { getMembershipContent } from "@/lib/membership-content-actions";
import { defaultMembershipContent, type MembershipContent } from "@/lib/membership-content-shared";

export function useMembershipContent(): MembershipContent {
  const { locale } = useT();
  const [content, setContent] = useState<MembershipContent>(defaultMembershipContent);
  // On 繁中 the action auto-fills any blank Chinese fields from the English.
  useEffect(() => { getMembershipContent(locale).then(setContent).catch(() => { /* keep defaults */ }); }, [locale]);
  return content;
}
