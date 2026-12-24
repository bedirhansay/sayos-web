import Link from "next/link";

import { site } from "@/lib/site";

import { ConsentLink } from "./Consent";
import { Logo } from "./Logo";
import { PlainEmail } from "./PlainEmail";

const columns = [
  {
    title: "Çözümler",
    links: [
      { href: "/solutions/education", label: "Sayos Eğitim" },
      { href: "/solutions/office-management", label: "Sayos Ofis" },
      { href: "/solutions/crm", label: "Sayos CRM" },
      { href: "/features", label: "Modüller" },
      { href: "/pricing", label: "Paketler" },
    ],
  },
  {
    title: "Kaynaklar",
    links: [
      { href: "/guides", label: "Rehberler" },
      { href: "/faq", label: "Yardım merkezi" },
      { href: "/contact", label: "Tanıtım isteyin" },
    ],
  },
  {
    title: "Şirket",
    links: [
      { href: "/sectors", label: "Sektörler" },
      { href: "/contact", label: "İletişim" },
    ],
  },
  {
    title: "Yasal",
    links: [
      { href: site.legal.kvkk, label: "KVKK Aydınlatma Metni" },
      { href: site.legal.privacy, label: "Gizlilik Politikası" },
      { href: site.legal.terms, label: "Kullanım Koşulları" },
      { href: site.legal.cookies, label: "Çerez Politikası" },
    ],
  },
];

/** The dark footer with columns (design 2026-12-24). */
export function Footer() {
  return (
    <footer className="sy sy-foot">
      <div className="sy-foot-in">
        <div className="sy-foot-grid">
          <div className="sy-foot-brand">
            <Logo tone="light" />
            <p>Okullar, ofisler ve satış ekipleri için iş yönetimi: kayıt, ekip, müşteri ve tahsilat tek sistemde.</p>
            <span className="sy-foot-mail">
              <PlainEmail link />
            </span>
          </div>
          {columns.map((col, n) => (
            <ul key={col.title} className="sy-foot-col" aria-labelledby={`footer-col-${n}`}>
              <li id={`footer-col-${n}`}>{col.title}</li>
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith("http") ? <a href={l.href}>{l.label}</a> : <Link href={l.href}>{l.label}</Link>}
                </li>
              ))}
            </ul>
          ))}
        </div>
        <div className="sy-foot-base">
          <span>© 2026 Sayos. Tüm hakları saklıdır.</span>
          <span>
            Görüntülerdeki kurum ve kişiler örnek verilerdir. <ConsentLink />
          </span>
        </div>
      </div>
    </footer>
  );
}
