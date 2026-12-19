/**
 * The add-on pages (/solutions/<slug>). Every sentence is taken from the app's own help texts
 * (web src/components/help/help-topics.ts) or from the feature pages; nothing here is promised ahead.
 * Package facts (which plan carries what) live only on /pricing, so each page links there.
 */
import { educationExtra, educationTiers, lira } from "./plans";
import { FLEET_NAME } from "./module-names";

export type Addon = {
  slug:
    | "email"
    | "inventory"
    | "purchasing"
    | "document-inbox"
    | "quotes"
    | "sayos-ai"
    | "fleet"
    | "customer-portal"
    | "education"
    | "appointments";
  name: string;
  /** One line for menus and the add-on tiles: what it does, in the customer's words. */
  short: string;
  seo: { title: string; description: string };
  title: string;
  lead: string;
  /** The real app screen shown at the top; null until one is shot. */
  screen: { src: string; alt: string; width: number; height: number } | null;
  /** The same work on a phone (390 × 844), drawn in front of the screen when there is one. */
  phone?: { src: string; alt: string; time: string };
  /** "Ne zaman gerekir": three situations in the customer's words. */
  when: [string, string, string];
  /** "Neler var": what the add-on holds, as plain term/text rows. */
  has: { term: string; text: string }[];
  /** "Nasıl açılır": the steps, in order. */
  open: string[];
  faq: { q: string; a: string }[];
  /** Sector pages (src/content/sectors.ts) and guides (src/content/guides.ts) linked under "Kurum türüne göre". */
  sectors?: string[];
  guides?: string[];
  /** The feature page that explains the add-on in depth, when there is one. */
  more?: { href: string; label: string };
  cta: { title: string; body: string };
  /**
   * Opened only on request, not in the 30-day trial (Eğitim, 2026-11-25): the closing call asks for it instead of
   * "Ücretsiz başlayın", which would open an account without it. Off again once the add-on is on sale.
   */
  requestOnly?: boolean;
  /**
   * Not an add-on any more: every paid package carries it, off by default, switched on in Ayarlar › Modüller (owner
   * 2026-12-10: Teklif). The page keeps the add-on skeleton but asks nobody to request or pay; add-on lists skip it.
   */
  included?: boolean;
  /**
   * Who does what, one block per person (owner 2026-12-17, Eğitim: "yönetici, veli, kurum personeli olarak"): the
   * person's own screen when one is on the site, then what they do in Sayos. Only live features.
   */
  personas?: {
    key: string;
    name: string;
    lead: string;
    /** 3–4 work headings, each beside its own screen (owner 2026-12-17: "çok detaylı"). */
    groups: {
      title: string;
      shot:
        | { kind: "screen"; src: string; alt: string }
        | { kind: "phone"; src: string; alt: string; time: string };
      items: { term: string; text: string }[];
    }[];
  }[];
  /** The page wears the add-on's own colour (Eğitim: aubergine, `.tema-egitim` in globals.css). */
  theme?: "egitim";
};

/** Eğitim screens shot in the live test firm (Lila Bahçe Okulları, read only), 2026-12-17. */
const L = "/media/egitim-modul/lila/";
/** "50 öğrenciye kadar 14.990 ₺, …" from the one price list in plans.ts. */
const educationTiersText = `${educationTiers.map((t) => `${t.students} öğrenciye kadar ${lira(t.price)} (${t.storageGb} GB dosya alanı)`).join(", ")}; fiyatlar KDV hariç. ${educationTiers[educationTiers.length - 1].students} öğrenciden fazlası için her ek ${educationExtra.students} öğrenci ${lira(educationExtra.price)}`;

const request =
  "Uygulamada Ayarlar › Modüller’den talep edin ya da bize yazın. Ödeme gelince ek hizmet firmanızda açılır.";

export const addons: Addon[] = [
  {
    slug: "email",
    name: "E-posta",
    short: "Kurumsal e-postanız Sayos’ta; her e-posta kendi carisine bağlanır.",
    seo: {
      title: "E-posta ek hizmeti: firma e-postası carisiyle birlikte",
      description:
        "Kurumsal e-posta hesabınızı Sayos’a bağlayın: gelen kutusu sekmelere ayrılır, gönderenin cari kaydı yanında durur, iş isteyen e-posta göreve döner.",
    },
    title: "Firma e-postası, gönderenin carisiyle yan yana",
    lead: "Mevcut e-posta hesabınızı bağlarsınız. Kişiler, faturalar ve bültenler ayrı sekmelere düşer; e-postayı açınca gönderenin cari kaydı ve ekleri yanında görünür.",
    screen: { src: "/screens/mail.webp", alt: "Sayos e-posta: kendi e-posta kutunuzu bağlama ekranı.", width: 2000, height: 1250 },
    phone: { src: "/media/cozumler/eposta-tel.webp", alt: "Sayos telefonda: carilerle eşleşmiş gelen kutusu. Örnek veri.", time: "09.55" },
    when: [
      "Müşteri e-postaları ekipte birinin kişisel kutusunda kalıyor.",
      "Fatura ve bülten kalabalığında iş isteyen e-posta gözden kaçıyor.",
      "Bir e-postaya bakarken o firmanın bakiyesini ayrı programda arıyorsunuz.",
    ],
    has: [
      { term: "Otomatik sekmeler", text: "Kişiler, Faturalar ve Bültenler ayrı sekmelerde." },
      { term: "Cari ile bağlı", text: "E-postayı açınca gönderenin cari kaydı ve ekleri yanında durur." },
      { term: "E-postadan göreve", text: "Göreve çevir ile başlık e-postadan gelir; sorumlu, proje ve tarih siz verirsiniz." },
      { term: "Birden fazla hesap", text: "Firma e-postanızı, Gmail ya da iCloud hesabınızı ekleyebilirsiniz. Kutularınızı yalnız siz görürsünüz." },
      { term: "İmza, şablon, kurallar", text: "İmzalar, şablonlar, tekrarlı gönderimler ve kurallar E-posta ayarlarında." },
      { term: "Toplu gönderim", text: "Firma e-posta hesabınızdan kampanya gönderirsiniz; abonelikten çıkanlar listesi kendiliğinden tutulur." },
    ],
    open: [request, "Ayarlar › E-posta › Hesaplarım’dan hesabınızı ekleyin (IMAP ve SMTP bilgileriyle).", "Gelen kutunuz birkaç dakika içinde dolmaya başlar."],
    faq: [
      {
        q: "Hangi e-posta hesaplarıyla çalışır?",
        a: "IMAP ve SMTP destekleyen hesaplarla: hosting firmanızın kurumsal e-postası, Zoho, Yandex, Gmail ve iCloud (uygulama şifresiyle). Hesabınız sağlayıcınızda kalır.",
      },
      {
        q: "Ekipteki herkes benim e-postalarımı görür mü?",
        a: "Hayır. Bağladığınız kutuları yalnız siz görürsünüz. Ortak kutular ayrıca tanımlanır ve kimin göreceğini siz seçersiniz.",
      },
      {
        q: "Sayos benim yerime e-posta gönderir mi?",
        a: "Hayır. E-postayı siz yazar ve gönderirsiniz. Sayos AI yalnız taslak hazırlar.",
      },
    ],
    more: { href: "/features/email", label: "E-posta özelliğinin ayrıntısı" },
    cta: { title: "E-postanızı Sayos’a bağlayalım", body: "Hangi sağlayıcıyı kullandığınızı yazın, bağlantıyı birlikte kuralım." },
  },
  {
    slug: "inventory",
    name: "Stok",
    short: "Ürün, depo ve miktar; satışta kendiliğinden düşer.",
    seo: {
      title: "Stok ek hizmeti: barkod, depo sayımı ve stok raporları",
      description:
        "Ürünü barkodla bulun, depoyu tek oturumda sayın. Satış ve alışta miktar kendiliğinden düşer ya da eklenir; stok kaç gün yeter ve atıl stok raporları hazır.",
    },
    title: "Satış girildikçe stok kendiliğinden düşer",
    lead: "Sattığınız ve aldığınız ürünlerin depodaki miktarını tutar. Satış ve alışta ürün seçtiğinizde miktar kendiliğinden düşer ya da eklenir; elle giriş, çıkış, sayım ve transfer de yapılır.",
    screen: { src: "/media/cozumler/stok.webp", alt: "Sayos’ta ürünler ve hizmetler: stok miktarı ve satış fiyatı. Örnek veri.", width: 2400, height: 1520 },
    phone: { src: "/media/cozumler/stok-tel.webp", alt: "Sayos telefonda: ürün listesi, kritik seviyedeki toner işaretli. Örnek veri.", time: "10.20" },
    when: [
      "Depoda ne kaldığını sayım yapmadan bilemiyorsunuz.",
      "Satışı bir yere, stoğu başka bir Excel’e yazıyorsunuz.",
      "Biten ürünü ancak müşteri istediğinde fark ediyorsunuz.",
    ],
    has: [
      { term: "Ürünler ve hizmetler", text: "Üründe stok tutulur, hizmette tutulmaz; ikisi de satışta satır olarak seçilir." },
      { term: "Depolar", text: "Her ürünün toplam miktarı ve depo depo dağılımı. Varsayılan depo önce önerilir." },
      { term: "Kritik seviye", text: "Kartta girilen seviyeye inen ürün Kritik filtresinde görünür." },
      { term: "Barkod", text: "Kartta barkod tutulur; barkodla aradığınızda o ürün ilk sırada gelir. Excel’de Barkod sütunuyla içe ve dışa aktarılır." },
      { term: "Depo sayımı", text: "Bir depoyu tek sayım oturumunda sayarsınız: sayılanla sistemdeki miktarın farkını, fazla ve eksik kalemleri görür, onaylayınca stoğu düzeltirsiniz." },
      { term: "Son alış maliyeti", text: "Ürünün en son tedarikçi alışındaki birim fiyatı ve tarihi; yalnız yetkisi olan görür." },
      { term: "Stok kaç gün yeter", text: "Seçtiğiniz dönemdeki satışlara göre her ürünün kaç gün yeteceği; en önce bitecek olan en üstte." },
      { term: "Atıl stok", text: "Belirli bir süredir satılmayan ürünler, depoda bağlı kalan değeriyle; değeri yalnız yetkisi olan görür." },
      { term: "Giriş, çıkış, transfer", text: "Elle düzeltmeler ve depolar arası transfer; her biri stok geçmişine yazılır." },
      { term: "Stok geçmişi", text: "Ürünün tüm hareketleri; satış ve alış satırları ilgili harekete bağlanır." },
      { term: "Ürün talebi", text: "Çalışan Talepler’den ürün ister; onaydan sonra teslim edilince stok düşer." },
    ],
    open: [request, "Ayarlar › Modüller’den Stok’u açın, depolarınızı ekleyin.", "Ürünlerinizi barkodlarıyla tek tek girin ya da Excel’den içe aktarın."],
    faq: [
      {
        q: "Depoda yeterli ürün yoksa ne olur?",
        a: "Satır altında depodaki miktar uyarı olarak çıkar, kayıt yine yapılır. Firma ayarlarında “Eksi stoğa izin verme” açıksa kayıt yapılmaz.",
      },
      {
        q: "Satışı silersem stok ne olur?",
        a: "Silinen satışın ürünleri depoya geri girer; satışı Silinenler’den geri yüklerseniz yeniden düşer. Geçmişte iki kayıt da görünür.",
      },
      {
        q: "Alış fiyatını ve stok değerini herkes görür mü?",
        a: "Hayır. Alış fiyatını, son alış maliyetini ve atıl stok değerini görme yetkisi rollerde ayrı verilir.",
      },
    ],
    cta: { title: "Ürün listenizle başlayalım", body: "Excel’deki ürün listenizi gönderin, içe aktarmayı birlikte yapalım." },
  },
  {
    slug: "purchasing",
    name: "Satın alma",
    short: "Tedarikçi siparişi, mal kabul ve faturası tek zincirde.",
    seo: {
      title: "Satın alma ek hizmeti: tedarikçi siparişi ve mal kabul",
      description:
        "Tedarikçiye siparişi yazın, onaya gönderin, e-postayla iletin. Mal gelince mal kabulle stoğa alın, reddedileni nedeniyle girin; fatura geldiğinde mal kabule bağlayın, fark varsa görün.",
    },
    title: "Siparişten faturaya, tedarikçiyle her adım kayıtta",
    lead: "Tedarikçiye verdiğiniz siparişi yazar, gerekiyorsa onaya gönderir ve tedarikçiye iletirsiniz. Mal gelince mal kabulle stoğa alır, faturayı geldiğinde mal kabule bağlarsınız; fark varsa gösterilir.",
    screen: {
      src: "/media/cozumler/satin-alma.webp",
      alt: "Sayos’ta satın alma siparişleri: tedarikçi, durum, beklenen tarih ve tutar; biri gecikmiş. Örnek veri.",
      width: 2400,
      height: 1500,
    },
    phone: { src: "/media/cozumler/satin-alma-tel.webp", alt: "Sayos telefonda: kısmen teslim alınan sipariş; her kalemde sipariş, gelen ve kalan miktar. Örnek veri.", time: "11.05" },
    when: [
      "Siparişi telefonla veriyorsunuz, neyin geleceği kimsenin kaydında yok.",
      "Gelen mal eksik ya da kusurlu çıkıyor, kalanın peşine düşen olmuyor.",
      "Fatura geldiğinde siparişle aynı mı, kimse karşılaştırmıyor.",
    ],
    has: [
      { term: "Sipariş", text: "Taslak → Onay bekliyor → Onaylı → Gönderildi → Kısmen ya da tamamen teslim alındı." },
      {
        term: "Onay",
        text: "Ayarlar › Onay kurallarında satın alma için kural varsa “Onaya gönder” talep açar; onaylanınca sipariş Onaylı olur. Kural yoksa sipariş doğrudan onaylanır.",
      },
      { term: "Tedarikçiye gönder", text: "Sipariş PDF olarak e-postayla gider ya da “Elle gönderdim” diye işaretlersiniz." },
      {
        term: "Mal kabul",
        text: "Gelen kadarını kabule yazarsınız, kusurlu olanı nedeniyle reddedersiniz. Kabul edilen stoğa girer; kalan siparişte açık kalır.",
      },
      { term: "Gecikenler", text: "Beklenen teslim günü geçmiş kalemler üstte ve kırmızıdır; “Teslim al” mal kabulü açar." },
      {
        term: "Fatura eşleştirme",
        text: "Alış hareketinde “Mal kabulden ekle” satırları getirir, stok ikinci kez girmez. Miktar ya da fiyat farklıysa satır kırmızı görünür ve siparişi verene bildirim gider.",
      },
    ],
    open: [request, "Ayarlar › Modüller’den Satın alma’yı açın; Stok da açık olmalı.", "İsterseniz Ayarlar › Onay kurallarında satın alma için onay sırası tanımlayın."],
    faq: [
      {
        q: "Sipariş verince stok artar mı?",
        a: "Hayır. Stok yalnız mal kabulle girer. Sipariş neyin ne kadar beklendiğini tutar; Bekleyen teslimler gelmeyen kalemleri gösterir.",
      },
      {
        q: "Malın bir kısmı gelirse?",
        a: "Gelen kadarını kabule yazarsınız; kalan miktar siparişte açık kalır. Gelmeyecekse siparişte “Kalanı kapat”ı kullanırsınız.",
      },
      {
        q: "Onaylanan siparişi değiştirebilir miyim?",
        a: "Onaylı siparişte yalnız miktar, beklenen tarih ve not değişir; fiyat ve satırlar sabit kalır.",
      },
    ],
    more: { href: "/solutions/inventory", label: "Stok" },
    cta: { title: "Tedarikçi siparişlerinizle başlayalım", body: "Düzenli sipariş verdiğiniz tedarikçileri ve ürünleri birlikte kuralım." },
  },
  {
    slug: "document-inbox",
    name: "Belge kutusu",
    short: "Fiş ve faturayı yükleyin, Sayos AI okusun, tek tıkla kaydedin.",
    seo: {
      title: "Belge kutusu ek hizmeti: fiş ve fatura okuma",
      description:
        "Fiş, fatura, dekont ve ekstreleri toplu yükleyin; Sayos AI satıcıyı, vergi numarasını, tarihi, tutarı ve KDV’yi okusun. Kontrol edip gider, gelir ya da masraf olarak kaydedin.",
    },
    title: "Fişi yükleyin, Sayos AI okusun, siz kontrol edip kaydedin",
    lead: "Fiş, fatura, dekont ve ekstreleri toplu yüklersiniz; Sayos AI arka planda okur. Okunan her belgeyi kontrol edip gider, gelir, masraf talebi ya da ekstre olarak kaydedersiniz; belge kaydın dosyası olur.",
    screen: {
      src: "/media/cozumler/belge-kutusu.webp",
      alt: "Sayos’ta belgeyi gözden geçirme: solda fatura, sağda okunan satıcı, vergi no, tarih, toplam ve KDV. Örnek veri.",
      width: 2400,
      height: 1500,
    },
    phone: { src: "/media/cozumler/belge-kutusu-tel.webp", alt: "Sayos telefonda: belge kutusu, okunan fiş ve faturalar. Örnek veri.", time: "09.15" },
    when: [
      "Fişler bir zarfta birikiyor, ay sonunda tek tek yazılıyor.",
      "Faturadaki tutarı ve KDV’yi elle yazarken hata oluyor.",
      "Kaydedilen giderin belgesi ayrı bir klasörde kayboluyor.",
    ],
    has: [
      { term: "Toplu yükleme", text: "Fotoğraf ya da PDF; birden çok dosyayı sürükleyip bırakırsınız." },
      { term: "Okunan bilgiler", text: "Satıcı, vergi no, tarih, toplam, KDV, belge no ve kalemler; okunamayan zorunlu bilgi kırmızı yazar." },
      {
        term: "Kontrol edip kaydet",
        text: "Belge solda, okunanlar sağda durur. Seçtiğiniz kaydın formu belgedeki bilgilerle dolu açılır; vergi numarası bir cariyle eşleşirse cari seçili gelir.",
      },
      { term: "Seçilenleri kaydet", text: "Bilgisi tam gider ve gelir belgelerini işaretleyip tek seferde kaydedersiniz; eksik olanlar atlanır." },
      { term: "Mükerrer uyarısı", text: "Aynı dosya ya da aynı vergi no ve belge no daha önce kaydedildiyse uyarı çıkar." },
      { term: "Aylık okuma hakkı", text: "Okunan her sayfa ayın hakkından düşer; hak dolarsa bekleyen belgeler ay başında kendiliğinden okunur." },
    ],
    open: [request, "Ayarlar › Modüller’den Belge kutusu’nu açın.", "Menüdeki Belge kutusu’na fiş ve faturalarınızı yükleyin."],
    faq: [
      {
        q: "Okunan bilgi doğrudan kaydedilir mi?",
        a: "Hayır. Seçtiğiniz kaydın her zamanki formu belgedeki bilgilerle dolu açılır; kontrol edip siz kaydedersiniz. Formu kapatırsanız belge kutuda kalır.",
      },
      {
        q: "İşe yaramayan belgeyi ne yaparım?",
        a: "Yok sayarsınız; 30 gün içinde geri alabilirsiniz, sonra dosyası silinir.",
      },
      {
        q: "Aynı faturayı iki kez yüklersem?",
        a: "Aynı dosya ya da aynı vergi no ve belge no daha önce kaydedildiyse belgede uyarı çıkar; isterseniz yine de kaydeder ya da var olan kayda bağlarsınız.",
      },
    ],
    cta: { title: "Biriken fişlerle başlayalım", body: "Bir aylık fiş ve faturanızı yükleyin, okunanları birlikte kontrol edelim." },
  },
  {
    slug: "quotes",
    included: true,
    name: "Teklif",
    short: "Teklif hazırlayın; kabul edilince satışa ve taksitlere dönsün.",
    seo: {
      title: "Teklif: linkle teklif, tek adımda satış",
      description:
        "Kendi şablonunuzla teklif hazırlayın, link, WhatsApp ya da e-postayla gönderin. Müşteri giriş yapmadan açıp kabul eder, teklif tek adımda satışa döner.",
    },
    title: "Teklif linkle gider, kabul edilince satışa döner",
    lead: "Müşterinize ya da henüz cari olmayan bir adaya fiyat teklifi hazırlar, bağlantıyla gönderir ve kararını izlersiniz. Kabul edilen teklif tek adımda satışa dönüşür.",
    screen: { src: "/media/home/s4-teklif.webp", alt: "Sayos’ta kabul edilmiş bir teklif: kalemler, indirim, KDV ve genel toplam. Örnek veri.", width: 2400, height: 1520 },
    phone: { src: "/media/home/s4-teklif-tel.webp", alt: "Aynı teklif telefonda. Örnek veri.", time: "16.20" },
    when: [
      "Teklifi Word’de yazıp PDF olarak yolluyorsunuz.",
      "Müşterinin teklife baktığını telefonla sorarak öğreniyorsunuz.",
      "Kabul edilen teklifi satış olarak bir daha giriyorsunuz.",
    ],
    has: [
      { term: "Şablonlar", text: "Logonuz, renkleriniz ve şartlarınızla PDF görünümü. Klasik, Modern ya da Sade ile başlarsınız." },
      { term: "Gönderim", text: "Bağlantı, WhatsApp ya da e-posta; müşteri giriş yapmadan açar ve karar verir." },
      { term: "Açıldı ×n", text: "Müşterinin bağlantıyı kaç kez açtığı. İlk açılışta, kabulde ve retde bildirim gelir." },
      { term: "Aday müşteri", text: "Cari olmayan kişiye de teklif verilir; satışa dönerken aday cari olarak eklenir." },
      { term: "Satışa dönüştür", text: "Satış formu teklifin satırları, KDV’si ve tutarıyla dolu açılır." },
      { term: "İç not", text: "Yalnız ekibinize görünür; PDF’e ve müşteri sayfasına girmez." },
    ],
    open: ["Ayarlar › Modüller’den Teklif’i açın.", "Ayarlar › Teklif şablonları’ndan logonuzu ve şartlarınızı girin.", "Teklifler › Yeni teklif ile ilk teklifinizi hazırlayıp gönderin."],
    faq: [
      {
        q: "Teklif hangi paketlerde var?",
        a: "Başlangıç, Ekip, Büyüyen ve Kurumsal paketlerin hepsinde dahildir; Ücretsiz pakette yoktur. Firmanızda kapalı gelir, Ayarlar › Modüller’den açarsınız.",
      },
      {
        q: "Gönderdiğim teklifi değiştirebilir miyim?",
        a: "İlk gönderimden sonra teklif değiştirilemez; değişiklik için kopyalayıp yenisini gönderirsiniz.",
      },
      {
        q: "Geçerlilik süresi dolarsa ne olur?",
        a: "Teklif “Süresi doldu” olur, müşteri artık kabul edemez. “Geçerliliği uzat” ile yeni bir tarih verirsiniz; bağlantı yeniden açılır.",
      },
      {
        q: "Müşterinin giriş yapması gerekir mi?",
        a: "Hayır. Müşteri bağlantıyı giriş yapmadan açar, PDF indirir, kabul eder ya da reddeder.",
      },
    ],
    cta: { title: "İlk teklifinizi birlikte hazırlayalım", body: "Logonuzu ve şartlarınızı gönderin, şablonunuzu kuralım." },
  },
  {
    slug: "sayos-ai",
    name: "Sayos AI",
    short: "Sorun, kendi verinizden yanıtlasın; onayınız olmadan kaydetmez.",
    seo: {
      title: "Sayos AI ek hizmeti: sorun, hazırlasın, siz onaylayın",
      description:
        "Sayos AI kayıtlarınıza bakarak yanıt verir, günün özetini çıkarır, fişten alış kaydı ve tahsilat hatırlatması hazırlar. Siz onaylamadan hiçbir şey kaydedilmez.",
    },
    title: "Sorun, Sayos hazırlasın, siz onaylayın",
    lead: "Sayos AI ofisinizin kayıtlarına bakarak yanıt verir ve iş hazırlar: görev, not, tahsilat, toplantı, e-posta taslağı. Her öneri bir kart olarak gelir; siz Onayla demeden hiçbir şey kaydedilmez.",
    screen: { src: "/screens/ai.webp", alt: "Cari kartının üstünde açılan Sayos paneli: bağlam etiketi, öneri çipleri ve Günün özeti, Tahsilat, Belgeden kayıt kartları.", width: 2000, height: 1250 },
    phone: { src: "/media/cozumler/ai-tel.webp", alt: "Sayos AI telefonda: carinin bakiyesi ve son tahsilatı, kaynağıyla. Örnek veri.", time: "11.05" },
    when: [
      "Gün başında neyin geciktiğini birkaç ekrandan topluyorsunuz.",
      "Fişleri akşam tek tek elle giriyorsunuz.",
      "Vadesi geçen müşterilere tek tek mesaj yazıyorsunuz.",
    ],
    has: [
      { term: "Günün özeti", text: "Rakamlar, görevler, vadeler ve uzun süredir aranmayan müşteriler." },
      { term: "Fiş fotoğrafından kayıt", text: "Tedarikçiyi, tutarı ve tarihi okuyup alış kaydını hazırlar. Görsel saklanmaz." },
      { term: "Tahsilat hatırlatmaları", text: "Vadesi geçenler için WhatsApp ekstre linki ya da e-posta taslağını toplu hazırlar." },
      { term: "Her sayfadan Alt+K", text: "Bulunduğunuz sayfayı bırakmadan Sayos panelini açarsınız." },
      { term: "“Bunu nasıl yaparım?”", text: "Adımları anlatır ve yetkiniz olan sayfaya götürür." },
    ],
    open: [
      "Her firmada ayda 100 soru ücretsizdir; denemek için bir şey açmanız gerekmez.",
      "Firma yöneticisi veri işleme koşullarını onaylar; yetkisi olan kullanıcılar kullanmaya başlar.",
      "Daha fazla soru için Ayarlar › Modüller’den Sayos AI ek hizmetini talep edin.",
    ],
    faq: [
      {
        q: "Sayos AI kendi başına kayıt değiştirir mi?",
        a: "Hayır. Yazan her iş bir öneri kartıdır. Siz Onayla’ya bastığınızda, sizin yetkinizle kaydedilir. E-posta göndermez, yalnız taslak hazırlar.",
      },
      {
        q: "Konuşmalar ne kadar saklanır?",
        a: "Sayos AI konuşmaları 180 gün sonra otomatik silinir. Fiş görselleri yalnız okunur, saklanmaz.",
      },
      {
        q: "Deneme süresinde açık mı?",
        a: "30 günlük denemede Sayos AI ek hizmeti kapalıdır; ayda 100 ücretsiz soru her firmada açıktır.",
      },
    ],
    more: { href: "/features/sayos-ai", label: "Sayos AI’ın ayrıntısı" },
    cta: { title: "Sayos AI’ı kendi verinizle görün", body: "Hesabınızı açın, ayda 100 soru ücretsiz. Sorunuz varsa yazın." },
  },
  {
    slug: "fleet",
    name: FLEET_NAME,
    short: "Araç, yakıt, bakım ve muayene günleri.",
    seo: {
      title: `${FLEET_NAME} ek hizmeti: seferler ve araç bazında kâr`,
      description:
        "Araçlarınızı ve seferlerinizi Sayos’ta tutun. Her gelir ve gider araca ya da sefere yazılır; araç ve sefer kârlılığı raporda hazır.",
    },
    title: "Her aracın geliri, gideri ve kârı ayrı ayrı",
    lead: "Araçlarınızı ekler, sefer, gelir ve gider takibini araç bazında tutarsınız. Araç ve sefer kârlılığı raporu yıl yıl hazır gelir.",
    screen: { src: "/media/cozumler/filo.webp", alt: "Sayos’ta araç ve sefer kârlılığı: her aracın geliri, gideri, kârı ve marjı. Örnek veri.", width: 2400, height: 1520 },
    phone: { src: "/media/cozumler/filo-tel.webp", alt: "Sayos telefonda: araçlar, muayene ve sigorta günleriyle. Örnek veri.", time: "08.40" },
    when: [
      "Yakıt ve bakım fişleri hangi araca ait, ay sonunda çıkaramıyorsunuz.",
      "Bir seferin kâr mı zarar mı ettiğini hesap makinesiyle buluyorsunuz.",
      "Muayenesi ya da sigortası yaklaşan aracı son gün fark ediyorsunuz.",
    ],
    has: [
      { term: "Araçlar", text: "Plaka ve adıyla araç listesi; muayenesi ya da sigortası yaklaşanlar ayrı sıralanır." },
      { term: "Seferler", text: "Açık ve tamamlanan seferler; her seferin geliri, gideri, kârı ve tonajı." },
      { term: "Gelir ve gider", text: "Her kayıt bir araca yazılır; sefer seçerseniz seferin kârlılığına da yazılır." },
      { term: "Araç / sefer kârlılığı", text: "Raporlar’da yıl seçerek toplam gelir, gider ve kâr ya da zarar." },
      { term: "Hatırlatmalar", text: "Araç sigorta ve muayene bitiş tarihleri hatırlatmalara düşer." },
    ],
    open: [request, `Ayarlar › Modüller’den ${FLEET_NAME} modülünü açın.`, "Araçlarınızı ekleyin; seferleri ve gelir giderleri araca bağlayarak girin."],
    faq: [
      {
        q: `${FLEET_NAME} modülü hangi pakette?`,
        a: `${FLEET_NAME} modülü ek hizmettir; hangi paketlere eklendiği Paketler ve fiyatlar sayfasında yazar.`,
      },
      {
        q: "Sefer girmeden kullanabilir miyim?",
        a: "Evet. Gelir ve gideri yalnız araca yazabilirsiniz; sefer seçmek isteğe bağlıdır.",
      },
      {
        q: `${FLEET_NAME} modülü kapalıyken araç kayıtları ne olur?`,
        a: "Kapattığınız bölüm menüde görünmez; hiçbir veri silinmez. Yeniden açınca kayıtlarınız yerinde durur.",
      },
    ],
    cta: { title: "Araçlarınızı Sayos’a taşıyalım", body: "Kaç aracınız olduğunu yazın, nasıl başlayacağınızı birlikte planlayalım." },
  },
  {
    slug: "customer-portal",
    name: "Müşteri portalı",
    short: "Müşteri ve veli ekstresini, taksitini kendisi görür.",
    seo: {
      title: "Müşteri portalı: müşteriniz borcunu kendisi görür",
      description:
        "Müşteriniz e-postasına gelen kodla şifresiz girer; bakiyesini, sıradaki taksitini, hesap ekstresini, belgelerini, tekliflerini ve duyurularınızı telefonundan görür.",
    },
    title: "Müşteriniz borcunu ve taksitini kendisi görür, sizi aramaz",
    lead: "Müşterinize kendi hesabını açarsınız. Firmanızın adı ve logosuyla açılan portalda bakiyesini, sıradaki ödemesini, hesap ekstresini, paylaştığınız belgeleri ve duyurularınızı görür; ödediğini oradan bildirir.",
    screen: { src: "/media/portal/musteri-hesap.webp", alt: "Sayos müşteri portalı: bir firma müşterisinin ödenecek tutarı, sıradaki ödemesi ve ödeme planları. Örnek veri.", width: 2400, height: 1500 },
    phone: { src: "/media/portal/odemeler-tel.webp", alt: "Telefonda veli portalı: ödemeler ve sıradaki taksit. Örnek veri.", time: "09.41" },
    when: [
      "Ne kadar borcu kaldığını soran müşteri her gün telefon ediyor.",
      "Ekstreyi ve sözleşmeyi her istendiğinde tek tek gönderiyorsunuz.",
      "Müşteri ödediğini söylüyor, siz dekontu WhatsApp’ta arıyorsunuz.",
    ],
    has: [
      { term: "Şifresiz giriş", text: "Müşteri e-postasına gelen kodla ya da sizin gönderdiğiniz bağlantıyla girer; cihazı hatırlanır." },
      { term: "Hesabım", text: "Bakiye, sıradaki ödeme ve kaç gün kaldığı, taksitler ve canlı hesap ekstresi." },
      { term: "Ödedim bildirimi", text: "Müşteri ödediğini ya da ödeyeceği tarihi bildirir; bildirim size düşer, siz onaylarsınız." },
      { term: "Bilgilerim", text: "Müşteri adını, telefonunu, adresini ve fatura bilgisini kendisi günceller; her değişiklik cari kartının geçmişinde görünür." },
      { term: "Belgeler ve teklifler", text: "Yalnız Portalda olarak işaretlediğiniz belgeler görünür; gönderdiğiniz teklifleri açıp yanıtlar." },
      { term: "Duyurular", text: "Müşterilerinize duyuru yayınlarsınız; önemli olanı üste sabitler, kimin okuduğunu görürsünüz." },
      { term: "Firmanızın görünümü", text: "Portal firmanızın adı, logosu ve renginde açılır; ana ekrana eklenince mobil uygulamanız olarak cebinizde olur." },
      { term: "Eğitim kurumlarında", text: "Eğitim kullanan kurumlarda veli portalı fiyata dahildir; veli çocuğunun programını, yoklamasını ve notlarını da görür." },
    ],
    open: [
      request,
      "Ayarlar › Portal’dan müşterinin göreceği bölümleri seçin.",
      "Cari kartında Portala davet et ile müşterinize giriş bağlantısını gönderin.",
    ],
    faq: [
      {
        q: "Deneme süresinde açık mı?",
        a: "Evet. 30 günlük denemede Müşteri portalı açıktır; müşterilerinizi ya da velileri davet edip deneyebilirsiniz. Süre bitince portal kapanır, veriler yerinde kalır.",
      },
      {
        q: "Müşterim başka müşterilerin bilgisini görebilir mi?",
        a: "Hayır. Her müşteri yalnız kendi carisini görür. Birden fazla carisi olan kişi girişten sonra hangi hesabı açacağını seçer.",
      },
      {
        q: "Müşterinin şifre hatırlaması gerekir mi?",
        a: "Hayır. Girişte e-postasına bir kod gelir ya da sizin gönderdiğiniz bağlantıyla girer. Erişimi istediğiniz an kapatırsınız.",
      },
      {
        q: "Hangi belgeleri görür?",
        a: "Yalnız sizin Portalda olarak işaretlediğiniz belgeleri. Diğer dosyalarınız ve iç notlarınız görünmez.",
      },
    ],
    cta: { title: "Portalı müşterilerinize açalım", body: "Kaç müşterinize açmak istediğinizi yazın, ilk davetleri birlikte gönderelim." },
  },
  {
    slug: "education",
    name: "Eğitim",
    short: "Öğrenci, sınıf, yoklama, sınav ve veli tek yerde.",
    seo: {
      title: "Kurs ve etüt yönetim programı: öğrenci, yoklama, veli",
      description:
        "Kurslar için öğrenci ve sınıflar, ders programı, telefondan yoklama, sınav ve ödev. Veli programı, notları ve taksitleri portaldan görür.",
    },
    title: "Yoklama telefondan, not ve taksit velinin cebinde",
    lead: "Öğrencilerinizi, sınıflarınızı ve ders programınızı Sayos’ta tutarsınız. Öğretmen yoklamayı telefondan alır, sınav ve ödevi girer; veli çocuğunun programını, yoklamasını, notlarını ve taksitlerini portaldan görür.",
    screen: { src: L + "yonetici-ogrenci-kit.webp", alt: "Sayos Eğitim: öğrenci kartı; sınıf, sağlık notu, veliler ve portal durumu, devam, son sınav, ödevler, ödeme ve bu haftanın programı. Örnek veri.", width: 2400, height: 1500 },
    phone: { src: L + "veli-etkinlik.webp", alt: "Veli portalı telefonda: Yılbaşı Gösterisi daveti; saat, yer ve Katılacak, Katılmayacak. Örnek veri.", time: "08.15" },
    when: [
      "Yoklama kâğıtta, devamsızlığı ay sonunda sayıyorsunuz.",
      "Sınav sonucunu velilere tek tek mesajla yazıyorsunuz.",
      "Hangi velinin hangi taksidi kaldı, ayrı tablodan bakıyorsunuz.",
    ],
    has: [
      { term: "Öğrenci ve veli", text: "Her öğrenci velisinin carisine bağlı; kardeşler aynı veli kaydında durur." },
      { term: "Sınıflar ve program", text: "Sınıflar, öğretmenleri ve haftalık ders programı; çakışan ders satırda uyarılır." },
      { term: "Yoklama", text: "Öğretmen bugünkü dersini açar, herkes Geldi gelir; gelmeyene dokunur, kaydeder." },
      { term: "Sınav, ödev, karne", text: "Sonuçlar ve ödevler girilir; veli yalnız sizin yayınladığınızı görür." },
      {
        term: "Öğrenci teslim",
        text: "Çıkışta veli portaldan Geliyorum, kapıya varınca Geldim der; görevli telefonundaki bekleyenler listesinde görür, Teslim et der. Kim, ne zaman, kime teslim etti kayıtta kalır; çocuğun velilerine bildirim gider.",
      },
      {
        term: "Başkası alacaksa",
        text: "Veli o güne özel, tek kullanımlık 6 haneli kod üretir; personel kodu girer, kimlikteki adı kontrol eder. Dede ya da servis gibi sürekli alan kişiyi veli bir kez yetkili ekler, kod istenmez.",
      },
      { term: "Etkinlikler", text: "Gezi ya da gösteriyi sınıfa veya öğrenciye açarsınız; veli portaldan Geliyor ya da Gelmiyor der; ücretliyse Borç yaz ile gelenlerin carisine borç işlenir." },
      { term: "Duyurular", text: "Duyuruyu bütün velilere ya da seçtiğiniz sınıflara yayınlarsınız; kimin okuduğunu görürsünüz." },
      { term: "Mesajlar", text: "Veli portalda Mesajlar’daki + düğmesiyle çocuğunun öğretmenine yazar; yazışma öğrenciye bağlı kalır, öğrenci kartından açılır." },
      { term: "Taksitler", text: "Kayıt ücreti öğrenciye bağlı ödeme planıdır; tahsilat cari bakiyesine işlenir." },
      { term: "Öğretmen rolü", text: "Öğretmen yalnız atandığı sınıfların öğrencilerini görür; velinin bakiyesini, ekstresini ve taksitlerini görmez." },
    ],
    open: [
      "Kayıt olun: kurumunuz 30 gün Eğitim paketinin tamamını dener. Devam etmek için öğrenci sayınıza uyan paketi uygulamada Ayarlar › Paket’ten talep edin ya da bize yazın.",
      "Dönemi, sınıflarınızı ve öğretmenlerinizi ekleyin; haftalık ders programını girin.",
      "Öğrencileri Excel’den içe aktarın; velileri Portala davet edin.",
    ],
    faq: [
      {
        q: "Deneme süresinde açık mı?",
        a: "Evet. Kayıt olan her kurum 30 gün boyunca Eğitim paketinin tamamını dener: veli portalı ve randevu dahil. Süre bitince Eğitim kapanır, veriler yerinde kalır; devam etmek için paketinizi talep edersiniz.",
      },
      {
        q: "Veli portalı ayrıca mı alınır?",
        a: "Hayır. Veli portalı Eğitim’e dahildir; velileri davet ettiğiniz an program, yoklama, not, duyuru ve taksitleri görürler. Randevu da dahildir: veli görüşmesi ve aday veliyle tanışma için kullanırsınız.",
      },
      {
        q: "Öğretmen velinin borcunu görür mü?",
        a: "Hayır. Öğretmen yalnız atandığı sınıfların yoklamasını, ödevini ve sınavını görür; velinin bakiyesi, ekstresi ve taksitleri görünmez.",
      },
      {
        q: "Çocuğu okuldan kimin aldığı nasıl kayda geçer?",
        a: "Veli portalda Geliyorum ya da Geldim der; sınıf öğretmenine ve görevliye bildirim gider, bekleyen veli personelin listesine düşer. Personel çocuğu verince Teslim et der; kayıt kimin, kaçta, kime teslim ettiğini tutar ve bütün velilere “teslim edildi” bildirimi gider. Portalı olmayan veli için personel elle teslim yapar.",
      },
      {
        q: "Kod tutmazsa ya da çocuğu almaması gereken biri gelirse?",
        a: "Kod tutmazsa ekran veliyi aramanızı söyler ve velinin telefonunu gösterir; beş yanlış denemede kod kilitlenir. Kurum bir veliyi o öğrenci için Teslim alamaz olarak işaretleyebilir; o veli çocuğu portalda görmez, bildirimini almaz; elle teslimde personele kırmızı uyarı çıkar. Son karar her zaman personeldedir.",
      },
      {
        q: "Sayos AI öğrenci bilgilerini okur mu?",
        a: "Hayır. Sayos AI öğrenci kayıtlarını, notları ve sağlık bilgisini okumaz.",
      },
      {
        q: "Dil kursu, etüt merkezi ya da özel ders veren kurumlar için uygun mu?",
        a: "Evet. Sınıf, ders programı, yoklama, sınav ve veli takibi kurs, etüt merkezi, dil kursu ve özel eğitim kurumlarında aynı şekilde çalışır; kullanmadığınız bölümü (sınav, karne, etkinlik) kapatırsınız.",
      },
      {
        q: "Mevcut öğrenci ve veli listemizi nasıl aktarırız?",
        a: "Öğrenciler sayfasında İçe aktar ile Excel listenizi yüklersiniz; yüklemeden önce önizleme ve hata kontrolü yapılır. İsterseniz listenizi bize gönderin, aktarımı birlikte yapalım.",
      },
      {
        q: "Kurs yönetim programının ücreti ne kadar?",
        a: `Öğrenci sayınıza göre yıllık: ${educationTiersText}. Veli portalı, randevu ve tahsilat dahildir; öğretmen ve personel sayısı sınırsızdır. E-posta, Sayos AI, SMS ve ek dosya alanını isterseniz ayrıca alırsınız.`,
      },
    ],
    theme: "egitim",
    sectors: ["nursery-and-preschool", "tutoring-and-study-centers", "language-art-and-sports-courses", "education-and-courses"],
    guides: ["how-to-inform-parents-in-nursery", "attendance-tracking-in-courses", "how-to-track-course-installments"],
    personas: [
      {
        key: "yonetici",
        name: "Yönetici",
        lead: "Kurumun bütününü bilgisayardan yönetir: kaydı açar, programı kurar, tahsilatı ve öğretmen ücretini izler, velilere yazar.",
        groups: [
          {
            title: "Kayıt ve sınıflar",
            shot: { kind: "screen", src: L + "yonetici-sinif-kit.webp", alt: "Sayos Eğitim: 3-A sınıfı; öğrenciler, velileri, ödeme durumu ve sınıf öğretmeni. Örnek veri." },
            items: [
              { term: "Ön kayıt ve kesin kayıt", text: "Adayı ön kayda alır: öğrenci, veli ve ücret teklifi birlikte açılır, borç oluşmaz; kesinleşince kesin kayda çevrilir. Öğrenci velisinin carisine bağlanır, kardeşler aynı veli kaydında durur." },
              { term: "Sınıflar", text: "Sınıfı, sınıf öğretmenini ve dersine giren öğretmenleri belirler; öğrencileri Excel’den içe aktarır." },
              { term: "Ders programı", text: "Haftalık programı kurar; aynı saate düşen ders satırda uyarılır." },
            ],
          },
          {
            title: "Her günkü işler",
            shot: { kind: "screen", src: L + "yonetici-yoklama-kit.webp", alt: "Sayos Eğitim: bugünün yoklaması; ders saatleri, sınıf, öğretmen, öğrenci sayısı ve Yoklama al. Örnek veri." },
            items: [
              { term: "Yoklama", text: "Bütün sınıfların bugünkü yoklamasını tek ekranda görür; öğrencinin devamı kartında birikir." },
              { term: "Öğrenci teslim", text: "Çıkışta hangi çocuğu kimin, kaçta, hangi personelin verdiği kayıtta kalır; çocuğun velilerine bildirim gider." },
              { term: "Teslim alamaz", text: "Bir veliyi o öğrenci için Teslim alamaz diye işaretler; o veli çocuğu portalda görmez, bildirimini almaz; elle teslimde personele kırmızı uyarı çıkar." },
              { term: "Etkinlikler", text: "Gezi ya da gösteriyi sınıfa veya öğrenciye açar; veli portaldan katılıp katılmayacağını bildirir." },
            ],
          },
          {
            title: "Para",
            shot: { kind: "screen", src: L + "yonetici-ucret.webp", alt: "Sayos ayarlarında personel ücret türleri: ders saati, etüt saati, kulüp saati ve özel ders saati ücretleri. Örnek veri." },
            items: [
              { term: "Ödeme planı ve tahsilat", text: "Kayıt ücretini öğrenciye bağlı taksitlere böler; tahsilat cari bakiyesine işlenir, geciken taksit sınıf ve öğrenci kartında görünür." },
              { term: "Etkinlik ücreti", text: "Ücretli etkinlikte Borç yaz ile katılanların carisine borç işlenir." },
              { term: "Öğretmen ücreti", text: "Ders saati, etüt ya da özel ders ücretini tanımlar; öğretmenin hakedişi çalıştığı derslerden çıkar." },
            ],
          },
          {
            title: "Karne ve velilerle iletişim",
            shot: { kind: "screen", src: L + "yonetici-karne.webp", alt: "Sayos Eğitim: karneler; öğrenci, sınıf, doluluk ve Taslak, Onayda, Yayında durumları. Örnek veri." },
            items: [
              { term: "Sınav ve karne", text: "Sınav sonuçlarını ve karneleri girer, onaylar; veli yalnız yayınlananı görür." },
              { term: "Duyuru", text: "Bütün velilere ya da seçtiği sınıflara duyuru yayınlar, kimin okuduğunu görür." },
              { term: "Mesajlar", text: "Veliyle yazışma öğrenciye bağlı kalır, öğrenci kartından açılır." },
              { term: "Sınıf anıları", text: "Paylaşım onayını, indirmeyi ve saklama süresini ayarlardan belirler; okulun geneline kendisi paylaşır." },
            ],
          },
        ],
      },
      {
        key: "veli",
        name: "Veli",
        lead: "Telefonundan portala girer; çocuğunun okulda ne yaptığını, ödevini, karnesini ve borcunu tek yerde görür. Kardeşler aynı hesapta.",
        groups: [
          {
            title: "Her gün",
            shot: { kind: "phone", src: L + "veli-ana.webp", alt: "Veli portalı telefonda: iki çocuk, sıradaki ders, günün dersleri, devam, ödev, son sınav ve mesajlar. Örnek veri.", time: "08.15" },
            items: [
              { term: "Ana sayfa", text: "Çocuğunun bugünkü dersleri, devamı, ödevi, son sınavı ve okunmamış mesajı açılışta görünür." },
              { term: "Duyurular ve etkinlikler", text: "Kurumun duyurularını okur; gezi ya da gösteriye katılıp katılmayacağını portaldan bildirir." },
              { term: "Belgeler", text: "Kurumun paylaştığı belgeleri portalda görür ve indirir." },
            ],
          },
          {
            title: "Ödev, karne ve anılar",
            shot: { kind: "phone", src: L + "veli-odev.webp", alt: "Veli portalı telefonda: yapılacak ödevler; ders, açıklama ve son gün. Örnek veri.", time: "08.15" },
            items: [
              { term: "Ödev", text: "Öğretmenin verdiği ödevi, açıklamasını ve kaç gün kaldığını görür." },
              { term: "Sınav ve karne", text: "Kurum yayınladığında sınav sonucu ve karne portala düşer; bildirim gelir." },
              { term: "Anılar", text: "Sınıftan paylaşılan fotoğrafları görür; hikâyeler 24 saat durur. Paylaşıma emojiyle tepki verir, öğretmene yorum yazar; yorumu varsayılan olarak yalnız öğretmen ve okul görür." },
            ],
          },
          {
            title: "Öğretmenle iletişim ve çıkış",
            shot: { kind: "phone", src: L + "veli-mesaj-kit.webp", alt: "Veli portalı telefonda: çocuğun öğretmenleri ve öğretmenden gelen okunmamış mesaj. Örnek veri.", time: "22.20" },
            items: [
              { term: "Mesajlar", text: "Çocuğunun öğretmenlerinden birine dokunup yazar; yazışma öğrenciye bağlı kalır." },
              { term: "Geliyorum / Geldim", text: "Çıkışta yola çıktığını ve kapıya vardığını bildirir; sınıf öğretmeni ve görevli çocuğu hazırlar." },
              { term: "Teslim kişileri", text: "Dede ya da servis gibi sürekli alan kişiyi bir kez yetkili ekler, kod istenmez." },
              { term: "Başkası alacaksa", text: "O güne özel, tek kullanımlık 6 haneli kod üretir; personel kodu girer, kimlikteki adı kontrol eder." },
            ],
          },
        ],
      },
      {
        key: "personel",
        name: "Kurum personeli",
        lead: "Öğretmen kendi portalında yalnız kendi sınıflarını görür; velinin bakiyesini, ekstresini ve taksitlerini görmez. Muhasebe ve kayıt görevlisi rolünün izin verdiği kadarını görür.",
        groups: [
          {
            title: "Günün dersleri ve yoklama",
            shot: { kind: "phone", src: L + "ogretmen-ana-kit2.webp", alt: "Öğretmen portalı telefonda: şu anki ders ve Yoklama al, bugünkü dersler ve bekleyen işler. Örnek veri.", time: "10.45" },
            items: [
              { term: "Dersler", text: "Bugünkü derslerini ve haftalık programını kendi portalında görür." },
              { term: "Yoklama", text: "Dersi açar, herkes Geldi gelir; gelmeyene dokunup kaydeder." },
            ],
          },
          {
            title: "Ödev, karne ve anılar",
            shot: { kind: "phone", src: L + "ogretmen-odev.webp", alt: "Öğretmen portalı telefonda: devam eden ve günü geçen ödevler, kaç öğrencinin işaretlendiği. Örnek veri.", time: "08.20" },
            items: [
              { term: "Ödev", text: "Sınıfına ödev verir, teslim gününü belirler; kimin yaptığını işaretler." },
              { term: "Karne", text: "Kendi sınıfının karnesini doldurur, onaya gönderir." },
              { term: "Anılar", text: "Sınıftan fotoğrafı telefondan paylaşır; fotoğraf izni olmayan çocuk seçilemez." },
            ],
          },
          {
            title: "Veliler ve teslim",
            shot: { kind: "phone", src: L + "ogretmen-mesaj.webp", alt: "Öğretmen portalı telefonda: velilerle yazışmalar; öğrenci, sınıf ve konu. Örnek veri.", time: "08.20" },
            items: [
              { term: "Mesajlar", text: "Sınıfındaki öğrencilerin velileriyle yazışır; portalı olmayan veli işaretli görünür." },
              { term: "Öğrenci teslim", text: "Çıkışta bekleyen velileri listede görür; kod gerekiyorsa girer, çocuğu verince Teslim et der." },
            ],
          },
          {
            title: "Sayfam ve öteki roller",
            shot: { kind: "phone", src: L + "ogretmen-sayfam.webp", alt: "Öğretmen portalında Sayfam: alacağı tutar, ayın hakedişi ve çalıştığı günler ders ders. Örnek veri.", time: "08.20" },
            items: [
              { term: "Sayfam", text: "Ücretini, ayın hakedişini, çalıştığı günleri ve izin hakkını görür; izni buradan ister." },
              { term: "Görevlerim ve taleplerim", text: "Kendisine verilen işleri görür; talebini buradan iletir ve sonucunu izler." },
              { term: "Muhasebe", text: "Rolü izin verirse tahsilatı, taksitleri ve öğretmen hakedişini yönetir." },
              { term: "Kayıt görevlisi", text: "Rolü izin verirse adayı ön kayda alır, kesin kayda çevirir ve veliyi portala davet eder." },
            ],
          },
        ],
      },
    ],
    more: { href: "/sectors/education-and-courses", label: "Kurslar ve eğitim kurumları için Sayos" },
    cta: { title: "Kurumunuzu Sayos’a taşıyalım", body: "Öğrenci listenizi gönderin, sınıfları ve velileri birlikte açalım." },
  },
  {
    slug: "appointments",
    name: "Randevu",
    short: "Randevu boş saatten verilir; kim, ne zaman geliyor tek listede.",
    seo: {
      title: "Randevu ek hizmeti: online randevu sayfası ve hatırlatma",
      description:
        "Telefonla, yüz yüze ya da randevu sayfanızdan gelen randevuyu boş saatlerden verin. Kim, ne zaman, hangi hizmet için geliyor tek listede; hatırlatma e-postayla ya da SMS ile gider.",
    },
    title: "Randevu boş saatten verilir, kim geliyor tek listede",
    lead: "Telefonla, yüz yüze ya da firmanızın randevu sayfasından gelen randevuyu boş saatlerden verirsiniz; kim, ne zaman, hangi hizmet için geliyor tek listede durur. Saati geçen randevuyu Geldi ya da Gelmedi diye işaretlersiniz.",
    screen: {
      src: "/media/randevu/randevu.webp",
      alt: "Sayos’ta randevular gün gün: haftanın günleri ve randevu sayıları, bugünün randevuları, hafta özeti ve onay bekleyen talep. Örnek veri.",
      width: 2400,
      height: 1500,
    },
    phone: { src: "/media/randevu/randevu-sayfa-tel.webp", alt: "Kurumun randevu sayfası telefonda, kurumun renginde: hizmet, kiminle, gün kartları, öğleden sonra boş saatler ve seçilen saatle Devam. Örnek veri.", time: "09.41" },
    when: [
      "Randevuları defterde ya da telefonun takviminde tutuyorsunuz.",
      "Müşteri boş saat sormak için arıyor, siz takvime bakıp geri dönüyorsunuz.",
      "Randevusunu unutan müşteri gelmiyor, o saat boşa gidiyor.",
    ],
    has: [
      {
        term: "Boş saatler",
        text: "Hizmetin süresinden ve kimin verdiğinden hesaplanır; molalar, resmî tatiller, firma tatil günleri, onaylı izinler ve dolu randevular düşülür.",
      },
      {
        term: "Randevu sayfası",
        text: "Müşteri üç adımda alır: hizmeti seçer, gün kartlarından günü, sabah ve öğleden sonra diye ayrılmış boş saatlerden birini; sonra adını ve telefonunu yazar. Sayfa firmanızın renginde açılır; en erken ve en geç ne zamana randevu alınacağını siz belirlersiniz.",
      },
      {
        term: "Onay, iptal, taşıma",
        text: "İsterseniz sayfadan gelen randevu önce onayınıza düşer. Müşteri, seçtiğiniz süreye kadar onaydaki bağlantıdan iptal eder ya da taşır.",
      },
      { term: "Hatırlatma", text: "Randevudan 1–48 saat önce e-posta, SMS hesabınız bağlıysa SMS gider; mesajda iptal ve taşıma bağlantısı olur." },
      {
        term: "Cari ve takvim",
        text: "Telefon kayıtlı bir cariye aitse randevu ona bağlanır, değilse kişi aday cari olur. Randevu takvimde de görünür; taşıyınca ya da iptal edince takvim güncellenir.",
      },
      {
        term: "Durumlar",
        text: "Onay bekliyor, Planlandı, Geldi, Gelmedi, İptal. Seçtiğiniz randevuları toplu Geldi, Gelmedi, Onayla, Reddet ya da İptal et yaparsınız.",
      },
    ],
    open: [
      request,
      "Ayarlar › Randevu ayarları’ndan hizmetlerinizi (süre, fiyat, kimin verdiği) ve çalışma saatlerinizi girin.",
      "Müşteriler kendisi randevu alsın’ı açın; oluşan sayfa adresini sitenize, Instagram’a ya da WhatsApp’a koyun.",
    ],
    faq: [
      {
        q: "Telefonla gelen randevu müşterinin kaydına bağlanır mı?",
        a: "Evet. Telefon kayıtlı bir cariye aitse randevu ona bağlanır; değilse kişi aday cari olarak eklenir. Cari sayfasındaki Randevular bölümü son randevuları gösterir.",
      },
      {
        q: "Sayfadan gelen randevuyu önce ben onaylayabilir miyim?",
        a: "Evet. “Sayfadan gelen randevuyu önce onaylayalım” açıksa randevu Onay bekliyor olarak düşer; yönetebilenlere bildirim gider, Benden bekleyenler’de görünür. Onaylayınca Planlandı olur, reddedince saat başkasına açılır.",
      },
      {
        q: "Müşteri randevusunu kendisi iptal edebilir mi?",
        a: "“Müşteri iptal ya da taşıyabilir” açıksa, seçtiğiniz süreye kadar onaydaki bağlantıdan iptal eder ya da taşır. Süre geçince sayfa firmanızı aramasını söyler.",
      },
      {
        q: "Çalışanların saatleri farklıysa?",
        a: "Firmanın haftalık saatlerini girersiniz; iki aralık arası mola sayılır. Yarı zamanlı ya da farklı saatte çalışana kişiye özel hafta, tek bir güne de kapalı ya da farklı saat tanımlarsınız.",
      },
      {
        q: "Mola ya da saat dışına randevu verilebilir mi?",
        a: "Yalnız randevu ayarlarını yönetebilenler onay vererek yazar. İzinli ya da tatil gününe ve dolu saate randevu verilmez.",
      },
      {
        q: "Eğitim kurumuyuz; Randevu ayrıca mı alınır?",
        a: "Hayır. Eğitim kullanan kurumlarda Randevu dahildir: veli görüşmeleri ve aday veliyle tanışmalar randevu sayfanızdan alınır.",
      },
      {
        q: "Hizmet fiyatını herkes görür mü?",
        a: "Hayır. Hizmet fiyatı yalnız tahsilat planlarını ya da hareketleri görebilenlere görünür.",
      },
    ],
    cta: { title: "Randevu sayfanızı birlikte kuralım", body: "Hangi hizmeti kimin verdiğini yazın, saatlerinizi birlikte girelim." },
  },
];

export const addonBySlug = (slug: string) => addons.find((a) => a.slug === slug);
