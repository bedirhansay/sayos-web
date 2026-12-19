import { shownNo, tutorialBySlug, tutorialSlugs } from "@/content/tutorials";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Sayos eğitim videosu";

export function generateStaticParams() {
  return tutorialSlugs.map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = tutorialBySlug(slug);
  return ogImage({ kicker: `Eğitim · Bölüm ${t ? shownNo(t) : ""}`, title: t?.title ?? "Sayos eğitim videoları" });
}
