"use client";

import { Gauge, Play } from "lucide-react";
import { Img } from "@/components/Img";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";

type Props = {
  src: string;
  poster: string;
  title: string;
  /** "2:05" style label shown on the poster. */
  duration?: string;
  captions?: string;
  aspect?: "16/9" | "9/16";
  className?: string;
  priority?: boolean;
  /** Play from this second; a new object (`n` changes) jumps again, e.g. a chapter list under the film. */
  seek?: { at: number; n: number };
  /** Speed the video opens at; the visitor can change it. Films cut to music stay at 1 (the default). */
  rate?: number;
};

const RATES = [0.75, 1, 1.25, 1.5, 1.75, 2];
const rateLabel = (r: number) => `${r.toLocaleString("tr-TR")}x`;

/**
 * Poster first, video on demand: nothing heavier than the poster image loads
 * until the visitor presses play.
 */
export function VideoPlayer({
  src,
  poster,
  title,
  duration,
  captions,
  aspect = "16/9",
  className,
  priority,
  seek,
  rate = 1,
}: Props) {
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(rate);
  const [menu, setMenu] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const start = useRef(0);

  // Speed is set on the element and nothing else: muted, volume and the source stay as the visitor left them
  // (owner 2026-12-10: sound went away after a speed change). `defaultPlaybackRate` keeps the speed when the
  // browser reloads the source (load() resets playbackRate to it); pitch stays natural for the voice-over.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.defaultPlaybackRate = speed;
    if (v.playbackRate !== speed) v.playbackRate = speed;
    v.preservesPitch = true;
  }, [speed, playing]);

  useEffect(() => {
    if (!menu) return;
    const close = (e: Event) => {
      if (
        e instanceof KeyboardEvent
          ? e.key === "Escape"
          : !menuRef.current?.contains(e.target as Node)
      )
        setMenu(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [menu]);

  useEffect(() => {
    if (!seek) return;
    start.current = seek.at;
    const v = ref.current;
    if (v) {
      v.currentTime = seek.at;
      void v.play();
    } else setPlaying(true);
  }, [seek]);

  // cacheComponents keeps a page the visitor left in a hidden <Activity>: its DOM stays, so a playing video would go
  // on sounding on the next page. Hiding runs effect cleanups, so pause there (owner 2026-12-09: film kept playing).
  useEffect(() => {
    const v = ref.current;
    return () => v?.pause();
  }, [playing]);

  return (
    <div
      className={cn("frame frame-dark on-dark relative bg-paper", className)}
      style={{ aspectRatio: aspect.replace("/", " / ") }}
    >
      {playing ? (
        <video
          ref={ref}
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          preload="auto"
          className="absolute inset-0 size-full object-contain"
          aria-label={title}
          // The speed lives in the menu below; the browser's own speed item would be a second, unsynced one.
          controlsList="noplaybackrate"
          onLoadedMetadata={(e) => {
            const v = e.currentTarget;
            v.playbackRate = speed;
            if (start.current) v.currentTime = start.current;
          }}
          // Safari's own speed menu stays: the label follows whatever set the speed.
          onRateChange={(e) => setSpeed(e.currentTarget.playbackRate)}
        >
          {captions && (
            <track kind="captions" src={captions} srcLang="tr" label="Türkçe" />
          )}
        </video>
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 size-full text-left"
        >
          <Img
            src={poster}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="object-cover"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-paper/70 via-transparent to-transparent" />
          {/* On a phone the poster is ~190 px tall: a smaller button and title keep to the bottom strip, off the
              screens the cover shows (owner 2026-12-11, new film cover). */}
          <span className="absolute bottom-3 left-3 flex items-center gap-2.5 sm:bottom-6 sm:left-6 sm:gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-brass text-paper transition-transform duration-200 group-hover:scale-105 sm:size-16">
              <Play
                fill="currentColor"
                className="size-[18px] translate-x-0.5 sm:size-6"
              />
            </span>
            <span className="text-ink">
              <span className="block text-sm leading-tight font-bold sm:text-base">
                {title}
              </span>
              {duration && (
                <span className="block text-xs text-muted sm:text-sm">
                  {duration}
                </span>
              )}
              {/* The button is named by what it shows, plus what it does. */}
              <span className="sr-only"> oynat</span>
            </span>
          </span>
        </button>
      )}
      {playing && (
        <div
          ref={menuRef}
          className="absolute right-3 top-3 z-10 text-sm text-white"
        >
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={menu}
            aria-label={`Oynatma hızı ${rateLabel(speed)}`}
            onClick={() => setMenu((m) => !m)}
            className="flex h-9 items-center gap-1.5 rounded-md bg-black/60 px-2.5 font-semibold tabular-nums transition-colors hover:bg-black/80"
          >
            <Gauge size={16} aria-hidden />
            {rateLabel(speed)}
          </button>
          {menu && (
            <div
              role="menu"
              aria-label="Oynatma hızı"
              // Phone: a 3×2 grid beside the button, so it fits a 200 px tall player; wider: a list under it.
              className="absolute right-full top-0 mr-2 grid w-max grid-cols-3 overflow-hidden rounded-md bg-black/90 py-1 sm:right-0 sm:top-11 sm:mr-0 sm:w-32 sm:grid-cols-1"
            >
              {RATES.map((r) => (
                <button
                  key={r}
                  type="button"
                  role="menuitemradio"
                  aria-checked={r === speed}
                  onClick={() => {
                    setSpeed(r);
                    setMenu(false);
                  }}
                  className="flex h-8 w-full items-center gap-1.5 px-2.5 text-left sm:h-9 sm:gap-2 sm:px-3 tabular-nums hover:bg-white/15 aria-checked:font-bold"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "size-1.5 rounded-full",
                      r === speed ? "bg-white" : "bg-transparent",
                    )}
                  />
                  {r === 1 ? "Normal" : rateLabel(r)}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
