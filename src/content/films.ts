import data from "./generated/films.json";

/** A film with voice-over, built by scripts/build-videos.mjs only when its video, subtitles and chapters are all in. */
export type Film = {
  slug: string;
  title: string;
  summary: string;
  /** The add-on page (/solutions/<addon>) that shows it. */
  addon: string;
  /** A caption track; false when the subtitles are burned into the picture. */
  captions: boolean;
  seconds: number;
  /** YYYY-MM-DD of the render. */
  published: string;
  chapters: { t: number; title: string }[];
  transcript: { t: number; text: string }[];
};

export const films: Film[] = data as Film[];
export const filmForAddon = (addon: string) =>
  films.find((f) => f.addon === addon);
/** Where a film plays: its add-on page, at the film section. */
export const filmPath = (f: Film) => `/solutions/${f.addon}#film`;
export const filmMedia = (f: Film) => ({
  src: `/media/film/${f.slug}.mp4`,
  poster: `/media/film/${f.slug}.webp`,
  captions: f.captions ? `/media/film/${f.slug}.vtt` : undefined,
});
