import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";

import { SyIcon, type SyIconName } from "../icons";
import type { SyTone } from "../parts";
import { ModuleDemo, type DemoKind, type DemoModule, type DemoView } from "./ModuleDemo";
import { CustomerDesk, CustomerPhone, OfficeDesk, OfficePhone } from "./office";
import { RoleStory } from "./RoleStory";
import { ParentPhone, SchoolDesk } from "./school";
import { roleStories } from "./stories";

import "./live.css";

/** The app's own typeface, only inside its drawn screens. */
const appFont = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], weight: "variable", variable: "--font-app", display: "swap", preload: false });

/** "Üç rol": one record, who starts it and who sees it. */
export function SyRoleStory({ tone }: { tone: SyTone }) {
  return (
    <div className="sy-live" data-tone={tone}>
      <RoleStory {...roleStories[tone]} />
    </div>
  );
}

const mod = (key: string, icon: SyIconName, title: string, extra?: Pick<DemoModule, "note" | "needs">): DemoModule => ({
  key,
  icon: <SyIcon name={icon} />,
  title,
  ...extra,
});
const schoolModules = [
  mod("yoklama", "clip", "Yoklama"),
  mod("gunluk", "book", "Günlük karne"),
  mod("ani", "img", "Anılar"),
  mod("mesaj", "chat", "Mesajlar"),
  mod("odev", "task", "Ödev"),
  mod("sinav", "chart", "Sınav ve karne"),
  mod("etkinlik", "cal", "Etkinlik ve takvim"),
  mod("yemek", "fork", "Yemek menüsü"),
  mod("ilac", "pill", "İlaç takibi"),
  mod("teslim", "door", "Öğrenci teslim"),
  mod("aidat", "card", "Aidat ve taksit"),
  mod("duyuru", "bell", "Duyuru ve anket"),
];
const officeModules = [
  mod("gorev", "task", "Görevler"),
  mod("proje", "bag", "Projeler", { needs: "gorev" }),
  mod("takvim", "cal", "Takvim"),
  mod("talep", "shield", "Talep ve onay"),
  mod("personel", "users", "Personel ve izin"),
  mod("duyuru", "bell", "Duyurular"),
  mod("belge", "book", "Belgeler"),
  mod("sozlesme", "clip", "Sözleşmeler"),
  mod("tahsilat", "card", "Tahsilat planları"),
  mod("kasa", "bank", "Kasa ve banka"),
  mod("gorusme", "chat", "Görüşmeler"),
  mod("teklif", "bill", "Teklif"),
  mod("randevu", "clock", "Randevu"),
  mod("portal", "door", "Müşteri portalı"),
  mod("eposta", "mail", "E-posta", { note: "ek hizmet" }),
  mod("stok", "box", "Stok", { note: "ek hizmet" }),
];

const drawing = (children: ReactNode) => (
  <svg viewBox="0 0 56 48" fill="none" aria-hidden="true">
    {children}
  </svg>
);
const kinds: Record<string, DemoKind> = {
  kres: {
    key: "kres",
    title: "Kreş",
    view: "okul",
    modules: ["yoklama", "gunluk", "ani", "mesaj", "etkinlik", "yemek", "ilac", "teslim", "aidat", "duyuru"],
    drawing: drawing(
      <>
        <rect x="4" y="25" width="21" height="21" rx="4" fill="#ffc53d" />
        <rect x="29" y="25" width="21" height="21" rx="4" fill="#5b43c9" />
        <rect x="16" y="2" width="21" height="21" rx="4" fill="#e8694a" />
        <circle cx="14.5" cy="35.5" r="5" fill="#fff" />
        <path d="M39.5 30l6 11h-12zM22 8h9v9h-9z" fill="#fff" />
      </>,
    ),
  },
  okul: {
    key: "okul",
    title: "Okul",
    view: "okul",
    modules: ["yoklama", "ani", "mesaj", "odev", "sinav", "etkinlik", "yemek", "teslim", "aidat", "duyuru"],
    drawing: drawing(
      <>
        <path d="M28 2v12" stroke="#4b5868" strokeWidth="2" />
        <path d="M29 2h11l-3 3.5 3 3.5H29z" fill="#e8694a" />
        <path d="M2 26h52v20H2z" fill="#b7acec" />
        <path d="M15 22l13-10 13 10v24H15z" fill="#5b43c9" />
        <path d="M24 34h8v12h-8zM6 31h5v6H6zM45 31h5v6h-5z" fill="#fff" />
        <circle cx="28" cy="24" r="3.5" fill="#ffc53d" />
      </>,
    ),
  },
  kurs: {
    key: "kurs",
    title: "Kurs",
    view: "okul",
    modules: ["yoklama", "mesaj", "odev", "sinav", "aidat", "duyuru"],
    drawing: drawing(
      <>
        <rect x="3" y="4" width="50" height="32" rx="4" fill="#3b2a8c" />
        <path d="M12 16l5 5 8-10" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M31 13h14M31 21h10" stroke="#b7acec" strokeWidth="3" strokeLinecap="round" />
        <path d="M15 36l-5 10M41 36l5 10" stroke="#ffc53d" strokeWidth="4" strokeLinecap="round" />
      </>,
    ),
  },
  ofis: {
    key: "ofis",
    title: "Ofis",
    view: "ofis",
    modules: ["gorev", "proje", "takvim", "talep", "personel", "duyuru", "belge", "sozlesme", "tahsilat", "kasa"],
    drawing: drawing(
      <>
        <path d="M19 15v-5a4 4 0 014-4h10a4 4 0 014 4v5" stroke="#ffc53d" strokeWidth="4" />
        <rect x="4" y="14" width="48" height="32" rx="5" fill="#0e5a55" />
        <path d="M4 27h48v4H4z" fill="#9ccbbd" />
        <rect x="23" y="24" width="10" height="10" rx="2.5" fill="#fff" />
      </>,
    ),
  },
  crm: {
    key: "crm",
    title: "CRM",
    view: "crm",
    modules: ["gorev", "takvim", "tahsilat", "gorusme", "teklif", "randevu", "portal", "eposta"],
    drawing: drawing(
      <>
        <path d="M7 4h28a5 5 0 015 5v12a5 5 0 01-5 5H18l-9 8v-8H7a5 5 0 01-5-5V9a5 5 0 015-5z" fill="#b4691f" />
        <path d="M12 12h18M12 18h11" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <path d="M28 30h17a5 5 0 005-5v-7a5 5 0 014 5v11a5 5 0 01-5 5v7l-8-7H28a4 4 0 01-4-4v-5z" fill="#0e5a55" />
      </>,
    ),
  },
};
const views: Record<string, () => DemoView> = {
  okul: () => ({
    key: "okul",
    tone: "egitim",
    modules: schoolModules,
    desk: <SchoolDesk />,
    phone: <ParentPhone />,
    deskLabel: "Okulun bilgisayarı, örnek ekran",
    phoneLabel: "Velinin telefonu, örnek ekran",
  }),
  ofis: () => ({
    key: "ofis",
    tone: "ofis",
    modules: officeModules,
    desk: <OfficeDesk />,
    phone: <OfficePhone />,
    deskLabel: "Ofisin ana sayfası, örnek ekran",
    phoneLabel: "Yöneticinin telefonu, örnek ekran",
  }),
  crm: () => ({
    key: "crm",
    tone: "crm",
    modules: officeModules,
    desk: <CustomerDesk />,
    phone: <CustomerPhone />,
    deskLabel: "Müşteri kartı, örnek ekran",
    phoneLabel: "Telefonda müşteri kartı, örnek ekran",
  }),
};
/** Which kinds each page offers; the first one is open. */
const offered = {
  all: ["kres", "okul", "kurs", "ofis", "crm"],
  egitim: ["kres", "okul", "kurs"],
  ofis: ["ofis", "crm"],
  crm: ["crm", "ofis"],
};

/** "İhtiyacınız olanı açın": the app's screens for a kind of business, with its modules as switches. */
export function SyModuleDemo({ show }: { show: SyTone | "all" }) {
  const list = offered[show].map((k) => kinds[k]);
  return <ModuleDemo className={`sy-live ${appFont.variable}`} kinds={list} views={[...new Set(list.map((k) => k.view))].map((v) => views[v]())} />;
}
