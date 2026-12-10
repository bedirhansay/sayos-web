import { videoLd } from "@/lib/seo";
import data from "./generated/films.json";
import { versioned } from "./media";

/**
 * A film with voice-over, built by scripts/build-videos.mjs only when its video and text are in (a module film also
 * needs its chapters). `kind` says what it is: a module's film (its add-on page, numbered with the training videos)
 * or a promo (the advertisement: no chapters, shown on a page of its own choosing).
 */
export type Film = {
  slug: string;
  /** Content version of its files (scripts/build-videos.mjs): part of every media address. */
  v: string;
  kind: "module" | "promo";
  title: string;
  summary: string;
  /** The page that plays it, at its `#film` section. */
  place: string;
  /** A module film's add-on (/solutions/<addon>). */
  addon?: string;
  /** A caption track; false when the subtitles are burned into the picture. */
  captions: boolean;
  seconds: number;
  /** YYYY-MM-DD of the render. */
  published: string;
  /** Empty for a promo. */
  chapters: { t: number; title: string }[];
  transcript: { t: number; text: string }[];
};

type Raw = Omit<Film, "kind" | "place"> & Partial<Pick<Film, "kind" | "place">>;

/** Films built before `kind` / `place` existed were all module films on their add-on page. */
export const films: Film[] = (data as Raw[]).map((f) => ({
  ...f,
  kind: f.kind ?? "module",
  place: f.place ?? `/solutions/${f.addon}`,
}));
/** The modules' films: the training hub numbers them after the training videos. */
export const moduleFilms = films.filter((f) => f.kind === "module");
export const filmForAddon = (addon: string) =>
  moduleFilms.find((f) => f.addon === addon);
/** The film a page plays (home "/", "/features" …). */
export const filmForPlace = (place: string) =>
  films.find((f) => f.place === place);
/** Where a film plays: its page, at the film section. */
export const filmPath = (f: Film) => `${f.place}#film`;
export const filmMedia = (f: Film) => ({
  src: versioned(f.v, `/media/film/${f.slug}.mp4`),
  poster: versioned(f.v, `/media/film/${f.slug}.webp`),
  captions: f.captions
    ? versioned(f.v, `/media/film/${f.slug}.vtt`)
    : undefined,
});

/** The film's VideoObject for search engines, on the page that plays it. */
export const filmLd = (f: Film) =>
  videoLd({
    name: `Sayos ${f.title}`,
    description: f.summary,
    seconds: f.seconds,
    contentUrl: filmMedia(f).src,
    thumbnailUrl: filmMedia(f).poster,
    pagePath: f.place,
    uploadDate: f.published,
    transcript: f.transcript.map((l) => l.text).join(" "),
    ...(f.chapters.length ? { chapters: f.chapters } : {}),
  });
