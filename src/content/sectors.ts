import type { Point, Solution } from "./solutions";
import { FLEET_NAME } from "./module-names";

/**
 * Sector landing pages. Each one is an example of how a kind of office uses Sayos,
 * built only from features the app has. No customer names, no numbers we cannot show.
 */
export type Sector = {
  slug: string;
  name: string;
  /** Short tab label on the home page. */
  tab: string;
  seo: { title: string; h1: string; description: string };
  lead: string;
  /** "Bugün nerede takılıyor → Sayos’ta nasıl" rows; each fix is a feature the app has, linked to its page. */
  rows: { pain: string; term: string; text: string; href: string }[];
  uses: { solution: Solution["slug"]; points: Point[] }[];
  /** Guide slugs (src/content/guides.ts) this sector links to. */
  guides?: string[];
  /** Add-ons that matter for this sector. */
  addons?: string[];
  mock: "task" | "meetings" | "plan" | "education" | "stock" | "cari" | "cariList" | "package" | "offer" | "approvals" | "fleet" | "project" | "contracts" | "nursery" | "attendance" | "courseFees";
  /** What Sayos does not do for this sector, said plainly on the page. */
  /** Work a sector keeps doing in the program it already uses; said as "yan yana çalışır", never "yok" (owner 2026-12-09). */
  notDone: string[];
  faq: { q: string; a: string }[];
};

export const sectors: Sector[] = [
  {
    slug: "consulting-and-agencies",
    name: "Danışmanlık firmaları ve ajanslar",
    tab: "Danışmanlık ve ajans",
    seo: {
      title: "Danışmanlık ve ajanslar için ofis yönetim programı",
      h1: "Danışmanlık firmaları ve ajanslar için Sayos",
      description:
        "Müşteri işleri, projeler, görüşmeler ve tahsilat tek yerde: hangi iş kimde, hangi müşteriyle ne konuşuldu, kimden ne alacaklısınız.",
    },
    lead: "Birden çok müşteriye aynı anda iş yapan ekipler için. Hangi iş kimde, hangi müşteriyle ne konuşuldu, hangi ödeme tahsil edilmedi?",
    rows: [
      { pain: "Müşteri işi e-postada geliyor, kimin üstlendiği belli değil.", term: "E-posta → görev", text: "müşterinin isteği tek tıkla göreve dönüşür.", href: "/solutions/office-management" },
      { pain: "Bir müşterinin işleri, dosyaları ve yazışmaları ayrı yerlerde.", term: "Projeler", text: "her müşteri işi bir proje. Görevler, dosyalar ve geçmiş içinde.", href: "/solutions/office-management" },
      { pain: "Son görüşmede ne konuşulduğunu yalnız görüşen kişi biliyor.", term: "Görüşmeler", text: "her görüşme müşteri kartında, takip günüyle.", href: "/solutions/crm" },
      { pain: "Hangi ödeme tahsil edildi, hangisi bekliyor, tabloya bakmadan bilinmiyor.", term: "Taksit ve tahsilat", text: "ödeme planıyla vadeler takipte, tahsilat bakiyeye hemen yansır.", href: "/solutions/finance" },
    ],
    uses: [
      {
        solution: "office-management",
        points: [
          { term: "Projeler", text: "her müşteri işi bir proje. Görevler, dosyalar ve geçmiş içinde." },
          { term: "E-posta → görev", text: "müşterinin isteği tek tıkla göreve dönüşür." },
        ],
      },
      {
        solution: "crm",
        points: [{ term: "Görüşmeler", text: "her görüşme müşteri kartında, takip günüyle." }],
      },
      {
        solution: "finance",
        points: [{ term: "Taksit ve tahsilat", text: "ödeme planıyla vadeler takipte, tahsilat bakiyeye hemen yansır." }],
      },
    ],
    addons: ["E-posta", "Randevu"],
    mock: "meetings",
    notDone: ["Fatura ve e-Fatura", "Zaman çizelgesi ve saatlik faturalama"],
    faq: [
      {
        q: "Her müşteri için ayrı proje açabilir miyim?",
        a: "Evet. Projeyi müşteriye, sorumluya ve ekibe bağlarsınız. Proje müşterinin cari kartında da görünür.",
      },
      {
        q: "Müşteriden gelen e-postaları Sayos’ta görebilir miyim?",
        a: "Evet, E-posta ek hizmetiyle. Kurumsal adresinizi bağlarsınız, her e-posta gönderen müşterinin kartıyla eşleşir.",
      },
    ],
  },
  {
    slug: "architecture-and-engineering",
    name: "Mimarlık ve mühendislik ofisleri",
    tab: "Mimarlık ve mühendislik",
    seo: {
      title: "Mimarlık ve mühendislik için ofis yönetim programı",
      h1: "Mimarlık ve mühendislik ofisleri için Sayos",
      description:
        "Projeler, sözleşmeler, müşteri ödeme planları ve ekibin izinleri tek yerde. Proje ilerlemesini, sözleşme bitişini ve taksitleri izleyin.",
    },
    lead: "Uzun soluklu projeler, taksitli ödemeler ve sahada çalışan bir ekip. Hepsi aynı yerde takip edilir.",
    rows: [
      { pain: "Proje ilerlemesi ve teslim tarihi herkesin aklında farklı.", term: "Projeler", text: "teslim tarihi, bütçe, görevler ve toplantılar proje sayfasında.", href: "/solutions/office-management" },
      { pain: "Sözleşmenin bitiş tarihi geldiğinde fark ediliyor.", term: "Sözleşmeler", text: "bitiş tarihiyle girilir, bitmeden hatırlatılırsınız.", href: "/solutions/office-management" },
      { pain: "Müşterinin taksitleri ayrı bir tabloda, vadesi geçen gözden kaçıyor.", term: "Ödeme planı", text: "taksitler tek seferde oluşur, vadesi gelen Ana Sayfa’ya düşer.", href: "/solutions/finance" },
      { pain: "Sahadaki ekip izni mesajla istiyor, kaydı kalmıyor.", term: "İzin", text: "saha ekibi izni telefondan ister, onaylanan izin takvime işlenir.", href: "/solutions/office-management" },
    ],
    uses: [
      {
        solution: "office-management",
        points: [
          { term: "Projeler", text: "teslim tarihi, bütçe, görevler ve toplantılar proje sayfasında." },
          { term: "Sözleşmeler", text: "bitiş tarihiyle girilir, bitmeden hatırlatılırsınız." },
          { term: "İzin", text: "saha ekibi izni telefondan ister." },
        ],
      },
      {
        solution: "finance",
        points: [{ term: "Ödeme planı", text: "taksitler tek seferde oluşur, vadesi gelen Ana Sayfa’ya düşer." }],
      },
    ],
    mock: "project",
    notDone: ["Çizim ve dosya sürüm yönetimi", "Metraj, keşif ve maliyet hesabı", "Fatura ve e-Fatura"],
    faq: [
      {
        q: "Sözleşme bitiş tarihini hatırlatır mı?",
        a: "Evet. Sözleşmeyi bitiş tarihiyle girersiniz, bitmeden kaç gün önce hatırlatılacağını siz belirlersiniz.",
      },
      {
        q: "Müşterinin taksitlerini nasıl takip ederim?",
        a: "Finans ve cari çözümünde ödeme planı kurarsınız. Taksitler tek seferde oluşur, vadesi gelen ödeme Ana Sayfa’da görünür.",
      },
    ],
  },
  {
    slug: "real-estate",
    name: "Emlak ofisleri",
    tab: "Emlak ofisi",
    seo: {
      title: "Emlak ofisleri için ofis yönetim programı",
      h1: "Emlak ofisleri için Sayos",
      description:
        "Müşteri görüşmeleri ve takip günleri, kira ve aidat vadeleri, sözleşme bitiş tarihleri tek yerde: kimi ne zaman arayacağınız belli.",
    },
    lead: "Çok sayıda müşteri görüşmesi, düzenli kira ve aidat ödemeleri, süresi dolan sözleşmeler.",
    rows: [
      { pain: "Hangi müşteriyi ne zaman arayacağınız not defterinde kalıyor.", term: "Takip günü", text: "takip günü gelen müşteri listede önünüze çıkar.", href: "/solutions/crm" },
      { pain: "Müşteriyle ne konuşulduğu görüşmeyi yapan danışmanda kalıyor.", term: "Görüşmeler", text: "her görüşme müşteri kartında, kişisi ve notuyla.", href: "/solutions/crm" },
      { pain: "Kira ve aidat ödemesinin gelip gelmediği ay sonunda fark ediliyor.", term: "Düzenli ödemeler", text: "kira ve aidat vadesinde hatırlatılır.", href: "/solutions/finance" },
      { pain: "Kira sözleşmesinin bitişi son haftada hatırlanıyor.", term: "Sözleşmeler", text: "bitiş tarihiyle girilir, bitmeden hatırlatılırsınız.", href: "/solutions/office-management" },
    ],
    uses: [
      {
        solution: "crm",
        points: [
          { term: "Görüşmeler", text: "her görüşme müşteri kartında, kişisi ve notuyla." },
          { term: "Takip günü", text: "takip günü gelen müşteri listede önünüze çıkar." },
        ],
      },
      {
        solution: "finance",
        points: [{ term: "Düzenli ödemeler", text: "kira ve aidat vadesinde hatırlatılır." }],
      },
      {
        solution: "office-management",
        points: [{ term: "Sözleşmeler", text: "bitiş tarihiyle girilir, bitmeden hatırlatılırsınız." }],
      },
    ],
    mock: "plan",
    notDone: ["İlan ve portföy yönetimi", "İlan sitelerine aktarım"],
    faq: [
      {
        q: "Sayos’ta ilan ya da portföy yönetimi var mı?",
        a: "Hayır. Sayos ilan sitesi ya da portföy programı değildir. Müşteri görüşmelerini, ödemeleri, sözleşmeleri ve ofisin işini takip eder.",
      },
      {
        q: "Kira ödemesini hatırlatır mı?",
        a: "Evet. Kira ve aidat gibi düzenli ödemeleri sıklığıyla tanımlarsınız, her vadede hatırlatılırsınız.",
      },
    ],
  },
  {
    slug: "technical-service",
    name: "Teknik servis ve bakım firmaları",
    tab: "Teknik servis",
    seo: {
      title: "Teknik servis için ofis yönetim programı",
      h1: "Teknik servis ve bakım firmaları için Sayos",
      description:
        "Servis işleri, ekibe dağıtılan görevler, parça stoğu ve müşteri tahsilatı tek yerde: işi kim üstlendi, depoda ne kaldı, kim ödemedi.",
    },
    lead: "Gelen iş ekibe dağıtılır, parça depodan çıkar, ödeme müşterinin carisine işlenir.",
    rows: [
      { pain: "Gelen servis işi telefonda kalıyor, kimin gideceği belli değil.", term: "Görevler ve takımlar", text: "iş takıma verilir, uygun olan Üstlen ile alır, ekip görür.", href: "/solutions/office-management" },
      { pain: "Depoda hangi parçanın bittiği iş başında anlaşılıyor.", term: "Stok", text: "satışta seçilen ürün stoktan düşer, kritik seviyeye inen ürün işaretlenir.", href: "/solutions/inventory" },
      { pain: "Müşterinin borcu ayrı bir defterde tutuluyor.", term: "Cari ve tahsilat", text: "servis bedeli müşterinin carisine işlenir, tahsilat bakiyeyi düşürür.", href: "/solutions/finance" },
      { pain: "Servis aracının gideri ayrı bir yerde tutuluyor.", term: FLEET_NAME, text: "araçlar, seferler ve araç bazında gelir gider kayıtta.", href: "/solutions/fleet" },
    ],
    uses: [
      {
        solution: "office-management",
        points: [{ term: "Görevler ve takımlar", text: "iş takıma verilir, uygun olan Üstlen ile alır, ekip görür." }],
      },
      {
        solution: "finance",
        points: [{ term: "Cari ve tahsilat", text: "servis bedeli müşterinin carisine işlenir, tahsilat bakiyeyi düşürür." }],
      },
    ],
    addons: ["Stok", FLEET_NAME],
    mock: "stock",
    notDone: ["Servis formu ve müşteri imzası", "Araç konum (GPS) takibi", "Fatura ve e-Fatura"],
    faq: [
      {
        q: "Parça stoğunu takip edebilir miyim?",
        a: "Evet. Stok Ekip ve üstü paketlerde dahil, Başlangıç’ta ek hizmet. Depolar tek listede durur, kritik seviyeye inen ürün işaretlenir, satışta seçilen ürün stoktan düşer.",
      },
      {
        q: "Servis araçlarını takip edebilir miyim?",
        a: `Evet. ${FLEET_NAME} modülü ek hizmettir; ücretli her pakete eklenir. Araçlar, seferler ve araç bazında gelir gider takip edilir.`,
      },
    ],
  },
  {
    slug: "wholesale-and-distribution",
    name: "Toptan ticaret ve dağıtım firmaları",
    tab: "Toptan ticaret",
    seo: {
      title: "Toptan ticaret için ofis yönetim programı",
      h1: "Toptan ticaret ve dağıtım firmaları için Sayos",
      description:
        "Müşteri ve tedarikçi carileri, vadeler, taksitler ve stok tek yerde: kimden ne alacaklısınız, hangi vade geçti, depoda ne kaldı.",
    },
    lead: "Yüzlerce müşteri ve tedarikçi, vadeli satış, depodan çıkan mal ve yolda araçlar. Kimin ne borcu olduğu her an önünüzde.",
    rows: [
      { pain: "Hangi müşterinin vadesi geçti, ay sonunda tek tek bakılıyor.", term: "Vade ve taksit", text: "vadesi geçenler Ana Sayfa’da, taksitler ödeme planıyla takipte.", href: "/solutions/finance" },
      { pain: "Alacağın kaç gündür beklediği hesaplanmıyor.", term: "Alacak raporları", text: "alacakların kaç gündür beklediği yaşlandırma raporunda.", href: "/solutions/finance" },
      { pain: "Tedarikçiye ne kadar borç olduğu ayrı bir defterde.", term: "Cari", text: "her müşteri ve tedarikçinin bakiyesi ve hesap ekstresi.", href: "/solutions/finance" },
      { pain: "Depoda hangi ürünün azaldığı sipariş gelince anlaşılıyor.", term: "Stok", text: "satışta seçilen ürün stoktan düşer, kritik seviyeye inen ürün işaretlenir.", href: "/solutions/inventory" },
      { pain: "Müşteriyle ne konuşulduğu satışı yapan kişide kalıyor.", term: "Görüşmeler", text: "müşteriyle yapılan her görüşme kartında, takip günüyle.", href: "/solutions/crm" },
    ],
    uses: [
      {
        solution: "finance",
        points: [
          { term: "Cari", text: "her müşteri ve tedarikçinin bakiyesi ve hesap ekstresi." },
          { term: "Vade ve taksit", text: "vadesi geçenler Ana Sayfa’da, taksitler ödeme planıyla takipte." },
          { term: "Alacak raporları", text: "alacakların kaç gündür beklediği yaşlandırma raporunda." },
        ],
      },
      {
        solution: "crm",
        points: [{ term: "Görüşmeler", text: "müşteriyle yapılan her görüşme kartında, takip günüyle." }],
      },
    ],
    addons: ["Stok", FLEET_NAME, "E-posta"],
    mock: "cariList",
    notDone: ["Fatura ve e-Fatura", "Bayi sipariş portalı (B2B)", "Plasiyer ve araç içi satış", "Banka bağlantısı (otomatik ekstre çekme)"],
    faq: [
      {
        q: "Sayos fatura keser mi?",
        a: "Hayır. Sayos satışları ve tahsilatları cari bakiyede takip eder. Fatura ve e-Fatura için muhasebe ya da e-Fatura programınızı kullanmaya devam edersiniz.",
      },
      {
        q: "Satış girdiğimde stok düşer mi?",
        a: "Evet. Stok Ekip ve üstü paketlerde dahil, Başlangıç’ta ek hizmet. Satışta seçtiğiniz ürün stoktan düşer, kritik seviyeye inen ürün işaretlenir.",
      },
    ],
  },
  {
    slug: "construction-and-subcontracting",
    name: "İnşaat ve taşeron firmaları",
    tab: "İnşaat ve taşeron",
    seo: {
      title: "İnşaat ve taşeron için ofis yönetim programı",
      h1: "İnşaat ve taşeron firmaları için Sayos",
      description:
        "Projeler, sözleşmeler, taşeron ve tedarikçi ödemeleri, saha ekibinin izinleri tek yerde: hangi projede ne yapıldı, kime ne ödenecek.",
    },
    lead: "Birden çok şantiye, taşeronlar, tedarikçiler ve sahada çalışan ekip. İş ve ödeme aynı yerde takip edilir.",
    rows: [
      { pain: "Her şantiyenin işleri ve dosyaları ayrı yerlerde.", term: "Projeler", text: "her şantiye bir proje. Görevler, dosyalar ve geçmiş içinde.", href: "/solutions/office-management" },
      { pain: "Hangi taşerona ne zaman ne ödeneceği ayrı tablolarda.", term: "Taşeron ödemeleri", text: "ödeme planıyla takipte, vadesi gelen Ana Sayfa’da.", href: "/solutions/finance" },
      { pain: "Malzeme alınan tedarikçiye ne borç olduğu belli değil.", term: "Tedarikçi carisi", text: "malzeme alımları ve ödemeler bakiyede.", href: "/solutions/finance" },
      { pain: "Sahadaki ekibin izinleri mesajla isteniyor, kayıt yok.", term: "İzin", text: "saha ekibi izni telefondan ister.", href: "/solutions/office-management" },
      { pain: "Hangi aletin hangi ustada olduğu bilinmiyor.", term: "Demirbaş ve zimmet", text: "alet ve ekipman kimde, ne zamandan beri, kayıtta.", href: "/solutions/office-management" },
    ],
    uses: [
      {
        solution: "office-management",
        points: [
          { term: "Projeler", text: "her şantiye bir proje. Görevler, dosyalar ve geçmiş içinde." },
          { term: "Demirbaş ve zimmet", text: "alet ve ekipman kimde, ne zamandan beri, kayıtta." },
          { term: "İzin", text: "saha ekibi izni telefondan ister." },
        ],
      },
      {
        solution: "finance",
        points: [
          { term: "Taşeron ödemeleri", text: "ödeme planıyla takipte, vadesi gelen Ana Sayfa’da." },
          { term: "Tedarikçi carisi", text: "malzeme alımları ve ödemeler bakiyede." },
        ],
      },
    ],
    addons: [FLEET_NAME, "Stok"],
    mock: "project",
    notDone: ["Metraj ve iş ilerlemesine göre ödeme hesabı", "Şantiye günlük raporu", "Fatura ve e-Fatura"],
    faq: [
      {
        q: "Taşeron ödemelerini nasıl takip ederim?",
        a: "Taşeronu tedarikçi carisi olarak açarsınız. Ödemeleri ödeme planıyla tanımlarsınız, vadesi gelen ödeme Ana Sayfa’da görünür.",
      },
      {
        q: "Metraja göre ödeme hesaplar mı?",
        a: "Hayır. Sayos metraj ve iş ilerlemesine göre ödeme hesaplamaz. Anlaşılan tutarları ödeme planıyla ve cari bakiyesiyle takip edersiniz.",
      },
    ],
  },
  {
    slug: "logistics-and-transport",
    name: "Lojistik ve nakliye firmaları",
    tab: "Lojistik ve nakliye",
    seo: {
      title: "Lojistik ve nakliye için ofis yönetim programı",
      h1: "Lojistik ve nakliye firmaları için Sayos",
      description:
        `Araçlar, seferler, araç bazında gelir gider (${FLEET_NAME} ek hizmeti), müşteri carileri ve şoförlerin izin talepleri tek yerde.`,
    },
    lead: "Araçlar yolda, şoförler sahada, müşteriler vadeli. Sefer, masraf ve tahsilat aynı yerde.",
    rows: [
      { pain: "Hangi aracın ne kazandırdığı ay sonunda hesaplanıyor.", term: FLEET_NAME, text: "araç ve sefer bazında gelir ve gider kayıtta.", href: "/solutions/fleet" },
      { pain: "Şoförün yol masrafı ve avansı kâğıtla geliyor.", term: "Talepler", text: "şoför masraf ve avans talebini telefondan gönderir, siz onaylarsınız.", href: "/solutions/office-management" },
      { pain: "Müşterinin ödemediği sefer bedeli gözden kaçıyor.", term: "Müşteri carisi", text: "sefer bedeli müşterinin carisine işlenir, tahsilat bakiyeyi düşürür.", href: "/solutions/finance" },
      { pain: "Vadesi geçen müşteri ay sonunda fark ediliyor.", term: "Vadesi geçenler", text: "Ana Sayfa’da, gün sayısıyla.", href: "/solutions/finance" },
    ],
    uses: [
      {
        solution: "finance",
        points: [
          { term: "Müşteri carisi", text: "sefer bedeli müşterinin carisine işlenir, tahsilat bakiyeyi düşürür." },
          { term: "Vadesi geçenler", text: "Ana Sayfa’da, gün sayısıyla." },
        ],
      },
      {
        solution: "office-management",
        points: [
          { term: "Talepler", text: "şoför masraf ve avans talebini telefondan gönderir, siz onaylarsınız." },
          { term: "İzin", text: "şoför izinleri takvimde." },
        ],
      },
    ],
    addons: [FLEET_NAME],
    mock: "fleet",
    notDone: ["Araç konum (GPS) ve rota takibi", "Yük ve irsaliye yönetimi", "Fatura ve e-Fatura"],
    faq: [
      {
        q: "Araçlarımı Sayos’ta takip edebilir miyim?",
        a: `Evet. ${FLEET_NAME} modülü ek hizmettir; ücretli her pakete eklenir. Araçları, seferleri ve araç bazında gelir ve gideri kaydedersiniz.`,
      },
      {
        q: "Araçların konumunu görebilir miyim?",
        a: `Hayır. Sayos’ta GPS ve rota takibi yoktur. ${FLEET_NAME} modülü, araç ve sefer kayıtlarını ve gelir gideri tutar.`,
      },
    ],
  },
  {
    slug: "security-and-cleaning",
    name: "Güvenlik ve temizlik hizmet firmaları",
    tab: "Güvenlik ve temizlik",
    seo: {
      title: "Güvenlik ve temizlik için ofis yönetim programı",
      h1: "Güvenlik ve temizlik hizmet firmaları için Sayos",
      description:
        "Saha personelinin izin ve devam takibi, avans talepleri, müşteri sözleşmeleri ve aylık hizmet bedelleri tek yerde.",
    },
    lead: "Çok sayıda saha personeli, birçok müşteri sözleşmesi ve her ay kesilen hizmet bedeli.",
    rows: [
      { pain: "Kimin izinde olduğu ve kaç gün izni kaldığı tabloda tutuluyor.", term: "İzin ve puantaj", text: "çalışılan, gelinmeyen ve izinli günler, giriş-çıkış saati ve yevmiyesiyle.", href: "/solutions/office-management" },
      { pain: "Personelin avans talebi telefonda kalıyor.", term: "Avans talepleri", text: "personel telefondan ister, onay tek listede.", href: "/solutions/office-management" },
      { pain: "Müşteri sözleşmesinin bitişi son anda fark ediliyor.", term: "Sözleşmeler", text: "müşteri sözleşmesi bitiş tarihiyle, bitmeden hatırlatılır.", href: "/solutions/office-management" },
      { pain: "Her ay kesilen hizmet bedelinin gelip gelmediği tek tek kontrol ediliyor.", term: "Aylık hizmet bedeli", text: "düzenli ödeme olarak tanımlanır, her ay vadesinde hatırlatılır.", href: "/solutions/finance" },
    ],
    uses: [
      {
        solution: "office-management",
        points: [
          { term: "İzin ve puantaj", text: "çalışılan, gelinmeyen ve izinli günler, giriş-çıkış saati ve yevmiyesiyle." },
          { term: "Avans talepleri", text: "personel telefondan ister, onay tek listede." },
          { term: "Sözleşmeler", text: "müşteri sözleşmesi bitiş tarihiyle, bitmeden hatırlatılır." },
        ],
      },
      {
        solution: "finance",
        points: [{ term: "Aylık hizmet bedeli", text: "düzenli ödeme olarak tanımlanır, her ay vadesinde hatırlatılır." }],
      },
    ],
    addons: ["E-posta"],
    mock: "approvals",
    notDone: ["Vardiya planlama", "Bordro ve SGK", "Personel konum (GPS) takibi"],
    faq: [
      {
        q: "Vardiya planı yapabilir miyim?",
        a: "Hayır. Sayos’ta vardiya planlama yoktur. İzin, günlük puantaj ve talepleri takip edersiniz.",
      },
      {
        q: "Personel izinlerini telefondan isteyebilir mi?",
        a: "Evet. Personel Sayos’u telefonundan açar, izin talebini gönderir. Yöneticisi onaylayınca izin takvime işlenir.",
      },
    ],
  },
  {
    slug: "accounting-firms",
    name: "Mali müşavir büroları",
    tab: "Mali müşavir",
    seo: {
      title: "Mali müşavir büroları için ofis yönetim programı",
      h1: "Mali müşavir büroları için Sayos",
      description:
        "Büronun işlerini ekibe dağıtın, müşteri görüşmelerini kaydedin, aylık ücretleri takip edin; Sayos kullanan müşteri ayı tek dosyada gönderir.",
    },
    lead: "Her ay tekrar eden işler, çok sayıda mükellef ve aylık ücretler. Büronun kendi işi de düzenli olsun.",
    rows: [
      { pain: "Ay sonu işleri kime verildi, hangisi bitti, sorarak öğreniliyor.", term: "Görevler ve takımlar", text: "dönem işleri kişiye ya da takıma verilir, durumu herkes görür.", href: "/solutions/office-management" },
      { pain: "Mükellefle ne konuşulduğu görüşen kişinin aklında.", term: "Görüşmeler", text: "mükellefinizi müşteri (cari) kartı olarak açarsınız; her görüşme o kartta, takip günüyle.", href: "/solutions/crm" },
      { pain: "Aylık ücreti geciken mükellef gözden kaçıyor.", term: "Aylık ücret", text: "düzenli ödeme olarak tanımlanır, geciken Ana Sayfa’da görünür.", href: "/solutions/finance" },
      { pain: "Büro belgeleri ortak klasörde, kimin gördüğü belli değil.", term: "Dokümanlar", text: "kimin göreceğini seçerek yüklenir.", href: "/solutions/office-management" },
    ],
    uses: [
      {
        solution: "office-management",
        points: [
          { term: "Görevler ve takımlar", text: "dönem işleri kişiye ya da takıma verilir, durumu herkes görür." },
          { term: "Dokümanlar", text: "kimin göreceğini seçerek yüklenir." },
        ],
      },
      {
        solution: "crm",
        points: [{ term: "Görüşmeler", text: "mükellefle yapılan her görüşme kartında, takip günüyle." }],
      },
      {
        solution: "finance",
        points: [{ term: "Aylık ücret", text: "düzenli ödeme olarak tanımlanır, geciken Ana Sayfa’da görünür." }],
      },
    ],
    addons: ["E-posta"],
    mock: "package",
    notDone: ["Beyanname hazırlama ve gönderme", "e-Defter ve resmî muhasebe kaydı", "Fatura ve e-Fatura"],
    faq: [
      {
        q: "Sayos muhasebe programımın yerine geçer mi?",
        a: "Hayır. Sayos büronun iş takibini, görüşmelerini ve ücret takibini tutar. Beyanname, e-Defter ve resmî kayıtlar için mevcut programınızı kullanırsınız.",
      },
      {
        q: "Mali müşavir paketi nedir?",
        a: "Sayos kullanan bir firmanın seçtiği ayın hareketlerini, cari bakiyelerini ve ekstrelerini tek dosyada hazırladığı rapordur. Firma bu dosyayı indirip mali müşavirine gönderir.",
      },
    ],
  },
  {
    slug: "education-and-courses",
    name: "Eğitim kurumları ve kurslar",
    tab: "Eğitim ve kurs",
    seo: {
      title: "Eğitim ve kurslar için ofis yönetim programı",
      h1: "Eğitim kurumları ve kurslar için Sayos",
      description:
        "Öğrenci ve veli taksitleri, ders programı, yoklama, veli portalı, kayıt adayı görüşmeleri ve eğitmen izinleri tek yerde.",
    },
    lead: "Taksitle ödenen kayıtlar, ders programı ve yoklama, velinin kendi girdiği portal, kayıt dönemindeki aday görüşmeleri.",
    rows: [
      { pain: "Kayıt ücretinin taksitleri elle hesaplanıp tabloya yazılıyor.", term: "Taksit planı", text: "kayıt ücreti taksitlere bölünür, taksitler tek seferde oluşur.", href: "/solutions/finance" },
      { pain: "Hangi velinin taksidi gecikti, tek tek bakılıyor.", term: "Vadesi geçenler", text: "geciken taksit Ana Sayfa’da, gün sayısıyla.", href: "/solutions/finance" },
      { pain: "Kayıt için arayan adayın ne zaman tekrar aranacağı unutuluyor.", term: "Aday görüşmeleri", text: "her görüşme kayıtta, takip günü gelen aday önünüze çıkar.", href: "/solutions/crm" },
      { pain: "Eğitmen izinleri ve duyurular mesaj gruplarında kayboluyor.", term: "İzin ve duyurular", text: "eğitmen izni telefondan, duyuru tüm ekibe tek yerden.", href: "/solutions/office-management" },
      { pain: "Ders programı Excel’de hazırlanıp velilere tek tek gönderiliyor.", term: "Ders programı", text: "sınıfa girilen program her öğrencinin programına düşer; öğretmen ya da derslik çakışırsa satırda uyarılır.", href: "/solutions/education" },
      { pain: "Yoklama kâğıtta tutuluyor, devamsızlık ay sonunda sayılıyor.", term: "Yoklama", text: "öğretmen telefondan alır; herkes Geldi gelir, yalnız gelmeyene dokunulur. Veli portaldan görür.", href: "/solutions/education" },
      { pain: "Sınav sonucu ve ödev velilere tek tek mesajla yazılıyor.", term: "Sınav, ödev, karne", text: "sonuçlar girilir, yayınladığınız an veli portalda görür.", href: "/solutions/education" },
      { pain: "Çıkışta çocuğu kimin aldığı telefonla, sözlü konuşuluyor.", term: "Öğrenci teslim", text: "veli portaldan Geliyorum der, personel listede görür ve teslim eder; başkası alacaksa o güne özel kod. Her teslim kayıtta, veliler bildirim alır.", href: "/solutions/education" },
      { pain: "Veliler borcunu, programı ve duyuruyu öğrenmek için kurumu arıyor.", term: "Veli portalı", text: "veli e-postasına gelen kodla girer; programı, yoklamayı, notları, taksitleri ve duyuruları kendisi görür.", href: "/solutions/customer-portal" },
    ],
    uses: [
      {
        solution: "finance",
        points: [
          { term: "Taksit planı", text: "kayıt ücreti taksitlere bölünür, taksitler tek seferde oluşur." },
          { term: "Vadesi geçenler", text: "geciken taksit Ana Sayfa’da, gün sayısıyla." },
        ],
      },
      {
        solution: "crm",
        points: [{ term: "Aday görüşmeleri", text: "her görüşme kayıtta, takip günü gelen aday önünüze çıkar." }],
      },
      {
        solution: "office-management",
        points: [{ term: "İzin ve duyurular", text: "eğitmen izni telefondan, duyuru tüm ekibe tek yerden." }],
      },
    ],
    guides: ["how-to-inform-parents-in-nursery", "attendance-tracking-in-courses", "how-to-track-course-installments"],
    addons: ["E-posta"],
    mock: "education",
    notDone: ["Kartla online ödeme", "e-Okul"],
    faq: [
      {
        q: "Öğrenci taksitlerini takip edebilir miyim?",
        a: "Evet. Her öğrenciyi ya da veliyi cari olarak açar, kayıt ücretini ödeme planıyla taksitlere bölersiniz. Vadesi gelen taksit Ana Sayfa’da görünür.",
      },
      {
        q: "Ders programı ve yoklama var mı?",
        a: "Evet, Sayos Eğitim’le. Öğrencileri sınıflara ayırır, sınıfın ders programını girersiniz; program her öğrenciye düşer, öğretmen ya da derslik çakışırsa uyarılır. Öğretmen yoklamayı telefondan alır; sınav, ödev ve karne de aynı yerde.",
      },
      {
        q: "Veliler kendi bilgilerini görebilir mi?",
        a: "Evet, veli portalıyla; Eğitim’e dahildir. Veli e-postasına gelen kodla girer, şifre gerekmez; çocuğunun programını, yoklamasını, notlarını, taksitlerini ve duyurularınızı görür; öğretmene oradan yazar. İki çocuğu olan veli tek hesapla ikisini de görür.",
      },
    ],
  },
  {
    slug: "nursery-and-preschool",
    name: "Kreş ve anaokulları",
    tab: "Kreş ve anaokulu",
    seo: {
      title: "Kreş ve anaokulu yönetim programı, veli uygulaması",
      h1: "Kreş ve anaokulları için Sayos",
      description:
        "Günlük karne, yemek listesi ve alerjen uyarısı, ilaç takibi, güvenli öğrenci teslimi ve veli portalı tek programda. Veliler her şeyi telefondan izler.",
    },
    lead: "Gün sonunda velilere giden karne, haftanın yemek listesi, veliden gelen ilaç istekleri, çıkışta güvenli teslim ve bunların hepsini telefondan gören veliler.",
    rows: [
      { pain: "Gün sonunda her çocuğun günü velilere tek tek mesajla yazılıyor.", term: "Günlük karne", text: "öğretmen sınıfın günlük karnesini telefondan doldurup velilere gönderir; veli o günü portalda görür.", href: "/solutions/education" },
      { pain: "Yemek listesi panoya asılıyor, kimin neye alerjisi olduğu akılda tutuluyor.", term: "Yemek listesi ve alerjen", text: "haftanın menüsü öğün öğün, içerdiği alerjenlerle girilir ve veli portalda görür. Bir yemek bir çocuğun alerjisine dokunursa sınıf öğretmeni ve yönetici uyarılır.", href: "/solutions/education" },
      { pain: "İlaç notu çantadan çıkıyor, saati gelince unutuluyor.", term: "İlaç takibi", text: "veli ilacı, dozu ve saatiyle portaldan ister, onayını verir. Saati gelen ilaç öğretmenin listesinde; öğretmen Verildi ya da Verilemedi der, veli bunu saatiyle görür.", href: "/solutions/education" },
      { pain: "Çıkışta çocuğu kimin aldığı telefonla, sözlü konuşuluyor.", term: "Öğrenci teslim", text: "veli portaldan Geliyorum der, personel listede görür ve teslim eder; başkası alacaksa o güne özel kod. Her teslim kayıtta, veliler bildirim alır.", href: "/solutions/education" },
      { pain: "Etkinlik fotoğrafları kişisel telefonlardan mesaj gruplarına atılıyor.", term: "Sınıf paylaşımları", text: "öğretmen fotoğrafı sınıfın velileriyle paylaşır; fotoğraf izni olmayan çocuk varsa paylaşım velisinin onayını bekler.", href: "/solutions/education" },
      { pain: "Veliler borcunu, programı ve duyuruyu öğrenmek için kurumu arıyor.", term: "Veli portalı", text: "veli e-postasına gelen kodla girer; programı, yoklamayı, notları, taksitleri ve duyuruları kendisi görür.", href: "/solutions/customer-portal" },
    ],
    uses: [
      {
        solution: "finance",
        points: [
          { term: "Taksit planı", text: "kayıt ücreti taksitlere bölünür, taksitler tek seferde oluşur." },
          { term: "Vadesi geçenler", text: "geciken taksit Ana Sayfa’da, gün sayısıyla." },
        ],
      },
      {
        solution: "office-management",
        points: [{ term: "İzin ve duyurular", text: "öğretmen izni telefondan, duyuru tüm ekibe tek yerden." }],
      },
    ],
    guides: ["how-to-inform-parents-in-nursery"],
    addons: ["E-posta"],
    mock: "nursery",
    notDone: ["Kartla online ödeme", "e-Okul"],
    faq: [
      {
        q: "Yemek listesinde alerjen uyarısı var mı?",
        a: "Evet. Menü girilirken her öğünün içerdiği alerjenler (gluten, süt, yumurta, yer fıstığı gibi) seçilir. Öğrencinin kartında alerjisi kayıtlıysa, ona dokunan yemek sınıf öğretmenine ve yöneticiye uyarı olarak görünür. Veli haftanın menüsünü portalda görür.",
      },
      {
        q: "Veli ilaç isteğini nasıl iletir?",
        a: "Veli portalda İlaç iste’ye dokunur; ilacın adını, dozunu ve verilecek saati yazar, okulun ilacı vermesine onay verir. İstek öğretmenin İlaçlar ekranına düşer; öğretmen verince Verildi işaretler, veli bunu saatiyle görür.",
      },
      {
        q: "Günlük karne velilere nasıl ulaşır?",
        a: "Öğretmen gün sonunda sınıfın günlük karnesini telefondan doldurur ve gönderir. Her veli kendi çocuğunun gününü portalda görür; geçmiş günler de orada durur.",
      },
    ],
  },
  {
    slug: "tutoring-and-study-centers",
    name: "Dershane, etüt ve kurs merkezleri",
    tab: "Dershane ve etüt",
    seo: {
      title: "Dershane ve etüt merkezi takip programı",
      h1: "Dershane, etüt ve kurs merkezleri için Sayos",
      description:
        "Yoklama, deneme sınavı netleri, ödev takibi, taksitler ve veli portalı tek yerde. Devamsızlık ve sınav sonucu veliye portaldan ulaşır.",
    },
    lead: "Ders ders yoklama, sık yapılan deneme sınavları, ödev takibi, taksitli kayıtlar ve sonuçları kendisi gören veliler.",
    rows: [
      { pain: "Yoklama kâğıtta tutuluyor, devamsızlık ay sonunda sayılıyor.", term: "Yoklama", text: "öğretmen telefondan alır; herkes Geldi gelir, yalnız gelmeyene dokunulur. Veli portaldan görür.", href: "/solutions/education" },
      { pain: "Deneme sınavı netleri tabloda hesaplanıp velilere tek tek gönderiliyor.", term: "Sınav ve net", text: "sonuçlar ders ders girilir ya da Excel’den alınır, netler hesaplanır; yayınladığınız an veli portalda görür.", href: "/solutions/education" },
      { pain: "Ödevi kimin yaptığı defterde işaretleniyor.", term: "Ödev", text: "öğretmen ödevi sınıfa verir, veli portalda görür; son gün öğretmen Yaptı, Eksik ya da Yapmadı diye işaretler.", href: "/solutions/education" },
      { pain: "Kayıt ücretinin taksitleri elle hesaplanıp tabloya yazılıyor.", term: "Taksit planı", text: "kayıt ücreti taksitlere bölünür, taksitler tek seferde oluşur.", href: "/solutions/finance" },
      { pain: "Taksit günü gelen veli tek tek aranıyor.", term: "Vade hatırlatması", text: "vadesi yaklaşan taksit için veliye e-postayla hatırlatma gider; geciken taksit Ana Sayfa’da, gün sayısıyla.", href: "/solutions/finance" },
      { pain: "Veliler borcunu, programı ve duyuruyu öğrenmek için kurumu arıyor.", term: "Veli portalı", text: "veli e-postasına gelen kodla girer; programı, yoklamayı, notları, taksitleri ve duyuruları kendisi görür.", href: "/solutions/customer-portal" },
    ],
    uses: [
      {
        solution: "finance",
        points: [
          { term: "Taksit planı", text: "kayıt ücreti taksitlere bölünür, taksitler tek seferde oluşur." },
          { term: "Vadesi geçenler", text: "geciken taksit Ana Sayfa’da, gün sayısıyla." },
        ],
      },
      {
        solution: "crm",
        points: [{ term: "Aday görüşmeleri", text: "her görüşme kayıtta, takip günü gelen aday önünüze çıkar." }],
      },
    ],
    guides: ["attendance-tracking-in-courses", "how-to-track-course-installments"],
    addons: ["E-posta"],
    mock: "attendance",
    notDone: ["Kartla online ödeme", "e-Okul"],
    faq: [
      {
        q: "Deneme sınavı sonuçlarını Excel’den alabilir miyim?",
        a: "Evet. Sınavın bölümlerini (dersler) bir kez tanımlarsınız; sonuçları tek tek girebilir ya da Excel dosyasından alabilirsiniz. Netler hesaplanır, yayınladığınızda veli çocuğunun sonucunu portalda görür.",
      },
      {
        q: "Veli devamsızlığı görebilir mi?",
        a: "Evet. Öğretmen yoklamayı telefondan alır; veli portalda çocuğunun hangi derse gelmediğini görür. Siz de öğrencinin kartında devam durumunu izlersiniz.",
      },
      {
        q: "Taksitler nasıl takip edilir?",
        a: "Kayıtta ödeme planı kurulur, taksitler vadeleriyle oluşur. Vadesi gelen taksit Ana Sayfa’da görünür; veliye e-postayla hatırlatma gider, ödeme gelince tahsilatı işlersiniz.",
      },
    ],
  },
  {
    slug: "language-art-and-sports-courses",
    name: "Dil, sanat ve spor kursları",
    tab: "Dil, sanat, spor",
    seo: {
      title: "Dil, sanat ve spor kursları için kurs yönetim programı",
      h1: "Dil, sanat ve spor kursları için Sayos",
      description:
        "Ders programı, gruplar, taksit takibi ve eğitmen hakedişi tek programda. Hangi öğrenci hangi grupta, kimin taksidi gecikti, hepsi bir bakışta.",
    },
    lead: "Haftanın ders programı, seviyeye ya da yaşa göre gruplar, taksitli kayıtlar ve derse giren eğitmenlerin hakedişi.",
    rows: [
      { pain: "Ders programı Excel’de hazırlanıp velilere tek tek gönderiliyor.", term: "Ders programı", text: "gruba girilen program her öğrencinin programına düşer; eğitmen ya da salon çakışırsa satırda uyarılır.", href: "/solutions/education" },
      { pain: "Hangi öğrencinin hangi grupta olduğu ayrı listelerde.", term: "Gruplar", text: "öğrenciler gruplara ayrılır; grubun programı, yoklaması ve velileri bir arada.", href: "/solutions/education" },
      { pain: "Yoklama kâğıtta tutuluyor, devamsızlık ay sonunda sayılıyor.", term: "Yoklama", text: "eğitmen telefondan alır; herkes Geldi gelir, yalnız gelmeyene dokunulur. Veli portaldan görür.", href: "/solutions/education" },
      { pain: "Eğitmen ücreti ay sonunda ders saatleri sayılarak çıkarılıyor.", term: "Eğitmen hakedişi", text: "işlenen her ders, eğitmenin ders başı ya da süreye göre ücretiyle hakedişe yazılır; eğitmen bu ayki hakedişini kendi ekranında görür.", href: "/solutions/education" },
      { pain: "Hangi öğrencinin taksidi gecikti, tek tek bakılıyor.", term: "Vadesi geçenler", text: "geciken taksit Ana Sayfa’da, gün sayısıyla.", href: "/solutions/finance" },
      { pain: "Veliler borcunu, programı ve duyuruyu öğrenmek için kurumu arıyor.", term: "Veli portalı", text: "veli e-postasına gelen kodla girer; programı, yoklamayı, notları, taksitleri ve duyuruları kendisi görür.", href: "/solutions/customer-portal" },
    ],
    uses: [
      {
        solution: "finance",
        points: [
          { term: "Taksit planı", text: "kayıt ücreti taksitlere bölünür, taksitler tek seferde oluşur." },
          { term: "Vadesi geçenler", text: "geciken taksit Ana Sayfa’da, gün sayısıyla." },
        ],
      },
      {
        solution: "office-management",
        points: [{ term: "İzin ve duyurular", text: "eğitmen izni telefondan, duyuru tüm ekibe tek yerden." }],
      },
    ],
    guides: ["how-to-track-course-installments", "attendance-tracking-in-courses"],
    addons: ["E-posta"],
    mock: "courseFees",
    notDone: ["Kartla online ödeme"],
    faq: [
      {
        q: "Eğitmen ücretini derse göre hesaplıyor mu?",
        a: "Evet. Ders türüne eğitmenin ücretini ders başı ya da süreye göre tanımlarsınız; işlenen her ders hakedişe satır olarak yazılır. Eğitmen bu ayki hakedişini kendi ekranında görür.",
      },
      {
        q: "Veliler ödeme durumunu görebilir mi?",
        a: "Evet, veli portalında. Veli taksitlerini, ödediklerini ve kalanı görür; duyurularınızı okur, eğitmene oradan yazar.",
      },
    ],
  },
  {
    slug: "law-firms",
    name: "Hukuk büroları",
    tab: "Hukuk bürosu",
    seo: {
      title: "Hukuk büroları için ofis yönetim programı",
      h1: "Hukuk büroları için Sayos",
      description:
        "Müvekkil görüşmeleri, büro içi görevler, yetkiye göre açılan dokümanlar, sözleşmeler ve vekâlet ücreti taksitleri tek yerde.",
    },
    lead: "Müvekkil görüşmeleri, büro içinde dağıtılan işler, gizli tutulması gereken belgeler ve taksitli ücretler.",
    rows: [
      { pain: "Müvekkille en son ne konuşulduğu dosyayı tutan avukatın aklında.", term: "Müvekkil görüşmeleri", text: "her görüşme kartında, kişisi, notu ve takip günüyle.", href: "/solutions/crm" },
      { pain: "Büro içi işler kime verildi, takibi zor.", term: "Görevler", text: "büro içi işler kişiye ya da takıma verilir.", href: "/solutions/office-management" },
      { pain: "Belgeler ortak klasörde, kimin gördüğü belli değil.", term: "Dokümanlar", text: "kimin göreceğini seçerek yüklenir.", href: "/solutions/office-management" },
      { pain: "Vekâlet ücreti taksitlerinden hangisinin geciktiği belli değil.", term: "Ücret taksitleri", text: "ödeme planıyla takipte, geciken Ana Sayfa’da.", href: "/solutions/finance" },
    ],
    uses: [
      {
        solution: "crm",
        points: [{ term: "Müvekkil görüşmeleri", text: "her görüşme kartında, kişisi, notu ve takip günüyle." }],
      },
      {
        solution: "office-management",
        points: [
          { term: "Görevler", text: "büro içi işler kişiye ya da takıma verilir." },
          { term: "Dokümanlar", text: "kimin göreceğini seçerek yüklenir." },
        ],
      },
      {
        solution: "finance",
        points: [{ term: "Ücret taksitleri", text: "ödeme planıyla takipte, geciken Ana Sayfa’da." }],
      },
    ],
    addons: ["E-posta", "Randevu"],
    mock: "contracts",
    notDone: ["Dava ve duruşma takibi", "UYAP bağlantısı", "Fatura ve e-Fatura"],
    faq: [
      {
        q: "Dava ve duruşma takibi yapar mı?",
        a: "Hayır. Sayos’ta dava, duruşma ve UYAP takibi yoktur. Büronun müvekkil görüşmelerini, görevlerini, belgelerini ve tahsilatlarını tutar.",
      },
      {
        q: "Belgeleri herkes görebilir mi?",
        a: "Hayır. Dokümanı yüklerken kimin göreceğini seçersiniz. Rol ve yetkilerle kimin neyi göreceğini de belirlersiniz.",
      },
    ],
  },
  {
    slug: "manufacturing-workshops",
    name: "Üretim atölyeleri ve imalathaneler",
    tab: "Üretim atölyesi",
    seo: {
      title: "Üretim atölyeleri için ofis yönetim programı",
      h1: "Üretim atölyeleri ve imalathaneler için Sayos",
      description:
        "Müşteriye teklif, depodaki ürün ve malzeme, satış ve tahsilat tek yerde: teklif ne durumda, stokta ne kaldı, kim ödemedi.",
    },
    lead: "Teklif verilir, kabul edilen iş satışa döner, malzeme depodan düşer, tahsilat cariye işlenir.",
    rows: [
      { pain: "Verilen teklifin kabul edilip edilmediği telefonda soruluyor.", term: "Teklif", text: "müşteri teklifi linkten açıp kabul eder, kabul edilen teklif tek tıkla satışa döner.", href: "/solutions/quotes" },
      { pain: "Malzemenin bittiği iş başlayınca anlaşılıyor.", term: "Stok", text: "satışta seçilen ürün stoktan düşer, kritik seviyeye inen ürün işaretlenir.", href: "/solutions/inventory" },
      { pain: "Müşterinin borcu ayrı bir defterde.", term: "Cari ve tahsilat", text: "satış müşterinin carisine işlenir, tahsilat bakiyeyi düşürür.", href: "/solutions/finance" },
      { pain: "Taksitli satışın hangi taksidi geldi, defterden bakılıyor.", term: "Taksit", text: "taksitli satışlar ödeme planıyla takipte.", href: "/solutions/finance" },
    ],
    uses: [
      {
        solution: "finance",
        points: [
          { term: "Cari ve tahsilat", text: "satış müşterinin carisine işlenir, tahsilat bakiyeyi düşürür." },
          { term: "Taksit", text: "taksitli satışlar ödeme planıyla takipte." },
        ],
      },
      {
        solution: "crm",
        points: [{ term: "Görüşmeler", text: "müşteriyle konuşulanlar kartında, takip günüyle." }],
      },
    ],
    addons: ["Stok"],
    mock: "offer",
    notDone: ["Üretim emri ve iş planlama", "Reçete ve maliyet hesabı", "Fatura ve e-Fatura"],
    faq: [
      {
        q: "Üretim planlama ve reçete var mı?",
        a: "Hayır. Sayos’ta üretim emri, reçete ve maliyet hesabı yoktur. Teklif, stok ve tahsilat tarafını tutar.",
      },
      {
        q: "Kabul edilen teklif satışa dönüşür mü?",
        a: "Evet. Teklif ücretli paketlerin hepsinde dahildir; Ayarlar › Modüller’den açarsınız. Müşteri teklifi linkten açıp kabul eder, kabul edilen teklif tek tıkla satışa döner.",
      },
    ],
  },
];

/** Shown as tabs on the home page, in this order. */
export const featuredSectors = [
  "wholesale-and-distribution",
  "construction-and-subcontracting",
  "logistics-and-transport",
  "consulting-and-agencies",
  "accounting-firms",
  "real-estate",
];

export const sectorBySlug = (slug: string) => sectors.find((s) => s.slug === slug);

/** Eğitim’s sectors: their pages wear the module’s aubergine (`.tema-egitim`). */
export const EGITIM_SECTORS: ReadonlySet<string> = new Set(["education-and-courses", "nursery-and-preschool", "tutoring-and-study-centers", "language-art-and-sports-courses"]);
