import Link from "next/link";

import { site } from "@/lib/site";

import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

/** The bar's own links (design 2026-12-24): the two solutions, the modules, the prices; then sign-in and start. */
const links = [
  { href: "/solutions/education", label: "Eğitim" },
  { href: "/solutions/office-management", label: "Ofis" },
  { href: "/features", label: "Modüller" },
  { href: "/pricing", label: "Paketler" },
];

/** A plain bar in the page's flow: logo, links, the dark "Ücretsiz başlayın". On a phone: logo, start, the menu. */
export function Header() {
  return (
    <header className="sy">
      <a
        href="#icerik"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-petrol focus:px-3 focus:py-2 focus:text-white"
      >
        İçeriğe geç
      </a>
      <div className="sy-wrap">
        <div className="sy-nav">
          <Logo tone="dark" />
          <nav aria-label="Ana menü" className="sy-nav-links">
            {links.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
            <a href={site.app.login}>Giriş</a>
            <a href={site.app.register} className="sy-nav-cta">
              Ücretsiz başlayın
            </a>
          </nav>
          <div className="sy-nav-phone">
            <a href={site.app.register} className="sy-nav-cta">
              Ücretsiz başlayın
            </a>
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
