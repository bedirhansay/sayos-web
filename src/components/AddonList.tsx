import Image from "next/image";
import Link from "next/link";

import { addons, type Addon } from "@/content/addons";
import { extras } from "@/content/solutions";
import { cn } from "@/lib/cn";

import { addonIcons } from "./addon-icons";
import type { CaseTone } from "./CaseRow";
import { PhoneFrame } from "./PhoneFrame";

const tones: CaseTone[] = ["sage", "cream", "mist"];

/**
 * The add-ons as tiles (owner 2026-12-10: the phone screens read well, small desktop shots did not): the add-on's
 * phone screen rising out of a tinted stage, its icon (the menus' one), one line and which package carries it.
 * What every paid package already carries (`included`, e.g. Teklif) is not an add-on and is left out; `exclude` leaves
 * out what the page shows elsewhere.
 */
export function AddonList({ className, exclude = [] }: { className?: string; exclude?: Addon["slug"][] }) {
  const shown = addons.filter((a) => !a.included && !exclude.includes(a.slug));
  const plan = (a: Addon) => extras.find((e) => e.name === a.name)?.plan;
  return (
    <div className={className}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((a, i) => {
          const Icon = addonIcons[a.slug];
          return (
            <li key={a.slug}>
              <Link
                href={`/solutions/${a.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[18px] bg-surface ring-1 ring-line transition-shadow duration-200 hover:ring-brand"
              >
                <div className={cn("addon-stage", `case-panel-${tones[i % tones.length]}`)}>
                  {a.phone ? (
                    <PhoneFrame time={a.phone.time} className="addon-phone">
                      <Image src={a.phone.src} alt={a.phone.alt} width={1170} height={2532} sizes="(min-width: 1024px) 11rem, 40vw" />
                    </PhoneFrame>
                  ) : (
                    <Icon aria-hidden size={56} strokeWidth={1.3} className="text-brand/70" />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="flex items-center gap-2.5 text-lg font-bold group-hover:text-brand">
                    <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-brand-50 text-brand ring-1 ring-brand/15">
                      <Icon size={16} aria-hidden strokeWidth={1.9} />
                    </span>
                    {a.name}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">{a.short}</p>
                  {plan(a) ? <p className="mt-auto border-t border-line pt-3 text-[0.88rem] text-ink/75">{plan(a)}</p> : null}
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
