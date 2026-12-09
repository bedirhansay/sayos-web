import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { Img } from "@/components/Img";
import Link from "next/link";

import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { clock, tutorials } from "@/content/tutorials";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/training",
  title: "Eğitim videoları: Sayos nasıl kullanılır?",
  description:
    "Sayos’u modül modül anlatan 14 eğitim videosu: başlarken, cari, ödeme planları, görevler, e-posta, personel, talepler, raporlar ve Sayos AI.",
});

export default function TutorialsPage() {
  if (!site.trainingVisible) notFound();
  const total = tutorials.reduce((s, t) => s + t.seconds, 0);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Sayos eğitim videoları",
          itemListElement: tutorials.map((t, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(`/training/${t.slug}`),
            name: t.title,
          })),
        }}
      />
      <PageHero
        crumbs={[{ name: "Eğitim", path: "/training" }]}
        title="Sayos’u adım adım öğrenin"
        lead={`${tutorials.length} bölüm, toplam ${Math.round(total / 60)} dakika. Her bölüm uygulamanın gerçek kaydı. İşlemin adımları ekranın solunda numaralı olarak akar.`}
      />
      <section className="bg-paper">
        <div className="wrap py-16 md:py-24">
          <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {tutorials.map((t) => (
              <li key={t.slug}>
                <Link href={`/training/${t.slug}`} className="group block">
                  <div className="frame relative aspect-video overflow-hidden">
                    <Img
                      src={`/media/egitim/${t.file}.webp`}
                      alt={`${t.title} eğitim videosunun kapağı`}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-out-quint)]"
                    />
                    <span className="absolute bottom-3 right-3 rounded-md bg-ink/85 px-2 py-1 text-xs font-bold text-paper tabular-nums">
                      {clock(t.seconds)}
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-bold text-brass-700 tabular-nums">Bölüm {t.no}</p>
                  <h2 className="mt-1 text-xl font-semibold group-hover:text-brand">{t.title}</h2>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                    {t.lessons.map((l) => l.title).join(", ")}
                  </p>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand title="İzlediniz, şimdi deneyin" />
    </>
  );
}
