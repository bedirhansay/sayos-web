import data from "./generated/tutorials.json";
import { versioned } from "./media";

export type Tutorial = (typeof data)[number];

const all: Tutorial[] = data;
/** Every tutorial's address, published or not: Next needs a non-empty list; an unpublished one answers 404. */
export const tutorialSlugs = all.map((t) => t.slug);

/**
 * Owner 2026-12-22: the training videos leave the public site and move into the app ("Eğitim merkezi"), because they
 * show the whole product to anyone passing by. While false, no training video is published here: the hub, the
 * players, the links, the sitemap and the files under /media/egitim all answer as if they did not exist.
 */
export const TRAINING_PUBLIC = false;

/**
 * Published training videos: only those with a Sayos render (scripts/build-videos.mjs sets `video`). Each one appears
 * on its own, as it is delivered; the hub, links and sitemap follow this list, never a hand-set switch per place.
 */
export const tutorials: Tutorial[] = TRAINING_PUBLIC ? all.filter((t) => t.video) : [];
/** The number shown on the site: 1–n without gaps (a held chapter, e.g. an unreleased module, takes its place back
 * when it is published). Addresses and file names keep the source number `no`. */
export const shownNo = (t: Tutorial) => String(tutorials.indexOf(t) + 1).padStart(2, "0");
export const tutorialBySlug = (slug: string) =>
  tutorials.find((t) => t.slug === slug);
/** The training section exists once one video is published. */
export const trainingVisible = tutorials.length > 0;
/** A tutorial's lesson text whether or not its video is out yet (the feature pages' "Adım adım"). */
export const lessonsBySlug = (slug: string) => all.find((t) => t.slug === slug);

/** Where a lesson starts in its video (from its title card's caption); absent without captions. */
export const lessonStart = (l: Tutorial["lessons"][number]) =>
  "t" in l && typeof l.t === "number" ? l.t : undefined;
/** The lessons that have a start: the video's chapters. */
export const chapters = (t: Tutorial) =>
  t.lessons.flatMap((l) =>
    lessonStart(l) === undefined
      ? []
      : [{ t: lessonStart(l)!, title: l.title }],
  );

/** Whole minutes for running text ("6 dakika", owner 2026-12-20); `clock` stays for the player's 6:00 label. */
export const minutes = (seconds: number) => Math.max(1, Math.round(seconds / 60));

export const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/** The lessons that fit a search snippet (155 characters), in order. */
export const tutorialDescription = (t: Tutorial) => {
  const tail = `. Adım adım, ${minutes(t.seconds)} dakika.`;
  let list = "";
  for (const l of t.lessons) {
    const next = `${list ? `${list}, ` : ""}${l.title.toLocaleLowerCase("tr")}`;
    if (`Sayos eğitim videosu: ${next}${tail}`.length > 155) break;
    list = next;
  }
  return `Sayos eğitim videosu: ${list}${tail}`;
};

export const anchor = (s: string) =>
  s
    .toLocaleLowerCase("tr")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .replace(/â/g, "a")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** A published tutorial's files, at addresses that change with their content. */
export const tutorialMedia = (t: Tutorial) => ({
  src: versioned(t.v, `/media/egitim/${t.file}.mp4`),
  poster: versioned(t.v, `/media/egitim/${t.file}.webp`),
  captions: t.captions
    ? versioned(t.v, `/media/egitim/${t.file}.vtt`)
    : undefined,
});
