import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/cn";

import type { MegaMenu, NavLink, NavPhone } from "./nav";
import { PhoneFrame } from "./PhoneFrame";

/** Chip tints per column, so the three groups read as three groups (token colours only). */
const chipTints = ["bg-sage/25", "bg-petrol/12", "bg-mist"];

/**
 * The desktop dropdown under the header (owner 2026-12-10: the text-list panels "ilgi çekici değil"). One frame for
 * Çözümler, Sektörler and Özellikler: picture tiles or icon-chip groups, a dark featured card with a real phone
 * screen, and a foot bar that ends in the one "Tüm …" link. Opens on hover and focus; MegaItem closes it on Esc.
 */
export function MegaPanel({ menu, id }: { menu: MegaMenu; id: string }) {
  return (
    <div
      id={id}
      role="group"
      aria-label={`${menu.label} menüsü`}
      className={cn(
        "mega invisible absolute inset-x-0 top-full mt-2 -translate-y-1 overflow-hidden whitespace-normal rounded-[20px] border border-line bg-surface text-ink opacity-0 shadow-[0_40px_80px_-32px_rgb(12_31_28/0.35)]",
        "transition duration-200 ease-out-quint motion-reduce:transition-none",
        "group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100",
        "group-data-[closed]:invisible group-data-[closed]:-translate-y-1 group-data-[closed]:opacity-0",
      )}
    >
      <div className="p-5 xl:p-6">{menu.tiles ? <Tiles items={menu.columns[0]?.items ?? []} /> : <Groups menu={menu} />}</div>
      <Foot menu={menu} />
    </div>
  );
}

function Phone({ phone, className, sizes }: { phone: NavPhone; className?: string; sizes: string }) {
  return (
    <PhoneFrame time={phone.time} className={cn("mega-phone", className)}>
      {/* decorative here: the link's own words name it, so the screen is not read out a second time */}
      <Image src={phone.src} alt="" width={1170} height={2532} sizes={sizes} className="block h-auto w-full" />
    </PhoneFrame>
  );
}

/** Çözümler: one tile per solution, the solution's real phone screen rising out of its tinted stage. */
function Tiles({ items }: { items: NavLink[] }) {
  return (
    <ul className="grid grid-cols-4 gap-4">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group/t flex h-full flex-col overflow-hidden rounded-[16px] bg-surface ring-1 ring-line transition-shadow duration-200 hover:ring-brand focus-visible:ring-brand"
            >
              <div className={cn("mega-stage", `case-panel-${item.tone ?? "mist"}`)}>
                {item.phone && <Phone phone={item.phone} sizes="128px" />}
              </div>
              <div className="flex items-start gap-3 p-4">
                {Icon && (
                  <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-brand-50 text-brand ring-1 ring-brand/15 transition-colors group-hover/t:bg-brand group-hover/t:text-paper">
                    <Icon size={17} aria-hidden strokeWidth={1.9} />
                  </span>
                )}
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5 font-display text-[1.08rem] font-bold leading-tight tracking-[-0.01em] group-hover/t:text-brand">
                    {item.label}
                    <ChevronRight
                      size={15}
                      aria-hidden
                      className="-translate-x-1 opacity-0 transition duration-200 group-hover/t:translate-x-0 group-hover/t:opacity-100 motion-reduce:transition-none"
                    />
                  </span>
                  {item.hint && <span className="mt-1 block text-[0.86rem] leading-snug text-muted">{item.hint}</span>}
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Sektörler and Özellikler: numbered groups of icon-chip rows, the featured card on the right. */
function Groups({ menu }: { menu: MegaMenu }) {
  return (
    <div className={cn("grid gap-6 xl:gap-8", menu.feature ? "grid-cols-[repeat(3,minmax(0,1fr))_16rem] xl:grid-cols-[repeat(3,minmax(0,1fr))_18rem]" : "grid-cols-3")}>
      {menu.columns.map((col, c) => (
        <div key={col.title} className="min-w-0">
          <p className="mb-2 flex items-baseline gap-2 border-b border-line pb-2.5 text-[0.95rem] font-semibold">
            <span aria-hidden className="font-display text-[0.8rem] font-bold tabular-nums text-brand">
              {String(c + 1).padStart(2, "0")}
            </span>
            {col.title}
          </p>
          <ul className="grid gap-0.5">
            {col.items.map((item) => (
              <li key={item.href}>
                <ChipRow item={item} tint={chipTints[c % chipTints.length]} />
              </li>
            ))}
          </ul>
        </div>
      ))}
      {menu.feature && <Feature feature={menu.feature} />}
    </div>
  );
}

function ChipRow({ item, tint }: { item: NavLink; tint: string }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      className="group/r -mx-2 flex min-h-[3.25rem] items-center gap-3 rounded-[12px] px-2 py-1.5 transition-colors hover:bg-mist focus-visible:bg-mist"
    >
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-[11px] text-brand transition-colors group-hover/r:bg-brand group-hover/r:text-paper",
          tint,
        )}
      >
        {Icon && <Icon size={18} aria-hidden strokeWidth={1.9} />}
      </span>
      <span className="min-w-0 flex-1 text-[0.98rem] font-semibold leading-tight">{item.label}</span>
      <ChevronRight
        size={15}
        aria-hidden
        className="shrink-0 -translate-x-1 text-brand opacity-0 transition duration-200 group-hover/r:translate-x-0 group-hover/r:opacity-100 motion-reduce:transition-none"
      />
    </Link>
  );
}

function Feature({ feature }: { feature: NonNullable<MegaMenu["feature"]> }) {
  const Icon = feature.icon;
  return (
    <Link href={feature.href} className="group/f band-dark flex flex-col overflow-hidden rounded-[16px] ring-1 ring-line">
      <div className="mega-stage mega-stage-tall pine-tex">
        {feature.phone ? (
          <Phone phone={feature.phone} sizes="128px" className="mega-phone-lg" />
        ) : (
          <div className="flex flex-col items-center gap-3">
            {Icon && (
              <span className="grid size-16 place-items-center rounded-full bg-cta text-cta-ink shadow-[0_12px_32px_-10px_var(--color-cta)] transition-transform duration-200 group-hover/f:scale-105 motion-reduce:transition-none">
                <Icon size={26} aria-hidden strokeWidth={2} />
              </span>
            )}
            {feature.figure && <span className="font-display text-[1.6rem] font-bold tracking-[-0.02em]">{feature.figure}</span>}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[0.82rem] font-semibold text-brass-300">{feature.eyebrow}</p>
        <p className="mt-1 font-display text-[1.1rem] font-bold leading-tight">{feature.title}</p>
        <p className="mt-1.5 text-[0.85rem] leading-snug text-muted">{feature.text}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[0.9rem] font-semibold text-brass">
          {feature.cta}
          <ChevronRight size={15} aria-hidden className="transition-transform duration-200 group-hover/f:translate-x-0.5 motion-reduce:transition-none" />
        </span>
      </div>
    </Link>
  );
}

/** The foot bar: the add-on icon grid (Çözümler) or one plain sentence, and the menu's "Tüm …" link. */
function Foot({ menu }: { menu: MegaMenu }) {
  return (
    <div className="flex items-center gap-6 border-t border-line bg-paper px-5 py-4 xl:px-6">
      {menu.extras ? (
        <div className="flex min-w-0 flex-1 items-center gap-6">
          <div className="w-44 shrink-0">
            <p className="text-[0.95rem] font-semibold">{menu.extras.title}</p>
            <p className="mt-0.5 text-[0.82rem] leading-snug text-muted">{menu.extras.text}</p>
          </div>
          <ul className="flex min-w-0 flex-1 flex-wrap gap-x-2 gap-y-1.5">
            {menu.extras.links.map((l) => {
              const Icon = l.icon;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group/x flex items-center gap-2 rounded-[10px] px-2 py-1.5 text-[0.88rem] font-semibold transition-colors hover:bg-surface hover:text-brand hover:ring-1 hover:ring-line focus-visible:bg-surface"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-surface text-brand ring-1 ring-line transition-colors group-hover/x:bg-brand group-hover/x:text-paper group-hover/x:ring-brand">
                      {Icon && <Icon size={15} aria-hidden strokeWidth={1.9} />}
                    </span>
                    <span className="whitespace-nowrap">{l.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        <p className="min-w-0 flex-1 text-[0.88rem] text-muted">{menu.foot}</p>
      )}
      <Link href={menu.all.href} className="btn btn-line group/all h-10 min-h-10 shrink-0 gap-1.5 whitespace-nowrap px-4 text-[0.9rem]">
        {menu.all.label}
        <ChevronRight size={15} aria-hidden className="transition-transform duration-200 group-hover/all:translate-x-0.5 motion-reduce:transition-none" />
      </Link>
    </div>
  );
}
