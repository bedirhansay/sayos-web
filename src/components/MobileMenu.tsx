"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { site } from "@/lib/site";

/** The phone menu's links: the three solutions, then the rest of the site. */
const links = [
  { href: "/solutions/education", label: "Sayos Eğitim", hint: "Okullar, kreşler ve kurslar" },
  { href: "/solutions/office-management", label: "Sayos Ofis", hint: "Ofisler ve işletmeler" },
  { href: "/solutions/crm", label: "Sayos CRM", hint: "Satış ekipleri" },
  { href: "/features", label: "Modüller" },
  { href: "/pricing", label: "Ücretler" },
  { href: "/guides", label: "Rehberler" },
  { href: "/faq", label: "Yardım merkezi" },
  { href: "/contact", label: "İletişim" },
];

/**
 * The phone menu (design 2026-12-24): a white full-screen sheet in the site's own type — one plain list, the two
 * buttons at the foot. It closes on navigation and on Escape; the page behind does not scroll while it is open.
 */
export function MobileMenu() {
  const pathname = usePathname();
  // Remember the page the menu was opened on: navigating away closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: boolean) => setOpenOn(next ? pathname : null);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobil-menu"
        aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
        className="sy-menu-btn"
        data-open={open || undefined}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      {/* On <body>, above the page; the button stays on top of it to close. */}
      {open &&
        createPortal(
          <div id="mobil-menu" className="sy sy-menu">
            <nav aria-label="Mobil menü">
              <ul>
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} aria-current={pathname === l.href ? "page" : undefined}>
                      <b>{l.label}</b>
                      {l.hint && <span>{l.hint}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="sy-menu-foot">
              <a href={site.app.register} className="sy-btn">
                Ücretsiz başlayın
              </a>
              <a href={site.app.login} className="sy-btn" data-kind="ghost">
                Giriş
              </a>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
