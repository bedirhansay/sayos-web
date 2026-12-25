import { X } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CasePanel, type CaseTone } from "@/components/CaseRow";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { FaqHead } from "@/components/FaqHead";
import { JsonLd } from "@/components/JsonLd";
import { SectionJumps } from "@/components/SectionJumps";
import { addons } from "@/content/addons";
import { guideBySlug } from "@/content/guides";
import { still } from "@/content/media";
import { EGITIM_SECTORS, sectorBySlug, sectors } from "@/content/sectors";
import { egitimOg, faqLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const tones: CaseTone[] = ["sage", "cream", "pine", "mist"];

/** Each sector opens on the real demo-office screen of the work it does most (no drawn mock-ups). */
const shots: Record<string, { src: string; alt: string; label: string; phone?: string; phoneAlt?: string; phoneTime?: string; width?: number; height?: number }> = {
  task: { src: "/media/home/s2-gorev.webp", alt: "Sayos’ta görev listesi. Örnek veri.", label: "görevler", phone: "/media/home/s2-gorev-tel.webp" },
  meetings: { src: "/media/home/s3-gorusme.webp", alt: "Sayos’ta müşteri görüşmeleri. Örnek veri.", label: "görüşmeler", phone: "/media/home/s3-gorusme-tel.webp" },
  plan: { src: "/media/cozumler/finans-planlar.webp", alt: "Sayos’ta tahsilat planları: sıradaki taksit, tahsil edilen ve kalan. Örnek veri.", label: "tahsilat planları" },
  cariList: { src: "/media/ozellikler/cari-liste.webp", alt: "Sayos’ta cari listesi: her müşterinin bakiyesi. Örnek veri.", label: "cari listesi", height: 906 },
  package: { src: "/screens/package.webp", alt: "Sayos’ta mali müşavir paketi: ayın kayıtları tek dosyada. Örnek veri.", label: "mali müşavir paketi", width: 2000, height: 1250 },
  offer: { src: "/media/home/s4-teklif.webp", alt: "Sayos’ta müşterinin kabul ettiği teklif. Örnek veri.", label: "teklif", phone: "/media/home/s4-teklif-tel.webp" },
  cari: { src: "/media/home/s1-cari.webp", alt: "Sayos’ta cari kart: bakiye, vade ve taksitler. Örnek veri.", label: "cari kart", phone: "/media/home/s1-cari-tel.webp" },
  stock: { src: "/media/cozumler/stok.webp", alt: "Sayos’ta ürünler ve stok miktarları. Örnek veri.", label: "stok" },
  approvals: { src: "/media/home/s5-puantaj.webp", alt: "Sayos’ta devam takibi: personelin çalıştığı günler. Örnek veri.", label: "devam takibi", phone: "/media/home/s5-puantaj-tel.webp" },
  fleet: { src: "/media/cozumler/filo.webp", alt: "Sayos’ta araç ve sefer kârlılığı. Örnek veri.", label: "araçlar" },
  project: { src: "/screens/project.webp", alt: "Sayos proje detayı: ilerleme, bütçe, ekip ve görevler. Örnek veri.", label: "proje", width: 2000, height: 1250 },
  // Shot in the live test firm (Lila Bahçe Okulları), aubergine like every Eğitim page.
  education: { src: still("/media/egitim-modul/lila/yonetici-ogrenci-kit.webp"), alt: "Sayos Eğitim: öğrenci kartı; sınıf, sağlık notu, veliler ve portal durumu, devam, son sınav, ödevler, ödeme ve bu haftanın programı. Örnek veri.", label: "öğrenci kartı", phone: still("/media/egitim-modul/lila/veli-ana.webp"), phoneAlt: "Veli portalı telefonda: iki çocuk, sıradaki ders, okul çıkışı, devam ve ödev. Örnek veri.", phoneTime: "08.15", width: 2400, height: 1500 },
  // Kit (Lila Bahçe Okulları, sample data), 2026-12-19.
  nursery: { src: still("/media/egitim-modul/lila/yonetici-ilac-kit.webp"), alt: "Sayos Eğitim: ilaç takibi; veliden gelen istekler saatiyle, verilen doz kimin verdiğiyle. Örnek veri.", label: "ilaç takibi", height: 1500 },
  attendance: { src: still("/media/egitim-modul/lila/yonetici-yoklama-kit.webp"), alt: "Sayos Eğitim: sınıfın yoklaması, ders ders. Örnek veri.", label: "yoklama", height: 1500 },
  courseFees: { src: still("/media/egitim-modul/lila/yonetici-ucret.webp"), alt: "Sayos’ta eğitmen ücret türleri: grup dersi, birebir ders, etüt nöbeti ve kurs dersi ücretleri. Örnek veri.", label: "ücret türleri", height: 1500 },
  contracts: { src: "/screens/contracts.webp", alt: "Sayos sözleşmeler listesi: bitiş tarihi ve kalan süre. Örnek veri.", label: "sözleşmeler", width: 2000, height: 1250 },
};

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/sectors/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = sectorBySlug(slug);
  if (!s) return {};
  return pageMetadata({
    path: `/sectors/${s.slug}`,
    title: s.seo.title,
    description: s.seo.description,
    ...(EGITIM_SECTORS.has(s.slug) ? { image: egitimOg } : {}),
  });
}

export default async function SectorPage({ params }: PageProps<"/sectors/[slug]">) {
  const { slug } = await params;
  const s = sectorBySlug(slug);
  if (!s) notFound();
  const others = sectors.filter((o) => o.slug !== s.slug);
  const faq = [
    ...s.faq,
    // Owner 2026-12-09 ("yok demek kötü"): what Sayos leaves to other programs is said as working side by side, and
    // SMS as the firm's own account it connects (a decided feature: open it by writing to us).
    {
      q: "Sayos hangi programlarla birlikte kullanılır?",
      a: `${s.notDone.join(", ")} için bugün kullandığınız programla devam edersiniz; Sayos onların yanında ofisin iş, cari ve personel tarafını tutar. Kayıtlarınızı Excel ve PDF olarak dışarı alırsınız; eski kayıtları Excel’den taşımak için bize yazın. SMS için kendi SMS hesabınızı (Netgsm, İleti Merkezi) bağlarsınız: hatırlatma ve bildirimler o hesaptan gider. Açtırmak için bize yazın.`,
    },
  ];

  const m = shots[s.mock];
  const tone = tones[sectors.indexOf(s) % tones.length];
  const egitim = EGITIM_SECTORS.has(s.slug);
  const sectorGuides = (s.guides ?? []).map(guideBySlug).filter((g) => g !== undefined);

  return (
    <>
      {/* Eğitim's sector page wears the module's aubergine (owner 2026-12-17; `.tema-egitim` in globals.css). */}
      {egitim && <span hidden data-tema="egitim" />}
      <JsonLd data={faqLd(faq)} />
      <section className="hero-tint pb-14 pt-10 md:pb-20 md:pt-14">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <Breadcrumbs
              items={[
                { name: "Sektörler", path: "/sectors" },
                { name: s.name, path: `/sectors/${s.slug}` },
              ]}
            />
            <h1 className="display mt-4 max-w-3xl">{s.seo.h1}</h1>
            <p className="lead mt-5 max-w-xl text-muted">{s.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.app.register} className="btn btn-brass">
                Ücretsiz başlayın
              </a>
              <Link href="/solutions" className="btn btn-line">
                Çözümleri inceleyin
              </Link>
            </div>
            <SectionJumps
              items={[
                { href: "#sorun-cozum", label: "Sorun ve çözüm" },
                { href: "#sorular", label: "Sorular" },
              ]}
            />
          </div>
          <CasePanel
            tone={tone}
            priority
            screen={{ src: m.src, alt: m.alt, width: m.width ?? 2400, height: m.height ?? 1520 }}
            phone={m.phone ? { src: m.phone, alt: m.phoneAlt ?? `Aynı ekran telefonda: ${m.label}.`, time: m.phoneTime ?? "10.30" } : undefined}
          />
        </div>
      </section>

      <section aria-labelledby="sorun-cozum" className="bg-surface">
        <div className="wrap py-14 md:py-20">
          <h2 id="sorun-cozum" className="title max-w-3xl">
            Bugün nerede takılıyor, Sayos’ta nasıl çözülür?
          </h2>
          <div className="mt-8 hidden grid-cols-2 gap-16 border-b border-line pb-3 text-sm font-semibold text-muted md:grid">
            <span>Bugün</span>
            <span>Sayos ile</span>
          </div>
          <ul>
            {s.rows.map((r) => (
              <li key={r.term} className="grid gap-2 border-b border-line py-5 md:grid-cols-2 md:gap-16">
                <p className="flex gap-3 text-[1.02rem]">
                  <X size={18} className="mt-1 shrink-0 text-danger/70" aria-hidden />
                  {r.pain}
                </p>
                <p className="pl-[30px] leading-relaxed md:pl-0">
                  <Link href={r.href} className="font-bold hover:text-brand">
                    {r.term}
                  </Link>
                  : {r.text}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-6 max-w-3xl leading-relaxed">
            {s.addons && s.addons.length > 0 && (
              <p>
                <span className="font-semibold">İşinize yarayacak ek hizmetler: </span>
                {s.addons.map((name, i) => {
                  const a = addons.find((x) => x.name === name);
                  return (
                    <span key={name}>
                      {i > 0 && ", "}
                      {a ? (
                        <Link href={`/solutions/${a.slug}`} className="link">
                          {name}
                        </Link>
                      ) : (
                        name
                      )}
                    </span>
                  );
                })}
                .
              </p>
            )}
            <p className="mt-2 text-sm text-muted">
              İhtiyacınız olmayan çözüm menüde görünmez. Sonradan bir diğerine ihtiyacınız olursa talep edersiniz.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="sorular" className="bg-mist">
        <div className="wrap py-14 md:py-20">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:gap-16">
            <FaqHead id="sorular" title="Sorular" />
            <Faq items={faq} />
          </div>
        </div>
      </section>

      {sectorGuides.length > 0 && (
        <section aria-labelledby="rehberler" className="bg-surface">
          <div className="wrap grid gap-8 py-14 md:py-20 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:gap-16">
            <h2 id="rehberler" className="title">
              Rehberler
            </h2>
            <ul className="grid gap-3">
              {sectorGuides.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/guides/${g.slug}`}
                    className="group block rounded-2xl border border-line bg-paper p-5 transition-colors hover:border-brand/40"
                  >
                    <span className="block font-semibold group-hover:text-brand">{g.title}</span>
                    <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted">{g.metaDescription}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Owner 2026-12-09: the other sectors get their own band and cards, apart from the questions. */}
      <section aria-labelledby="diger-sektorler" className="bg-paper">
        <div className="wrap py-14 md:py-20">
          {/* No large faint word behind the heading on Eğitim's page: there it read as a clash (owner 2026-12-17). */}
          <div
           
            className={`grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end`}
          >
            <h2 id="diger-sektorler" className="title">
              Diğer sektörler
            </h2>
            <p className="lead text-muted">Aynı uygulama, farklı işler; sizinkine en yakın olanı açın.</p>
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/sectors/${o.slug}`}
                  className="group block h-full rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-brand/40"
                >
                  <span className="block font-semibold group-hover:text-brand">{o.name}</span>
                  <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted">{o.lead}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand
        tex
        title={`${s.tab} için Sayos’u kurun`}
        body="Hesap açın, ilk kaydı bugün girin. Eski kayıtlarınızı Excel’den taşımak isterseniz bize yazın."
      />
    </>
  );
}
