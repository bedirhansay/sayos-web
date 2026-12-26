import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import logo from "@/assets/brand/sayos-lockup.svg";

import { FLEET_NAME } from "@/content/module-names";

import { LineIcon, type LineIconName } from "./app-icons";
import { Nav, Panel, TopBar } from "./school";

/** The office app's sidebar (features → rows as in the app: a row goes when its last module is off). */
const Side = ({ on }: { on: "home" | "customers" }) => (
  <div className="side">
    <Image src={logo} alt="" className="logo" />
    <Nav icon="house" on={on === "home"}>
      Ana sayfa
    </Nav>
    <Nav icon="clipboard-check" m="talep">
      Talepler
    </Nav>
    <Nav icon="mail" m="eposta">
      E-posta
    </Nav>
    <div className="fx" data-m="gorev takvim duyuru belge sozlesme demirbas">
      <p>GÜNLÜK</p>
    </div>
    <Nav icon="list-todo" m="gorev takvim duyuru">
      İşler
    </Nav>
    <Nav icon="folder-open" m="belge sozlesme demirbas">
      Ofis
    </Nav>
    <p>KAYITLAR</p>
    <Nav icon="users" on={on === "customers"}>
      Cariler
    </Nav>
    <Nav icon="wallet">Finans</Nav>
    <Nav icon="user-check" m="personel">
      Personel
    </Nav>
    <Nav icon="chart-column">Raporlar</Nav>
    <div className="sub">
      <Nav icon="chart-column-stacked" m="rapor">
        Gelir / gider
      </Nav>
      <Nav icon="file-down" m="aktar">
        Mali müşavir paketi
      </Nav>
    </div>
    <div className="fx" data-m="portal teklif randevu stok belgekutusu arac">
      <p>MODÜLLER</p>
    </div>
    <Nav icon="door-open" m="portal">
      Portal
    </Nav>
    <div className="sub">
      <Nav icon="clipboard-list" m="anket">
        Anketler
      </Nav>
    </div>
    <Nav icon="receipt-text" m="teklif">
      Teklifler
    </Nav>
    <Nav icon="calendar-check" m="randevu">
      Randevular
    </Nav>
    <Nav icon="package" m="stok">
      Stok
    </Nav>
    <Nav icon="scan-text" m="belgekutusu">
      Belge kutusu
    </Nav>
    <Nav icon="truck" m="arac">
      {FLEET_NAME}
    </Nav>
  </div>
);

const Item = ({
  icon,
  face,
  title,
  sub,
  m,
  c,
  children,
}: {
  icon?: LineIconName;
  face?: string;
  title: string;
  sub: string;
  m?: string;
  c?: string;
  children?: ReactNode;
}) => (
  <div className="lst fx" data-m={m} data-c={c}>
    <span>{icon ? <LineIcon name={icon} /> : face}</span>
    <div>
      {title}
      <small>{sub}</small>
    </div>
    {children}
  </div>
);
const Do = ({ children, full }: { children: ReactNode; full?: boolean }) => <span className={full ? "do full" : "do"}>{children}</span>;

const Kpi = ({ name, value, diff, before, down }: { name: string; value: string; diff: string; before: string; down?: boolean }) => (
  <div className="kpi">
    {name}
    <b>{value}</b>
    <em className={down ? "down" : undefined}>{diff}</em> önceki ay {before}
  </div>
);

/** Odak: what waits for me, one row per module that feeds it. */
const Focus = ({ phone }: { phone?: boolean }) => {
  const mark = (k: string) => (phone ? k : undefined);
  return (
    <Panel icon="target" title="Odak" link="Tümü" m="talep ozet+tahsilat ozet+gorev ozet+belge ozet+sozlesme">
      <Item m="talep" c={mark("talep")} face="AŞ" title="Ahmet Şahin, avans talebi" sub="Fuar yolculuğu, ₺7.500,00">
        <Do full>Onayla</Do>
      </Item>
      <Item m="ozet+tahsilat" c={mark("tahsilat")} icon="receipt-text" title="Toros Enerji, 2. taksit" sub="₺12.000,00, 11 gün gecikti">
        <Do>Tahsil et</Do>
      </Item>
      <Item m="ozet+gorev" c={mark("gorev")} icon="list-todo" title="Yeni ofis internet bağlantısı" sub="Yüksek öncelik, 2 gün gecikti">
        <Do>Aç</Do>
      </Item>
      <Item m="ozet+belge" c={mark("belge")} icon="file-text" title="İSG eğitim sertifikası" sub="Ali Yılmaz, geçerliliği doldu">
        <Do>İncele</Do>
      </Item>
      <Item m="ozet+sozlesme" c={mark("sozlesme")} icon="file-text" title="Ofis kira sözleşmesi" sub="30 gün içinde bitiyor">
        <Do>İncele</Do>
      </Item>
    </Panel>
  );
};
const Week = ({ c }: { c?: string }) => (
  <div className="pn fx" data-m="ozet" data-c={c}>
    <h5>
      <span style={{ background: "#f0ebfe", color: "#6938ef" }}>
        <LineIcon name="calendar-days" />
      </span>
      Bu hafta
      <em data-m="takvim">Takvim</em>
    </h5>
    <div className="week">
      {[
        ["Pzt", "21", "Bütçe toplantısı", "#0e4f48", "toplanti"],
        ["Sal", "22", "Ofisnet ödemesi", "#f79009", "tahsilat"],
        ["Çar", "23", "", ""],
        ["Per", "24", "Saha ziyareti", "#0e4f48", "takvim"],
        ["Cum", "25", "Toros görüşmesi", "#6938ef", "takvim"],
      ].map(([day, n, text, color, m]) => (
        <div key={n} className={n === "25" ? "now" : undefined}>
          {day}
          <b>{n}</b>
          {text && <span data-m={m} style={{ "--c": color } as CSSProperties}>{text}</span>}
        </div>
      ))}
    </div>
  </div>
);
const Team = ({ c }: { c?: string }) => (
  <div className="pn fx" data-m="personel" data-c={c}>
    <h5>
      <span style={{ background: "#e6f3fe", color: "#1570cd" }}>
        <LineIcon name="users" />
      </span>
      Ekip bugün
      <em>İzinler</em>
    </h5>
    <div className="big">
      <div>
        <b>7</b>
        <small>ofiste</small>
      </div>
      <div>
        <b className="warn">1</b>
        <small>izinde</small>
      </div>
    </div>
  </div>
);
const Fleet = ({ c }: { c?: string }) => (
  <Panel icon="truck" title={FLEET_NAME} link="Tümü" m="arac" c={c} bg="#fff3e6" fg="#c4530a">
    <Item icon="truck" title="34 ABC 12" sub="Muayene 12 Ocak" />
  </Panel>
);
const Safe = ({ c }: { c?: string }) => (
  <div className="pn fx" data-m="kasa" data-c={c}>
    <h5>
      <span>
        <LineIcon name="landmark" />
      </span>
      Kasa ve banka
      <em>Tümü</em>
    </h5>
    <Item icon="landmark" title="Vadesiz TL hesabı" sub="Banka">
      <b>₺199.000,00</b>
    </Item>
    <Item icon="wallet" title="Merkez kasa" sub="Kasa">
      <b>₺11.250,00</b>
    </Item>
  </div>
);
const Projects = ({ c }: { c?: string }) => (
  <div className="pn fx" data-m="proje" data-c={c}>
    <h5>
      <span>
        <LineIcon name="folder-kanban" />
      </span>
      Projeler
      <em>Tümü</em>
    </h5>
    <div className="prog">
      Ofis taşınması<b>%60</b>
      <i style={{ "--p": "60%" } as CSSProperties} />
    </div>
    <div className="prog">
      Yeni web sitesi<b>%35</b>
      <i style={{ "--p": "35%" } as CSSProperties} />
    </div>
  </div>
);
const News = ({ c }: { c?: string }) => (
  <div className="pn fx" data-m="duyuru" data-c={c}>
    <h5>
      <span style={{ background: "#fff3e6", color: "#c4530a" }}>
        <LineIcon name="megaphone" />
      </span>
      Personel duyuruları
    </h5>
    <b className="s13">Yılbaşı çalışma saatleri</b>
    <small>Nilay Soylu, 24 Ara, 6 kişi okudu</small>
  </div>
);
const Talks = ({ c }: { c?: string }) => (
  <Panel icon="phone" title="Son görüşmeler" m="gorusme" c={c} bg="#fdeaf5" fg="#c11574">
    <Item icon="phone" title="Telefon, Yıldız Tasarım" sub="Katalog baskısı, 24.12.2026" />
    <Item icon="mail" title="E-posta, Toros Enerji" sub="Taksit hatırlatması, 23.12.2026" />
  </Panel>
);
const Visits = ({ c }: { c?: string }) => (
  <div className="pn fx" data-m="randevu" data-c={c}>
    <h5>
      <span style={{ background: "#fdeaf5", color: "#c11574" }}>
        <LineIcon name="calendar-check" />
      </span>
      Randevular
      <em>Tümü</em>
    </h5>
    <b className="s13">Ege Muhasebe, tanışma görüşmesi</b>
    <small>Bugün 14:30</small>
  </div>
);

/** The office's home on a computer. */
export function OfficeDesk() {
  return (
    <div className="app">
      <Side on="home" />
      <div className="page">
        <TopBar>Ana sayfa</TopBar>
        <div className="kpis">
          <Kpi name="Aylık net kâr" value="₺86.610" diff="%8,0" before="₺80.185" />
          <Kpi name="Bu ay gelir" value="₺457.250" diff="%9,7" before="₺417.000" />
          <Kpi name="Bu ay gider" value="₺370.640" diff="%10,0" before="₺336.815" down />
        </div>
        <div className="panels">
          <div className="col">
            <Focus />
            <Week />
            <Projects />
          </div>
          <div className="col">
            <Panel icon="arrow-left-right" title="Son işlemler" link="Tümü">
              <Item icon="arrow-down-right" title="Müşteriden tahsilat" sub="Akdeniz Danışmanlık">
                <b className="up">+₺15.000,00</b>
              </Item>
              <Item icon="arrow-up-right" title="Masraf" sub="Genel giderler">
                <b className="down">−₺1.250,00</b>
              </Item>
            </Panel>
            <Safe />
            <Fleet />
            <Team />
            <Talks />
            <Visits />
            <News />
          </div>
        </div>
      </div>
    </div>
  );
}

const Debt = ({ c }: { c?: string }) => (
  <>
    <div className="bal">
      Bakiye
      <b>₺20.300,00</b>
      Müşteriden tahsil edilecek
    </div>
    <div className="late fx" data-m="tahsilat" data-c={c}>
      <div>
        Gecikmiş ödeme
        <small>3 gündür gecikmiş</small>
      </div>
      ₺4.500,00
    </div>
    <div className="kv fx" data-m="tahsilat">
      Sonraki vade 05.01.2027<b>₺4.500,00</b>
    </div>
    <div className="kv">
      Son tahsilat 27.11.2026<b>₺5.400,00</b>
    </div>
  </>
);
const talks: [string, LineIconName, string, string, string, string][] = [
  ["24.12.2026", "phone", "Telefon", "Katalog baskısı konuşuldu", "Sayfa sayısı netleşti", "Takip 28.12"],
  ["08.12.2026", "mail", "E-posta", "1. taksit hatırlatması", "Nazik hatırlatma", ""],
  ["04.12.2026", "mail", "E-posta", "Afiş taslakları gönderildi", "Üç seçenek iletildi", ""],
  ["23.11.2026", "users", "Toplantı", "Katalog için ilk toplantı", "Teslim tarihi", ""],
];
const Moves = () => (
  <>
    <div className="lst">
      <span>
        <LineIcon name="arrow-down-right" />
      </span>
      <div>
        Müşteriden tahsilat<small>27.11.2026</small>
      </div>
      <b className="up">+₺5.400,00</b>
    </div>
    <div className="lst">
      <span>
        <LineIcon name="arrow-left-right" />
      </span>
      <div>
        Satış<small>Katalog tasarımı, 24.11.2026</small>
      </div>
      <b>₺25.700,00</b>
    </div>
  </>
);
const Offer = ({ c }: { c?: string }) => (
  <div className="pn fx" data-m="teklif" data-c={c}>
    <h5>
      <span>
        <LineIcon name="receipt-text" />
      </span>
      Teklifler
    </h5>
    <Item icon="file-text" title="Katalog tasarımı ve baskı" sub="₺10.260,00, bağlantıyla gönderildi">
      <span className="tag ok">Kabul edildi</span>
    </Item>
  </div>
);
const Todo = ({ c }: { c?: string }) => (
  <div className="pn fx" data-m="gorev" data-c={c}>
    <h5>
      <span>
        <LineIcon name="list-todo" />
      </span>
      Görevler
    </h5>
    <Item face="AY" title="Baskı provasını onaya gönder" sub="Bitiş 29 Aralık">
      <span className="tag">Yapılacak</span>
    </Item>
  </div>
);
const Visit = ({ c }: { c?: string }) => (
  <div className="pn fx" data-m="randevu" data-c={c}>
    <h5>
      <span>
        <LineIcon name="calendar-check" />
      </span>
      Randevular
    </h5>
    <Item icon="calendar-check" title="Prova teslimi" sub="Pazartesi 28 Aralık, 11:00" />
  </div>
);

/** A customer's card on a computer: the CRM side of the same app. */
export function CustomerDesk() {
  return (
    <div className="app">
      <Side on="customers" />
      <div className="page">
        <TopBar>
          Müşteriler<i className="gt">›</i>Yıldız Tasarım Stüdyosu
        </TopBar>
        <div className="cust">
          <div className="pn">
            <h5>
              <span>YT</span>Yıldız Tasarım Stüdyosu Ltd. Şti.
            </h5>
            <Debt />
            <span className="cta">Tahsilat al</span>
            <span className="cta line">Satış ekle</span>
            <div className="bal kvs">
              <div className="kv">
                Sorumlu<b>Nilay Soylu</b>
              </div>
              <div className="kv fx" data-m="portal">
                Portal<b className="up">Davet kabul edildi</b>
              </div>
              <div className="kv fx" data-m="eposta">
                E-posta<b>12 yazışma</b>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="pn flush">
              <div className="ctabs">
                <span data-not="gorusme" className="on">
                  <LineIcon name="arrow-left-right" />
                  İşlem geçmişi
                </span>
                <span data-m="gorusme" className="on">
                  <LineIcon name="message-square-text" />
                  Görüşmeler
                </span>
                <span data-m="gorusme">İşlem geçmişi</span>
                <span data-m="tahsilat">Planlar</span>
                <span data-m="teklif">Teklifler</span>
                <span>
                  Diğer
                  <LineIcon name="chevron-down" />
                </span>
              </div>
              <div className="in" data-m="gorusme">
                {talks.map(([date, icon, kind, title, note, follow]) => (
                  <div className="talk" key={title}>
                    <span>{date}</span>
                    <span className="tag kind">
                      <LineIcon name={icon} />
                      {kind}
                    </span>
                    <div>
                      <b>{title}</b>
                      <small>{note}</small>
                    </div>
                    {follow ? <span className="tag date">{follow}</span> : <span />}
                  </div>
                ))}
              </div>
              <div className="in" data-not="gorusme">
                <Moves />
              </div>
            </div>
            <Offer />
            <Visit />
            <Todo />
          </div>
        </div>
      </div>
    </div>
  );
}

const sheet: [LineIconName, string, string][] = [
  ["list-todo", "Görevler", "gorev"],
  ["calendar-days", "Takvim", "takvim"],
  ["users-round", "Toplantılar", "toplanti"],
  ["folder-kanban", "Projeler", "proje"],
  ["clipboard-check", "Talepler", "talep"],
  ["user-check", "Personel", "personel"],
  ["megaphone", "Duyurular", "duyuru"],
  ["folder-open", "Dokümanlar", "belge"],
  ["file-text", "Sözleşmeler", "sozlesme"],
  ["monitor", "Demirbaşlar", "demirbas"],
  ["wallet", "Planlar", "tahsilat"],
  ["landmark", "Kasa ve banka", "kasa"],
  ["receipt-text", "Teklifler", "teklif"],
  ["calendar-check", "Randevular", "randevu"],
  ["door-open", "Portal", "portal"],
  ["clipboard-list", "Anketler", "anket"],
  ["mail", "E-posta", "eposta"],
  ["package", "Stok", "stok"],
  ["scan-text", "Belge kutusu", "belgekutusu"],
  ["truck", FLEET_NAME, "arac"],
  ["chart-column-stacked", "Gelir / gider", "rapor"],
  ["file-down", "Mali müşavir paketi", "aktar"],
  ["workflow", "Otomasyon", "otomasyon"],
];
const PhoneFrame = ({ title, on, back, children }: { title: string; on: "home" | "customers"; back?: boolean; children: ReactNode }) => (
  <>
    <div className="mhead">
      {back && <LineIcon name="arrow-left" />}
      {title}
      <span>
        <LineIcon name="bell" />
        <b>NS</b>
      </span>
    </div>
    <div className="oh" data-scroll tabIndex={0} role="group" aria-label={title}>
      {children}
    </div>
    <div className="sheet">
      <div className="back" data-act="home" />
      <div className="panel">
        <div className="who">
          <span className="av">NS</span>
          <div>
            <b>Nilay Soylu</b>İşletme sahibi
          </div>
        </div>
        <div className="pages">
          {sheet.map(([icon, name, m]) => (
            <div key={name} className="fx" data-m={m}>
              <span className="face">
                <LineIcon name={icon} />
              </span>
              {name}
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="obar">
      <button type="button" data-act="home" className={on === "home" ? "cur" : undefined}>
        <LineIcon name="house" />
        Ana sayfa
      </button>
      <div className={on === "customers" ? "cur" : undefined}>
        <LineIcon name="users" />
        Cariler
      </div>
      <span className="plus">
        <LineIcon name="plus" />
      </span>
      <div>
        <LineIcon name="chart-column" />
        Raporlar
      </div>
      <button type="button" data-act="menu">
        <LineIcon name="menu" />
        Menü
      </button>
    </div>
  </>
);

/** The same home on a phone. */
export function OfficePhone() {
  return (
    <PhoneFrame title="Ana sayfa" on="home">
      <div className="kpis">
        <Kpi name="Bu ay gelir" value="₺457.250" diff="%9,7" before="₺417.000" />
        <Kpi name="Bu ay gider" value="₺370.640" diff="%10,0" before="₺336.815" down />
      </div>
      <Focus phone />
      <Week c="ozet takvim toplanti" />
      <Projects c="proje" />
      <Safe c="kasa" />
      <Fleet c="arac" />
      <Team c="personel" />
      <Talks c="gorusme" />
      <Visits c="randevu" />
      <News c="duyuru" />
    </PhoneFrame>
  );
}

/** The customer's card on a phone. */
export function CustomerPhone() {
  return (
    <PhoneFrame title="Müşteriler" on="customers" back>
      <div className="pn cardp">
        <h5>
          <span>YT</span>Yıldız Tasarım Stüdyosu Ltd. Şti.
        </h5>
        <Debt c="tahsilat" />
        <div className="ctas">
          <span className="cta">Tahsilat al</span>
          <span className="cta line">Satış ekle</span>
        </div>
      </div>
      <div className="pn fx" data-m="gorusme" data-c="gorusme">
        <h5>
          <span>
            <LineIcon name="message-square-text" />
          </span>
          Görüşmeler
          <em>Görüşme ekle</em>
        </h5>
        {talks.slice(0, 3).map(([date, icon, kind, title, , follow]) => (
          <Item key={title} icon={icon} title={title} sub={`${kind}, ${date}`}>
            {follow && <span className="tag date">{follow}</span>}
          </Item>
        ))}
      </div>
      <div className="pn" data-not="gorusme">
        <h5>
          <span>
            <LineIcon name="arrow-left-right" />
          </span>
          İşlem geçmişi
        </h5>
        <Moves />
      </div>
      <Offer c="teklif" />
      <Visit c="randevu" />
      <Todo c="gorev" />
    </PhoneFrame>
  );
}
