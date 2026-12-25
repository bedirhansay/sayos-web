import type { ReactNode } from "react";

import { SyIcon, type SyIconName } from "../icons";
import type { SyTone } from "../parts";
import type { RoleCard, Story } from "./RoleStory";

/* Small pieces of the app's screens (server-drawn). `Swap`: the same spot before and after the record arrives. */
const Swap = ({ b, a }: { b: ReactNode; a: ReactNode }) => (
  <div className="sw">
    <div className="b">{b}</div>
    <div className="a">{a}</div>
  </div>
);
const Tag = ({ t = "", children }: { t?: "ok" | "no" | "wait" | ""; children: ReactNode }) => <span className={`tag ${t}`}>{children}</span>;
const Cta = ({ children, line, tone }: { children: ReactNode; line?: boolean; tone?: "ok" | "wait" }) => (
  <span className={line ? "cta gh" : tone ? `cta is-${tone}` : "cta"}>{children}</span>
);
const Quiet = ({ children }: { children: ReactNode }) => <p className="quiet">{children}</p>;
const Lock = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="lock">
    <span>
      <SyIcon name="lock" />
    </span>
    <div>
      <b>{title}</b>
      <br />
      {children}
    </div>
  </div>
);
const Row = ({ name, sub, children }: { name: string; sub?: string; children?: ReactNode }) => (
  <div className="row">
    <div>
      <b>{name}</b>
      {sub && (
        <>
          <br />
          <small>{sub}</small>
        </>
      )}
    </div>
    {children}
  </div>
);
const Num = ({ label, n, to, tone }: { label: string; n: string; to?: string; tone?: "ok" | "no" | "acc" }) => (
  <div>
    {to ? <Swap b={<b>{n}</b>} a={<b className={`is-${tone}`}>{to}</b>} /> : <b>{n}</b>}
    <small>{label}</small>
  </div>
);
const Note = ({ from, title, children }: { from: string; title: string; children: ReactNode }) => (
  <div className="mini">
    <small>{from}</small>
    <br />
    <b>{title}</b>
    <br />
    {children}
  </div>
);
const Amount = ({ top, sum, who, children }: { top: string; sum: string; who: string; children?: ReactNode }) => (
  <div className="mini">
    <small>{top}</small>
    <br />
    <b className="sum">{sum}</b>
    <br />
    {who}
    {children}
  </div>
);

const role = (icon: SyIconName, title: string, text: string): RoleCard => ({ icon: <SyIcon name={icon} />, title, text });
const story = (icon: SyIconName, tab: string, pill: string, from: number, to: number[], ui: ReactNode[]): Story => ({
  icon: <SyIcon name={icon} />,
  tab,
  pill,
  from,
  to,
  ui,
});

const egitim = {
  roles: [
    role("chart", "Yönetici", "Okulun tamamı, bilgisayarda"),
    role("clip", "Öğretmen", "Kendi sınıfı, telefonda"),
    role("users", "Veli", "Kendi çocuğu, telefonda"),
  ],
  stories: [
    story(
      "clip",
      "Yoklama",
      "Kuzey, Matematik dersine gelmedi",
      1,
      [0, 2],
      [
        <div className="mini" key="0">
          <Row name="Papatya 3-C" sub="Matematik, 09.00">
            <Swap b={<Tag t="wait">Bekliyor</Tag>} a={<Tag t="ok">Alındı</Tag>} />
          </Row>
          <div className="nums">
            <Num label="Öğrenci" n="5" />
            <Num label="Geldi" n="0" to="4" tone="ok" />
            <Num label="Gelmedi" n="0" to="1" tone="no" />
          </div>
        </div>,
        <div className="mini" key="1">
          <Row name="Kuzey Arslan">
            <Swap b={<Tag t="ok">Geldi</Tag>} a={<Tag t="no">Yok</Tag>} />
          </Row>
          <Row name="Ada Çelik">
            <Tag t="ok">Geldi</Tag>
          </Row>
          <Row name="Elif Demir">
            <Tag t="ok">Geldi</Tag>
          </Row>
        </div>,
        <Swap
          key="2"
          b={<Quiet>Yeni bildirim yok</Quiet>}
          a={
            <Note from="Lila Bahçe Okulları, şimdi" title="Kuzey derse gelmedi">
              Matematik, 09.00. Sebebini bildirebilirsiniz.
            </Note>
          }
        />,
      ],
    ),
    story(
      "door",
      "Okul çıkışı",
      "Defne’nin velisi kapıda",
      2,
      [1, 0],
      [
        <div className="mini" key="0">
          <b>Okul çıkışı</b>
          <div className="nums">
            <Num label="Kapıda" n="0" to="1" tone="acc" />
            <Num label="Yolda" n="2" />
            <Num label="Teslim edildi" n="6" />
          </div>
        </div>,
        <Swap
          key="1"
          b={<Quiet>Kapıda bekleyen yok</Quiet>}
          a={
            <div className="mini">
              <Row name="Defne Öztürk" sub="Papatya 3-C, velisi kapıda" />
              <div className="ctas">
                <Cta>Teslim et</Cta>
              </div>
            </div>
          }
        />,
        <Amount key="2" top="Okul çıkışı" sum="12.10" who="Defne Öztürk">
          <Swap
            b={
              <div className="ctas">
                <Cta line>Geliyorum</Cta>
                <Cta>Geldim</Cta>
              </div>
            }
            a={
              <div className="ctas">
                <Cta tone="ok">Geldiniz, okul haberdar</Cta>
              </div>
            }
          />
        </Amount>,
      ],
    ),
    story(
      "card",
      "Aidat",
      "Elif’in velisi “Ödedim” dedi",
      2,
      [0],
      [
        <Swap
          key="0"
          b={<Quiet>Onay bekleyen ödeme yok</Quiet>}
          a={
            <Amount top="Ödeme bildirimi" sum="₺3.000,00" who="Elif Demir, aralık taksidi">
              <div className="ctas">
                <Cta>Onayla</Cta>
              </div>
            </Amount>
          }
        />,
        <Lock key="1" title="Öğretmen bunu görmez">
          Ödeme bilgisi yönetici ile veli arasında kalır.
        </Lock>,
        <Amount key="2" top="Sıradaki taksit, 27 Aralık" sum="₺3.000,00" who="Elif Demir">
          <Swap
            b={
              <div className="ctas">
                <Cta>Ödedim</Cta>
              </div>
            }
            a={
              <div className="ctas">
                <Cta tone="wait">Bildirildi, onay bekliyor</Cta>
              </div>
            }
          />
        </Amount>,
      ],
    ),
  ],
};

const ofis = {
  roles: [
    role("chart", "Yönetici", "Onaylar ve raporlar"),
    role("task", "Ekip", "Kendi görevi ve talebi, telefonda"),
    role("card", "Muhasebe", "Cari, tahsilat, kasa ve banka"),
  ],
  stories: [
    story(
      "cal",
      "İzin",
      "Ali, yıllık izin istedi",
      1,
      [0],
      [
        <Swap
          key="0"
          b={<Quiet>Onayınızı bekleyen talep yok</Quiet>}
          a={
            <div className="mini">
              <Row name="Ali Yılmaz" sub="Yıllık izin, 29-31 Aralık">
                <Tag t="wait">Bekliyor</Tag>
              </Row>
              <div className="ctas">
                <Cta line>Reddet</Cta>
                <Cta>Onayla</Cta>
              </div>
            </div>
          }
        />,
        <div className="mini" key="1">
          <Row name="Yıllık izin" sub="29-31 Aralık, 3 iş günü" />
          <Swap
            b={
              <div className="ctas">
                <Cta>Talep gönder</Cta>
              </div>
            }
            a={
              <div className="ctas">
                <Cta tone="wait">Gönderildi, onay bekliyor</Cta>
              </div>
            }
          />
        </div>,
        <Lock key="2" title="Muhasebeye düşmez">
          Talep, onay verecek kişinin listesine gider.
        </Lock>,
      ],
    ),
    story(
      "task",
      "Görev",
      "Yıl sonu mutabakatı iki kişiye verildi",
      0,
      [1, 2],
      [
        <div className="mini" key="0">
          <Row name="Yıl sonu mutabakatı" sub="Bitiş 30 Aralık">
            <Swap b={<Tag>Taslak</Tag>} a={<Tag t="ok">Atandı</Tag>} />
          </Row>
          <Row name="Sorumlular" sub="Ali Yılmaz, Ayşe Demir" />
        </div>,
        <Swap
          key="1"
          b={<Quiet>Yeni görev yok</Quiet>}
          a={
            <Note from="Sayos, şimdi" title="Size bir görev atandı">
              Yıl sonu mutabakatı, bitiş 30 Aralık.
            </Note>
          }
        />,
        <div className="mini" key="2">
          <Row name="Yapılacak">
            <Swap b={<b>2</b>} a={<b className="is-acc">3</b>} />
          </Row>
          <Swap b={<small>Bugün için yeni iş yok</small>} a={<Row name="Yıl sonu mutabakatı" sub="Bitiş 30 Aralık" />} />
        </div>,
      ],
    ),
    story(
      "card",
      "Tahsilat",
      "Toros Enerji 12.000 ₺ ödedi",
      2,
      [0],
      [
        <div className="mini" key="0">
          <b>Son işlemler</b>
          <div className="gap">
            <Swap
              b={<small>Bugün işlem yok</small>}
              a={
                <Row name="Müşteriden tahsilat" sub="Toros Enerji A.Ş.">
                  <b className="is-ok">+₺12.000,00</b>
                </Row>
              }
            />
          </div>
        </div>,
        <Lock key="1" title="Ekip bunu görmez">
          Para bilgisi yalnız yetki verdiğiniz kişiye açıktır.
        </Lock>,
        <Amount key="2" top="Toros Enerji A.Ş., 2. taksit" sum="₺12.000,00" who="Tahsilat hesabı">
          <Swap
            b={
              <div className="ctas">
                <Cta>Tahsil et</Cta>
              </div>
            }
            a={
              <div className="ctas">
                <Cta tone="ok">Tahsil edildi</Cta>
              </div>
            }
          />
        </Amount>,
      ],
    ),
  ],
};

const crm = {
  roles: [
    role("chat", "Görüşen", "Görüşmeyi yazan kişi"),
    role("users", "Ekip", "Müşteriye bakan herkes"),
    role("chart", "Yönetici", "Bütün müşteriler, ana sayfada"),
  ],
  stories: [
    story(
      "chat",
      "Görüşme",
      "Yıldız Tasarım ile telefonda görüşüldü",
      0,
      [1, 2],
      [
        <div className="mini" key="0">
          <Row name="Katalog baskısı" sub="Yıldız Tasarım, telefon">
            <Swap b={<Tag>Yazılıyor</Tag>} a={<Tag t="ok">Kaydedildi</Tag>} />
          </Row>
          <Row name="Takip günü">
            <Tag>28 Aralık</Tag>
          </Row>
        </div>,
        <div className="mini" key="1">
          <Row name="Yıldız Tasarım" sub="Müşteri kartı, Görüşmeler">
            <Swap b={<b>5</b>} a={<b className="is-acc">6</b>} />
          </Row>
          <Swap b={<small>Son görüşme 8 Aralık</small>} a={<Row name="Katalog baskısı" sub="Bugün, telefon" />} />
        </div>,
        <div className="mini" key="2">
          <b>Son görüşmeler</b>
          <div className="gap">
            <Swap
              b={<small>Bugün yeni görüşme yok</small>}
              a={
                <Row name="Yıldız Tasarım" sub="Katalog baskısı">
                  <Tag t="wait">Takip 28 Aralık</Tag>
                </Row>
              }
            />
          </div>
        </div>,
      ],
    ),
    story(
      "bill",
      "Teklif",
      "Teklif bağlantıyla müşteriye gitti",
      0,
      [1, 2],
      [
        <Amount key="0" top="Ofis kurulum ve bakım" sum="₺10.260,00" who="Bora Yazılım Ltd. Şti.">
          <Swap
            b={
              <div className="ctas">
                <Cta>Gönder</Cta>
              </div>
            }
            a={
              <div className="ctas">
                <Cta tone="ok">Bağlantı gönderildi</Cta>
              </div>
            }
          />
        </Amount>,
        <div className="mini" key="1">
          <Row name="Bora Yazılım" sub="Müşteri kartı, Teklifler" />
          <Row name="Ofis kurulum ve bakım">
            <Swap b={<Tag>Taslak</Tag>} a={<Tag t="wait">Gönderildi</Tag>} />
          </Row>
        </div>,
        <div className="mini" key="2">
          <b>Teklifler</b>
          <div className="nums">
            <Num label="Taslak" n="2" to="1" tone="acc" />
            <Num label="Gönderildi" n="3" to="4" tone="acc" />
            <Num label="Kabul edildi" n="6" />
          </div>
        </div>,
      ],
    ),
    story(
      "clock",
      "Randevu",
      "Ege Muhasebe’ye randevu verildi",
      1,
      [0, 2],
      [
        <Swap
          key="0"
          b={<Quiet>Bugün için yeni randevu yok</Quiet>}
          a={
            <div className="mini">
              <Row name="Ege Muhasebe" sub="Bugün, tanışma görüşmesi">
                <Tag t="wait">14.30</Tag>
              </Row>
            </div>
          }
        />,
        <div className="mini" key="1">
          <Row name="Ege Muhasebe" sub="Bugün boş saatler" />
          <Swap
            b={
              <div className="ctas">
                <Cta line>11.00</Cta>
                <Cta line>14.30</Cta>
              </div>
            }
            a={
              <div className="ctas">
                <Cta line>11.00</Cta>
                <Cta tone="ok">14.30 verildi</Cta>
              </div>
            }
          />
        </div>,
        <div className="mini" key="2">
          <b>Randevular</b>
          <div className="gap">
            <Swap
              b={<small>Bu hafta 4 randevu</small>}
              a={
                <Row name="Ege Muhasebe" sub="Bu hafta 5 randevu">
                  <Tag t="ok">Bugün</Tag>
                </Row>
              }
            />
          </div>
        </div>,
      ],
    ),
  ],
};

export const roleStories: Record<SyTone, { roles: RoleCard[]; stories: Story[] }> = { egitim, ofis, crm };
