import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import {
  ChapterButton,
  ChapteredPlayer,
  VideoChapters,
} from "@/components/VideoChapters";
import { features } from "@/content/features";
import { filmPath, films } from "@/content/films";
import {
  anchor,
  chapters,
  clock,
  lessonStart,
  shownNo,
  tutorialBySlug,
  tutorialDescription,
  tutorialMedia,
  tutorialSlugs,
  tutorials,
} from "@/content/tutorials";
import { pageMetadata, videoLd } from "@/lib/seo";

// Owner 2026-12-19: the portal episodes link their short film (it plays on /solutions/education, not in the list).
const INTRO_FILM: Record<string, string> = { "parent-portal": "veli-portali", "teacher-portal": "ogretmen-portali" };

export function generateStaticParams() {
  return tutorialSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/training/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = tutorialBySlug(slug);
  if (!t) return {};
  return pageMetadata({
    path: `/training/${t.slug}`,
    title: `${t.title}, eğitim videosu`,
    description: tutorialDescription(t),
    type: "video.other",
    image: {
      url: `/training/${t.slug}/opengraph-image`,
      width: 1200,
      height: 630,
      alt: t.title,
    },
  });
}

export default async function TutorialPage({
  params,
}: PageProps<"/training/[slug]">) {
  const { slug } = await params;
  const t = tutorialBySlug(slug);
  if (!t) notFound();
  const introFilm = films.find((f) => f.slug === INTRO_FILM[t.slug]);
  const index = tutorials.indexOf(t);
  const prev = tutorials[index - 1];
  const next = tutorials[index + 1];
  const related = features.filter((f) => f.tutorials.includes(t.slug));

  return (
    <>
      <JsonLd
        data={videoLd({
          name: `Sayos eğitimi: ${t.title}`,
          description: tutorialDescription(t),
          seconds: t.seconds,
          contentUrl: tutorialMedia(t).src,
          thumbnailUrl: tutorialMedia(t).poster,
          pagePath: `/training/${t.slug}`,
          uploadDate: t.published || undefined,
          transcript: t.lessons
            .map((l) => `${l.title}: ${l.steps.join(". ")}.`)
            .join("\n"),
          chapters: chapters(t),
        })}
      />
      <PageHero
        crumbs={[
          { name: "Eğitim", path: "/training" },
          { name: t.title, path: `/training/${t.slug}` },
        ]}
        title={t.title}
        lead={`Bölüm ${shownNo(t)} · ${clock(t.seconds)} · ${t.lessons.length} işlem`}
      />
      <VideoChapters playerId="oynatici">
        <section className="bg-paper pb-16 pt-10 md:pb-20">
          <div className="wrap">
            {introFilm ? (
              <p className="mb-6 text-[0.95rem] text-muted">
                <Link href={filmPath(introFilm)} className="link">
                  Kısa tanıtım filmini izleyin ({clock(introFilm.seconds)})
                </Link>
              </p>
            ) : null}
            <ChapteredPlayer
              id="oynatici"
              src={tutorialMedia(t).src}
              poster={tutorialMedia(t).poster}
              title={t.title}
              duration={clock(t.seconds)}
              captions={tutorialMedia(t).captions}
              priority
            />
          </div>
        </section>
        <section aria-labelledby="adimlar" className="bg-paper">
          <div className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)]">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <h2 id="adimlar" className="title">
                Bu bölümde
              </h2>
              <ul className="mt-6 space-y-2 text-[0.96rem]">
                {t.lessons.map((l) => (
                  <li key={l.title}>
                    {lessonStart(l) !== undefined ? (
                      <ChapterButton at={lessonStart(l)!} title={l.title} />
                    ) : (
                      <a href={`#${anchor(l.title)}`} className="link">
                        {l.title}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
              {related.length > 0 && (
                <div className="mt-10">
                  <h3 className="text-sm font-bold text-muted">
                    İlgili özellikler
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {related.map((f) => (
                      <li key={f.slug}>
                        <Link href={`/features/${f.slug}`} className="link">
                          {f.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className="space-y-12">
              {t.lessons.map((l) => (
                <article
                  key={l.title}
                  id={anchor(l.title)}
                  className="scroll-mt-24 pt-6"
                >
                  <h3 className="text-xl font-semibold">{l.title}</h3>
                  <ol className="mt-5 space-y-3">
                    {l.steps.map((step, i) => (
                      <li key={step} className="flex gap-3.5 leading-snug">
                        <span className="grid size-7 shrink-0 place-items-center rounded-md bg-mist text-sm font-bold text-brand tabular-nums">
                          {i + 1}
                        </span>
                        <span className="pt-1">{step}</span>
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </div>
        </section>
      </VideoChapters>
      <nav aria-label="Bölümler" className="border-t border-line bg-paper">
        <div className="wrap grid gap-4 py-10 sm:grid-cols-2">
          {prev ? (
            <Link
              href={`/training/${prev.slug}`}
              className="group rounded-[var(--radius-frame)] border border-line p-5 hover:border-sage"
            >
              <span className="text-sm text-muted">Önceki bölüm</span>
              <span className="mt-1 block font-semibold group-hover:text-brand">
                {prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={`/training/${next.slug}`}
              className="group rounded-[var(--radius-frame)] border border-line p-5 text-right hover:border-sage"
            >
              <span className="text-sm text-muted">Sonraki bölüm</span>
              <span className="mt-1 block font-semibold group-hover:text-brand">
                {next.title}
              </span>
            </Link>
          )}
        </div>
      </nav>
      <CtaBand title="Kendi ofisinizde deneyin" />
    </>
  );
}
