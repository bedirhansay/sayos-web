import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Faq } from "@/components/Faq";
import { FilmSection } from "@/components/FilmSection";
import { FaqHead } from "@/components/FaqHead";
import { HeroScreen } from "@/components/home/HeroScreen";
import { Platform, type PlatformItem } from "@/components/home/Platform";
import { JsonLd } from "@/components/JsonLd";
import { PhoneFrame } from "@/components/PhoneFrame";
import { generalFaq } from "@/content/faq";
import { filmForPlace, filmLd } from "@/content/films";
import { extras } from "@/content/solutions";
import { faqLd, pageMetadata, softwareLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({
    path: "/",
    title: "Sayos | Ofis yönetimi: cari, görev, CRM ve personel takibi",
    description: site.description,
  }),
  title: {
    absolute: "Sayos | Ofis yönetimi: cari, görev, CRM ve personel takibi",
  },
};

const sectorsShort: [string, string][] = [
  ["wholesale-and-distribution", "Toptan ticaret"],
  ["construction-and-subcontracting", "İnşaat ve taşeron"],
  ["logistics-and-transport", "Lojistik ve nakliye"],
  ["consulting-and-agencies", "Danışmanlık ve ajans"],
  ["accounting-firms", "Mali müşavir"],
  ["real-estate", "Emlak ofisi"],
];

/** The chapters: one sentence and one real screen each (sample office, and the Lila Bahçe school cast). */
const chapters: PlatformItem[] = [
  {
    id: "ofis",
    tone: "ofis",
    label: "Ofis yönetimi",
    lead: "Bugün kim ne yapıyor, hangi onay kimde bekliyor.",
    rest: "İzin telefondan istenir, tek dokunuşla onaylanır; görev kişiye ya da takıma verilir.",
    href: "/solutions/office-management",
    cta: "Ofis yönetimini inceleyin",
    screen: {
      src: "/screens/izinler.webp",
      alt: "Sayos’ta izinler listesi: personel, izin türü, tarihler, gün sayısı ve Onayla düğmesi. Örnek veri.",
      crop: { scale: 1.45, x: 0.07, y: 0.03 },
    },
    phone: { src: "/media/cozumler/ofis-izinler-tel.webp", alt: "Sayos telefonda: izinler listesi. Örnek veri.", time: "09.10" },
  },
  {
    id: "musteri",
    tone: "musteri",
    label: "Müşteri takibi",
    lead: "Her görüşme kayıtta, takip günü ana sayfada.",
    rest: "Görüşme notu müşterinin kartında durur; takip günü gelen görüşme önünüze çıkar.",
    href: "/solutions/crm",
    cta: "CRM’i inceleyin",
    screen: {
      src: "/media/home/s3-gorusme.webp",
      alt: "Sayos’ta bir müşterinin görüşmeleri: ziyaret, telefon ve e-posta kayıtları. Örnek veri.",
      crop: { scale: 1.45, x: 0.065, y: 0.03 },
    },
    phone: { src: "/media/home/s3-gorusme-tel.webp", alt: "Sayos telefonda: müşterinin görüşmeler sekmesi. Örnek veri.", time: "14.00" },
  },
  {
    id: "finans",
    tone: "finans",
    label: "Finans ve cari",
    lead: "Kim ne borçlu, kimden ne zaman tahsilat var.",
    rest: "Vadesi geçen ana sayfanıza düşer; ekstreyi müşterinize linkle gönderirsiniz.",
    href: "/solutions/finance",
    cta: "Finans ve cariyi inceleyin",
    screen: {
      src: "/media/home/s1-cari.webp",
      alt: "Sayos’ta bir müşterinin cari kartı: bakiye, gecikmiş ödeme, sonraki vade ve işlem geçmişi. Örnek veri.",
      crop: { scale: 1.45, x: 0.065, y: 0.03 },
    },
    phone: { src: "/media/home/s1-cari-tel.webp", alt: "Sayos telefonda: cari kartında bakiye ve son tahsilat. Örnek veri.", time: "17.45" },
  },
  {
    id: "egitim",
    tone: "egitim",
    label: "Eğitim kurumları",
    lead: "Kayıt, sınıf, yoklama ve ücret tek yerde.",
    rest: "Yönetici okulun bütününü bilgisayardan yürütür; günün yoklamaları tek ekranda.",
    href: "/solutions/education",
    cta: "Eğitim’i inceleyin",
    egitim: true,
    screen: {
      src: "/media/egitim-modul/lila/yonetici-yoklama-kit.webp",
      alt: "Sayos Eğitim’de günün yoklamaları: ders, sınıf, öğretmen ve yoklamanın alınıp alınmadığı. Örnek veri.",
      crop: { scale: 1.45, x: 0.24, y: 0.0 },
    },
  },
  {
    id: "uygulama",
    tone: "egitim",
    label: "Veli ve öğretmen",
    lead: "Veli cebinden izler, öğretmen sınıftan yazar.",
    rest: "Veli çocuğunun dersini, devamını ve ödevini görür; öğretmen yoklamayı telefondan alır.",
    href: "/solutions/education#kim-ne-yapar",
    cta: "Kim ne görür, inceleyin",
    egitim: true,
    phones: [
      {
        src: "/media/egitim-modul/veli-teslim-tel.webp",
        alt: "Veli telefonda: okul çıkışı kartında Geliyorum ve Geldim düğmeleri, günün dersi ve ödev. Örnek veri.",
        time: "17.05",
        label: "Veli",
        line: "Dersi, devamı ve ödevi görür; çıkışta Geliyorum, kapıda Geldim der.",
      },
      {
        src: "/media/egitim-modul/lila/ogretmen-ana-kit2.webp",
        alt: "Öğretmen telefonda: şu anki ders, Yoklama al düğmesi ve günün dersleri. Örnek veri.",
        time: "10.42",
        label: "Öğretmen",
        line: "Yoklamayı telefondan alır, ödevi verir, veliye yazar.",
      },
    ],
  },
];

/** How an office starts: each sentence is the app's own (SSS, Veri aktarımı, roles). */
const steps = [
  {
    h: "Ücretsiz başlayın",
    d: "Hesabınızı birkaç dakikada açarsınız. İlk 30 gün Kurumsal paketi denersiniz; süre bitince Ücretsiz pakete geçersiniz, verileriniz kalır.",
  },
  {
    h: "Verinizi aktarın",
    d: "Müşteri, tedarikçi, personel ve açılış bakiyelerini Excel şablonuyla alırsınız. Yüklemeden önce önizleme ve hata kontrolü yapılır.",
  },
  {
    h: "Ekibinizi ekleyin",
    d: "Her kişiye hazır bir rol verirsiniz: Ofis yöneticisi, Ekip yöneticisi ya da Personel. Herkes kendi işini kendi ekranından yürütür.",
  },
];

const faq = generalFaq.slice(0, 6);

export default function HomePage() {
  const film = filmForPlace("/");
  return (
    <>
      <JsonLd data={[softwareLd(), faqLd(faq), ...(film ? [filmLd(film)] : [])]} />

      {/* 1. Opening: one short line, two lines under it, two buttons, then one large real screen. */}
      <section aria-labelledby="acilis" className="home-open">
        <div className="rail pt-16 text-center md:pt-24">
          <Link href="/solutions/education" className="home-note">
            Okullar için: veli ve öğretmen telefonda
            <span aria-hidden>→</span>
          </Link>
          <h1 id="acilis" className="home-title mx-auto mt-6">
            İşiniz, ekibiniz ve paranız tek yerde.
          </h1>
          <p className="lead mx-auto mt-5 max-w-[38rem] text-muted">
            Sayos ofisler ve eğitim kurumları için yönetim programı. Görev, izin, cari, tahsilat ve yoklama aynı
            kayıtta; tarayıcıda ve telefonda çalışır.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={site.app.register} className="btn btn-brass">
              Ücretsiz başlayın
            </a>
            <Link href="/contact" className="btn btn-line">
              Bize yazın
            </Link>
          </div>
        </div>
        <div className="rail mt-14 md:mt-16">
          <div className="hero-stage max-sm:hidden">
            <HeroScreen />
          </div>
          {/* On a phone the same board as the installed app shows it: one whole phone. */}
          <div className="hero-stage sm:hidden">
            <PhoneFrame time="09.41" className="mx-auto w-[68%] max-w-[16rem]">
              <Image
                src="/media/home/s2-gorev-tel.webp"
                alt="Sayos telefonda: görevler panosu. Örnek veri."
                width={1170}
                height={2532}
                sizes="260px"
                loading="eager"
                className="block h-auto w-full"
              />
            </PhoneFrame>
          </div>
        </div>
        <nav aria-label="Sayos’un hazır geldiği sektörler" className="mt-14 border-y border-line md:mt-20">
          <div className="rail flex items-center gap-x-6 gap-y-1 overflow-x-auto whitespace-nowrap py-3 text-[0.92rem] [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:overflow-visible">
            <span className="text-muted">Hazır gelir:</span>
            {sectorsShort.map(([slug, name]) => (
              <Link key={slug} href={`/sectors/${slug}`} className="min-h-11 content-center text-ink/80 hover:text-ink">
                {name}
              </Link>
            ))}
            <Link href="/sectors" className="link min-h-11 content-center">
              Tüm sektörler
            </Link>
          </div>
        </nav>
      </section>

      {/* 2. The chapters: a fixed list on the left, each chapter one sentence and one screen on the right. */}
      <section aria-labelledby="neler" className="border-b border-line">
        <div className="rail rail-lines">
          <div className="max-w-3xl py-16 md:py-24">
            <h2 id="neler" className="home-h2">
              Bir ofisin bütün günü, aynı kayıtta.{" "}
              <span className="text-muted">
                Görev, izin, müşteri ve para birbirine bağlı; okullarda yoklama ve veli de.
              </span>
            </h2>
          </div>
          <div className="border-t border-line">
            <Platform items={chapters} />
          </div>
          <p className="border-t border-line py-8 text-ink/75">
            <Link href="/solutions#ek-hizmetler" className="link">
              Ek hizmetler
            </Link>
            :{" "}
            {extras
              .filter((x) => !x.soon)
              .map((x) => x.name)
              .join(", ")
              .replace(/, ([^,]*)$/, " ve $1")}
            . İhtiyacınız olduğunda eklenir.
          </p>
        </div>
      </section>

      {/* 3. The 3-minute film: the same story on the real screens. */}
      {film && <FilmSection film={film} rail band />}

      {/* 4. How to start: three steps, ruled apart. */}
      <section aria-labelledby="nasil-baslanir" className="border-t border-line">
        <div className="rail py-16 md:py-24">
          <h2 id="nasil-baslanir" className="home-h2 max-w-3xl">
            Kurulum yok. <span className="text-muted">Sayos tarayıcıda çalışır, telefonda ana ekrana eklenir.</span>
          </h2>
          <ol className="mt-12 grid md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.h} className="border-t border-line py-6 md:border-l md:border-t-0 md:px-8 md:py-2 md:first:border-l-0 md:first:pl-0">
                <span className="tone-ofis plat-badge text-sm font-semibold tabular-nums">{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold">{s.h}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Questions. */}
      <section aria-labelledby="sss" className="border-t border-line">
        <div className="rail py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <FaqHead id="sss" title="Aklınızdaki sorular" more={{ href: "/faq", label: "Tüm sorular" }} />
            <Faq items={faq} />
          </div>
        </div>
      </section>

      {/* 6. The way in. */}
      <section aria-labelledby="kapanis" className="border-t border-line">
        <div className="rail py-20 text-center md:py-28">
          <h2 id="kapanis" className="home-title mx-auto">
            Ofisinizi ya da okulunuzu Sayos’a taşıyın.
          </h2>
          <p className="lead mx-auto mt-4 max-w-xl text-muted">
            Hesabınızı birkaç dakikada açarsınız. Sorunuz varsa bize yazın, biz döneriz.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={site.app.register} className="btn btn-brass">
              Ücretsiz başlayın
            </a>
            <Link href="/contact" className="btn btn-line">
              Bize yazın
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
