import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ConditionalNav, ConditionalFooter } from "@/components/ConditionalChrome";
import SiteChrome from "@/components/SiteChrome";
import { SiteContentProvider } from "@/components/SiteContentProvider";
import { getBrandingForMetadata } from "@/lib/branding-read";
import { getSiteContentForLayout } from "@/lib/site-content-ssr";

// Self-hosted (next/font/local) so the build never fetches from Google Fonts —
// this removes the intermittent "Failed to fetch from Google Fonts" build
// failures. League Spartan is a variable font (one file, weights 400–900);
// Poppins ships static, so each weight/style is its own file. Files in app/fonts/
// were downloaded from Google Fonts (both OFL-licensed).
const leagueSpartan = localFont({
  variable: "--font-league-spartan",
  display: "swap",
  src: [{ path: "./fonts/league-spartan.woff2", weight: "400 900", style: "normal" }],
});

const poppins = localFont({
  variable: "--font-poppins",
  display: "swap",
  src: [
    { path: "./fonts/poppins-300-normal.woff2", weight: "300", style: "normal" },
    { path: "./fonts/poppins-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/poppins-300-italic.woff2", weight: "300", style: "italic" },
    { path: "./fonts/poppins-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/poppins-500-italic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/poppins-600-italic.woff2", weight: "600", style: "italic" },
    { path: "./fonts/poppins-700-italic.woff2", weight: "700", style: "italic" },
  ],
});

// Base URL and search indexing are env-driven so staging stays out of Google.
// At go-live on the real domain, set NEXT_PUBLIC_SITE_URL=https://ladante.cc and
// NEXT_PUBLIC_SITE_LIVE=true in Vercel — nothing else needs to change.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://la-dante-hk.vercel.app";
export const SITE_LIVE = process.env.NEXT_PUBLIC_SITE_LIVE === "true";

const SITE_NAME = "Società Dante Alighieri Hong Kong";
const DESCRIPTION =
  "The Dante Alighieri Society of Hong Kong — Italian and Latin language courses, cultural events, PLIDA certification, and membership in the heart of Wanchai since 1934.";
const OG_IMAGE = { url: "/mural.png", width: 2400, height: 1347, alt: "La Dante HK — where Hong Kong meets Italy" };

// Title, brand name, and favicon come from the admin-editable Branding settings
// (cached, so pages stay static). Pages set their own full titles, so this
// default just covers the home page and anything untitled.
export async function generateMetadata(): Promise<Metadata> {
  const branding = await getBrandingForMetadata();
  const title = branding.tagline ? `${branding.siteTitle} — ${branding.tagline}` : branding.siteTitle;
  return {
    title,
    description: DESCRIPTION,
    applicationName: branding.siteTitle,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: "/" },
    // Until the site is flagged live, tell search engines not to index it.
    robots: SITE_LIVE ? undefined : { index: false, follow: false },
    // A custom favicon overrides the bundled app/icon.png / favicon.ico defaults.
    icons: branding.favicon ? { icon: branding.favicon, shortcut: branding.favicon, apple: branding.favicon } : undefined,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description: DESCRIPTION,
      url: SITE_URL,
      locale: "en_HK",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: DESCRIPTION,
      images: [OG_IMAGE.url],
    },
  };
}

// schema.org structured data — one EducationalOrganization / LocalBusiness record.
// Helps Google show the school with its logo, address, hours, and social links
// (a "knowledge panel") rather than just a blue link.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  name: SITE_NAME,
  alternateName: "La Dante HK",
  description: DESCRIPTION,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/mural.png`,
  foundingDate: "1934",
  email: "dantealighieri@ladante.cc",
  telephone: "+852 2832 9799",
  areaServed: "Hong Kong",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Room 702, 7/F, Hong Kong Arts Centre, 2 Harbour Road",
    addressLocality: "Wan Chai",
    addressRegion: "Hong Kong",
    addressCountry: "HK",
  },
  sameAs: ["https://instagram.com/ladantehk"],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "10:30", closes: "19:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "17:00" },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Read the real site content on the server so the first paint already has the
  // real photos (no "sample photos first" flash). Cached + revalidated, so pages
  // stay statically renderable and the database stays asleep on the free tier.
  const siteContent = await getSiteContentForLayout();
  return (
    <html lang="en" className={`${leagueSpartan.variable} ${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SiteContentProvider initial={siteContent}>
          <ConditionalNav />
          <main className="flex-1">{children}</main>
          <ConditionalFooter />
          <SiteChrome />
        </SiteContentProvider>
      </body>
    </html>
  );
}
