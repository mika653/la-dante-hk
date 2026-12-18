"use client";
// Loads the editable Special Offers content once for the public page. Starts
// from the built-in defaults (so the first paint matches what shipped), then
// swaps in the saved content if the office has edited it.
import { useEffect, useState } from "react";
import { useT } from "@/lib/locale";
import { getOffers } from "@/lib/offers-actions";
import { defaultOffers, type OffersContent } from "@/lib/offers-shared";

export function useOffers(): OffersContent {
  const { locale } = useT();
  const [offers, setOffers] = useState<OffersContent>(defaultOffers);
  // On 繁中 the action auto-fills any blank Chinese fields from the English.
  useEffect(() => { getOffers(locale).then(setOffers).catch(() => { /* keep defaults */ }); }, [locale]);
  return offers;
}
