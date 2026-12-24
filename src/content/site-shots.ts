import type { SyShot } from "@/components/site/parts";

/**
 * The stills of the new design (public/media/site). Sample data: the demo office and the Lila Bahçe school cast.
 * Re-shot stills replace the files under the same names.
 */
const at = (file: string) => `/media/site/${file}.webp`;

export const shots = {
  officeHome: { src: at("ofis-ana-sayfa"), alt: "Sayos Ofis ana sayfası: bugünün görevleri, bekleyen onaylar ve tahsilat özeti. Örnek veri." },
  schoolFees: { src: at("egitim-aidatlar"), alt: "Sayos Eğitim’de aidatlar: ödenen, bekleyen ve geciken taksitler. Örnek veri." },
  parentHome: { src: at("tel-veli-ana-sayfa"), alt: "Veli telefonunda ana sayfa: çocuğun günü ve sıradaki taksit. Örnek veri." },
  parentPayments: { src: at("tel-veli-odemeler"), alt: "Veli telefonunda ödemeler: taksit takvimi. Örnek veri." },
  teacherAttendance: { src: at("tel-ogretmen-yoklama"), alt: "Öğretmen telefonunda yoklama ekranı. Örnek veri." },
  teacherDaily: { src: at("tel-ogretmen-gunluk-karne"), alt: "Öğretmen telefonunda günlük karne ekranı. Örnek veri." },
  officeRequests: { src: at("tel-ofis-talepler"), alt: "Sayos telefonda: talepler ve onaylar. Örnek veri." },
  customerCard: { src: at("tel-ofis-musteri-karti"), alt: "Sayos telefonda: müşteri kartı ve görüşmeler. Örnek veri." },
} satisfies Record<string, SyShot>;
