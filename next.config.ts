import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
      // Vercel Blob (Media Library uploads)
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
    ],
  },
  // Chinese turned OFF for the English-only launch (16 Dec 2026): send every /zh
  // URL to its English equivalent so old/indexed links don't land on the
  // partly-translated pages. TEMPORARY (307) so it's trivially reversible — to
  // restore Chinese, delete this redirects() block and re-enable the switcher.
  async redirects() {
    // /zh is redirected to English for the public — UNLESS the reviewer has the
    // `zhpreview` cookie (set by visiting /zh-preview), so the team can review the
    // in-progress Chinese pages privately while they're still switched off.
    const skipForReviewer = [{ type: "cookie" as const, key: "zhpreview" }];
    return [
      { source: "/zh", missing: skipForReviewer, destination: "/", permanent: false },
      { source: "/zh/:path*", missing: skipForReviewer, destination: "/:path*", permanent: false },
    ];
  },
  // nodemailer is a Node-only package (used by the SMTP mailer) — keep it out
  // of the bundle so it runs natively on the server.
  serverExternalPackages: ["nodemailer"],
  experimental: {
    // Media Library uploads go through a Server Action as multipart form data;
    // the default 1 MB cap is too small for photos.
    serverActions: { bodySizeLimit: "10mb" },
  },
};

export default nextConfig;
