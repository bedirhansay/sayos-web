import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { DayTabs, type DayMoment, type DayPhone } from "@/components/DayTabs";
import { Faq } from "@/components/Faq";
import { FilmSection } from "@/components/FilmSection";
import { FaqHead } from "@/components/FaqHead";
import { HomeHero, type HeroSlide } from "@/components/home/HomeHero";
import { Problems } from "@/components/home/Problems";
import { JsonLd } from "@/components/JsonLd";
import { PhoneFrame } from "@/components/PhoneFrame";
import { generalFaq } from "@/content/faq";
import { filmForPlace, filmLd } from "@/content/films";
import { extras, solutionBySlug } from "@/content/solutions";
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

const OFIS = { name: "Ofis yönetimi", href: "/solutions/office-management" };
const CRM = { name: "CRM", href: "/solutions/crm" };
const FINANS = { name: "Finans ve cari", href: "/solutions/finance" };

/** The day's three phones: real 390 screens from the demo office. */
const dayPhones: DayPhone[] = [
  {
    src: "/media/home/gun-izin-tel.webp",
    alt: "Sayos telefonda: izinler listesi. Örnek veri.",
    time: "09.10",
  },
  {
    src: "/media/home/s3-gorusme-tel.webp",
    alt: "Sayos telefonda: müşterinin görüşmeler sekmesi. Örnek veri.",
    time: "14.00",
  },
  {
    src: "/media/home/s1-cari-tel.webp",
    alt: "Sayos telefonda: cari kartında bakiye ve son tahsilat. Örnek veri.",
    time: "17.45",
  },
];

const day: DayMoment[] = [
  {
    key: "izin",
    time: "09.10",
    title: "Ayşe telefondan izin istedi",
    text: "16–17 Kasım için taşınma izni. Talep “Bekliyor” olarak İzinler listesine düştü; onaylayınca takvime işlenir.",
    solution: OFIS,
    phone: 0,
  },
  {
    key: "eposta",
    time: "11.30",
    title: "Müşterinin e-postası göreve döndü",
    text: "Karadeniz Gıda ekim raporunu istedi. E-posta sorumlusu, projesi ve bitiş tarihiyle Can’ın görevi oldu.",
    solution: OFIS,
  },
  {
    key: "gorusme",
    time: "14.00",
    title: "Görüşme müşteri kartına yazıldı",
    text: "Örnek Mobilya Atölyesi’ne kitaplık için renk örnekleri gönderildi. Görüşme kartın Görüşmeler sekmesinde; takip günü geldiğinde listede önünüze çıkar.",
    solution: CRM,
    phone: 1,
  },
  {
    key: "tahsilat",
    time: "17.45",
    title: "Tahsilat bakiyeye işlendi",
    text: "Örnek Mobilya ₺1.500 ödedi. Kayıt girildiği anda cari bakiye, son tahsilat ve sonraki vade güncellendi.",
    solution: FINANS,
    phone: 2,
  },
  {
    key: "ozet",
    time: "18.30",
    title: "Gün kimseyi aramadan kapandı",
    text: "Görev özeti kimin kaç iş bitirdiğini, nerede gecikme olduğunu gösteriyor.",
    solution: OFIS,
  },
];

const shot = (name: string, alt: string) => ({
  src: `/media/home/${name}.webp`,
  alt: `${alt} Örnek veri.`,
  width: 2400,
  height: 1520,
});
/** The same screen on a phone (390 × 844 at 3×), as the installed app. */
const phone = (name: string, alt: string) => ({
  src: `/media/home/${name}-tel.webp`,
  alt: `Aynı ekran telefonda: ${alt}`,
  width: 1170,
  height: 2532,
});

/** The opening's five slides; every sentence is a live feature, every screen the app's own (local sample office). */
const slides: HeroSlide[] = [
  {
    tag: "Cari ve tahsilat",
    lines: ["Kim ne borçlu,", "kimden ne zaman tahsilat var:", "tek ekranda."],
    points: [
      "Vadesi geçen ana sayfanıza düşer.",
      "Ekstreyi müşterinize linkle gönderirsiniz.",
      "Tahsilat açık taksitleri en eskiden kapatır.",
    ],
    href: "/solutions/finance",
    shot: shot(
      "s1-cari",
      "Sayos’ta bir müşterinin cari kartı: bakiye, gecikmiş ödeme, sonraki vade ve hesap ekstresi.",
    ),
    phone: phone("s1-cari", "cari kart."),
    event: { title: "Tahsilat cariye işlendi", value: "+₺2.500,00" },
  },
  {
    tag: "Ekip ve görevler",
    lines: ["Bugün kim ne yapıyor,", "hangi iş", "nerede kaldı."],
    points: [
      "Görevi kişiye ya da takıma verirsiniz.",
      "İzin telefondan istenir, tek dokunuşla onaylanır.",
      "Onayınızı bekleyenler tek listede.",
    ],
    href: "/solutions/office-management",
    shot: shot(
      "s2-gorev",
      "Sayos’ta görevler listesi: sorumlu, durum ve bitiş tarihi.",
    ),
    phone: phone("s2-gorev", "görevler."),
    event: { title: "Görev tamamlandı", value: "Depo sayımı" },
  },
  {
    tag: "Müşteri takibi",
    lines: ["Her görüşme kayıtta,", "takip günü", "ana sayfada."],
    points: [
      "Görüşme notu müşterinin kartında durur.",
      "Takip günü gelen görüşme ana sayfada önünüze çıkar.",
      "Temas koptuğunda sorumlu kişiye haber gider.",
    ],
    href: "/solutions/crm",
    shot: shot(
      "s3-gorusme",
      "Sayos’ta bir müşterinin görüşmeleri: ziyaret, telefon ve e-posta kayıtları.",
    ),
    phone: phone("s3-gorusme", "görüşmeler."),
    event: { title: "Takip günü", value: "13 Kasım" },
  },
  {
    tag: "Teklif ve stok",
    lines: [
      "Teklif linkle gider,",
      "müşteri linkten kabul eder,",
      "tek tıkla satışa döner.",
    ],
    points: [
      "Teklifi kendi antetinizle hazırlarsınız.",
      "Müşterinin teklifi açtığını görürsünüz.",
      "Kritik seviyeye inen ürünü Sayos işaretler.",
    ],
    href: "/solutions/quotes",
    shot: shot(
      "s4-teklif",
      "Sayos’ta kabul edilmiş bir teklif: kalemler, indirim, KDV ve genel toplam, yanında Satışa dönüştür düğmesi.",
    ),
    phone: phone("s4-teklif", "kabul edilmiş bir teklif."),
    event: { title: "Teklif kabul edildi", value: "₺10.260,00" },
  },
  {
    tag: "Personel ve puantaj",
    lines: [
      "Kim işte, kim gelmedi,",
      "kim kaç saat çalıştı:",
      "devam takibinde.",
    ],
    points: [
      "Giriş ve çıkış saatleri günlük puantaja yazılır.",
      "İzin telefondan istenir, onaylanınca işlenir.",
      "Yevmiye ve aylık hakediş personelin kartında.",
    ],
    href: "/features/staff-and-leave",
    shot: shot(
      "s5-puantaj",
      "Sayos’ta devam takibi: şu an işte olanlar, çalışılan ve gelinmeyen günler, toplam süre.",
    ),
    phone: phone("s5-puantaj", "devam takibi."),
    event: { title: "Şu an işte", value: "2 kişi" },
  },
];

/** The three solutions, in the order an office meets them: money first. */
const modules = (["office-management", "crm", "finance"] as const).map((slug) =>
  solutionBySlug(slug)!,
);

/** The two faces the office opens to the outside (add-ons): the customer's portal and the school's day. */
const faces: {
  href: string;
  tag: string;
  title: string;
  text: string;
  cta: string;
  phone?: { src: string; alt: string; time: string };
}[] = [
  {
    href: "/solutions/customer-portal",
    tag: "Müşteri portalı",
    title: "Müşteriniz borcunu ve taksitini kendisi görür",
    text: "E-postasına gelen kodla girer; bakiyesini, ekstresini, belgelerini görür, ödediğini oradan bildirir.",
    cta: "Portalı inceleyin",
    phone: {
      src: "/media/portal/odemeler-tel.webp",
      alt: "Telefonda müşteri portalı: ödemeler ve taksitler. Örnek veri.",
      time: "09.41",
    },
  },
  {
    href: "/solutions/education",
    tag: "Eğitim",
    title: "Yoklama telefondan, not ve taksit velinin cebinde",
    text: "Sınıflar, ders programı, yoklama, sınav ve ödev. Veli çocuğunu portaldan izler, öğretmene oradan yazar.",
    cta: "Eğitim’i inceleyin",
    phone: {
      src: "/media/egitim-modul/lila/veli-ana.webp",
      alt: "Veli portalı telefonda: iki çocuk, günün dersleri, devam, ödev, son sınav ve mesajlar. Örnek veri.",
      time: "08.15",
    },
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

/** One rhythm for every band: a single h2, at most two lines under it, room above and below. */
const band = "py-14 md:py-20";

export default function HomePage() {
  const film = filmForPlace("/");
  return (
    <>
      <JsonLd
        data={[softwareLd(), faqLd(faq), ...(film ? [filmLd(film)] : [])]}
      />

      {/* 1. Opening: five real screens, one benefit each. */}
      <HomeHero slides={slides} />

      {/* 2. Which problems it solves: eight sentences from offices, each with its answer. */}
      <Problems />

      {/* 2b. The 3-minute promo film (owner 2026-12-11): the same questions answered on the real screens. */}
      {film && <FilmSection film={film} />}

      {/* 3. What Sayos does: the office solutions, the two outward faces (portal, education), the add-ons in one line. */}
      <section aria-labelledby="ne-yapar" className="band-dark">
        <div className={`wrap ${band}`}>
          <div data-wm="Çözümler" className="wm max-w-2xl">
            <h2 id="ne-yapar" className="title">
              Sayos ne yapar
            </h2>
            <p className="lead mt-4 text-ink/75">
              Ofis, müşteri ve para aynı kayıtlarda; eğitim kurumlarına ayrı bir
              çözüm. Kullanmadığınızı kapatırsınız, menüden kalkar.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {modules.map((m) => (
              <li key={m.slug}>
                <Link
                  href={`/solutions/${m.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-brand/50"
                >
                  <h3 className="text-xl font-semibold">{m.name}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{m.summary}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-semibold text-brand">
                    Çözümü inceleyin
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {faces.map((f) => (
              // Eğitim's card wears its aubergine like every Eğitim page (owner 2026-12-17).
              <li key={f.href} className={f.href === "/solutions/education" ? "tema-egitim" : undefined}>
                <Link
                  href={f.href}
                  className="group grid h-full gap-5 rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-brand/50 sm:grid-cols-[minmax(0,1fr)_8.5rem] sm:items-center"
                >
                  <div>
                    <p className="text-sm font-semibold text-brand">{f.tag}</p>
                    <h3 className="mt-2 text-xl font-semibold">{f.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{f.text}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-brand">
                      {f.cta}
                    </span>
                  </div>
                  {f.phone && (
                    <PhoneFrame
                      time={f.phone.time}
                      className="mx-auto hidden w-[8.5rem] sm:block"
                    >
                      <Image
                        src={f.phone.src}
                        alt={f.phone.alt}
                        width={1170}
                        height={2532}
                        sizes="136px"
                        className="block h-auto w-full"
                      />
                    </PhoneFrame>
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-ink/75">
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

      {/* 4. One office day: pick an hour, see its screen. */}
      <section aria-labelledby="bir-gun">
        <div className={`wrap ${band}`}>
          <div data-wm="Bir gün" className="wm max-w-2xl">
            <h2 id="bir-gun" className="title">
              Sayos’ta bir ofis günü
            </h2>
            <p className="lead mt-4 text-muted">
              Sabahki izin talebinden akşamki tahsilata kadar her iş bir
              kayıtta. Bir saate dokunun, o anın ekranını görün.
            </p>
          </div>
          <div className="mt-12">
            <DayTabs moments={day} phones={dayPhones} />
          </div>
        </div>
      </section>

      {/* 5. How to start: three steps, in order. */}
      <section aria-labelledby="nasil-baslanir" className="bg-mist">
        <div className={`wrap ${band}`}>
          <div data-wm="Başlangıç" className="wm max-w-2xl">
            <h2 id="nasil-baslanir" className="title">
              Nasıl başlanır
            </h2>
            <p className="lead mt-4 text-muted">
              Kurulum yok. Sayos tarayıcıda çalışır; telefonda ana ekrana
              eklenir.
            </p>
          </div>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {steps.map((s, i) => (
              <li key={s.h} className="border-t border-line pt-6">
                <span className="font-display text-[1.05rem] font-bold text-brand tabular-nums">
                  {i + 1}
                </span>
                <h3 className="mt-2 text-xl font-semibold">{s.h}</h3>
                <p className="mt-3 leading-relaxed text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Questions, then the way in. */}
      <section aria-labelledby="sss">
        <div className={`wrap ${band}`}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <FaqHead
              id="sss"
              title="Aklınızdaki sorular"
              more={{ href: "/faq", label: "Tüm sorular" }}
            />
            <Faq items={faq} />
          </div>
          <div className="mt-20 flex flex-col gap-6 border-t border-line pt-12 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-2xl font-bold tracking-[-0.02em]">
                Ofisinizi Sayos’a taşıyın
              </p>
              <p className="mt-2 text-muted">
                Hesabınızı birkaç dakikada açarsınız. Sorunuz varsa bize yazın,
                biz döneriz.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={site.app.register} className="btn btn-brass">
                Ücretsiz başlayın
              </a>
              <Link href="/contact" className="btn btn-line">
                Bize yazın
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
