"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import type { Point } from "@/content/solutions";
import { cn } from "@/lib/cn";

const noSubscribe = () => () => {};

/**
 * Owner 2026-12-09 ("çözümlerde numaralar versek, sırayla alt alta eklenerek gelse"): a row's points as a numbered
 * list joined by a thin line; when the list first scrolls into view the items come in one after another. The server
 * sends them visible, so without JavaScript or with reduced motion nothing waits (the CSS only arms the entrance once
 * the page is live, under `prefers-reduced-motion: no-preference`).
 */
export function StepPoints({ items, className }: { items: Point[]; className?: string }) {
  const live = useSyncExternalStore(noSubscribe, () => true, () => false);
  const ref = useRef<HTMLOListElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ol ref={ref} data-steps={live ? (shown ? "in" : "armed") : undefined} className={cn("grid", className)}>
      {items.map((p, i) => (
        <li
          key={p.term || p.text}
          style={{ "--i": i } as React.CSSProperties}
          className="step-item relative grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 pb-5 last:pb-0"
        >
          <span
            aria-hidden
            className="relative z-10 grid size-9 place-items-center rounded-[10px] bg-brand-50 font-display text-sm font-bold tabular-nums text-brand"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0 pt-1.5">
            {p.term ? (
              <>
                <strong className="block font-semibold text-ink">{p.term.replace(/:$/, "")}</strong>
                <span className="mt-0.5 block leading-relaxed text-muted">
                  {p.text.charAt(0).toLocaleUpperCase("tr-TR") + p.text.slice(1)}
                </span>
              </>
            ) : (
              <span className="block leading-relaxed">{p.text}</span>
            )}
          </span>
        </li>
      ))}
    </ol>
  );
}
