import {
  ChapterButton,
  ChapteredPlayer,
  VideoChapters,
} from "@/components/VideoChapters";
import { type Film, filmMedia } from "@/content/films";
import { minutes } from "@/content/tutorials";

const clock = (s: number) =>
  `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/**
 * A film on its page, in the same detail as every other (owner 2026-12-09): the player with captions, its chapters
 * (each jumps the film there), and the full spoken text under "Filmin metni", split at the chapters. A promo has no
 * chapters: its title, summary and text stand beside the player, the text as one paragraph.
 */
export function FilmSection({
  film,
  id = "film",
  rail = false,
  band = false,
}: {
  film: Film;
  id?: string;
  /** The home's narrower framed column instead of the page width. */
  rail?: boolean;
  /** A full-width light green band behind it (the home). */
  band?: boolean;
}) {
  const media = filmMedia(film);
  const chaptered = film.chapters.length > 0;
  const parts = (chaptered ? film.chapters : [{ t: 0, title: "" }]).map(
    (c, i) => ({
      ...c,
      lines: film.transcript.filter(
        (l) => l.t >= c.t && l.t < (film.chapters[i + 1]?.t ?? Infinity),
      ),
    }),
  );

  const head = (
    <div className="max-w-2xl">
      <h2 id={`${id}-baslik`} className="title">
        {film.title}
      </h2>
      <p className="lead mt-4 text-muted">
        {film.summary} {minutes(film.seconds)} dakika, Türkçe altyazılı.
      </p>
    </div>
  );
  const player = (
    <ChapteredPlayer
      id={`${id}-oynatici`}
      src={media.src}
      poster={media.poster}
      captions={media.captions}
      title={film.title}
      duration={clock(film.seconds)}
    />
  );
  const text = film.transcript.length > 0 && (
    <details className={chaptered ? "group mt-10 max-w-3xl" : "group lg:mt-8"}>
      <summary className="cursor-pointer font-semibold text-brand">
        Filmin metni
      </summary>
      <div className="mt-6 space-y-8">
        {parts.map((p) => (
          <div key={p.t}>
            {p.title && (
              <h3 className="font-semibold">
                <span className="mr-2 text-sm tabular-nums text-muted">
                  {clock(p.t)}
                </span>
                {p.title}
              </h3>
            )}
            <p className="mt-2 leading-relaxed text-muted">
              {p.lines.map((l) => l.text).join(" ")}
            </p>
          </div>
        ))}
      </div>
    </details>
  );

  return (
    <VideoChapters playerId={`${id}-oynatici`}>
      <section
        id={id}
        aria-labelledby={`${id}-baslik`}
        className={band ? "scroll-mt-28 band-mint" : "scroll-mt-28 bg-paper"}
      >
        <div className={rail ? "rail py-16 md:py-24" : "wrap py-14 md:py-20"}>
          {chaptered ? (
            <>
              {head}
              <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.45fr)] lg:gap-10">
                {player}
                <div>
                  <h3 className="text-sm font-bold text-muted">Bölümler</h3>
                  <ol className="mt-3 divide-y divide-line border-y border-line">
                    {film.chapters.map((c) => (
                      <li key={c.t}>
                        <ChapterButton
                          at={c.t}
                          title={c.title}
                          className="py-3"
                        />
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              {text}
            </>
          ) : (
            // Phone: title, player, text. Wide: title and text on the left, the player beside both.
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:grid-rows-[1fr_1fr] lg:gap-x-14 lg:gap-y-0">
              <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
                {head}
              </div>
              <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
                {player}
              </div>
              <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
                {text}
              </div>
            </div>
          )}
        </div>
      </section>
    </VideoChapters>
  );
}
