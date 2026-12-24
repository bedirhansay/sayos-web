import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AddonPage } from "@/components/AddonPage";
import { CasePanel, type CaseScreen, type CaseTone } from "@/components/CaseRow";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { FaqHead } from "@/components/FaqHead";
import { FeatureIcon } from "@/components/FeatureIcon";
import { FeatureRow } from "@/components/FeatureRow";
import { JsonLd } from "@/components/JsonLd";
import { SolutionHero } from "@/components/SolutionHero";
import { SolutionView } from "@/components/site/SolutionView";
import { solutionPageBySlug } from "@/content/solution-pages";
import { addonBySlug, addons } from "@/content/addons";
import { featureBySlug } from "@/content/features";
import { sectors } from "@/content/sectors";
import { solutionBySlug, solutions, type Solution } from "@/content/solutions";
import { egitimOg, faqLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type Phone = { src: string; alt: string; time: string };
const shot = (src: string, alt: string, width = 2400, height = 1520): CaseScreen => ({ src, alt, width, height });

/**
 * Real screens from the demo office (sample names, small amounts): the hero carries a desktop screen with a phone,
 * the two rows below one desktop screen each.
 */
const visuals: Record<
  Solution["slug"],
  { tone: CaseTone; hero: CaseScreen; phone: Phone; first: CaseScreen; more: CaseScreen }
> = {
  "office-management": {
    tone: "pine",
    hero: shot("/media/home/s2-gorev.webp", "Görevler: sorumlusu ve bitiş tarihiyle iş listesi"),
    phone: { src: "/media/cozumler/ofis-izinler-tel.webp", alt: "Telefonda İzinler: bekleyen izin talepleri", time: "09.30" },
    first: shot("/screens/talepler.webp", "Talepler sayfası, Onayımı bekleyenler sekmesi", 1440, 898),
    more: shot("/media/home/s5-puantaj.webp", "Devam takibi: personelin giriş, çıkış ve çalışma süresi"),
  },
  crm: {
    tone: "sage",
    hero: shot("/screens/cari.webp", "Müşteri kartı: iletişim bilgileri, kişiler ve hareketler", 2000, 1250),
    phone: { src: "/media/home/s3-gorusme-tel.webp", alt: "Telefonda müşterinin görüşmeleri", time: "14.00" },
    first: shot("/media/home/s3-gorusme.webp", "Müşteri kartında Görüşmeler: kişi, not ve takip günü"),
    more: shot("/media/home/s4-teklif.webp", "Müşterinin kabul ettiği teklif"),
  },
  "finance": {
    tone: "cream",
    hero: shot("/media/ozellikler/cari-ekstre.webp", "Paylaşılan cari ekstre: bakiye ve hareketler"),
    phone: { src: "/screens/phone-home.webp", alt: "Telefonda Ana Sayfa: para kartları ve vadesi geçenler", time: "17.45" },
    first: shot("/media/ozellikler/cari-liste.webp", "Cari listesi: her müşterinin bakiyesi", 2400, 906),
    more: shot("/media/cozumler/finans-planlar.webp", "Tahsilat planları: sıradaki taksit, tahsil edilen ve kalan"),
  },
};


export function generateStaticParams() {
  return [...solutions, ...addons].map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = addonBySlug(slug);
  if (a)
    return pageMetadata({
      path: `/solutions/${a.slug}`,
      title: a.seo.title,
      description: a.seo.description,
      ...(a.theme === "egitim" ? { image: egitimOg } : {}),
    });
  const s = solutionBySlug(slug);
  if (!s) return {};
  return pageMetadata({
    path: `/solutions/${s.slug}`,
    title: s.seo.title,
    description: s.seo.description,
  });
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  // The three solution pages of the new design (2026-12-24); the rest keep their own page until they move over.
  const view = solutionPageBySlug(slug);
  if (view) {
    const questions = view.faq;
    return (
      <>
        <JsonLd data={faqLd(questions)} />
        <SolutionView page={view} />
      </>
    );
  }
  const a = addonBySlug(slug);
  if (a) return <AddonPage a={a} />;
  const s = solutionBySlug(slug);
  if (!s) notFound();
  const v = visuals[s.slug];
  const related = s.features.map(featureBySlug).filter((f) => f !== undefined);
  const usedBy = sectors.filter((x) => x.uses.some((u) => u.solution === s.slug));
  const others = solutions.filter((o) => o.slug !== s.slug);

  return (
    <>
      <JsonLd data={faqLd(s.faq)} />
      <SolutionHero
        name={s.name}
        slug={s.slug}
        title={s.seo.h1}
        lead={s.lead}
        screen={v.hero}
        tone={v.tone}
        phone={v.phone}
        actions={
          <>
            <a href={site.app.register} className="btn btn-brass">
              Ücretsiz başlayın
            </a>
            <a href={`/contact?konu=fiyat&cozum=${encodeURIComponent(s.name)}`} className="btn btn-line">
              Fiyat talep et
            </a>
          </>
        }
        jumps={[
          { href: "#ne-yapar", label: "Ne yapar" },
          { href: "#daha-fazla", label: s.moreJump },
          ...(related.length > 0 ? [{ href: "#ozellikler", label: "İçinde neler var" }] : []),
          { href: "#sorular", label: "Sorular" },
          ...(usedBy.length > 0 ? [{ href: "#sektorler", label: "Sektörler" }] : []),
        ]}
      />

      <section className="bg-surface">
        <div className="wrap space-y-16 py-14 md:space-y-20 md:py-20">
          <FeatureRow
            id="ne-yapar"
            title={s.title}
            lead={s.firstLead}
            points={s.points}
            primary={<CasePanel tone="mist" screen={v.first} />}
          />
          <FeatureRow
            id="daha-fazla"
            reverse
            title={s.more.title}
            lead={s.more.lead}
            points={s.more.points}
            primary={<CasePanel tone={v.tone === "sage" ? "cream" : "sage"} screen={v.more} />}
          />
        </div>
      </section>

      {/* Owner 2026-12-09 ("çok uzun bir section gibi duruyor"): what is inside, the questions, and where it is used
          each get their own band. */}
      {related.length > 0 && (
        <section id="ozellikler" aria-labelledby="ozellikler-baslik" className="scroll-mt-28 bg-mist">
          <div className="wrap py-14 md:py-20">
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
              <h2 id="ozellikler-baslik" className="title">
                {s.name}: içinde neler var
              </h2>
              <p className="lead text-muted">Her biri ayrı bir özellik sayfasında adım adım anlatılıyor.</p>
            </div>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((f) => (
                <li key={f.slug}>
                  <Link href={`/features/${f.slug}`} className="group flex h-full gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-brand/40">
                    <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-brand-50 text-brand">
                      <FeatureIcon slug={f.slug} size={20} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold group-hover:text-brand">{f.name}</span>
                      <span className="mt-0.5 block text-[0.95rem] leading-relaxed text-muted">{f.summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="sorular" className="bg-paper">
        <div className="wrap py-14 md:py-20">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:gap-16">
            <FaqHead id="sorular" title="Sık sorulanlar" more={{ href: "/faq", label: "Tüm sorular" }} />
            <Faq items={s.faq} />
          </div>
        </div>
      </section>

      <section id="sektorler" aria-labelledby="sektorler-baslik" className="scroll-mt-28 bg-surface">
        <div className="wrap py-14 md:py-20">
          {usedBy.length > 0 && (
            <>
              <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
                <h2 id="sektorler-baslik" className="title">
                  Bu çözümü kullanan sektörler
                </h2>
                <p className="lead text-muted">Her sektörün sayfasında bugün nerede takıldığı ve Sayos’ta nasıl çözüldüğü yazar.</p>
              </div>
              <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {usedBy.map((x) => (
                  <li key={x.slug}>
                    <Link
                      href={`/sectors/${x.slug}`}
                      className="group block h-full rounded-2xl border border-line bg-paper p-5 transition-colors hover:border-brand/40"
                    >
                      <span className="block font-semibold group-hover:text-brand">{x.name}</span>
                      <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted">{x.lead}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className={usedBy.length > 0 ? "mt-12 border-t border-line pt-8" : ""}>
            <h3 className="font-semibold">Yanında kullanılan çözümler</h3>
            <ul className="mt-4 flex flex-wrap gap-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/solutions/${o.slug}`}
                    className="group flex min-h-11 flex-col rounded-xl border border-line bg-paper px-4 py-3 transition-colors hover:border-brand/40"
                  >
                    <span className="font-semibold group-hover:text-brand">{o.name}</span>
                    <span className="text-sm text-muted">{o.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        tex
        title={`${s.name} ile başlayın`}
        body="Bugün açtığınız hesapla bu sayfadakileri kendi ekibinizle kurun. Kurulumu birlikte yapmak isterseniz bize yazın."
      />
    </>
  );
}
