import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Img } from "@/components/Img";
import Link from "next/link";

import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { filmMedia, filmPath, moduleFilms } from "@/content/films";
import {
  clock,
  tutorialMedia,
  tutorials,
  trainingVisible,
} from "@/content/tutorials";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

// Owner 2026-12-19: the portal films (a page section of /solutions/education) stay off this list, so the parent and
// teacher episodes are not listed twice; their episode pages link the film. The module film gets a list name of its own.
const films = moduleFilms.filter((f) => !f.section);
const LIST_TITLE: Record<string, string> = { "egitim-modulu": "Eğitim modülü: kurulum" };
const listTitle = (f: (typeof films)[number]) => LIST_TITLE[f.slug] ?? f.title;

// The count and the topics follow what is published, video by video.
export const metadata: Metadata = pageMetadata({
  path: "/training",
  title: "Eğitim videoları: Sayos nasıl kullanılır?",
  description: `Sayos’u modül modül anlatan ${tutorials.length} kısa eğitim videosu${
    films.length ? ` ve ${films.length} tanıtım filmi` : ""
  }: başlarken, cari, ödeme planları, görevler, e-posta, personel, onaylar ve raporlar.`,
});

export default function TutorialsPage() {
  if (!trainingVisible) notFound();
  // The hero counts exactly the cards below: chapters and module films.
  const total = [...tutorials, ...films].reduce((s, t) => s + t.seconds, 0);
  // Films follow the last chapter number (a chapter held back, e.g. an unreleased module, leaves a gap, not a clash).
  const lastNo = Math.max(0, ...tutorials.map((t) => Number(t.no)));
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
              name: listTitle(f),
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
        lead={`${tutorials.length + films.length} bölüm, toplam ${Math.round(total / 60)} dakika. Her bölüm uygulamanın gerçek kaydı. İşlemin adımları ekranın solunda numaralı olarak akar.`}
      />
      <section className="bg-paper">
        <div className="wrap py-16 md:py-24">
          <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {tutorials.map((t) => (
              <li key={t.slug}>
                <Link href={`/training/${t.slug}`} className="group block">
                  <div className="frame relative aspect-video overflow-hidden">
                    <Img
                      src={tutorialMedia(t).poster}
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
            {/* Owner 2026-12-10: module films continue the chapter numbers (Bölüm 14, 15 …), same card. */}
            {films.map((f, i) => (
              <li key={f.slug}>
                <Link href={filmPath(f)} className="group block">
                  <div className="frame relative aspect-video overflow-hidden">
                    <Img
                      src={filmMedia(f).poster}
                      alt={`${listTitle(f)} kapağı`}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-out-quint)]"
                    />
                    <span className="absolute bottom-3 right-3 rounded-md bg-ink/85 px-2 py-1 text-xs font-bold text-paper tabular-nums">
                      {clock(f.seconds)}
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-bold text-brass-700 tabular-nums">
                    Bölüm {String(lastNo + i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-1 text-xl font-semibold group-hover:text-brand">
                    {listTitle(f)}
                  </h2>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                    {f.chapters.map((c) => c.title).join(", ")}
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
