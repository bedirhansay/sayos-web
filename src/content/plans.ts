import { FLEET_NAME } from "./module-names";
/**
 * The office packages side by side, without prices (office prices are quoted on request). From the live plan catalogue
 * (plans + plan_features + addons, 2026-11-20, via kahya-backend); change it only when the catalogue changes.
 */
export const planNames = ["Ücretsiz", "Başlangıç", "Ekip", "Büyüyen", "Kurumsal"] as const;

/** A cell: true = included, false = not available, "ek" = an add-on, or a short text. */
export type PlanCell = boolean | "ek" | string;

export const planRows: { label: string; hint?: string; href?: string; cells: [PlanCell, PlanCell, PlanCell, PlanCell, PlanCell] }[] = [
  { label: "Kullanıcı", cells: ["1", "3", "10", "25", "Sınırsız"] },
  { label: "Dosya alanı", cells: ["200 MB", "3 GB", "5 GB", "20 GB", "100 GB"] },
  {
    label: "Şube / cari / personel",
    hint: "Cari: müşteri ve tedarikçi",
    cells: ["1 / 50 / 3", "Sınırsız", "Sınırsız", "Sınırsız", "Sınırsız"],
  },
  { label: "Görev, takvim, proje, toplantı", cells: [true, true, true, true, true] },
  { label: "Talepler, onaylar, duyurular", cells: [true, true, true, true, true] },
  { label: "Müşteri görüşmeleri (CRM)", cells: [false, true, true, true, true] },
  { label: "Personel, izin ve puantaj", cells: [false, true, true, true, true] },
  {
    label: "Tahsilat ve ödeme planları",
    hint: "Taksitli ve düzenli: kira, yazılım, hat, sigorta; yenileme ve iptal günü hatırlatılır",
    cells: [false, true, true, true, true],
  },
  {
    label: "Kasa ve banka",
    hint: "Kasa, banka hesabı, kredi kartı, çek ve senet; Ayarlar › Modüller’den açılır",
    href: "/guides/how-to-track-cash-and-bank",
    cells: [false, true, true, true, true],
  },
  { label: "Teklif", hint: "Ayarlar › Modüller’den açılır", href: "/solutions/quotes", cells: [false, true, true, true, true] },
  { label: "Dokümanlar, sözleşmeler, demirbaş", cells: [false, true, true, true, true] },
  { label: "Excel ve PDF'e aktarma", cells: [false, true, true, true, true] },
  { label: "Gelişmiş raporlar", cells: [false, true, true, true, true] },
  { label: "Mali müşavir paketi", hint: "Ayın kayıtları tek dosyada", cells: [false, true, true, true, true] },
  { label: "Stok", cells: [false, "ek", true, true, true] },
  { label: FLEET_NAME, cells: [false, "ek", "ek", "ek", "ek"] },
  { label: "E-posta", hint: "Kendi e-posta kutunuz", cells: [false, "ek", "ek", "ek", "ek"] },
  { label: "Müşteri portalı", hint: "Müşteriniz kendi hesabını görür; Eğitim paketinde dahil", cells: [false, "ek", "ek", "ek", "ek"] },
  { label: "Öncelikli destek", cells: [false, false, false, false, true] },
];

/**
 * Eğitim: its own product, sized by the number of students. No price is published anywhere on the site (owner
 * 2026-12-24: "paketler kalsın, fiyat yazmayın"): the packages are shown under the product's own names (API plan-seed), the price is quoted on request.
 */
export const educationTiers = [
  { name: "Fidan", students: 50, storageGb: 10 },
  { name: "Filiz", students: 100, storageGb: 20 },
  { name: "Çınar", students: 200, storageGb: 40 },
  { name: "Orman", students: 350, storageGb: 70 },
] as const;

/** "Fidan (50 öğrenciye kadar), Filiz (100), …" — the packages in one line, for the texts that name them. */
export const educationTiersText = educationTiers
  .map((t, i) => `${t.name} (${t.students}${i === 0 ? " öğrenciye kadar" : ""})`)
  .join(", ");

/** What every Eğitim tier carries (owner 2026-12-16): the school's whole work, the office modules of Büyüyen, unlimited staff. */
export const educationIncludes = [
  "Öğrenci, sınıf, ders programı ve yoklama",
  "Sınav, ödev, karne, günlük karne, etkinlik ve duyuru",
  "Veli portalı ve mesajlar",
  "Randevu: veli görüşmesi ve aday tanışması",
  "Taksit, tahsilat, kasa ve banka",
  "Teklif ve stok",
  "Görev, izin, puantaj ve raporlar",
  "Sınırsız öğretmen ve personel kullanıcısı",
] as const;

/** Taken on top of an Eğitim tier, on request. The fleet module (Araçlar) is deliberately absent from the school's texts. */
export const educationSeparate = ["E-posta", "Sayos AI", "SMS", "Ek dosya alanı"] as const;

