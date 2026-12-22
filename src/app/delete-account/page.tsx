import type { Metadata } from "next";

import { PageHero } from "@/components/PageHero";
import { PlainEmail } from "@/components/PlainEmail";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/delete-account",
  title: "Hesap silme",
  description: "Sayos mobil uygulamasındaki veli ve öğretmen hesabının nasıl silineceği, neyin silinip neyin okulda kaldığı.",
});

const parentSteps = [
  "Uygulamanın ana sayfasında sağ üstteki profil simgesine dokunun.",
  "Hesabımı sil satırını açın.",
  "Kayıtlı e-posta adresinizi yazıp onaylayın (okulunuz sizi e-postasız eklediyse yalnız onaylarsınız). Hesabınız hemen silinir.",
];

const parts = [
  {
    title: "Ne silinir?",
    items: [
      "Uygulamaya giriş hakkınız ve açık oturumlarınız",
      "Telefonunuzun bildirim kaydı",
      "Uygulama hesabınızdaki ad ve e-posta",
      "Anılara verdiğiniz tepkiler ve yazdığınız yorumlar",
      "Uygulamanın telefonunuzda tuttuğu bilgiler",
    ],
  },
  {
    title: "Ne okulda kalır?",
    items: [
      "Çocuğunuzun kaydı ve okulun sizin için tuttuğu veli bilgileri",
      "Okulla aranızdaki ödeme kayıtları",
      "Öğretmenlerle yazışmalarınız, etkinlik yanıtlarınız ve okul çıkışı kayıtları; adınızın yerinde “Veli” yazar",
    ],
    note: "Bu kayıtların sahibi okuldur. Silinmesini istiyorsanız okulunuza başvurun.",
  },
];

/** The store pages ask for a way to delete the account without the app (Google Play); linked from there. */
export default function DeleteAccountPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Hesap silme", path: "/delete-account" }]}
        title="Sayos hesabınızı silin"
        lead="Bu sayfa, Sayos mobil uygulamasını kullanan veliler ve öğretmenler içindir."
      />
      <section aria-label="Hesap silme" className="bg-surface">
        <div className="wrap grid max-w-4xl gap-10 py-10 md:py-14">
          <div>
            <h2 className="font-display text-[1.7rem] font-bold leading-tight tracking-[-0.02em]">
              Veliyseniz uygulamadan
            </h2>
            <ol className="mt-4 grid list-decimal gap-2 pl-5 text-[1.02rem] leading-relaxed text-muted">
              {parentSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="mt-3 text-[1.02rem] leading-relaxed text-muted">
              Birden çok okulunuz varsa silme yalnız ekrandaki okul için geçerlidir; diğerlerini ayrıca silin.
            </p>
          </div>
          <div>
            <h2 className="font-display text-[1.7rem] font-bold leading-tight tracking-[-0.02em]">
              Uygulamaya giremiyorsanız
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-muted">
              Okulunuzda kayıtlı e-posta adresinizden <PlainEmail link className="link" /> adresine “Hesabımı silin” yazın,
              okulunuzun adını ekleyin. Bir iş günü içinde e-postayla dönüş yaparız.
            </p>
          </div>
          <div>
            <h2 className="font-display text-[1.7rem] font-bold leading-tight tracking-[-0.02em]">Öğretmenseniz</h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-muted">
              Hesabınızı okulunuz açar. Uygulamadaki Hesabımı sil, silme isteğinizi okulunuza iletir; hesabı okulunuz kapatır.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {parts.map(({ title, items, note }) => (
              <div key={title} className="rounded-[20px] border border-line p-6 sm:p-7">
                <h2 className="text-[1.15rem] font-semibold">{title}</h2>
                <ul className="mt-3 grid list-disc gap-1.5 pl-5 text-[1.02rem] leading-relaxed text-muted">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {note && <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">{note}</p>}
              </div>
            ))}
          </div>
          <p className="text-[0.98rem] leading-relaxed text-muted">
            Kişisel verilerinizin nasıl işlendiği:{" "}
            <a href={site.legal.privacy} className="link">
              Gizlilik politikası
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
