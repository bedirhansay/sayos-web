/**
 * Company and product facts the site relies on. Prices are not published: solutions and
 * add-ons are quoted on request (src/content/solutions.ts).
 */
// The web app lives on its own subdomain (app.sayos.com.tr); this site is sayos.com.tr.
export const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://app.sayos.com.tr";

export const site = {
  name: "Sayos",
  fullName: "Sayos",
  tagline: "Ofisinizin bütün parçaları, bir arada.",
  description:
    "Sayos; cari, görev, personel, izin, talep ve onayları tek yerde toplayan web tabanlı ofis yönetim programı. Küçük ve orta ölçekli ofisler için.",
  // The marketing site's own address. Set NEXT_PUBLIC_SITE_URL in each environment.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sayos.com.tr",
  email: "info@sayos.com.tr",
  // WhatsApp Business number, digits only with the country code (905xxxxxxxxx); the chat button shows once it is set.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
  // The contact form posts to the site's own endpoint (src/app/api/contact), which mails support through Resend.
  contactApi: "/api/contact",
  /**
   * The training videos still show the old product name; they stay hidden (no links, no sitemap, the pages 404)
   * until they are re-recorded as Sayos (owner 2026-12-09, trademark notice). Flip to true when the new ones are in.
   */
  trainingVisible: false,
  company: "Sayos",
  companyUrl: "https://sayos.com.tr",
  city: "Bolu",
  app: {
    url: appUrl,
    register: `${appUrl}/register`,
    login: `${appUrl}/login`,
  },
  // The legal texts are published from the admin and shown by the app without a login.
  legal: {
    privacy: `${appUrl}/legal/privacy`,
    kvkk: `${appUrl}/legal/kvkk`,
    terms: `${appUrl}/legal/terms`,
    cookies: `${appUrl}/legal/cookies`,
  },
} as const;
