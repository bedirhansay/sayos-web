"use client";

import { createContext, type ReactNode, useContext, useState } from "react";

import { VideoPlayer } from "@/components/VideoPlayer";

const clock = (s: number) =>
  `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

type Seek = { at: number; n: number };
const Ctx = createContext<{ seek?: Seek; jump: (at: number) => void } | null>(
  null,
);

/**
 * One way to jump inside a video, for films and training videos alike (owner 2026-12-09: every video in the same
 * detail): the player and its chapter buttons may sit in different sections of a page; this connects them.
 */
export function VideoChapters({
  children,
  playerId,
}: {
  children: ReactNode;
  playerId: string;
}) {
  // `?t=<second>` (the chapter links search engines show) starts the video there. Only the player's effect reads it,
  // so the server's empty state renders the same markup.
  const [seek, setSeek] = useState<Seek | undefined>(() => {
    if (typeof window === "undefined") return undefined;
    const t = Number(new URLSearchParams(window.location.search).get("t"));
    return Number.isInteger(t) && t > 0 ? { at: t, n: 0 } : undefined;
  });
  const jump = (at: number) => {
    setSeek((s) => ({ at, n: (s?.n ?? 0) + 1 }));
    // The list may be far below the player: bring the player back into view.
    document
      .getElementById(playerId)
      ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };
  return <Ctx.Provider value={{ seek, jump }}>{children}</Ctx.Provider>;
}

export function ChapteredPlayer({
  id,
  ...props
}: Omit<Parameters<typeof VideoPlayer>[0], "seek"> & { id: string }) {
  const ctx = useContext(Ctx);
  return (
    <div id={id} className="scroll-mt-28">
      <VideoPlayer {...props} seek={ctx?.seek} />
    </div>
  );
}

/** "M:SS Title" that plays the video from there. */
export function ChapterButton({
  at,
  title,
  className = "",
}: {
  at: number;
  title: string;
  className?: string;
}) {
  const ctx = useContext(Ctx);
  return (
    <button
      type="button"
      onClick={() => ctx?.jump(at)}
      className={`group flex w-full items-baseline gap-3 text-left ${className}`}
    >
      <span className="w-11 shrink-0 text-sm tabular-nums text-muted">
        {clock(at)}
      </span>
      <span className="font-semibold group-hover:text-brand">{title}</span>
      <span className="sr-only">, buradan oynat</span>
    </button>
  );
}
