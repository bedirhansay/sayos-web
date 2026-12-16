import { ogImage } from "@/lib/og";

/** Eğitim's share card (solution and sector page), aubergine like the pages. */
export function GET() {
  return ogImage({ theme: "egitim", kicker: "Sayos Eğitim", title: "Yoklama telefondan, not ve taksit velinin cebinde" });
}
