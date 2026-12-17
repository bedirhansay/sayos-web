// avoid-ai-design-ignore: I3 -- the check marks what every Eğitim tier carries, the same list mark as PlanCards.
import { Check, Plus } from "lucide-react";

import { educationExtra, educationIncludes, educationSeparate, educationTiers, lira } from "@/content/plans";

/**
 * Eğitim's own prices (owner 2026-12-16): four cards by the number of students, the price large, yearly and VAT
 * not included, then once below them what every tier carries and what is taken on top. Buying stays a request.
 */
export function EducationPlans({ quoteHref }: { quoteHref: (plan: string) => string }) {
  const last = educationTiers[educationTiers.length - 1];
  return (
    <div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {educationTiers.map((t) => {
          const name = `${t.students} öğrenci`;
          return (
            <li key={t.students} className="flex flex-col rounded-2xl border border-line bg-surface p-5">
              <h3 className="font-display text-xl font-bold">
                {t.students}
                <span className="ml-1.5 text-base font-semibold text-muted">öğrenciye kadar</span>
              </h3>
              <p className="mt-4 font-display text-[2.1rem] font-bold leading-none tracking-[-0.03em] tabular-nums">
                {lira(t.price)}
              </p>
              <p className="mt-2 text-sm text-muted">yıllık, KDV hariç</p>
              <p className="mt-3 text-sm">{t.storageGb} GB dosya alanı</p>
              <a href={quoteHref(`Eğitim ${name}`)} className="btn btn-line mt-5 w-full">
                Talep edin
              </a>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-sm text-muted">
        {last.students} öğrenciden fazlası için her ek {educationExtra.students} öğrenci yıllık {lira(educationExtra.price)},
        KDV hariç. Videolar otomatik küçültülür, dosya alanından az yer kaplar.
      </p>
      <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_1fr] md:gap-10">
        <div>
          <p className="text-sm font-semibold">Her pakette</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {educationIncludes.map((a) => (
              <li key={a} className="flex gap-2.5 text-sm leading-snug">
                <span aria-hidden className="mt-px grid size-[18px] shrink-0 place-items-center rounded-full bg-brand text-paper">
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
                <span aria-hidden className="mt-px grid size-[18px] shrink-0 place-items-center rounded-full bg-brand-50 text-brand ring-1 ring-inset ring-brand/25">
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
