import type { Metadata } from "next";
import type {
  BreadcrumbList,
  FAQPage,
  Offer,
  Organization,
  VideoObject,
  WebApplication,
  WebSite,
  WithContext,
} from "schema-dts";

import { features } from "@/content/features";
import { educationTiers } from "@/content/plans";
import { site } from "@/lib/site";

export const SITE_URL = site.url.replace(/\/$/, "");

export const absoluteUrl = (path = "/") => new URL(path, SITE_URL).toString();

/** Per-page metadata: canonical, Open Graph and Twitter card in one place. */
export function pageMetadata({
  path,
  title,
  description,
  image,
  type = "website",
}: {
  path: string;
  title: string;
  description: string;
  /** Absolute or root-relative image; defaults to the campaign OG image. */
  image?: { url: string; width: number; height: number; alt?: string };
  type?: "website" | "article" | "video.other";
}): Metadata {
  const og = image ?? {
    url: "/og/sayos-og.jpg",
    width: 1200,
    height: 630,
    alt: site.fullName,
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: type === "video.other" ? "video.other" : type,
      locale: "tr_TR",
      siteName: site.fullName,
      images: [{ ...og, alt: og.alt ?? title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [og.url],
    },
  };
}

/** Eğitim's share card (src/app/paylasim/egitim), for every page that wears its aubergine. */
export const egitimOg = { url: "/paylasim/egitim", width: 1200, height: 630, alt: "Sayos Eğitim" };

const orgId = `${SITE_URL}/#organization`;

export function organizationLd(): WithContext<Organization> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId,
    name: site.company,
    url: site.companyUrl,
    email: site.email,
    logo: absoluteUrl("/icon-512.png"),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: site.email,
      availableLanguage: "tr",
      areaServed: "TR",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressCountry: "TR",
    },
  };
}

export function websiteLd(): WithContext<WebSite> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: site.fullName,
    url: SITE_URL,
    inLanguage: "tr-TR",
    publisher: { "@id": orgId },
  };
}

export function softwareLd(): WithContext<WebApplication> {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${SITE_URL}/#software`,
    name: site.fullName,
    alternateName: "Sayos",
    url: SITE_URL,
    description: site.description,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Ofis yönetim yazılımı",
    operatingSystem: "Web",
    browserRequirements:
      "Güncel bir tarayıcı (Chrome, Safari, Edge ya da Firefox); telefonda ana ekrana eklenebilir.",
    inLanguage: "tr-TR",
    image: absoluteUrl("/og/sayos-og.jpg"),
    screenshot: ["home", "cari", "mail", "project"].map((n) =>
      absoluteUrl(`/screens/${n}.webp`),
    ),
    featureList: features.map((f) => f.name),
    // The Ücretsiz package and the Eğitim tiers carry a list price; the paid office packages are quoted, so they carry none.
    offers: [
      {
        "@type": "Offer",
        name: "Ücretsiz paket",
        price: "0",
        priceCurrency: "TRY",
        url: absoluteUrl("/pricing"),
      },
      ...educationTiers.map(
        (t): Offer => ({
          "@type": "Offer",
          name: `Sayos Eğitim, ${t.students} öğrenciye kadar`,
          price: String(t.price),
          priceCurrency: "TRY",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: String(t.price),
            priceCurrency: "TRY",
            unitText: "yıl",
            referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "ANN" },
            valueAddedTaxIncluded: false,
          },
          url: absoluteUrl("/pricing#egitim"),
        }),
      ),
    ],
    publisher: { "@id": orgId },
  };
}

export function faqLd(items: { q: string; a: string }[]): WithContext<FAQPage> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumbLd(
  items: { name: string; path: string }[],
): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Ana sayfa", path: "/" }, ...items].map(
      (item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        item: absoluteUrl(item.path),
      }),
    ),
  };
}

export function videoLd(v: {
  name: string;
  description: string;
  seconds: number;
  contentUrl: string;
  thumbnailUrl: string;
  pagePath: string;
  transcript?: string;
  /** YYYY-MM-DD; the Kâhya-era media went live 2026-10-20. */
  uploadDate?: string;
  /** Chapters (start second + name) → key moments in search results. */
  chapters?: { t: number; title: string }[];
}): WithContext<VideoObject> {
  const m = Math.floor(v.seconds / 60);
  const s = v.seconds % 60;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.name,
    description: v.description,
    duration: `PT${m ? `${m}M` : ""}${s}S`,
    contentUrl: absoluteUrl(v.contentUrl),
    thumbnailUrl: absoluteUrl(v.thumbnailUrl),
    embedUrl: absoluteUrl(v.pagePath),
    uploadDate: v.uploadDate ?? "2026-10-20",
    inLanguage: "tr-TR",
    publisher: { "@id": orgId },
    ...(v.transcript ? { transcript: v.transcript } : {}),
    ...(v.chapters?.length
      ? {
          hasPart: v.chapters.map((c, i) => ({
            "@type": "Clip" as const,
            name: c.title,
            startOffset: c.t,
            endOffset: v.chapters![i + 1]?.t ?? v.seconds,
            url: `${absoluteUrl(v.pagePath)}?t=${c.t}`,
          })),
        }
      : {}),
  };
}
