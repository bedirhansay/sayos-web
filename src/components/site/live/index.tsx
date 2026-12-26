import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";

import { FLEET_NAME } from "@/content/module-names";

import { SyIcon, type SyIconName } from "../icons";
import type { SyTone } from "../parts";
import { ModuleDemo, type DemoGroup, type DemoKind, type DemoModule, type DemoView } from "./ModuleDemo";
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
/**
 * Every module of the app that a firm can open, from its own module definition (web `src/apis/module-registry.ts`, read
 * 2026-12-26). Four school rows (Duyurular, Veli görüşmesi, Talep ve
 * belge, Öğrenci teslim) are sections of the parents' portal, switched in Portal ayarları; "Tahsilat ve taksit" is `payment_plans`. Not listed: Satın alma and Satış
 * fırsatları (`adminOnly`: a firm cannot open them) and Eğitim itself (it is the kinds above).
 */
const schoolGroups: DemoGroup[] = [
  {
    title: "Sınıf ve ders",
    modules: [
      mod("program", "clock", "Ders programı"),
      mod("yoklama", "clip", "Yoklama"),
      mod("odev", "task", "Ödevler"),
      mod("sinav", "chart", "Sınavlar"),
      mod("karne", "award", "Karneler"),
      mod("plan", "note", "Eğitim planı"),
    ],
  },
  {
    title: "Çocuğun günü",
    modules: [
      mod("gunluk", "book", "Günlük karne"),
      mod("ani", "img", "Sınıf anıları"),
      mod("yemek", "fork", "Yemek menüsü"),
      mod("ilac", "pill", "İlaç takibi"),
      mod("boykilo", "ruler", "Boy ve kilo takibi"),
    ],
  },
  {
    title: "Veli iletişimi",
    modules: [
      mod("mesaj", "chat", "Mesajlar"),
      mod("duyuru", "bell", "Duyurular"),
      mod("etkinlik", "cal", "Etkinlikler"),
      mod("anket", "poll", "Anket"),
      mod("gorusme", "users", "Veli görüşmesi"),
      mod("talep", "send", "Talep ve belge"),
    ],
  },
  {
    title: "Çıkış ve ödeme",
    modules: [
      mod("teslim", "door", "Öğrenci teslim"),
      mod("servis", "bus", "Servis takibi", { note: `${FLEET_NAME} ile` }),
      mod("tahsilat", "card", "Tahsilat ve taksit"),
    ],
  },
];
const officeGroups: DemoGroup[] = [
  {
    title: "İş ve planlama",
    modules: [
      mod("ozet", "home", "Ana sayfa özeti"),
      mod("gorev", "task", "Görevler"),
      mod("proje", "bag", "Projeler", { needs: "gorev" }),
      mod("takvim", "cal", "Takvim"),
      mod("toplanti", "clock", "Toplantılar", { needs: "takvim" }),
      mod("otomasyon", "flow", "Otomasyon kuralları"),
    ],
  },
  {
    title: "Ekip ve kayıtlar",
    modules: [
      mod("talep", "shield", "Talepler"),
      mod("personel", "users", "İnsan kaynakları"),
      mod("duyuru", "bell", "Duyurular"),
      mod("belge", "book", "Dokümanlar"),
      mod("sozlesme", "clip", "Sözleşmeler"),
      mod("demirbas", "screen", "Demirbaşlar"),
      mod("arac", "truck", FLEET_NAME, { note: "ek hizmet" }),
    ],
  },
  {
    title: "Para ve raporlar",
    modules: [
      mod("tahsilat", "card", "Tahsilat ve ödeme planları"),
      mod("kasa", "bank", "Kasa ve banka"),
      mod("teklif", "bill", "Teklifler"),
      mod("stok", "box", "Stok", { note: "ek hizmet" }),
      mod("belgekutusu", "scan", "Belge kutusu", { note: "ek hizmet" }),
      mod("rapor", "chart", "Gelişmiş raporlar"),
      mod("aktar", "down", "Dışa aktarma"),
    ],
  },
  {
    title: "Müşteri",
    modules: [
      mod("gorusme", "chat", "Görüşmeler"),
      mod("randevu", "clock", "Randevu"),
      mod("portal", "door", "Müşteri portalı", { note: "ek hizmet" }),
      mod("anket", "poll", "Anket", { needs: "portal" }),
      mod("eposta", "mail", "E-posta", { note: "ek hizmet" }),
    ],
  },
];
/** The customer's card has no home page to sum up. */
const crmGroups = officeGroups.map((g) => ({ ...g, modules: g.modules.filter((m) => m.key !== "ozet") }));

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
    modules: [
      "yoklama",
      "plan",
      "gunluk",
      "ani",
      "yemek",
      "ilac",
      "boykilo",
      "mesaj",
      "duyuru",
      "etkinlik",
      "anket",
      "gorusme",
      "talep",
      "teslim",
      "servis",
      "tahsilat",
    ],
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
    modules: [
      "program",
      "yoklama",
      "odev",
      "sinav",
      "karne",
      "ani",
      "yemek",
      "mesaj",
      "duyuru",
      "etkinlik",
      "anket",
      "gorusme",
      "talep",
      "teslim",
      "servis",
      "tahsilat",
    ],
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
    modules: ["program", "yoklama", "odev", "sinav", "mesaj", "duyuru", "anket", "gorusme", "tahsilat"],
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
    modules: [
      "ozet",
      "gorev",
      "proje",
      "takvim",
      "toplanti",
      "talep",
      "personel",
      "duyuru",
      "belge",
      "sozlesme",
      "demirbas",
      "tahsilat",
      "kasa",
      "rapor",
      "aktar",
    ],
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
/** What comes without a switch: said under the list, so nobody looks for it there. */
const schoolReady =
  "Öğrenci ve veli kayıtları, ön kayıt istekleri, sınıflar ve eğitim raporları Eğitim ile hazır gelir. Personel, kasa ve banka, randevu, teklif ve stok gibi ofis modülleri de okulda açılır. Servis takibi, Araçlar modülüyle birlikte çalışır.";
const officeReady = "Cari kartlar, gelir ve gider kayıtları, ekstre ve temel raporlar hazır gelir.";
const views: Record<string, () => DemoView> = {
  okul: () => ({
    key: "okul",
    tone: "egitim",
    groups: schoolGroups,
    ready: schoolReady,
    desk: <SchoolDesk />,
    phone: <ParentPhone />,
    deskLabel: "Okulun bilgisayarı, örnek ekran",
    phoneLabel: "Velinin telefonu, örnek ekran",
  }),
  ofis: () => ({
    key: "ofis",
    tone: "ofis",
    groups: officeGroups,
    ready: officeReady,
    desk: <OfficeDesk />,
    phone: <OfficePhone />,
    deskLabel: "Ofisin ana sayfası, örnek ekran",
    phoneLabel: "Yöneticinin telefonu, örnek ekran",
  }),
  crm: () => ({
    key: "crm",
    tone: "crm",
    groups: crmGroups,
    ready: officeReady,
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
