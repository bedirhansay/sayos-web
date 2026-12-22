"use client";

import { ClipboardCheck, GraduationCap, MessagesSquare, Smartphone, Wallet, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";

import { PhoneFrame } from "@/components/PhoneFrame";
import { cn } from "@/lib/cn";

/** Each chapter's calm tone (the site's own greens, Eğitim's aubergine) and its small icon badge. */
export type PlatformTone = "ofis" | "musteri" | "finans" | "egitim";
const ICONS: Record<string, LucideIcon> = {
  ofis: ClipboardCheck,
  musteri: MessagesSquare,
  finans: Wallet,
  egitim: GraduationCap,
  uygulama: Smartphone,
};

function Badge({ id }: { id: string }) {
  const Icon = ICONS[id] ?? ClipboardCheck;
  return (
    <span aria-hidden className="plat-badge">
      <Icon size={15} strokeWidth={2} />
    </span>
  );
}

export type PlatformItem = {
  id: string;
  tone: PlatformTone;
  label: string;
  /** The sentence's first, dark half. */
  lead: string;
  /** Its second, grey half. */
  rest: string;
  href: string;
  cta: string;
  /** Eğitim's rows wear its aubergine, like every Eğitim place on the site. */
  egitim?: boolean;
  /** `crop`: the part that matters, at a readable size (scale = how many times wider than the frame, x / y = the
      image's share left of / above the frame's corner). */
  screen?: { src: string; alt: string; crop?: { scale: number; x: number; y: number } };
  /** The same screen on a phone, shown instead of the desktop one on small screens. */
  phone?: { src: string; alt: string; time: string };
  phones?: { src: string; alt: string; time: string; label: string; line: string }[];
};

/**
 * The home's chapters (attio's rhythm): on wide screens a fixed list on the left, and on the right each chapter as one
 * sentence and one real screen. The list follows the reading: the chapter in view is marked, a tap jumps to it. On a
 * phone the list is gone and the chapters simply follow one another.
 */
export function Platform({ items }: { items: PlatformItem[] }) {
  const [active, setActive] = useState(items[0].id);

  useEffect(() => {
    const seen = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        const best = [...seen.entries()].sort((a, b) => b[1] - a[1])[0];
        if (best && best[1] > 0) setActive(best[0]);
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
    );
    for (const it of items) {
      const el = document.getElementById(it.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [items]);

  return (
    <div className="grid lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[17rem_minmax(0,1fr)]">
      <nav aria-label="Sayos’un bölümleri" className="hidden border-r border-line lg:block">
        <ol className="sticky top-24 space-y-1 py-12 pr-6">
          {items.map((it) => (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={active === it.id ? "true" : undefined}
                className={cn("plat-link", `tone-${it.tone}`)}
              >
                <Badge id={it.id} />
                {it.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="min-w-0">
        {items.map((it, i) => (
          <article
            key={it.id}
            id={it.id}
            aria-labelledby={`${it.id}-baslik`}
            className={cn("scroll-mt-24", i > 0 && "border-t border-line", it.egitim && "tema-egitim", `tone-${it.tone}`)}
          >
            <div className="px-0 pt-12 pb-8 md:pt-16 lg:px-12">
              <p className="flex items-center gap-2 text-sm font-semibold text-brand lg:hidden">
                <Badge id={it.id} />
                {it.label}
              </p>
              <h3 id={`${it.id}-baslik`} className="plat-sentence mt-2 lg:mt-0">
                {it.lead} <span className="text-muted">{it.rest}</span>
              </h3>
              <Link href={it.href} className="link mt-5 inline-flex min-h-11 items-center">
                {it.cta}
              </Link>
            </div>
            <div className="plat-stage">
              {it.phone && (
                <PhoneFrame time={it.phone.time} className="mx-auto w-[62%] max-w-[15rem] md:hidden">
                  <Image src={it.phone.src} alt={it.phone.alt} width={1170} height={2532} sizes="240px" className="block h-auto w-full" />
                </PhoneFrame>
              )}
              {it.screen && (
                <div
                  className={cn("plat-shot", it.phone && "max-md:hidden", it.screen.crop && "plat-crop")}
                  style={
                    it.screen.crop
                      ? ({
                          "--s": it.screen.crop.scale,
                          "--x": it.screen.crop.x,
                          "--y": it.screen.crop.y,
                        } as CSSProperties)
                      : undefined
                  }
                >
                  <Image
                    src={it.screen.src}
                    alt={it.screen.alt}
                    width={2400}
                    height={1500}
                    sizes="(min-width: 1280px) 1300px, 100vw"
                    className="block h-auto w-full"
                  />
                </div>
              )}
              {it.phones && (
                <div className="grid grid-cols-2 items-start justify-items-center gap-5 sm:gap-12">
                  {it.phones.map((p) => (
                    <figure key={p.src} className="w-full max-w-[19rem]">
                      <PhoneFrame time={p.time}>
                        <Image src={p.src} alt={p.alt} width={1170} height={2532} sizes="240px" className="block h-auto w-full" />
                      </PhoneFrame>
                      <figcaption className="mt-5 text-center">
                        <span className="block font-semibold">{p.label}</span>
                        <span className="mt-1 block text-sm leading-snug text-muted">{p.line}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
