import { Check } from "lucide-react";
import Link from "next/link";

import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { FaqHead } from "@/components/FaqHead";
import { FilmSection } from "@/components/FilmSection";
import { JsonLd } from "@/components/JsonLd";
import { SolutionHero } from "@/components/SolutionHero";
import { StepPoints } from "@/components/StepPoints";
import type { Addon } from "@/content/addons";
import { filmForAddon, filmLd } from "@/content/films";
import { faqLd } from "@/lib/seo";
import { site } from "@/lib/site";

const quote = (what: string) =>
  `/contact?konu=fiyat&cozum=${encodeURIComponent(what)}`;

/**
 * One add-on, on the same skeleton as the main solution pages (owner 2026-12-09: "bir standardı yok"): the shared
 * hero with the real screen, when you need it as the office says it, what it holds as cards, how it is switched on as
 * numbered steps, then its questions. Which package carries it is told only on /fiyatlar. An `included` one (Teklif)
 * is in every paid package: its buttons start the trial instead of asking for it.
 */
export function AddonPage({ a }: { a: Addon }) {
  // The add-on's film, once delivered (scripts/build-videos.mjs FILMS): right under the hero, chapters and text.
  const film = filmForAddon(a.slug);
  return (
    <>
      <JsonLd data={faqLd(a.faq)} />
      {film && <JsonLd data={filmLd(film)} />}
      <SolutionHero
        name={a.name}
        slug={a.slug}
        title={a.title}
        lead={a.lead}
        screen={a.screen}
        phone={a.phone}
        actions={
          a.included ? (
            // In every paid package (owner 2026-12-10): nothing to request, the trial already has it.
            <>
              <a href={site.app.register} className="btn btn-brass">
                Ücretsiz başlayın
              </a>
              <Link href="/pricing" className="btn btn-line">
                Hangi pakette olduğu
              </Link>
            </>
          ) : (
            <>
              <a href={quote(a.name)} className="btn btn-brass">
                {a.name} için talep edin
              </a>
              <Link href="/pricing#ek-hizmetler" className="btn btn-line">
                Hangi pakette olduğu
              </Link>
            </>
          )
        }
        jumps={[
          ...(film ? [{ href: "#film", label: "Tanıtım filmi" }] : []),
          { href: "#ne-zaman", label: "Ne zaman gerekir" },
          { href: "#neler-var", label: "Neler var" },
          { href: "#nasil-acilir", label: "Nasıl açılır" },
          { href: "#sorular", label: "Sorular" },
        ]}
      />

      {film && <FilmSection film={film} />}

      <section aria-labelledby="ne-zaman" className="bg-surface">
        <div className="wrap py-14 md:py-20">
          <div data-wm="Ne zaman" className="wm max-w-2xl">
            <h2 id="ne-zaman" className="title">
              Ne zaman gerekir
            </h2>
            <p className="lead mt-4 text-muted">
              Bu cümlelerden biri size tanıdık geliyorsa {a.name} işinize yarar.
            </p>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {a.when.map((w) => (
              <li
                key={w}
                className="relative overflow-hidden rounded-2xl bg-mist px-6 pb-6 pt-7"
              >
                <span
                  aria-hidden
                  className="absolute right-5 top-1 font-display text-[4.5rem] leading-none text-ink/[0.07]"
                >
                  ”
                </span>
                <p className="relative font-display text-[1.12rem] font-bold leading-snug tracking-[-0.01em]">
                  “{w}”
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="neler-var" className="bg-mist">
        <div className="wrap py-14 md:py-20">
          <h2 id="neler-var" className="title">
            Neler var
          </h2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {a.has.map((h) => (
              <li
                key={h.term}
                className="flex h-full gap-4 rounded-2xl border border-line bg-surface p-5"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-brand-50 text-brand">
                  <Check aria-hidden size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">{h.term}</span>
                  <span className="mt-0.5 block text-[0.95rem] leading-relaxed text-muted">
                    {h.text}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="nasil-acilir" className="bg-surface">
        <div className="wrap grid gap-8 py-14 md:py-20 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:gap-16">
          <h2 id="nasil-acilir" className="title">
            Nasıl açılır
          </h2>
          <StepPoints
            items={a.open.map((step) => ({ term: "", text: step }))}
          />
        </div>
      </section>

      <section aria-labelledby="sorular" className="bg-paper">
        <div className="wrap grid gap-8 py-14 md:py-20 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:gap-16">
          <FaqHead
            id="sorular"
            title={`${a.name} hakkında sorular`}
            more={a.more}
          />
          <Faq items={a.faq} />
        </div>
      </section>

      <CtaBand
        tex
        title={a.cta.title}
        body={a.cta.body}
        request={
          a.requestOnly
            ? { href: quote(a.name), label: `${a.name} için talep edin` }
            : undefined
        }
      />
    </>
  );
}
