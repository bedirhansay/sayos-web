// avoid-ai-design-ignore: I3 -- Star is the icon of the real "Favoriler" feature in the app, not a fake rating star.
import {
  Bell,
  Building2,
  FileSpreadsheet,
  LayoutDashboard,
  RotateCcw,
  Search,
  ShieldCheck,
  Star,
  Tags,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { CasePanel, type CaseTone } from "@/components/CaseRow";
import { CtaBand } from "@/components/CtaBand";
import { FilmSection } from "@/components/FilmSection";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionJumps } from "@/components/SectionJumps";
import { addonBySlug, type Addon } from "@/content/addons";
import { features } from "@/content/features";
import { filmForPlace, filmLd } from "@/content/films";
import { educationTiers, lira } from "@/content/plans";
import { extras } from "@/content/solutions";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/features",
  title: "Özellikler: cari, görev, e-posta, personel, onay",
  description:
    "Sayos’un modülleri: cari, ödeme planı, teklif, stok, görev, proje, personel, onay, araçlar, eğitim, müşteri portalı, randevu, e-posta, doküman, rapor ve Sayos AI.",
});

/** Add-on pages that are not already a feature above (E-posta and Sayos AI are); Teklif is in every paid package. */
const addonCards = (
  ["education", "quotes", "customer-portal", "appointments", "inventory", "purchasing", "document-inbox", "fleet"] as const
)
  .map((slug) => addonBySlug(slug))
  .filter((a): a is Addon & { screen: NonNullable<Addon["screen"]> } =>
    Boolean(a?.screen),
  )
  .map((a) => ({
    ...a,
    // Eğitim is its own product, priced by students (owner 2026-12-16), not an add-on: its card says so itself.
    extra:
      a.slug === "education"
        ? {
            body: "Kurslar ve eğitim kurumları için: öğrenci ve sınıflar, ders programı, telefondan yoklama, sınav, ödev ve karne. Veli portaldan çocuğunun programını, notlarını ve taksitlerini görür.",
            plan: `Öğrenci sayısına göre yıllık; ${educationTiers[0].students} öğrenciye kadar ${lira(educationTiers[0].price)} + KDV. Veli portalı ve randevu dahil.`,
          }
        : extras.find((e) => e.name === a.name),
  }));

const toolIcons: Record<string, LucideIcon> = {
  "Hızlı ara ve hızlı oluştur": Search,
  Favoriler: Star,
  "Bildirimler ve bekleyenler": Bell,
  "Ana Sayfa’yı düzenleyin": LayoutDashboard,
  Otomasyonlar: Workflow,
  "Etiketler ve özel alanlar": Tags,
  "Excel’den içe aktarma": FileSpreadsheet,
  "Roller ve yetkiler": ShieldCheck,
  Şubeler: Building2,
  Silinenler: RotateCcw,
};

const tools = [
  [
    "Hızlı ara ve hızlı oluştur",
    "⌘K ile her kayda ulaşın. “+” ile açık kayda göre tahsilat, satış ya da not ekleyin.",
  ],
  [
    "Favoriler",
    "Sık açtığınız kaydı yıldızlayın, menüde tek tık uzağınızda dursun.",
  ],
  [
    "Bildirimler ve bekleyenler",
    "Onayınızı bekleyen her şey zilin altında. Tıklayınca kayıt açılır.",
  ],
  [
    "Ana Sayfa’yı düzenleyin",
    "Bölümleri gizleyin, sürükleyip sıralayın, yan panele taşıyın.",
  ],
  [
    "Otomasyonlar",
    "Vade, görev ve sözleşme hatırlatmaları, haftalık özet, temas kopan müşteri, tekrarlayan görevler.",
  ],
  [
    "Etiketler ve özel alanlar",
    "Kayıtları renkle gruplayın, kartlara kendi alanınızı ekleyin.",
  ],
  [
    "Excel’den içe aktarma",
    "Müşteri, tedarikçi, personel ve bakiyeleri şablonla alın. Yüklemeden önce önizleme ve hata kontrolü yapılır.",
  ],
  [
    "Roller ve yetkiler",
    "Her modülde görüntüle, oluştur, güncelle, sil, onayla ayrı ayrı.",
  ],
  [
    "Şubeler",
    "Birden fazla ofisiniz varsa her şubenin kayıtları ayrı tutulur.",
  ],
  ["Silinenler", "Silinen kayıt 30 gün bekler, Geri yükle ile döner."],
];

const tones: CaseTone[] = ["pine", "sage", "cream", "mist"];
/** The two older 1440 captures are 1440 × 898; the rest of /screens are 2000 × 1250. */
const size = (src: string) =>
  src.endsWith("izinler.webp") || src.endsWith("talepler.webp")
    ? [1440, 898]
    : [2000, 1250];

export default function FeaturesPage() {
  // "Sayos nedir?" (owner 2026-12-10): the promo film (the home page's, owner 2026-12-11), right under the hero, before the module list.
  const film = filmForPlace("/features");
  return (
    <>
      {film && <JsonLd data={filmLd(film)} />}
      <PageHero
        crumbs={[{ name: "Özellikler", path: "/features" }]}
        title="Bir ofisin ihtiyaç duyduğu her şey, aynı yerde"
        lead="Her modül diğerlerine bağlı: e-posta göreve, görev projeye, proje müşterinin cari kartına. Kullanmadığınızı kapatın, menüden kalksın."
      >
        <SectionJumps
          label="Özellikler"
          items={[
            ...features.map((f) => ({ href: `#${f.slug}`, label: f.name })),
            ...addonCards.map((a) => ({ href: `#${a.slug}`, label: a.name })),
          ]}
        />
      </PageHero>
      {film && <FilmSection film={film} />}
      <section aria-label="Tüm özellikler" className="bg-surface">
        <ul className="wrap grid gap-x-10 gap-y-10 py-12 md:grid-cols-2 md:py-16">
          {features.map((f, i) => {
            const [width, height] = size(f.screen.src);
            return (
              <li key={f.slug} id={f.slug} className="scroll-mt-28">
                <Link href={`/features/${f.slug}`} className="group block">
                  <CasePanel
                    className="aspect-[2/1]"
                    tone={tones[i % tones.length]}
                    priority={i < 2}
                    screen={{
                      src: f.screen.src,
                      alt: f.screen.alt,
                      width,
                      height,
                    }}
                  />
                  <h2 className="mt-5 text-2xl font-bold tracking-[-0.02em] group-hover:text-brand">
                    {f.name}
                  </h2>
                  <p className="mt-2 max-w-lg leading-relaxed text-muted">
                    {f.summary}
                  </p>
                </Link>
              </li>
            );
          })}
          {/* Owner 2026-12-10: Eğitim, Teklif, Portal, Randevu, Stok and Araçlar are features like the others, not a separate block. */}
          {addonCards.map((a, i) => (
            <li key={a.slug} id={a.slug} className="scroll-mt-28">
              <Link href={`/solutions/${a.slug}`} className="group block">
                <CasePanel
                  className="aspect-[2/1]"
                  tone={tones[(features.length + i) % tones.length]}
                  screen={a.screen}
                />
                <h2 className="mt-5 text-2xl font-bold tracking-[-0.02em] group-hover:text-brand">
                  {a.name}
                </h2>
                <p className="mt-2 max-w-lg leading-relaxed text-muted">
                  {a.extra?.body ?? a.lead}
                </p>
                {a.extra?.plan || a.included ? (
                  <p className="mt-2 text-sm text-muted">
                    {a.extra?.plan ?? "Ücretli paketlerin hepsinde dahil; Ayarlar › Modüller’den açılır."}
                  </p>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="araclar" className="bg-paper">
        <div className="wrap py-12 md:py-16">
          <h2 id="araclar" className="title max-w-2xl">
            Her gün işinizi hızlandıran küçük şeyler
          </h2>
          <ul className="mt-10 grid gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {tools.map(([t, d]) => {
              const Icon = toolIcons[t] ?? Search;
              return (
                <li key={t} className="flex gap-4 border-b border-line py-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-brand-50 text-brand">
                    <Icon size={20} aria-hidden strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold">{t}</p>
                    <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">
                      {d}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <CtaBand
        tex
        title="Bir özellikle başlayın, gerisi yerinde"
        body="Bu ekranları kendi carilerinizle görün: hesap açın, kayıtlarınızı Excel’den aktarın. Nereden başlayacağınızı sorun."
      />
    </>
  );
}
