import type { NextConfig } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Portal lessons were single pages until 2026-12-19; now each is a chapter of one episode. The old address opens the
// episode at that chapter (?t= is the chapter start the player seeks to).
const PORTAL_LESSONS: Record<string, [episode: string, chapter: string]> = {
  "parent-first-login": ["parent-portal", "Portala ilk giriş"], "parent-home": ["parent-portal", "Ana sayfa"],
  "parent-messages": ["parent-portal", "Mesajlar"], "parent-memories": ["parent-portal", "Anılar"],
  "parent-homework-and-report-cards": ["parent-portal", "Ödev ve karne"], "parent-events": ["parent-portal", "Etkinlikler"],
  "parent-school-pickup": ["parent-portal", "Okul çıkışı"], "parent-documents": ["parent-portal", "Belgeler"],
  "parent-notifications": ["parent-portal", "Bildirimler"], "parent-daily-reports": ["parent-portal", "Günlük karne"],
  "teacher-first-login": ["teacher-portal", "İlk giriş"], "teacher-today": ["teacher-portal", "Bugün"],
  "teacher-attendance": ["teacher-portal", "Yoklama"], "teacher-homework": ["teacher-portal", "Ödevler"],
  "teacher-sharing-memories": ["teacher-portal", "Anı paylaşma"], "teacher-messages": ["teacher-portal", "Mesajlar"],
  "teacher-student-pickup": ["teacher-portal", "Öğrenci teslim"], "teacher-report-cards": ["teacher-portal", "Karne"],
  "teacher-my-page": ["teacher-portal", "Sayfam"], "teacher-tasks-and-requests": ["teacher-portal", "Görevler ve talepler"],
  "teacher-daily-reports": ["teacher-portal", "Günlük karne"],
};
const portalRedirects = () => {
  const list: { slug: string; lessons: { title: string; t?: number }[] }[] = JSON.parse(
    readFileSync(join(process.cwd(), "src/content/generated/tutorials.json"), "utf8"),
  );
  return Object.entries(PORTAL_LESSONS).map(([old, [episode, chapter]]) => {
    const t = list.find((x) => x.slug === episode)?.lessons.find((l) => l.title === chapter)?.t;
    return {
      source: `/training/${old}`,
      destination: `/training/${episode}${t ? `?t=${Math.floor(t)}` : ""}`,
      statusCode: 301 as const,
    };
  });
};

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
    // Not the training videos (/media/egitim): they are off the public site (owner 2026-12-22, TRAINING_PUBLIC in
    // src/content/tutorials.ts). Reopening the section means dropping this exclusion too.
    return [{ source: "/media/v/:v/:path((?!egitim/).*)", destination: "/media/:path" }];
  },
  // Retired pages, kept alive for old links (308). Ticari paket (Stok + Teklif) ended 2026-12-10 when Teklif joined
  // every paid package; Stok is the add-on left of it.
  async redirects() {
    return [
      { source: "/solutions/business-pack", destination: "/solutions/inventory", permanent: true },
      // Closed modules (Filmler PRD FM-1, 2026-12-22): Satın alma (ST-0) and Satış fırsatları (SA-0).
      { source: "/solutions/purchasing", destination: "/solutions/inventory", permanent: true },
      { source: "/training/purchasing", destination: "/training/stock", permanent: true },
      { source: "/training/sales-opportunities", destination: "/training", permanent: true },
      ...portalRedirects(),
    ];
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
