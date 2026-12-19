import { videoLd } from "@/lib/seo";
import data from "./generated/films.json";
import { versioned } from "./media";
import { chapters, type Tutorial, tutorialMedia, tutorials } from "./tutorials";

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
  /** Its section's id on the page when the page plays more than one film (default `film`). */
  section?: string;
  /** A caption track; false when the subtitles are burned into the picture. */
  captions: boolean;
  seconds: number;
  /** YYYY-MM-DD of the render. */
  published: string;
  /** Empty for a promo. */
  chapters: { t: number; title: string }[];
  transcript: { t: number; text: string }[];
  /** Files elsewhere than /media/film (a training video shown as a film section). */
  media?: { src: string; poster: string; captions?: string };
};

type Raw = Omit<Film, "kind" | "place"> &
  Partial<Pick<Film, "kind" | "place">> & {
    /** Further pages that play the same film, each with its own heading. */
    also?: { place: string; title: string; summary?: string }[];
  };

/**
 * One entry per page that plays a film: a film shown on several pages (`also`) keeps its files and text and takes
 * that page's heading. Films built before `kind` / `place` existed were all module films on their add-on page.
 */
export const films: Film[] = (data as Raw[]).flatMap(({ also = [], ...f }) => {
  const film: Film = {
    ...f,
    kind: f.kind ?? "module",
    place: f.place ?? `/solutions/${f.addon}`,
  };
  return [film, ...also.map((a) => ({ ...film, ...a }))];
});

/**
 * The portals' one video each is their training video "tüm dersler" (owner 2026-12-20): the Eğitim page plays it in
 * the portal's own section; the training hub lists it once, as the training video.
 */
const PORTAL_SECTIONS: { slug: string; section: string; summary: string }[] = [
  {
    slug: "parent-portal",
    section: "veli-portali",
    summary:
      "Velinin telefonunda okul günü, ders ders: erişim koduyla giriş, çocukların bugünü, mesajlar, anılar, ödev ve karne, etkinlik, okul çıkışı, belgeler, bildirimler, günlük karne, yemek listesi ve alerji, ilaç.",
  },
  {
    slug: "teacher-portal",
    section: "ogretmen-portali",
    summary:
      "Öğretmenin telefonunda okul günü, ders ders: giriş, bugünkü dersler, yoklama, ödev, anı paylaşma, veli mesajları, öğrenci teslimi, karne, Sayfam, görevler ve talepler, günlük karne, ilaç.",
  },
];
const asFilm = (t: Tutorial, p: (typeof PORTAL_SECTIONS)[number]): Film => ({
  slug: t.slug,
  v: t.v,
  kind: "module",
  title: t.title,
  summary: p.summary,
  place: "/solutions/education",
  addon: "education",
  section: p.section,
  captions: t.captions,
  seconds: t.seconds,
  published: t.published,
  chapters: chapters(t),
  transcript: [],
  media: tutorialMedia(t),
});
films.push(
  ...PORTAL_SECTIONS.flatMap((p) => {
    const t = tutorials.find((x) => x.slug === p.slug);
    return t ? [asFilm(t, p)] : [];
  }),
);
/** The modules' films: the training hub numbers them after the training videos. */
export const moduleFilms = films.filter((f) => f.kind === "module");
/** Films listed on /training after the chapters (owner 2026-12-19: the portal films, a section of their page, are not). */
export const trainingFilms = moduleFilms.filter((f) => !f.section);
export const filmForAddon = (addon: string) =>
  moduleFilms.find((f) => f.addon === addon);
/** Every film of an add-on, its main film first (the portals' films follow the Eğitim film). */
export const filmsForAddon = (addon: string) =>
  moduleFilms.filter((f) => f.addon === addon);
/** The film a page plays (home "/", "/features" …). */
export const filmForPlace = (place: string) =>
  films.find((f) => f.place === place);
/** Where a film plays: its page, at the film section. */
export const filmPath = (f: Film) => `${f.place}#${f.section ?? "film"}`;
export const filmMedia = (f: Film): NonNullable<Film["media"]> =>
  f.media ?? {
  src: versioned(f.v, `/media/film/${f.slug}.mp4`),
  poster: versioned(f.v, `/media/film/${f.slug}.webp`),
  captions: f.captions
    ? versioned(f.v, `/media/film/${f.slug}.vtt`)
    : undefined,
  };

/** The film's VideoObject for search engines, on the page that plays it. */
export const filmLd = (f: Film) =>
  videoLd({
    name: f.title.startsWith("Sayos") ? f.title : `Sayos ${f.title}`,
    description: f.summary,
    seconds: f.seconds,
    contentUrl: filmMedia(f).src,
    thumbnailUrl: filmMedia(f).poster,
    pagePath: f.place,
    uploadDate: f.published,
    transcript: f.transcript.map((l) => l.text).join(" "),
    ...(f.chapters.length ? { chapters: f.chapters } : {}),
  });
