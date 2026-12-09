import type { ReactNode } from "react";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CasePanel, type CaseScreen, type CaseTone } from "@/components/CaseRow";
import { SectionJumps } from "@/components/SectionJumps";

/**
 * The one hero every solution page uses (owner 2026-12-09: "çözüm sayfalarının bir standardı yok"): crumbs, the
 * heading, the lead, the page's buttons and jumps on the left, the real screen on the right.
 */
export function SolutionHero({
  name,
  slug,
  title,
  lead,
  actions,
  jumps,
  screen,
  tone = "pine",
  phone,
}: {
  name: string;
  slug: string;
  title: ReactNode;
  lead: ReactNode;
  actions: ReactNode;
  jumps: { href: string; label: string }[];
  screen: CaseScreen | null;
  tone?: CaseTone;
  phone?: { src: string; alt: string; time: string };
}) {
  return (
    <section className="hero-tint overflow-hidden">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-12 pb-14 pt-8 md:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:pb-20">
        <div className="min-w-0">
          <Breadcrumbs
            items={[
              { name: "Çözümler", path: "/solutions" },
              { name, path: `/solutions/${slug}` },
            ]}
          />
          <h1 className="display mt-4 max-w-3xl">{title}</h1>
          <p className="lead mt-5 max-w-xl text-muted">{lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>
          <SectionJumps items={jumps} />
        </div>
        {screen && (
          <div className="min-w-0">
            <CasePanel tone={tone} priority screen={screen} phone={phone} className="aspect-[16/11]" />
          </div>
        )}
      </div>
    </section>
  );
}
