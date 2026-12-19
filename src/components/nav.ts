import { trainingFilms } from "@/content/films";
import { trainingVisible, tutorials } from "@/content/tutorials";
import {
  BookOpen,
  Bot,
  Boxes,
  Briefcase,
  Building2,
  Calculator,
  CalendarClock,
  ChartColumn,
  CheckCheck,
  DraftingCompass,
  Factory,
  FileText,
  FolderKanban,
  GraduationCap,
  HardHat,
  Handshake,
  LayoutGrid,
  ListChecks,
  Mail,
  Play,
  Scale,
  ShieldCheck,
  Truck,
  UsersRound,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { features } from "@/content/features";
import { addonBySlug, addons } from "@/content/addons";
import { guides } from "@/content/guides";
import { addonIcons } from "./addon-icons";
import type { CaseTone } from "./CaseRow";
import { sectors } from "@/content/sectors";
import { extras, solutions } from "@/content/solutions";

export type NavPhone = { src: string; time: string };

export type NavLink = {
  href: string;
  label: string;
  hint?: string;
  icon?: LucideIcon;
  /** Picture tiles only (Çözümler): the tinted stage and the real phone screen rising out of it. */
  tone?: CaseTone;
  phone?: NavPhone;
};

/**
 * One desktop dropdown (owner 2026-12-10: the old text-list panels "ilgi çekici değil"). All three share one frame:
 * the links, an optional featured card on the right and a foot bar with the "Tüm …" link. `tiles` turns the single
 * column into picture tiles (Çözümler); otherwise the columns are icon-chip lists. The phone menu reads `columns` only.
 */
export type MegaMenu = {
  label: string;
  columns: { title: string; items: NavLink[] }[];
  tiles?: boolean;
  /** Small icon grid in the foot bar (Çözümler: the add-ons). */
  extras?: { title: string; text: string; links: NavLink[] };
  /** The right-hand card: one thing worth opening, with its real screen or a figure. */
  feature?: {
    eyebrow: string;
    title: string;
    text: string;
    href: string;
    cta: string;
    phone?: NavPhone;
    icon?: LucideIcon;
    figure?: string;
  };
  foot?: string;
  all: NavLink;
};

export type NavGroup = {
  href: string;
  label: string;
  children?: NavLink[];
  mega?: MegaMenu;
};

const solutionIcons: Record<string, LucideIcon> = {
  "office-management": LayoutGrid,
  crm: Handshake,
  "finance": Wallet,
};

/** Each solution's tile: the same tone and phone screen as its row on /solutions, so the menu previews the page. */
const solutionTiles: Record<string, { tone: CaseTone; hint: string; phone: NavPhone }> = {
  "office-management": {
    tone: "pine",
    hint: "Görev, izin, onay ve takvim.",
    phone: { src: "/media/home/s2-gorev-tel.webp", time: "11.30" },
  },
  crm: {
    tone: "sage",
    hint: "Müşteri kartı, görüşme ve takip günü.",
    phone: { src: "/media/home/s3-gorusme-tel.webp", time: "14.00" },
  },
  finance: {
    tone: "cream",
    hint: "Cari, tahsilat ve taksit planları.",
    phone: { src: "/media/home/s1-cari-tel.webp", time: "17.45" },
  },
};

/** The add-ons that sit on top of any solution (Eğitim is a solution tile of its own). */
const addonLinks: NavLink[] = extras
  .filter((e) => e.href && e.href !== "/solutions/education")
  .map((e) => {
    const slug = e.href!.replace("/solutions/", "") as keyof typeof addonIcons;
    return {
      href: e.href!,
      label: e.soon ? `${e.name} (yakında)` : e.name,
      hint: addons.find((a) => a.slug === slug)?.short,
      icon: addonIcons[slug],
    };
  });

const sectorMeta: Record<string, { icon: LucideIcon; hint: string }> = {
  "consulting-and-agencies": {
    icon: Briefcase,
    hint: "Müşteri işleri, görüşmeler, tahsilat",
  },
  "architecture-and-engineering": {
    icon: DraftingCompass,
    hint: "Uzun projeler, taksitli ödemeler",
  },
  "real-estate": { icon: Building2, hint: "Kira, aidat ve sözleşme vadeleri" },
  "accounting-firms": {
    icon: Calculator,
    hint: "Aylık tekrar eden mükellef işleri",
  },
  "law-firms": {
    icon: Scale,
    hint: "Müvekkil, gizli belge, taksitli ücret",
  },
  "education-and-courses": {
    icon: GraduationCap,
    hint: "Taksitli kayıtlar, eğitmen kadrosu",
  },
  "technical-service": {
    icon: Wrench,
    hint: "İş dağıtımı, parça, servis tahsilatı",
  },
  "construction-and-subcontracting": {
    icon: HardHat,
    hint: "Şantiyeler, taşeron ve tedarikçiler",
  },
  "logistics-and-transport": {
    icon: Truck,
    hint: "Araç, sefer, masraf ve tahsilat",
  },
  "security-and-cleaning": {
    icon: ShieldCheck,
    hint: "Saha personeli, müşteri sözleşmeleri",
  },
  "wholesale-and-distribution": {
    icon: Boxes,
    hint: "Vadeli satış, bayi carisi, depo",
  },
  "manufacturing-workshops": {
    icon: Factory,
    hint: "Teklif, malzeme, sipariş tahsilatı",
  },
};

const sectorGroups: { title: string; slugs: string[] }[] = [
  {
    title: "Büro ve danışmanlık",
    slugs: ["consulting-and-agencies", "architecture-and-engineering", "accounting-firms", "law-firms"],
  },
  {
    title: "Hizmet ve saha",
    slugs: ["technical-service", "security-and-cleaning", "real-estate", "education-and-courses"],
  },
  {
    title: "Ticaret, üretim, şantiye",
    slugs: ["wholesale-and-distribution", "manufacturing-workshops", "construction-and-subcontracting", "logistics-and-transport"],
  },
];

const featureIcons: Record<string, LucideIcon> = {
  "accounts": Wallet,
  "payment-plans": CalendarClock,
  "tasks": ListChecks,
  "projects": FolderKanban,
  "email": Mail,
  "staff-and-leave": UsersRound,
  "requests-and-approvals": CheckCheck,
  "documents-and-contracts": FileText,
  reports: ChartColumn,
  "sayos-ai": Bot,
};

/**
 * Add-ons listed among the features (owner 2026-12-10: "ek hizmetler olarak değil, direkt özellik olarak"); their page
 * is /solutions/<slug>, the hint is a menu-length line.
 */
/** The add-ons listed among the features (their hint and icon come from the add-on content). */
const addonFeatures = new Set<string>([
  "quotes",
  "inventory",
  "purchasing",
  "document-inbox",
  "fleet",
  "education",
  "customer-portal",
  "appointments",
]);

// The same grouping as the app's sidebar (owner 2026-12-14: "sitede de aynı olsun"): daily work and the office,
// money / accounts / staff, then the modules in the app's order — Eğitim · Satış (teklif, randevu, portal) · Stok · Araçlar.
const featureGroups: { title: string; slugs: string[] }[] = [
  {
    title: "İşler ve ofis",
    slugs: ["tasks", "projects", "requests-and-approvals", "documents-and-contracts", "email", "sayos-ai"],
  },
  {
    title: "Cari, finans ve personel",
    slugs: ["accounts", "payment-plans", "reports", "staff-and-leave"],
  },
  {
    title: "Modüller",
    slugs: ["education", "quotes", "appointments", "customer-portal", "inventory", "purchasing", "document-inbox", "fleet"],
  },
];

const sectorLink = (slug: string): NavLink => {
  const s = sectors.find((x) => x.slug === slug)!;
  return {
    href: `/sectors/${s.slug}`,
    label: s.tab,
    hint: sectorMeta[s.slug]?.hint,
    icon: sectorMeta[s.slug]?.icon,
  };
};

const featureLink = (slug: string): NavLink => {
  const addon = addonFeatures.has(slug) ? addonBySlug(slug) : undefined;
  if (addon) return { href: `/solutions/${slug}`, label: addon.name, hint: addon.short, icon: addonIcons[addon.slug] };
  const f = features.find((x) => x.slug === slug)!;
  return {
    href: `/features/${f.slug}`,
    label: f.name,
    hint: f.summary,
    icon: featureIcons[f.slug],
  };
};

export const mainNav: NavGroup[] = [
  {
    href: "/solutions",
    label: "Çözümler",
    children: [
      ...solutions.map((s) => ({
        href: `/solutions/${s.slug}`,
        label: s.name,
        hint: s.summary,
      })),
      { href: "/solutions/education", label: "Eğitim kurumları" },
      { href: "/solutions", label: "Çözümler, ek hizmetler ve hizmetler" },
    ],
    mega: {
      label: "Çözümler",
      tiles: true,
      columns: [
        {
          title: "Çözümler",
          items: [
            ...solutions.map((s) => ({
              href: `/solutions/${s.slug}`,
              label: s.name,
              icon: solutionIcons[s.slug],
              ...solutionTiles[s.slug],
            })),
            {
              href: "/solutions/education",
              label: "Eğitim kurumları",
              hint: "Öğrenci, veli ve öğretmen bir arada.",
              icon: GraduationCap,
              tone: "mist",
              phone: {
                src: "/media/egitim-modul/lila/veli-ana.webp",
                time: "08.15",
              },
            },
          ],
        },
      ],
      extras: {
        title: "Ek hizmetler",
        text: "Her çözümün üzerine, ihtiyaç olunca açılır.",
        links: addonLinks,
      },
      all: { href: "/solutions", label: "Tüm çözümler ve hizmetler" },
    },
  },
  {
    href: "/sectors",
    label: "Sektörler",
    children: sectors.map((s) => ({
      href: `/sectors/${s.slug}`,
      label: s.name,
    })),
    mega: {
      label: "Sektörler",
      columns: sectorGroups.map((g) => ({
        title: g.title,
        items: g.slugs.map(sectorLink),
      })),
      feature: {
        eyebrow: "Öne çıkan sektör",
        title: "Eğitim ve kurs",
        text: "Taksitli kayıt, telefondan yoklama ve veli portalı tek uygulamada.",
        href: "/sectors/education-and-courses",
        cta: "Sektöre bakın",
        phone: {
          src: "/media/egitim-modul/lila/veli-ana.webp",
          time: "08.15",
        },
      },
      foot: "Her sektör sayfasında Sayos’un orada ne yaptığı açıkça yazar.",
      all: { href: "/sectors", label: `Tüm sektörler (${sectors.length})` },
    },
  },
  {
    href: "/features",
    label: "Özellikler",
    children: featureGroups.flatMap((g) => g.slugs.map(featureLink)),
    mega: {
      label: "Özellikler",
      columns: featureGroups.map((g) => ({
        title: g.title,
        items: g.slugs.map(featureLink),
      })),
      feature: trainingVisible
        ? {
            eyebrow: "Videolar",
            title: "Kısa videolarla öğrenin",
            text: "Her özelliğin nasıl kullanıldığını birkaç dakikalık videolarda gösteriyoruz.",
            href: "/training",
            cta: "Eğitim videoları",
            icon: Play,
            figure: `${tutorials.length + trainingFilms.length} video`,
          }
        : {
            eyebrow: "Rehberler",
            title: "Adım adım anlatım",
            text: "Sık yapılan işlerin uygulamada nasıl yapıldığını rehberlerde yazıyla anlatıyoruz.",
            href: "/guides",
            cta: "Rehberler",
            icon: BookOpen,
            figure: `${guides.length} rehber`,
          },
      foot: "Her özellik sayfasında gerçek ekranlar ve nasıl kullanıldığı var.",
      all: { href: "/features", label: "Tüm özellikler" },
    },
  },
  { href: "/pricing", label: "Fiyatlar" },
  ...(trainingVisible ? [{ href: "/training", label: "Eğitim videoları" }] : []),
  { href: "/faq", label: "Sık sorulanlar" },
  { href: "/contact", label: "İletişim" },
];
