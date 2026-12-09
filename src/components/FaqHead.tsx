import Link from "next/link";
import type { ReactNode } from "react";

import { BrandGlyph } from "@/components/BrandGlyph";

/**
 * The left column of every question block (owner 2026-12-09: the questions' side looked empty): the heading (no faint word: it
 * would only repeat "Sorular"), an optional link, and a small card that sends an unanswered question to the contact page.
 * Sticky beside a long list on wide screens.
 */
export function FaqHead({ id, title, more }: { id: string; title: ReactNode; more?: { href: string; label: string } }) {
  return (
    <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
      <div>
        <h2 id={id} className="title">
          {title}
        </h2>
        {more && (
          <Link href={more.href} className="link mt-4 inline-flex min-h-11 items-center">
            {more.label}
          </Link>
        )}
      </div>
      <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-5">
        <BrandGlyph size={96} className="pointer-events-none absolute -right-5 -bottom-6 w-24 opacity-15" />
        <p className="font-semibold">Sorunuz burada yok mu?</p>
        <p className="mt-1.5 max-w-[16rem] text-sm leading-relaxed text-muted">Yazın, ekibimiz size e-postayla dönsün.</p>
        <Link href="/contact" className="btn btn-line mt-4 min-h-10 py-2 text-sm">
          Bize yazın
        </Link>
      </div>
    </div>
  );
}
