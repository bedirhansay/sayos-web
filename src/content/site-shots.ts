import type { SyShot } from "@/components/site/parts";

import { still } from "./media";

/**
 * The stills of the new design (public/media/site). Sample data: the demo office and the Lila Bahçe school cast.
 * Re-shot stills replace the files under the same names; bump STILLS in ./media then.
 */
const at = (file: string) => still(`/media/site/${file}.webp`);

export const shots = {
  officeHome: { src: at("ofis-ana-sayfa"), alt: "Sayos Ofis ana sayfası: bugünün görevleri, bekleyen onaylar ve tahsilat özeti. Örnek veri." },
  schoolFees: { src: at("egitim-aidatlar"), alt: "Sayos Eğitim’de aidatlar: ödenen, bekleyen ve geciken taksitler. Örnek veri." },
  parentHome: { src: at("tel-veli-ana-sayfa"), alt: "Veli telefonunda ana sayfa: çocuğun günü ve sıradaki taksit. Örnek veri." },
  parentPayments: { src: at("tel-veli-odemeler"), alt: "Veli telefonunda ödemeler: taksit takvimi. Örnek veri." },
  teacherAttendance: { src: at("tel-ogretmen-yoklama"), alt: "Öğretmen telefonunda yoklama ekranı. Örnek veri." },
  teacherDaily: { src: at("tel-ogretmen-gunluk-karne"), alt: "Öğretmen telefonunda günlük karne ekranı. Örnek veri." },
  officeRequests: { src: at("tel-ofis-talepler"), alt: "Sayos telefonda: talepler ve onaylar. Örnek veri." },
  customerCard: { src: at("tel-ofis-musteri-karti"), alt: "Sayos telefonda: müşteri kartı ve görüşmeler. Örnek veri." },
  schoolOverview: { src: at("egitim-ozet"), alt: "Sayos Eğitim özeti: bugünün dersleri, yoklama ve aidat durumu. Örnek veri." },
  schoolAttendance: { src: at("egitim-yoklama"), alt: "Sayos Eğitim’de yoklama: sınıflar ve bugünkü dersler. Örnek veri." },
  teacherPickup: { src: at("tel-ogretmen-ogrenci-teslim"), alt: "Öğretmen telefonunda öğrenci teslim: bekleyen veliler. Örnek veri." },
  parentAttendance: { src: at("tel-veli-devam"), alt: "Veli telefonunda devam durumu. Örnek veri." },
  officeTasks: { src: at("ofis-gorevler"), alt: "Sayos Ofis’te görevler panosu: yapılacak, devam eden ve tamamlanan işler. Örnek veri." },
  officePlans: { src: at("ofis-tahsilat-planlari"), alt: "Sayos Ofis’te tahsilat ve ödeme planları: sıradaki taksit, tahsil edilen ve kalan. Örnek veri." },
  officeTasksPhone: { src: at("tel-ofis-gorevler"), alt: "Sayos telefonda: görevler. Örnek veri." },
  officePlansPhone: { src: at("tel-ofis-tahsilat-planlari"), alt: "Sayos telefonda: tahsilat planları. Örnek veri." },
  customerTalks: { src: "/media/home/s3-gorusme.webp", alt: "Müşteri kartında Görüşmeler: tür, konu, not ve takip günü. Örnek veri." },
  offer: { src: "/media/home/s4-teklif.webp", alt: "Müşterinin kabul ettiği teklif. Örnek veri." },
} satisfies Record<string, SyShot>;
