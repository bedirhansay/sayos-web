// avoid-ai-design-ignore: I3 -- Check is the list mark of every plan and feature list; the add-on icons match the app's own module icons.
import { Check, Plus } from "lucide-react";

import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { planNames, planRows } from "@/content/plans";

/** A plan's own lines: what it adds over the one before it, and the add-ons it can take. All from `planRows`. */
const planOf = (i: number) => {
  const cell = (label: string) => planRows.find((r) => r.label === label)?.cells[i];
  const added = planRows
    .filter((r) => r.cells[i] === true && (i === 0 || r.cells[i - 1] !== true))
    .map((r) => r.label);
  const extras = planRows.filter((r) => r.cells[i] === "ek").map((r) => r.label);
  return {
    name: planNames[i],
    users: String(cell("Kullanıcı")),
    storage: String(cell("Dosya alanı")),
    limits: String(cell("Şube / cari / personel")),
    added,
    extras,
  };
};

/**
 * Owner 2026-12-09 ("fiyatlar sayfasının tasarımı felaket"): the packages as five cards — users large, the file space,
 * what each adds over the one before, the add-ons it can take — with the full table below for the details. Kurumsal
 * is marked as the plan every new firm tries for 30 days (a fact, not a "most popular" claim). No prices.
 */
export function PlanCards({ quoteHref }: { quoteHref: (plan: string) => string }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {planNames.map((_, i) => {
        const p = planOf(i);
        const free = i === 0;
        const trial = i === planNames.length - 1;
        return (
          <li
            key={p.name}
            className={cn(
              "relative flex flex-col rounded-2xl border p-5",
              trial ? "band-dark border-transparent" : "border-line bg-surface",
            )}
          >
            {trial && (
              <span className="absolute -top-3 left-5 rounded-md bg-brand px-2 py-0.5 text-xs font-semibold text-paper">
                30 gün deneyin
              </span>
            )}
            <h3 className="font-display text-xl font-bold">{p.name}</h3>
            <p className="mt-4 font-display text-[2.1rem] font-bold leading-none tracking-[-0.03em] tabular-nums">
              {p.users}
              <span className="ml-1.5 align-baseline text-base font-semibold tracking-normal text-muted">kullanıcı</span>
            </p>
            <p className="mt-2 text-sm text-muted">
              {p.storage} dosya alanı
              {free ? ` · ${p.limits} şube / cari / personel` : ""}
            </p>
            <a
              href={free ? site.app.register : quoteHref(p.name)}
              className={cn("btn mt-5 w-full", trial ? "btn-brass" : "btn-line")}
            >
              {free ? "Ücretsiz başlayın" : "Fiyat talep edin"}
            </a>
            <div className="mt-5 border-t border-line pt-4">
              <p className="text-xs font-semibold text-muted">
                {free ? "Neler var" : `${planNames[i - 1]} paketindeki her şey, artı`}
              </p>
              <ul className="mt-2.5 grid gap-2">
                {(p.added.length ? p.added : ["Daha fazla kullanıcı ve alan"]).map((a) => (
                  <li key={a} className="flex gap-2.5 text-sm leading-snug">
                    <span aria-hidden className="mt-px grid size-[18px] shrink-0 place-items-center rounded-full bg-brand text-paper">
                      <Check size={11} strokeWidth={3.25} />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
              {p.extras.length > 0 && (
                <>
                  <p className="mt-4 text-xs font-semibold text-muted">Ek hizmet olarak</p>
                  <ul className="mt-2 grid gap-1.5">
                    {p.extras.map((a) => (
                      <li key={a} className="flex gap-2.5 text-sm leading-snug">
                        <span aria-hidden className="mt-px grid size-[18px] shrink-0 place-items-center rounded-full bg-brand-50 text-brand ring-1 ring-inset ring-brand/25">
                          <Plus size={11} strokeWidth={3.25} />
                        </span>
                        {a}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
