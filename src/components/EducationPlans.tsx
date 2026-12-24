// avoid-ai-design-ignore: I3 -- the check marks what every Eğitim tier carries, the same list mark as PlanCards.
import { Check, Plus } from "lucide-react";

import { PlanScene } from "@/components/PlanScene";
import {
  educationIncludes,
  educationSeparate,
  educationTiers,
} from "@/content/plans";

/**
 * Eğitim's own packages: four named cards (Fidan, Filiz, Çınar, Orman; the product's own names, each drawn at the top of its card) by the number of students, with their file space and a "Fiyat talep edin" button
 * (no price on the site, owner 2026-12-24), then once below them what every package carries and what is taken on top.
 */
export function EducationPlans({
  quoteHref,
}: {
  quoteHref: (plan: string) => string;
}) {
  const last = educationTiers[educationTiers.length - 1];
  return (
    <div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {educationTiers.map((t) => {
          return (
            <li
              key={t.name}
              className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
            >
              <PlanScene name={t.name} />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl font-bold">{t.name}</h3>
                <p className="mt-4 font-display text-[2.1rem] font-bold leading-none tracking-[-0.03em] tabular-nums">
                  {t.students}
                  <span className="ml-1.5 align-baseline text-base font-semibold tracking-normal text-muted">
                    öğrenciye kadar
                  </span>
                </p>
                <p className="mt-2 text-sm text-muted">
                  {t.storageGb} GB dosya alanı
                </p>
                <a
                  href={quoteHref(`Eğitim ${t.name}`)}
                  className="btn btn-line mt-5 w-full"
                >
                  Fiyat talep edin
                </a>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-sm text-muted">
        {last.students} öğrenciden fazlası ve ek dosya alanı için bize yazın;
        kurumunuza göre fiyat iletelim. Videolar otomatik küçültülür, dosya
        alanından az yer kaplar.
      </p>
      <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_1fr] md:gap-10">
        <div>
          <p className="text-sm font-semibold">Her pakette</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {educationIncludes.map((a) => (
              <li key={a} className="flex gap-2.5 text-sm leading-snug">
                <span
                  aria-hidden
                  className="mt-px grid size-[18px] shrink-0 place-items-center rounded-full bg-brand text-paper"
                >
                  <Check size={11} strokeWidth={3.25} />
                </span>
                {a}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">İsterseniz ayrıca</p>
          <ul className="mt-3 grid gap-2">
            {educationSeparate.map((a) => (
              <li key={a} className="flex gap-2.5 text-sm leading-snug">
                <span
                  aria-hidden
                  className="mt-px grid size-[18px] shrink-0 place-items-center rounded-full bg-brand-50 text-brand ring-1 ring-inset ring-brand/25"
                >
                  <Plus size={11} strokeWidth={3.25} />
                </span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
