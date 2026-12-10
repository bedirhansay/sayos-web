import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Next 16 keeps a Turbopack build cache in .next/cache; Coolify's railpack keeps that folder between deploys.
    // On 2026-11-11 a deploy reused a stale stylesheet from it (new markup, old CSS), so production builds compile
    // from scratch. A full build takes a few seconds; the cache bought nothing.
    turbopackFileSystemCacheForBuild: false,
  },
  poweredByHeader: false,
  images: {
    // WebP only: AVIF encoding took seconds per image on first request, and
    // the sources are already WebP.
    formats: ["image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  // `/media/v/<version>/…` is the file itself (src/content/media.ts): the version only changes the URL.
  async rewrites() {
    return [{ source: "/media/v/:v/:path*", destination: "/media/:path*" }];
  },
  // Retired pages, kept alive for old links (308). Ticari paket (Stok + Teklif) ended 2026-12-10 when Teklif joined
  // every paid package; Stok is the add-on left of it.
  async redirects() {
    return [{ source: "/solutions/business-pack", destination: "/solutions/inventory", permanent: true }];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Always re-fetched, so the old app's worker is replaced on the next visit.
      {
        source: "/sw.js",
        headers: [
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
        ],
      },
      {
        // Media is rebuilt by `pnpm media` with the same names; a week keeps
        // re-renders reachable without a cache-busting step.
        source: "/(media|screens|brand)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
      {
        // A versioned media address (src/content/media.ts) never changes content: cache it for good
        // (after the rule above, so this header wins).
        source: "/media/v/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
