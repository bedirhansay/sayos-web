import type { Metadata } from "next";
import Link from "next/link";

import { CasePanel, CaseRow, type CaseTone } from "@/components/CaseRow";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SectionJumps } from "@/components/SectionJumps";
import { still } from "@/content/media";
import { sectorBySlug } from "@/content/sectors";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/sectors",
  title: "Sektörlere göre ofis yönetim programı: 15 sektörde Sayos",
  description:
    "Toptan ticaret, inşaat, nakliye, mali müşavir, hukuk, kreş ve kurs dahil 15 sektörde Sayos’un hangi işi nasıl tuttuğunu görün.",
});

/** The sectors, grouped by the work that fills their day; each group has its own panel colour. */
const groups: {
  id: string;
  title: string;
  lead: string;
  tone: CaseTone;
  screen: { src: string; alt: string; width?: number; height?: number };
  phone?: { src: string; alt: string };
  slugs: string[];
}[] = [
  {
    id: "alacak",
    title: "Alacak, vade ve stok",
    lead: "Satan, üreten ve servis veren işler: kimin vadesi geçti, hangi teklif kabul edildi, stok nerede?",
    tone: "cream",
    screen: { src: "/media/cozumler/stok.webp", alt: "Sayos’ta ürünler ve stok miktarları. Örnek veri." },
    phone: { src: "/media/home/s4-teklif-tel.webp", alt: "Telefonda kabul edilen teklif." },
    slugs: ["wholesale-and-distribution", "manufacturing-workshops", "technical-service"],
  },
  {
    id: "saha",
    title: "Proje, saha ve personel",
    lead: "Şantiyede, yolda ve sahada çalışan ekipler: iş kimde, kim izinli, proje nerede?",
    tone: "sage",
    screen: { src: "/media/home/s5-puantaj.webp", alt: "Sayos’ta devam takibi: personelin çalıştığı günler. Örnek veri." },
    phone: { src: "/media/cozumler/ofis-izinler-tel.webp", alt: "Telefonda izin talepleri." },
    slugs: ["construction-and-subcontracting", "architecture-and-engineering", "logistics-and-transport", "security-and-cleaning"],
  },
  {
    id: "egitim",
    title: "Okul, kreş ve kurs",
    lead: "Öğrencisi ve velisi olan kurumlar: kim geldi, kimin taksidi gecikti, veli neyi görüyor?",
    tone: "pine",
    screen: { src: still("/media/egitim-modul/lila/yonetici-yoklama-kit.webp"), alt: "Sayos Eğitim: sınıfın yoklaması, ders ders. Örnek veri.", width: 2400, height: 1500 },
    phone: { src: still("/media/egitim-modul/lila/veli-ana.webp"), alt: "Telefonda veli portalı: çocuğun günü." },
    slugs: ["education-and-courses", "nursery-and-preschool", "tutoring-and-study-centers", "language-art-and-sports-courses"],
  },
  {
    id: "musteri",
    title: "Müşteri, görüşme ve belge",
    lead: "Müşteriyle konuşarak iş yapan bürolar: en son ne konuşuldu, hangi belge nerede, hangi tarih yaklaşıyor?",
    tone: "mist",
    screen: { src: "/screens/contracts.webp", alt: "Sayos’ta sözleşmeler listesi: bitiş tarihi ve kalan süre. Örnek veri.", width: 2000, height: 1250 },
    phone: { src: "/media/home/s3-gorusme-tel.webp", alt: "Telefonda müşterinin görüşmeleri." },
    slugs: ["consulting-and-agencies", "law-firms", "accounting-firms", "real-estate"],
  },
];

export default function SectorsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Sektörler", path: "/sectors" }]}
        title="Sizin gibi bir ofiste Sayos"
        lead="Aynı uygulama, farklı işler. Sektörünüzü seçin; bugün nerede takıldığınızı ve Sayos’ta nasıl çözüldüğünü görün."
      >
        <SectionJumps label="Sektör grupları" items={groups.map((g) => ({ href: `#${g.id}`, label: g.title }))} />
      </PageHero>
      <section className="bg-paper">
        <div className="wrap py-12 md:py-16">
          {groups.map((g, i) => (
            <CaseRow
              key={g.id}
              id={g.id}
              flip={i % 2 === 1}
              className="lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
              panel={
                <CasePanel
                  className="aspect-[16/11]"
                  tone={g.tone}
                  priority={i === 0}
                  screen={{ src: g.screen.src, alt: g.screen.alt, width: g.screen.width ?? 2400, height: g.screen.height ?? 1520 }}
                  phone={g.phone ? { ...g.phone, time: "09.30" } : undefined}
                />
              }
            >
              <h2 className="title">{g.title}</h2>
              <p className="lead mt-3 text-muted">{g.lead}</p>
              <ul className="mt-6 border-t border-line">
                {g.slugs.map((slug) => {
                  const s = sectorBySlug(slug)!;
                  return (
                    <li key={slug} className="border-b border-line">
                      <Link href={`/sectors/${slug}`} className="group grid gap-1 py-4 sm:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] sm:gap-6">
                        <span className="font-semibold group-hover:text-brand">{s.name}</span>
                        <span className="text-[0.95rem] leading-relaxed text-muted">
                          “{s.rows[0].pain}” <span className="link whitespace-nowrap">Nasıl çözülür</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </CaseRow>
          ))}
        </div>
      </section>
      <CtaBand
        tex
        title="Sektörünüz listede yok mu?"
        body="İşinizi birkaç cümleyle anlatın, Sayos’u nasıl kuracağınızı birlikte konuşalım."
      />
    </>
  );
}
