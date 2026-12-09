"use client";

import { useState } from "react";

import { VideoPlayer } from "@/components/VideoPlayer";
import { type Film, filmMedia } from "@/content/films";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/**
 * A film on its page, in the same detail as every other (owner 2026-12-09): the player with captions, its chapters
 * (each jumps the film there), and the full spoken text under "Filmin metni", split at the chapters.
 */
export function FilmSection({ film, id = "film" }: { film: Film; id?: string }) {
  const [seek, setSeek] = useState<{ at: number; n: number }>();
  const media = filmMedia(film);
  const parts = film.chapters.map((c, i) => ({
    ...c,
    lines: film.transcript.filter((l) => l.t >= c.t && l.t < (film.chapters[i + 1]?.t ?? Infinity)),
  }));

  return (
    <section id={id} aria-labelledby={`${id}-baslik`} className="scroll-mt-28 bg-paper">
      <div className="wrap py-14 md:py-20">
        <div className="max-w-2xl">
          <h2 id={`${id}-baslik`} className="title">
            {film.title}
          </h2>
          <p className="lead mt-4 text-muted">
            {film.summary} {clock(film.seconds)} dakika, Türkçe altyazılı.
          </p>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.45fr)] lg:gap-10">
          <VideoPlayer
            src={media.src}
            poster={media.poster}
            captions={media.captions}
            title={film.title}
            duration={clock(film.seconds)}
            seek={seek}
          />
          <div>
            <h3 className="text-sm font-bold text-muted">Bölümler</h3>
            <ol className="mt-3 divide-y divide-line border-y border-line">
              {film.chapters.map((c, n) => (
                <li key={c.t}>
                  <button
                    type="button"
                    onClick={() => setSeek({ at: c.t, n })}
                    className="group flex w-full items-baseline gap-3 py-3 text-left"
                  >
                    <span className="w-11 shrink-0 text-sm tabular-nums text-muted">{clock(c.t)}</span>
                    <span className="font-semibold group-hover:text-brand">{c.title}</span>
                    <span className="sr-only">, buradan oynat</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <details className="group mt-10 max-w-3xl">
          <summary className="cursor-pointer font-semibold text-brand">Filmin metni</summary>
          <div className="mt-6 space-y-8">
            {parts.map((p) => (
              <div key={p.t}>
                <h3 className="font-semibold">
                  <span className="mr-2 text-sm tabular-nums text-muted">{clock(p.t)}</span>
                  {p.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{p.lines.map((l) => l.text).join(" ")}</p>
              </div>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
