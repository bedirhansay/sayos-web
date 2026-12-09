"use client";

import { useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

import { cn } from "@/lib/cn";

const noSubscribe = () => () => {};

/**
 * The problem cards as one list. The server sends all of them, so without JavaScript every card is there; once the
 * page is live, phones (<640px) show the first three and fold the rest behind "Tümünü gör" (one list, so wide
 * screens always get one even grid). A tap moves focus to the first revealed card, because the button goes away.
 */
export function ProblemsMore({ children }: { children: ReactNode }) {
  const live = useSyncExternalStore(noSubscribe, () => true, () => false);
  const [opened, setOpened] = useState(false);
  const folded = live && !opened;
  const list = useRef<HTMLUListElement>(null);
  const id = useId();

  return (
    <>
      <ul
        id={id}
        ref={list}
        className={cn(
          "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
          folded && "max-sm:[&>li:nth-child(n+4)]:hidden",
        )}
      >
        {children}
      </ul>
      {folded && (
        <button
          type="button"
          aria-expanded="false"
          aria-controls={id}
          onClick={() => {
            setOpened(true);
            requestAnimationFrame(() => list.current?.querySelector<HTMLElement>("[data-first-more]")?.focus());
          }}
          className="link mt-4 inline-flex min-h-11 cursor-pointer items-center sm:hidden"
        >
          Tümünü gör
        </button>
      )}
    </>
  );
}
