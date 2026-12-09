"use client";

import { useId, useState } from "react";

import { cn } from "@/lib/cn";

/**
 * Question cards (owner 2026-12-09: the ruled rows looked bare). Each question is a soft card with its number and a
 * round toggle; the open one lifts onto the surface with a brand edge. One answer opens at a time; it grows from 0fr
 * to 1fr when the reader taps, so the only motion here is the one the reader asked for.
 */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();
  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => {
        const on = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "rounded-2xl border transition-colors duration-200 motion-reduce:transition-none",
              on ? "border-brand/40 bg-surface shadow-[0_12px_32px_-20px_rgb(12_31_28/0.35)]" : "border-line bg-surface/60 hover:border-brand/30",
            )}
          >
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="flex min-h-16 w-full cursor-pointer items-center gap-4 px-5 py-4 text-left text-[1.02rem] font-semibold leading-snug md:px-6"
              >
                <span aria-hidden className="w-6 shrink-0 font-display text-sm font-bold tabular-nums text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">{item.q}</span>
                <span
                  aria-hidden
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full border font-display text-lg font-normal leading-none transition-[transform,background-color,color] duration-200 motion-reduce:transition-none",
                    on ? "rotate-45 border-transparent bg-brand text-surface" : "border-line text-muted",
                  )}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={`${id}-${i}`}
              role="region"
              className={cn(
                "grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none",
                on ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden" inert={!on}>
                <p className="max-w-3xl pb-5 pl-[3.75rem] pr-6 leading-relaxed text-muted md:pl-[4.25rem]">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
