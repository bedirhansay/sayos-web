import { supportAnswer } from "@/content/faq";
import { features } from "@/content/features";
import { guides } from "@/content/guides";
import { educationExtra, educationIncludes, educationSeparate, educationTiers, lira, planNames, planRows } from "@/content/plans";
import { tutorials, trainingVisible } from "@/content/tutorials";
import { absoluteUrl } from "@/lib/seo";
import { sectors } from "@/content/sectors";
import { extras, notIncluded, services, solutions } from "@/content/solutions";
import { site } from "@/lib/site";

// A plain-text summary for AI search assistants (llmstxt.org).
export function GET() {
  const lines = [
    `# ${site.fullName}`,
    "",
    `> ${site.description}`,
    "",
    "Sayos bir ofis yönetim yazılımıdır, muhasebe programı değildir. Finans tarafı cari bakiye takibidir. Kasa, banka hesabı ve kredi kartı bakiyeleri ücretli paketlerdeki Kasa ve banka bölümünde tutulur. Müşteri portalı ek hizmetiyle müşteri kendi hesabını, belgelerini ve duyuruları görür; Eğitim ek hizmeti kurslar için öğrenci, ders programı ve yoklama tutar. Randevu ek hizmetiyle randevu boş saatlerden verilir; müşteri firmanın randevu sayfasından hizmeti, kişiyi ve saati kendisi seçer. Fatura kesmez ve bankaya canlı bağlanmaz. Tarayıcıda çalışır, telefonda ana ekrana eklenebilir. Kayıttan sonra e-posta doğrulanır; iki adımlı doğrulama isteğe bağlıdır ve kullanıcı açık oturumlarını görüp kapatabilir.",
    "",
    "## Özellikler",
    ...features.map((f) => `- [${f.name}](${absoluteUrl(`/features/${f.slug}`)}): ${f.metaDescription}`),
    "",
    "## Çözümler",
    ...solutions.map((x) => `- [${x.name}${x.subtitle ? ` (${x.subtitle})` : ""}](${absoluteUrl(`/solutions/${x.slug}`)}): ${x.summary}`),
    "",
    "## Ek hizmetler",
    ...extras.map((x) => (x.href ? `- [${x.name}](${absoluteUrl(x.href)}): ${x.body} ${x.plan}` : `- ${x.name}: ${x.body} ${x.plan}`)),
    "",
    "## Firma",
    `${site.fullName}: ${site.company} tarafından ${site.city}'da geliştirilir; destek taleplerine de aynı ekip bakar. İletişim: ${site.email}.`,
    `Fiyat talebi: ${absoluteUrl("/contact")} adresindeki formla ya da e-postayla; bir iş günü içinde e-postayla dönülür.`,
    "",
    "## Destek",
    supportAnswer,
    "",
    "## Sektörler",
    ...sectors.map((x) => `- [${x.name}](${absoluteUrl(`/sectors/${x.slug}`)})`),
    "",
    "## Hizmetler",
    ...services.map((x) => `- ${x.name}: ${x.body}`),
    "",
    "## Sayos’ta olmayanlar",
    ...notIncluded.map((x) => `- ${x}`),
    "",
    `Ofis için fiyat kullanıcı sayısına (paket: Ücretsiz, Başlangıç, Ekip, Büyüyen ve Kurumsal) ve ek hizmetlere göre verilir, rakamlar sitede yayınlanmaz: ${site.email}. Kayıt olan ofis 30 gün Kurumsal paketi dener, sonra Ücretsiz pakete geçer. Ayrıntılar: ${absoluteUrl("/pricing")}`,
    "",
    "## Eğitim fiyatları",
    `Eğitim kurumları öğrenci sayısına göre yıllık öder, KDV hariç: ${educationTiers.map((t) => `${t.students} öğrenciye kadar ${lira(t.price)} (${t.storageGb} GB dosya alanı)`).join(", ")}. ${educationTiers[educationTiers.length - 1].students} öğrenciden fazlası için her ek ${educationExtra.students} öğrenci ${lira(educationExtra.price)}. Her pakette: ${educationIncludes.join("; ")}. Ayrıca alınabilir: ${educationSeparate.join(", ")}. Kayıt olan kurum 30 gün Eğitim paketinin tamamını dener. Ayrıntılar: ${absoluteUrl("/pricing#egitim")}`,
    "",
    "## Paketler",
    `Paketler: ${planNames.join(", ")}. Kullanıcı: ${planRows[0].cells.join(" / ")}. Dosya alanı: ${planRows[1].cells.join(" / ")}. Ücretsiz pakette 1 şube, 50 cari (müşteri ve tedarikçi) ve 3 personel; ücretli paketlerde sınırsız. Stok Ekip ve üstünde dahil, Başlangıç'ta ek hizmet. Teklif ile Kasa ve banka bütün ücretli paketlerde dahildir, Ücretsiz'de yoktur; firmada kapalı gelir, Ayarlar › Modüller'den açılır. Araçlar, E-posta ve Müşteri portalı her ücretli pakette ek hizmettir; Eğitim öğrenci sayısına göre ayrı fiyatlanır ve veli portalı ile randevuyu içerir. Açık olmayan ek hizmet menüde görünmez. Karşılaştırma: ${absoluteUrl("/pricing")}`,
    "",
    "## Rehberler",
    ...guides.map((g) => `- [${g.title}](${absoluteUrl(`/guides/${g.slug}`)}): ${g.answer}`),
    "",
    ...(trainingVisible
      ? ["## Eğitim", ...tutorials.map((t) => `- [${t.title}](${absoluteUrl(`/training/${t.slug}`)})`), ""]
      : []),
    "## Bağlantılar",
    `- Uygulama: ${site.app.url}`,
    `- Kayıt: ${site.app.register}`,
    `- Sık sorulanlar: ${absoluteUrl("/faq")}`,
    `- İletişim: ${site.email}`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
