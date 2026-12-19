// avoid-ai-design-ignore: I3 -- Check is the list mark of every plan and feature list; the add-on icons match the app's own module icons.
import { Check, ChevronDown } from "lucide-react";
import Link from "next/link";

import { CasePanel } from "@/components/CaseRow";
import { CtaBand } from "@/components/CtaBand";
import { PhoneFrame } from "@/components/PhoneFrame";
import { Faq } from "@/components/Faq";
import { FaqHead } from "@/components/FaqHead";
import { FilmSection } from "@/components/FilmSection";
import { JsonLd } from "@/components/JsonLd";
import { OpenOnWide } from "@/components/OpenOnWide";
import { SolutionHero } from "@/components/SolutionHero";
import { StepPoints } from "@/components/StepPoints";
import type { Addon } from "@/content/addons";
import { filmForAddon, filmLd, filmsForAddon } from "@/content/films";
import { guideBySlug } from "@/content/guides";
import { sectorBySlug } from "@/content/sectors";
import Image from "next/image";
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
  // Further films of the add-on (Eğitim: the veli and öğretmen portals), each in the same section under the first.
  const more = filmsForAddon(a.slug).filter((f) => f !== film);
  return (
    <>
      {/* main:has(> [data-tema]) paints the whole page in the add-on's colour; the sections stay main's children. */}
      {a.theme && <span hidden data-tema={a.theme} />}
      <JsonLd data={faqLd(a.faq)} />
      {film && <JsonLd data={filmLd(film)} />}
      {more.map((f) => (
        <JsonLd key={f.slug} data={filmLd(f)} />
      ))}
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
              <Link href={a.slug === "education" ? "/pricing#egitim" : "/pricing#paketler"} className="btn btn-line">
                {a.slug === "education" ? "Eğitim fiyatları" : "Hangi pakette olduğu"}
              </Link>
            </>
          )
        }
        jumps={[
          // A page with "Kim ne yapar" shows the visitor their own part first, the film after it (owner 2026-12-17).
          ...(a.personas ? [{ href: "#kim-ne-yapar", label: "Kim ne yapar" }] : []),
          ...(film ? [{ href: "#film", label: "Tanıtım filmi" }] : []),
          ...more.map((f) => ({ href: `#${f.section}`, label: f.title })),
          { href: "#ne-zaman", label: "Ne zaman gerekir" },
          ...(a.personas ? [] : [{ href: "#neler-var", label: "Neler var" }]),
          { href: "#nasil-acilir", label: "Nasıl açılır" },
          { href: "#sorular", label: "Sorular" },
        ]}
      />

      {a.personas && <Personas a={a} />}

      {film && <FilmSection film={film} />}
      {more.map((f) => (
        <FilmSection key={f.slug} film={f} id={f.section} />
      ))}

      <section aria-labelledby="ne-zaman" className="bg-surface">
        <div className="wrap py-14 md:py-20">
          {/* The large faint word behind the heading is dropped where "Kim ne yapar" precedes it: there it read as a clash. */}
          <div
            data-wm={a.personas ? undefined : "Ne zaman"}
            className={a.personas ? "max-w-2xl" : "wm max-w-2xl"}
          >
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

      {!a.personas && (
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
      )}

      {(a.sectors?.length || a.guides?.length) ? (
        <section aria-labelledby="kurum-turu" className="bg-paper">
          <div className="wrap grid gap-8 py-14 md:py-20 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:gap-16">
            <h2 id="kurum-turu" className="title">
              Kurum türüne göre
            </h2>
            <div className="grid gap-8">
              {[
                { title: "Sektör sayfaları", items: (a.sectors ?? []).map(sectorBySlug).filter((x) => x !== undefined).map((x) => ({ href: `/sectors/${x.slug}`, name: x.seo.h1, text: x.lead })) },
                { title: "Rehberler", items: (a.guides ?? []).map(guideBySlug).filter((x) => x !== undefined).map((x) => ({ href: `/guides/${x.slug}`, name: x.title, text: x.metaDescription })) },
              ]
                .filter((g) => g.items.length > 0)
                .map((g) => (
                  <div key={g.title}>
                    <h3 className="font-semibold">{g.title}</h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {g.items.map((it) => (
                        <li key={it.href}>
                          <Link
                            href={it.href}
                            className="group block h-full rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-brand/40"
                          >
                            <span className="block font-semibold group-hover:text-brand">{it.name}</span>
                            <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted">{it.text}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </div>
        </section>
      ) : null}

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

/**
 * "Kim ne yapar": one block per person (Eğitim: Yönetici, Veli, Kurum personeli), split into 3–4 work headings, each
 * beside its own screen (owner 2026-12-17: "çok detaylı"). Phones fold the headings (first one open), wide screens
 * open them all (OpenOnWide). No motion.
 */
function Personas({ a }: { a: Addon }) {
  const personas = a.personas ?? [];
  return (
    <section id="kim" aria-labelledby="kim-ne-yapar" className="bg-surface">
      <OpenOnWide scope="kim" />
      <div className="wrap py-14 md:py-20">
        <div className="max-w-2xl">
          <h2 id="kim-ne-yapar" className="title">
            Kim ne yapar
          </h2>
          <p className="lead mt-4 text-muted">
            {a.name} aynı kayıtları {personas.length} kişiye, her birine kendi ekranıyla açar.
          </p>
        </div>
        <nav aria-label="Kişiler" className="mt-8 flex flex-wrap gap-2">
          {personas.map((p) => (
            <a
              key={p.key}
              href={`#kim-${p.key}`}
              className="inline-flex min-h-11 items-center rounded-md border border-line px-4 text-[0.95rem] font-semibold text-brand hover:bg-brand-50"
            >
              {p.name}
            </a>
          ))}
        </nav>
        {personas.map((p, i) => (
          <article key={p.key} id={`kim-${p.key}`} className="scroll-mt-24 border-t border-line pt-10 mt-12 md:pt-14 md:mt-16">
            <p className="text-[0.8rem] font-semibold uppercase tracking-[0.08em] text-brass">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-2 font-display text-[1.9rem] font-bold leading-tight tracking-[-0.01em]">{p.name}</h3>
            <p className="mt-3 max-w-2xl text-muted">{p.lead}</p>
            <div className="mt-6 lg:mt-10">
              {p.groups.map((g, j) => (
                <details
                  key={g.title}
                  open={j === 0}
                  className="group border-t border-line first:border-t-0 lg:border-t-0 lg:py-8"
                >
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 lg:hidden [&::-webkit-details-marker]:hidden">
                    <span className="font-display text-[1.15rem] font-bold">{g.title}</span>
                    <ChevronDown aria-hidden size={20} className="shrink-0 text-brand group-open:rotate-180" />
                  </summary>
                  <div className="grid items-center gap-6 pb-8 lg:grid-cols-2 lg:gap-16 lg:pb-0">
                    <div className={`min-w-0 ${j % 2 ? "lg:order-2" : ""}`}>
                      <Shot shot={g.shot} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="hidden font-display text-[1.4rem] font-bold leading-tight lg:block">{g.title}</h4>
                      <ul className="grid gap-4 lg:mt-5">
                        {g.items.map((it) => (
                          <li key={it.term} className="flex gap-3">
                            <Check aria-hidden size={18} className="mt-[3px] shrink-0 text-brand" />
                            <span className="min-w-0">
                              <span className="font-semibold">{it.term}</span>
                              <span className="block text-[0.95rem] leading-relaxed text-muted">{it.text}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

type GroupShot = NonNullable<Addon["personas"]>[number]["groups"][number]["shot"];

/** A heading's screen: the desktop app in the case panel, a portal in a phone on a cream panel. */
function Shot({ shot }: { shot: GroupShot }) {
  if (shot.kind === "screen")
    return (
      <CasePanel tone="pine" screen={{ src: shot.src, alt: shot.alt, width: 2400, height: 1500 }} className="aspect-[16/11]" />
    );
  return (
    <div className="case-panel case-panel-cream grid aspect-[4/3] grid-cols-1 place-items-center overflow-hidden lg:aspect-[16/11]">
      <PhoneFrame time={shot.time} className="!static !w-[46%] translate-y-[16%] lg:!w-[38%]">
        <Image src={shot.src} alt={shot.alt} width={1170} height={2532} sizes="240px" className="block h-auto w-full" />
      </PhoneFrame>
    </div>
  );
}
