import type { Point } from "@/content/solutions";
import { cn } from "@/lib/cn";

/**
 * Owner 2026-12-09 ("çözümlerde numaralar versek"): a row's points as a numbered list joined by a thin line. The
 * staggered scroll entrance of that request is gone: the 2026-11-11 rule (no decorative scroll motion) holds.
 */
export function StepPoints({ items, className }: { items: Point[]; className?: string }) {
  return (
    <ol className={cn("grid", className)}>
      {items.map((p, i) => (
        <li
          key={p.term || p.text}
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
