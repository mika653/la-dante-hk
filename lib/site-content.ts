"use client";
import { useEffect, useState } from "react";
import { useSiteContentContext } from "@/components/SiteContentProvider";
import {
  defaultSiteContent, normaliseSiteContent,
  type SiteContent, type HeroContent, type CarouselSlide, type SectionPhotos,
  type Sponsors, type SponsorItem, type PageHeaderPhotos,
  type Bilingual, type AnnouncementContent, type PopupContent, type PageTextMap,
} from "@/lib/site-content-shared";

export type { SiteContent, HeroContent, CarouselSlide, SectionPhotos, Sponsors, SponsorItem, PageHeaderPhotos, Bilingual, AnnouncementContent, PopupContent, PageTextMap };
export { defaultHero, defaultCarousel, defaultSiteContent, defaultSectionPhotos, defaultSponsors, CIRCLE_BANNER_PAGES, COLLAGE_BANNER_PAGES, PLAIN_BANNER_PAGES, EDITABLE_TEXT_PAGES, defaultPageHeaderPhoto, defaultAnnouncement, defaultPopup, pickLocale, biEmpty } from "@/lib/site-content-shared";

// Public hook for site content (hero, carousel, section photos, …).
//
// Normally the content is provided by <SiteContentProvider> in the root layout,
// which is server-rendered — so the real photos are in the first paint and there
// is no "sample photos first" flash. If for some reason there is no provider
// (e.g. a component rendered outside the layout), it falls back to fetching
// /api/site-content client-side, starting from defaults.
export function useSiteContent(): SiteContent {
  const provided = useSiteContentContext();
  const [content, setContent] = useState<SiteContent>(provided ?? defaultSiteContent);
  useEffect(() => {
    if (provided) return; // real content already injected from the server — no fetch, no swap
    let alive = true;
    fetch("/api/site-content", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => { if (alive && data?.content) setContent(normaliseSiteContent(data.content)); })
      .catch(() => { /* keep defaults */ });
    return () => { alive = false; };
  }, [provided]);
  return provided ?? content;
}
