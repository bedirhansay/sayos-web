import type { ReactNode } from "react";

import { Breadcrumbs } from "./Breadcrumbs";

/** Opening band for inner pages. */
export function PageHero({
  crumbs,
  title,
  lead,
  children,
}: {
  crumbs: { name: string; path: string }[];
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="hero-tint pb-8 pt-10 md:pb-10 md:pt-14">
      <div className="wrap">
        <Breadcrumbs items={crumbs} />
        <h1 className="display mt-4 max-w-4xl">
          {title}
        </h1>
        {lead && <p className="lead mt-5 max-w-2xl text-muted">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
