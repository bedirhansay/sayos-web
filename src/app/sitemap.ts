import type { MetadataRoute } from "next";

import { features } from "@/content/features";
import { guides } from "@/content/guides";
import { sectors } from "@/content/sectors";
import { addons } from "@/content/addons";
import { solutions } from "@/content/solutions";
import { tutorialMedia, tutorials, trainingVisible } from "@/content/tutorials";
import { absoluteUrl } from "@/lib/seo";

// The last meaningful content change (bump it with the next one); a fixed date keeps the build static.
// Guides carry their own date.
const updated = new Date("2026-12-11");

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (
    path: string,
    priority: number,
    extra: Partial<MetadataRoute.Sitemap[number]> = {},
  ) => ({
    url: absoluteUrl(path),
    lastModified: updated,
    priority,
    ...extra,
  });
  return [
    page("/", 1),
    page("/features", 0.9),
    ...features.map((f) =>
      page(`/features/${f.slug}`, 0.8, { images: [absoluteUrl(f.screen.src)] }),
    ),
    page("/solutions", 0.9),
    page("/pricing", 0.8),
    ...solutions.map((s) => page(`/solutions/${s.slug}`, 0.9)),
    ...addons.map((a) => page(`/solutions/${a.slug}`, 0.7)),
    page("/sectors", 0.7),
    ...sectors.map((s) => page(`/sectors/${s.slug}`, 0.7)),
    ...(trainingVisible ? [page("/training", 0.7)] : []),
    ...tutorials.map((t) =>
      page(`/training/${t.slug}`, 0.6, {
        videos: [
          {
            title: `Sayos eğitimi: ${t.title}`,
            thumbnail_loc: absoluteUrl(tutorialMedia(t).poster),
            description: t.lessons.map((l) => l.title).join(", "),
            content_loc: absoluteUrl(tutorialMedia(t).src),
            duration: t.seconds,
          },
        ],
      }),
    ),
    page("/guides", 0.6),
    ...guides.map((g) =>
      page(`/guides/${g.slug}`, 0.6, { lastModified: new Date(g.updated) }),
    ),
    page("/faq", 0.6),
    page("/delete-account", 0.2),
    page("/contact", 0.4),
  ];
}
