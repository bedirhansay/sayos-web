import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Img } from "@/components/Img";
import Link from "next/link";

import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { filmMedia, filmPath, films } from "@/content/films";
import { clock, tutorials, trainingVisible } from "@/content/tutorials";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

// The count and the topics follow what is published, video by video.
export const metadata: Metadata = pageMetadata({
  path: "/training",
  title: "Eğitim videoları: Sayos nasıl kullanılır?",
  description: `Sayos’u modül modül anlatan ${tutorials.length} eğitim videosu${
    films.length ? ` ve ${films.length} tanıtım filmi` : ""
  }: ${[...tutorials.map((t) => t.title), ...films.map((f) => f.title)]
    .join(", ")
    .toLocaleLowerCase("tr")}.`,
});

export default function TutorialsPage() {
  if (!trainingVisible) notFound();
  const total = tutorials.reduce((s, t) => s + t.seconds, 0);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Sayos eğitim videoları",
          itemListElement: [
            ...tutorials.map((t) => ({
              url: absoluteUrl(`/training/${t.slug}`),
              name: t.title,
            })),
            ...films.map((f) => ({
              url: absoluteUrl(filmPath(f)),
              name: f.title,
            })),
          ].map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            ...item,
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
                  <p className="mt-4 text-sm font-bold text-brass-700 tabular-nums">
                    Bölüm {t.no}
                  </p>
                  <h2 className="mt-1 text-xl font-semibold group-hover:text-brand">
                    {t.title}
                  </h2>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                    {t.lessons.map((l) => l.title).join(", ")}
                  </p>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
      {films.length > 0 && (
        <section
          aria-labelledby="filmler"
          className="border-t border-line bg-paper"
        >
          <div className="wrap py-16 md:py-24">
            <h2 id="filmler" className="title">
              Tanıtım filmleri
            </h2>
            <p className="lead mt-4 max-w-2xl text-muted">
              Bir modülü baştan sona anlatan seslendirmeli filmler; bölümlere
              ayrılmış, Türkçe altyazılı.
            </p>
            <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {films.map((f) => (
                <li key={f.slug}>
                  <Link href={filmPath(f)} className="group block">
                    <div className="frame relative aspect-video overflow-hidden">
                      <Img
                        src={filmMedia(f).poster}
                        alt={`${f.title} kapağı`}
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                        className="object-cover"
                      />
                      <span className="absolute bottom-3 right-3 rounded-md bg-ink/85 px-2 py-1 text-xs font-bold text-paper tabular-nums">
                        {clock(f.seconds)}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold group-hover:text-brand">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                      {f.chapters.map((c) => c.title).join(", ")}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand title="İzlediniz, şimdi deneyin" />
    </>
  );
}
