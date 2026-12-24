import { SyFaq } from "./site/parts";

/** Question lists everywhere: the new design's plain list that opens in place (native <details>, no script). */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="sy" data-tone="ofis" style={{ background: "transparent" }}>
      <SyFaq items={items} />
    </div>
  );
}
