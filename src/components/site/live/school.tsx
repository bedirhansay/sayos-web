import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import logo from "@/assets/brand/sayos-lockup-egitim.svg";

import { LineIcon, PortalIcon, type LineIconName, type PortalIconName } from "./app-icons";

const tone = (background: string, color: string): CSSProperties => ({ background, color });

export const Nav = ({ icon, children, m, on }: { icon: LineIconName; children: ReactNode; m?: string; on?: boolean }) => (
  <div className={on ? "n fx on" : "n fx"} data-m={m}>
    <LineIcon name={icon} />
    {children}
  </div>
);
export const Panel = ({
  icon,
  title,
  link,
  m,
  c,
  bg = "var(--app-tint)",
  fg = "var(--app)",
  children,
}: {
  icon: LineIconName;
  title: string;
  link?: string;
  m?: string;
  c?: string;
  bg?: string;
  fg?: string;
  children: ReactNode;
}) => (
  <div className="pn fx" data-m={m} data-c={c}>
    <h5>
      <span style={tone(bg, fg)}>
        <LineIcon name={icon} />
      </span>
      {title}
      {link && <em>{link}</em>}
    </h5>
    {children}
  </div>
);
export const TopBar = ({ children }: { children: ReactNode }) => (
  <div className="bar">
    <LineIcon name="arrow-left" />
    {children}
    <span className="find">
      <LineIcon name="search" />
      Ara ya da oluştur
    </span>
    <LineIcon name="circle-help" />
    <LineIcon name="bell" />
    <span className="me">
      <b>NS</b>Nilay Soylu
    </span>
  </div>
);

/** Eğitim's own pages, in the app's order. */
const menu: [LineIconName, string, string?][] = [
  ["layout-dashboard", "Özet"],
  ["school", "Sınıflar"],
  ["users-round", "Öğrenciler"],
  ["inbox", "İstekler"],
  ["calendar-days", "Ders programı", "program"],
  ["clipboard-check", "Yoklama", "yoklama"],
  ["door-open", "Öğrenci teslim", "teslim"],
  ["bus-front", "Servis", "servis"],
  ["book-open-check", "Sınavlar", "sinav"],
  ["notebook-pen", "Ödevler", "odev"],
  ["notebook-text", "Eğitim planı", "plan"],
  ["calendar-heart", "Etkinlikler", "etkinlik"],
  ["calendar-clock", "Veli görüşmeleri", "gorusme"],
  ["images", "Anılar", "ani"],
  ["messages-square", "Mesajlar", "mesaj"],
  ["file-badge", "Karneler", "karne"],
  ["utensils-crossed", "Yemek menüsü", "yemek"],
  ["pill", "İlaç takibi", "ilac"],
];
const lessons = [
  ["09:00-09:40", "Lale 5-A, Türkçe", "Kerem Uslu", "ok"],
  ["09:00-09:40", "Papatya 3-C, Matematik", "Selin Aydın", "ok"],
  ["09:50-10:30", "Lale 5-A, Fen Bilimleri", "Derin Kaya", "wait"],
  ["09:50-10:30", "Papatya 3-C, Türkçe", "Kerem Uslu", ""],
  ["10:40-11:20", "Lale 5-A, İngilizce", "Tolga Er", ""],
  ["10:40-11:20", "Papatya 3-C, Fen Bilimleri", "Derin Kaya", ""],
  ["11:30-12:10", "Lale 5-A, Görsel Sanatlar", "Nehir Tan", ""],
  ["11:30-12:10", "Papatya 3-C, İngilizce", "Tolga Er", ""],
];

const classes = [
  ["Papatya 3-C", "Selin Aydın", "ok"],
  ["Lale 5-A", "Kerem Uslu", "wait"],
];
const Roll = ({ state }: { state: string }) =>
  state === "ok" ? (
    <span className="tag ok" data-m="yoklama">
      Yoklama alındı
    </span>
  ) : state ? (
    <span className="warn" data-m="yoklama">
      Yoklama al
    </span>
  ) : (
    <span />
  );

const Care = ({ m }: { m: string }) => (
  <Panel icon="utensils-crossed" title="Bugün yemek ve ilaç" link="Aç" m={m} bg="#fdeaf5" fg="#c11574">
    <div className="dl" data-m="yemek">
      <span>Kahvaltı</span>Kaşar peyniri, zeytin, reçel
      <span>Öğle</span>Tarhana çorbası, fırın makarna
      <span>İkindi</span>Kurabiye, ayran
    </div>
    <div className="dose" data-m="ilac">
      2 doz verilecek, 1 doz işaretlendi
    </div>
  </Panel>
);

/** Eğitim › Özet on a computer. Without a timetable the classes take the lessons' place. */
export function SchoolDesk() {
  return (
    <div className="app">
      <div className="side">
        <Image src={logo} alt="" className="logo" />
        <Nav icon="house">Ana sayfa</Nav>
        <Nav icon="clipboard-check">Talepler</Nav>
        <Nav icon="hand-coins" m="tahsilat">
          Tahsilat planları
        </Nav>
        <Nav icon="megaphone" m="duyuru">
          Duyurular
        </Nav>
        <Nav icon="clipboard-list" m="anket">
          Anketler
        </Nav>
        <p>MODÜLLER</p>
        <Nav icon="graduation-cap">Eğitim</Nav>
        <div className="sub">
          {menu.map(([icon, name, m]) => (
            <Nav key={name} icon={icon} m={m} on={name === "Özet"}>
              {name}
            </Nav>
          ))}
        </div>
      </div>
      <div className="page">
        <TopBar>
          Eğitim<i className="gt">›</i>Özet
        </TopBar>
        <div className="sub2">
          {menu.slice(0, 5).map(([icon, name, m]) => (
            <span key={name} className={name === "Özet" ? "on" : undefined} data-m={m}>
              <LineIcon name={icon} />
              {name}
            </span>
          ))}
          <span>
            Daha fazla
            <LineIcon name="chevron-down" />
          </span>
        </div>
        <div className="panels">
          <div className="col">
            <Panel icon="clipboard-check" title="Bugünkü dersler" m="program" bg="#e6f3fe" fg="#1570cd">
              {lessons.map(([time, name, teacher, state]) => (
                <div className="les" key={time + name}>
                  <span>{time}</span>
                  <div>
                    {name}
                    <small>{teacher}</small>
                  </div>
                  <Roll state={state} />
                </div>
              ))}
            </Panel>
            <div className="fx" data-not="program">
              <Panel icon="school" title="Sınıflar" link="Tümü" bg="#e6f3fe" fg="#1570cd">
                {classes.map(([name, teacher, state]) => (
                  <div className="les two" key={name}>
                    <div>
                      {name}
                      <small>{teacher}</small>
                    </div>
                    <Roll state={state} />
                  </div>
                ))}
              </Panel>
            </div>
            <div className="fx" data-not="program">
              <Care m="yemek ilac" />
            </div>
          </div>
          <div className="col">
            <Panel icon="users-round" title="Öğrenciler" link="Tümü" bg="#faeefb" fg="#8e3f91">
              <div className="big">
                <div>
                  <b>13</b>
                  <small>aktif öğrenci</small>
                </div>
                <div data-m="tahsilat">
                  <b className="warn">1</b>
                  <small>ödemesi geciken</small>
                </div>
              </div>
            </Panel>
            <Panel icon="messages-square" title="Veli mesajları" link="Aç" m="mesaj" bg="#fff3e6" fg="#c4530a">
              <div className="big">
                <div>
                  <b className="warn">1</b>
                  <small>okunmamış yazışma</small>
                </div>
              </div>
            </Panel>
            <Panel icon="calendar-heart" title="Yaklaşan etkinlikler" link="Tümü" m="etkinlik" bg="#f0ebfe" fg="#6938ef">
              <b className="s13">Hayvanat bahçesi gezisi</b>
              <small>Cuma, 09:30-14:30</small>
            </Panel>
            <Care m="program+yemek program+ilac" />
          </div>
        </div>
      </div>
    </div>
  );
}

const pictures: [string, string, string, ReactNode][] = [
  [
    "Papatya",
    "#cfe8fb",
    "#8ccf8f",
    <g key="p">
      <circle cx="80" cy="14" r="8" fill="#ffd35c" />
      <path fill="#fff" d="M26 28h26v22H26z" />
      <path fill="#e8694a" d="M21 29l18-15 18 15z" />
      <path fill="#7a4b2c" d="M35 38h8v12h-8z" />
    </g>,
  ],
  [
    "Lale",
    "#fde2d2",
    "#f3b27a",
    <g key="p">
      <circle cx="50" cy="26" r="13" fill="#e8694a" />
      <path d="M50 13q2-7 8-7" stroke="#4d8f4f" strokeWidth="3" fill="none" />
    </g>,
  ],
  [
    "Gezi",
    "#e6dcfb",
    "#b59be8",
    <g key="p">
      <path d="M50 48V26" stroke="#4d8f4f" strokeWidth="4" />
      <g fill="#fff">
        <circle cx="50" cy="13" r="7" />
        <circle cx="40" cy="21" r="7" />
        <circle cx="60" cy="21" r="7" />
        <circle cx="50" cy="28" r="7" />
      </g>
      <circle cx="50" cy="20" r="5" fill="#ffc53d" />
    </g>,
  ],
];
const tiles: [string, PortalIconName, string, string, string, string, string][] = [
  ["yoklama", "devam", "#dcf9e1", "#176b34", "Devam", "%96", "Son 30 günde 4 ders gelmedi"],
  ["odev", "odev", "#fdefd0", "#7a5a05", "Ödev", "3 ödev", "İlki Matematik, 4 gün kaldı"],
  ["sinav", "sinav", "#e2effe", "#2458b8", "Son sınav", "32,5 net", "Matematik"],
  ["mesaj", "mesaj", "#ebe7fd", "#5a3fc0", "Mesajlar", "1 yeni", "Okunmamış mesajınız var"],
  ["tahsilat", "aidat", "#fbeafc", "#6b2470", "Ödeme", "₺3.000", "Sıradaki taksit 27 Aralık"],
];
const pages: [PortalIconName, string, string, string, string][] = [
  ["program", "Program", "program", "#f6e9f7", "#8e3f91"],
  ["devam", "Devam", "yoklama", "#dcf6e4", "#176b34"],
  ["odev", "Ödevler", "odev", "#fdefd0", "#8a6206"],
  ["sinav", "Sınavlar", "sinav", "#e2effe", "#2458b8"],
  ["karne", "Karneler", "karne", "#def4fb", "#0e6f8c"],
  ["plan", "Eğitim planı", "plan", "#ece9fd", "#5a3fc0"],
  ["gunluk", "Günlük karne", "gunluk", "#e9f7d6", "#4c7a10"],
  ["yemek", "Yemek menüsü", "yemek", "#d9f5ef", "#12776a"],
  ["ilac", "İlaç takibi", "ilac", "#fdeadb", "#b04a10"],
  ["boykilo", "Boy ve kilo", "boykilo", "#fdf0d5", "#8f5a08"],
  ["duyuru", "Duyurular", "duyuru", "#e3eafd", "#3451b2"],
  ["etkinlik", "Etkinlikler", "etkinlik", "#e6e8fe", "#3f45b8"],
  ["anket", "Anketler", "anket", "#ddf3f7", "#136c7c"],
  ["gorusme", "Görüşme", "gorusme", "#fbe6f3", "#a02c78"],
  ["talep", "Talepler", "talep", "#fde7e3", "#b03a26"],
  ["belge", "Belgeler", "talep", "#e8edf3", "#41566e"],
  ["servis", "Servis", "servis", "#fdf3c9", "#836207"],
  ["aidat", "Ödemeler", "tahsilat", "#fbe6ee", "#a62c5c"],
];
const barTabs: [string, PortalIconName, string][] = [
  ["program", "program", "Program"],
  ["ani", "ani", "Anılar"],
  ["mesaj", "mesaj", "Mesajlar"],
  ["odev", "odev", "Ödevler"],
  ["yoklama", "devam", "Devam"],
  ["tahsilat", "aidat", "Ödemeler"],
];

/** The parent's home on a phone, with its Menü sheet and bar. */
export function ParentPhone() {
  return (
    <>
      <div className="hi">
        <span className="sq self">AD</span>
        <div>
          <b>Günaydın</b>
          <small>Ayşe, 25 Aralık Cuma</small>
        </div>
        <span className="sq" style={tone("#d3f8ee", "#2b9d83")}>
          <PortalIcon name="zil" />
          <span className="bd">2</span>
        </span>
        <span className="sq" style={tone("#fde8ef", "#a4305e")}>
          <PortalIcon name="kisi" />
        </span>
      </div>
      <div className="home" data-scroll tabIndex={0} role="group" aria-label="Veli ana sayfası">
        <div className="rings fx" data-m="ani" data-c="ani">
          {pictures.map(([name, sky, ground, drawing]) => (
            <div key={name}>
              <svg viewBox="0 0 100 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <path fill={sky} d="M0 0h100v60H0z" />
                {drawing}
                <path fill={ground} d="M0 46q30-10 55 0t45-3v17H0z" />
              </svg>
              {name}
            </div>
          ))}
        </div>
        <div className="kids fx">
          <div>
            <span className="av">ED</span>
            <span>
              <b>Elif</b>Papatya 3-C
            </span>
          </div>
          <div>
            <span className="av">MD</span>
            <span>
              <b>Mert</b>Lale 5-A
            </span>
          </div>
        </div>
        <div className="day fx">
          <div>
            <span className="av">ED</span>
            <span>
              <b>Okulda</b>
              <span data-m="program">Sıradaki ders Matematik, 09:00</span>
              <span data-not="program">Papatya 3-C sınıfında</span>
            </span>
          </div>
          Yarın gelmeyecek mi? Bildir
        </div>
        <div className="bus fx" data-m="servis" data-c="servis">
          <i style={tone("#fdf3c9", "#836207")}>
            <PortalIcon name="servis" />
          </i>
          <div>
            <b>Servis</b>Okula ulaştı, 08:10
          </div>
        </div>
        <div className="out fx" data-m="teslim" data-c="teslim">
          <div className="t">
            <span>
              <LineIcon name="door-open" />
            </span>
            <div>
              <em>Okul çıkışı</em>
              <b>12:10</b>Elif Demir
            </div>
          </div>
          <div className="ctas">
            <span className="cta gh">
              <PortalIcon name="yol" />
              Geliyorum
            </span>
            <span className="cta">
              <PortalIcon name="geldim" />
              Geldim
            </span>
          </div>
        </div>
        <div className="tiles fx" data-m="yoklama odev sinav mesaj tahsilat">
          {tiles.map(([m, icon, bg, fg, name, big, text]) => (
            <div key={m} className="tile fx" data-m={m} data-c={m} style={{ background: bg }}>
              <h6 style={{ color: fg }}>
                <PortalIcon name={icon} />
                {name}
              </h6>
              <b>{big}</b>
              {text}
            </div>
          ))}
        </div>
        <div className="fx" data-m="etkinlik anket">
          <h5>Sizden beklenen</h5>
          <div className="ask fx" data-m="etkinlik" data-c="etkinlik">
            <b>Hayvanat bahçesi gezisi</b>Elif katılıyor mu?
            <div className="ctas">
              <span className="cta gh">Katılıyor</span>
              <span className="cta gh">Katılmıyor</span>
            </div>
          </div>
          <div className="ask fx" data-m="anket" data-c="anket">
            <b>Veli toplantısı hangi gün olsun?</b>Kısa anket, 2 soru
            <div className="ctas">
              <span className="cta gh">Anketi yanıtla</span>
            </div>
          </div>
        </div>
        <div className="fx" data-m="yemek duyuru">
          <h5>Okuldan haberler</h5>
          <div className="news">
            <div className="fx" data-m="yemek" data-c="yemek">
              <i style={tone("#eaf6d8", "#4e7a12")}>
                <PortalIcon name="yemek" />
              </i>
              <p>
                <b>Yemek menüsü</b>Tarhana çorbası, fırın makarna, salata
              </p>
            </div>
            <div className="fx" data-m="duyuru" data-c="duyuru">
              <i style={tone("#e3eafd", "#3451b2")}>
                <PortalIcon name="duyuru" />
              </i>
              <p>
                <b>Veli toplantısı</b>30 Aralık Çarşamba, 18.00
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="sheet">
        <div className="back" data-act="home" />
        <div className="panel">
          <div className="who">
            <span className="av">AD</span>
            <div>
              <b>Ayşe Demir</b>Lila Bahçe Okulları
            </div>
          </div>
          <div className="pages">
            {pages.map(([icon, name, m, bg, fg]) => (
              <div key={name} className="fx" data-m={m}>
                <span style={tone(bg, fg)}>
                  <PortalIcon name={icon} />
                </span>
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="tabbar">
        <svg viewBox="0 0 390 92" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#fff" d="M0 20C70 6 110 4 138 4c18 0 17 12 22 24 7 17 20 26 35 26s28-9 35-26c5-12 4-24 22-24 28 0 68 2 138 16v72H0z" />
        </svg>
        <div data-tabs>
          {barTabs.map(([m, icon, name], i) => (
            <div key={m} className="tb" data-tab={m} hidden={i > 2} style={{ gridColumn: [1, 2, 4][i] }}>
              <PortalIcon name={icon} />
              {name}
              {m === "mesaj" && <span className="bd">1</span>}
            </div>
          ))}
          <button type="button" className="mid" data-act="home" aria-label="Ana sayfa" style={{ gridColumn: 3 }}>
            <PortalIcon name="ev" />
          </button>
          <button type="button" data-act="menu" style={{ gridColumn: 5 }}>
            <PortalIcon name="menu" />
            Menü
          </button>
        </div>
      </div>
    </>
  );
}
