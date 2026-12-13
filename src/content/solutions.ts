/**
 * The three solutions Sayos is sold as, and the add-ons on top. Wording follows the campaign
 * deck (promo-video/out/13-sunum-pdf). Only what the app does today: no cash/bank accounts,
 * e-invoice, bulk marketing SMS, pipeline, online payment or third-party integrations.
 */
export type Point = { term: string; text: string };

export type Solution = {
  slug: "office-management" | "crm" | "finance";
  no: string;
  kicker: string;
  name: string;
  /** Second line under the name, as the app shows it. */
  subtitle?: string;
  /** One line for cards and menus. */
  summary: string;
  title: string;
  lead: string;
  /** Lead of the first section on the solution page; the hero already shows `lead`. */
  firstLead: string;
  /** Label of the in-page jump to the second section. */
  moreJump: string;
  points: Point[];
  /** Search-facing page title and h1 for /solutions/[slug]. */
  seo: { title: string; h1: string; description: string };
  more: { title: string; lead: string; points: Point[] };
  features: string[];
  faq: { q: string; a: string }[];
};

export const solutions: Solution[] = [
  {
    slug: "office-management",
    no: "01",
    kicker: "Ekip ve işleyiş",
    name: "Ofis yönetimi",
    summary: "Ekip, görev, izin, onay, takvim, belgeler ve talepler.",
    title: "Ekibiniz bugün ne yaptı?",
    lead: "Kimseyi aramadan görün: kim kaç iş bitirdi, nerede gecikme var, hangi onay kimde bekliyor.",
    firstLead:
      "Talepler sayfası hangi onayın kimde beklediğini, Görev özeti raporu kişi kişi biten ve geciken işi, Onay süreleri raporu talebin kaç gündür beklediğini gösterir.",
    moreJump: "Ekip tarafı",
    points: [
      { term: "Görev özeti", text: "kişi bazında biten, geciken ve açık işler tek raporda." },
      { term: "Onay süreleri", text: "hangi onay ne kadar sürdü, kimde takıldı." },
      { term: "Ana Sayfa › Ekip bugün", text: "kim izinde, ne zaman dönüyor." },
    ],
    seo: {
      title: "Ofis yönetim programı: görev, izin ve onay takibi",
      h1: "Ofis yönetim programı: görev, izin ve onaylar tek yerde",
      description:
        "Görevleri kişiye ya da takıma verin, izin ve avans taleplerini telefondan alın, onayları tek listeden verin; Görev özeti raporu ekibin durumunu gösterir.",
    },
    more: {
      title: "Bütün ekip içeride",
      lead: "Sayos yalnız yöneticinin değil, bütün ekibin aracı. Herkes kendi işini kendi ekranından yürütür.",
      points: [
        { term: "İzin", text: "personel telefondan ister, yönetici tek dokunuşla onaylar." },
        { term: "Puantaj", text: "her gün giriş-çıkış saati ve yevmiyesiyle; ayın hakediş toplamı personelin kartında." },
        { term: "E-posta → görev", text: "gelen e-posta göreve dönüşür. Sorumlusu, projesi ve bitiş tarihiyle." },
        { term: "Talepler ve duyurular", text: "masraf talebi, onay akışı ve ekip duyurusu tek yerde." },
      ],
    },
    features: ["tasks", "staff-and-leave", "requests-and-approvals", "projects", "documents-and-contracts"],
    faq: [
      {
        q: "Çalışanlarım Sayos’u kullanmak için ayrı bir uygulama indirmeli mi?",
        a: "Hayır. Sayos tarayıcıda çalışır. Çalışan telefonundan açıp ana ekrana ekler, izin talebini oradan gönderir.",
      },
      {
        q: "Bir görevi kişiye değil takıma verebilir miyim?",
        a: "Evet. Sorumluyu boş bırakıp görevi takıma verirsiniz. İş takımın listesine düşer, uygun olan Üstlen ile alır ve ekip görür.",
      },
      {
        q: "Onay kimde bekliyor, nasıl görürüm?",
        a: "Talepler sayfasındaki Onayımı bekleyenler sekmesinde. Onay süreleri raporu da hangi talebin ne kadar beklediğini gösterir.",
      },
      {
        q: "Hangi talepleri yönetebilirim?",
        a: "İzin, avans, masraf ve satın alma talepleri hazır gelir. Kendi formunuzu ve onaylayıcılarını da tanımlayabilirsiniz.",
      },
    ],
  },
  {
    slug: "crm",
    no: "02",
    kicker: "Müşteri ve görüşme",
    name: "CRM",
    subtitle: "Müşteri ilişkileri",
    summary: "Müşteri kartı, görüşme kaydı ve takip günleri.",
    title: "Her görüşme kayıtta",
    lead: "Müşteriyle ne konuşuldu, sırada ne var? Ekipten kim bakarsa baksın aynı bilgiyi görür.",
    firstLead:
      "Görüşmeyi kişisi ve notuyla müşteri kartına yazın, takip gününü seçin. Gün gelince görüşme Ana Sayfa’daki Son görüşmeler listesinde önünüze çıkar.",
    moreJump: "Müşteri kartı",
    points: [
      { term: "Görüşme kaydı", text: "müşteri kartında, kişisi ve notuyla." },
      { term: "Takip günü", text: "takip günü gelen görüşmeler listede önünüze çıkar." },
      { term: "Ana Sayfa › Son görüşmeler", text: "kimle en son ne konuşuldu, tek listede." },
    ],
    seo: {
      title: "CRM programı: müşteri görüşme ve takip",
      h1: "CRM programı: her müşteri görüşmesi kayıtta, takip günü unutulmaz",
      description:
        "Müşteri görüşmelerini kişisi ve notuyla kaydedin, takip günü yazın; günü gelen görüşme önünüze çıksın. Müşteri kartı, kişiler ve görüşme geçmişi tek yerde.",
    },
    more: {
      title: "Müşteri bilgisi bir kişinin aklında kalmaz",
      lead: "Görüşmeyi kim yaptıysa müşteri kartına yazar. Ertesi gün telefonu başka biri açsa da konu kaldığı yerden devam eder.",
      points: [
        { term: "Müşteri kartı", text: "iletişim bilgileri, kişiler, notlar ve görüşme geçmişi aynı yerde." },
        { term: "Satış fırsatları", text: "aşama aşama pano; kazanılan aday tek adımda cari olur, web formundan gelen başvuru fırsata düşer." },
        { term: "Teklif", text: "kendi antetinizle hazırlayın, müşteri linkten açıp kabul etsin. Ücretli paketlerde dahil." },
        { term: "E-posta", text: "müşterinin e-postaları kartında görünür. Ek hizmet." },
      ],
    },
    features: ["accounts", "email"],
    faq: [
      {
        q: "Sayos’un CRM’i satış hunisi (pipeline) içeriyor mu?",
        a: "Evet. Satış fırsatları panosunda her aşama bir sütundur; kartı sürükleyerek ilerletir, kazanınca ya da kaybedince kapatırsınız. Web formundan gelen başvuru panoya yeni fırsat olarak düşer; huni, kazanma oranı, kayıp nedenleri ve aylık tahmin raporları hazırdır.",
      },
      {
        q: "Takip günü gelen müşteriyi nasıl görürüm?",
        a: "Görüşmeye takip günü yazarsınız. O gün geldiğinde görüşme Son görüşmeler listesinde önünüze çıkar.",
      },
      {
        q: "Teklif hazırlayabilir miyim?",
        a: "Evet. Teklif ücretli paketlerin hepsinde dahildir; firmanızda kapalı gelir, Ayarlar › Modüller’den açarsınız. Kendi antetinizle teklif hazırlarsınız, müşteri linkten açıp kabul eder, kabul edilen teklif satışa dönüşür.",
      },
    ],
  },
  {
    slug: "finance",
    no: "03",
    kicker: "Cari ve tahsilat",
    name: "Finans ve cari",
    summary: "Cari hesaplar, tahsilat ve ödemeler, taksit planları, alacak raporları.",
    title: "Kim kime borçlu, tek bakışta",
    lead: "Cari hesaplarınız, tahsilat ve ödemeleriniz, vadeleriniz tek yerde.",
    firstLead:
      "Cari listesinde her müşterinin ve tedarikçinin bakiyesi yazar. Karta girince hareketleri ve ekstreyi görürsünüz; ekstreyi linkle paylaşırsınız.",
    moreJump: "Vadeler",
    points: [
      { term: "Cari", text: "bakiye ve hesap ekstresi her müşteri ve tedarikçide." },
      { term: "Tahsilat", text: "anında kayıtta, bakiyeye hemen yansır." },
      { term: "Taksit", text: "ödeme planıyla vadeler takipte." },
      { term: "Kasa ve banka", text: "paranın hangi kasada, hangi hesapta durduğu; Ayarlar › Modüller’den açılır." },
      { term: "Teklif", text: "kabul edilen teklif satışa, istenirse taksit planına döner." },
      { term: "Ana Sayfa", text: "para kartları ve vadesi geçenler." },
    ],
    seo: {
      title: "Cari hesap takip programı: tahsilat ve taksit takibi",
      h1: "Cari hesap takip programı: kim kime borçlu, tek bakışta",
      description:
        "Müşteri ve tedarikçi carilerini, tahsilat ve ödemeleri, taksitli planları takip edin; ekstreyi paylaşın, ay sonunda mali müşavire tek dosya gönderin.",
    },
    more: {
      title: "Vade gelmeden önünüzde",
      lead: "Taksitli anlaşmayı bir kez kurarsınız, taksitler tek seferde oluşur. Vadesi gelen ödeme Ana Sayfa’ya düşer.",
      points: [
        { term: "Tahsilat ve ödeme planları", text: "taksit, kira, aidat ve abonelik vadesinde hatırlatılır." },
        { term: "Yenileme takibi", text: "sözleşmeli ödemelerde yenileme ve iptal günü önceden haber verilir." },
        { term: "Ekstre", text: "WhatsApp, e-posta, link, PDF ya da Excel olarak paylaşılır." },
        { term: "Mali müşavir paketi", text: "ayın hareketleri ve ekstreler tek dosyada." },
      ],
    },
    features: ["accounts", "payment-plans", "reports"],
    faq: [
      {
        q: "Sayos fatura keser mi, bankama bağlanır mı?",
        a: "Hayır. Sayos’ta finans, cari bakiye takibidir: kimden alacaklı, kime borçlu olduğunuz. Fatura ve e-Fatura kesmez, bankanıza bağlanıp ekstre çekmez. Kasa, banka hesabı ve kredi kartı bakiyelerini ücretli paketlerdeki Kasa ve banka bölümünde tutarsınız; bölüm kapalı gelir, Ayarlar › Modüller’den açarsınız.",
      },
      {
        q: "Muhasebe programımı bırakmam gerekir mi?",
        a: "Hayır. Sayos fatura kesmez ve resmî kayıt tutmaz. Faturanız ve beyannameniz muhasebe programınızda ya da müşavirinizde kalır. Sayos cari, tahsilat, ekip ve müşteri takibini yönetir. Ay sonunda hareketlerinizi Mali müşavir paketi’yle tek dosyada müşavirinize verirsiniz.",
      },
      {
        q: "Eski carilerimi ve açılış bakiyelerimi aktarabilir miyim?",
        a: "Evet. Müşteri, tedarikçi ve açılış bakiyelerini Excel şablonuyla içe aktarırsınız. Yüklemeden önce önizleme ve hata kontrolü yapılır.",
      },
    ],
  },
];

export const solutionBySlug = (slug: string) => solutions.find((s) => s.slug === slug);

/** `plan` says which packages carry it, in one line, with no price (prices live only on /pricing). */
/** `soon`: built but not on sale yet; lists that say "added when you need it" leave it out or mark it. */
export type Extra = { name: string; body: string; plan: string; href?: string; soon?: boolean };

export const extras: Extra[] = [
  {
    name: "E-posta",
    body: "Kurumsal e-posta adresinizi bağlayın. Her e-posta kendi carisiyle eşleşir, yeni firma tek tıkla cari olur.",
    plan: "Ücretli her pakete ek hizmet olarak eklenir.",
    href: "/solutions/email",
  },
  {
    name: "Stok",
    body: "Ürünler ve depolar tek listede. Kritik seviyeye ineni Sayos işaretler, satışta seçilen ürün stoktan düşer.",
    plan: "Ekip, Büyüyen ve Kurumsal’da dahil; Başlangıç’ta ek hizmet.",
    href: "/solutions/inventory",
  },
  {
    name: "Sayos AI",
    body: "Sorun, Sayos kendi verinizden yanıtlasın. Görev ve kayıt taslağı hazırlar, siz onaylamadan hiçbir şey kaydedilmez.",
    plan: "Her firmada ayda 100 soru ücretsiz; daha fazlası ek hizmetle.",
    href: "/solutions/sayos-ai",
  },
  {
    name: "Filo",
    body: "Araçlar, seferler ve araç bazında gelir gider takibi.",
    plan: "Ücretli her pakete ek hizmet olarak eklenir.",
    href: "/solutions/fleet",
  },
  {
    name: "Müşteri portalı",
    body: "Müşteriniz e-postasına gelen kodla girer; hesap ekstresini, taksitlerini, belgelerini, tekliflerini ve duyurularınızı görür. Neyi göreceğini siz seçersiniz.",
    plan: "Ücretli her pakete ek hizmet olarak eklenir.",
    href: "/solutions/customer-portal",
  },
  {
    name: "Randevu",
    body: "Telefonla, yüz yüze ya da randevu sayfanızdan gelen randevu boş saatlerden verilir; kim, ne zaman, hangi hizmet için geliyor tek listede. Hatırlatma e-postayla ya da SMS ile gider.",
    plan: "Ek hizmettir; Ayarlar › Modüller’den talep edilir.",
    href: "/solutions/appointments",
  },
  {
    name: "Eğitim",
    body: "Kurslar ve eğitim kurumları için: öğrenci ve sınıflar, ders programı, telefondan yoklama, sınav, ödev ve karne. Veli portaldan çocuğunun programını, notlarını ve taksitlerini görür.",
    plan: "Ücretli her pakete ek hizmet olarak eklenir.",
    href: "/solutions/education",
  },
];

/** Work we do for the customer, quoted per job. */
export const services: Omit<Extra, "plan">[] = [
  {
    name: "Kurulum ve veri aktarımı",
    body: "Carilerinizi, personelinizi ve açılış bakiyelerinizi Excel’den ya da eski programınızdan biz aktarırız.",
  },
  {
    name: "Kurumsal e-posta",
    body: "ad@firmaniz.com.tr adresleri, kurulumu ve Sayos’a bağlanması dahil.",
  },
  {
    name: "Web sitesi",
    body: "Firmanıza özel, telefonda da düzgün görünen tanıtım ya da e-ticaret sitesi. Kurulumu ve bakımı biz yaparız.",
  },
];

/** What Sayos does not do. Shown as is, so nobody buys it for the wrong job. */
export const notIncluded = [
  "Fatura, e-Fatura ve resmî muhasebe kaydı",
  "Banka bağlantısı (otomatik ekstre çekme)",
  "Reklam amaçlı toplu SMS (bilgilendirme SMS’leri kendi hesabınızdan gider)",
  "Online ödeme ve kartla satın alma",
  "Başka programlarla entegrasyon",
];

/**
 * Facts we can stand behind. Nothing here is a certificate or a legal claim. H13: no "servers in Türkiye" line
 * until the hosting company's details are confirmed.
 */
export const trust = [
  { term: "Rol ve yetki", text: "Kim neyi görür, neyi değiştirir, neyi onaylar, modül modül siz belirlersiniz." },
  { term: "Silinenler", text: "Silinen kayıt 30 gün Silinenler sayfasında bekler, Geri yükle ile döner." },
  { term: "Destek erişimi", text: "Destek ekibi hesabınıza yalnız siz izin verirseniz girer, giriş kayıt altına alınır." },
  { term: "Günlük yedek", text: "Veriler her gün yedeklenir." },
  {
    term: "İki adımlı doğrulama",
    text: "İsteyen kullanıcı girişte şifresine ek olarak telefonundaki doğrulama uygulamasından bir kod girer.",
  },
  {
    term: "Oturumlar",
    text: "Hesabınızın açık olduğu cihazları görür, tanımadığınız cihazdan tek tıkla çıkış yaparsınız.",
  },
];

/** H13 §2 — one sentence under the trust facts (moved from the home with them, 2026-11-11). */
export const homeTrustLine =
  "Her firmanın verisi ayrı tutulur ve bu her sürümde testle denetlenir. Verinizin tamamını istediğiniz an dışarı alırsınız.";

/** Questions an office asks every day: scattered tools against Sayos (moved from the home to /features). */
export const vsScattered: readonly (readonly [string, string, string])[] = [
  ["İş kimde, ne durumda?", "Mesaj grubunda soruluyor.", "Görev sorumlusu ve durumuyla herkesin önünde."],
  ["Bu hafta kim izinli?", "İzin kâğıdı ya da mesaj.", "İzin telefondan istenir, onaylanınca takvime işlenir."],
  ["Müşteriyle en son ne konuşuldu?", "Görüşen kişinin aklında.", "Görüşme müşteri kartında, takip günüyle."],
  [
    "Kim kime ne kadar borçlu?",
    "Ayrı tablolarda, elle toplanıyor.",
    "Cari bakiye her tahsilatta kendiliğinden güncellenir.",
  ],
  ["Taksit ne zaman?", "Takvime not düşülüyor, unutulursa geçiyor.", "Ödeme planı vadesinde hatırlatır."],
  ["Ay sonunda ne gönderilecek?", "Dosyalar tek tek toplanıyor.", "Mali müşavir paketi tek dosya olarak hazırlanır."],
];

/** H13 §4 — what Sayos does and does not do, beside accounting programs in general (no product named). */
export const vsAccounting: readonly (readonly [string, string, string])[] = [
  ["Cari, tahsilat, taksit, vade", "Var", "Var"],
  ["Görev, izin, onay akışı", "Var", "Ürüne göre"],
  ["Müşteri görüşmesi ve takip günü", "Var", "Ürüne göre"],
  [
    "Müşteriye vade hatırlatması",
    "Var: e-posta kendiliğinden gider, WhatsApp mesajı gönderilmeye hazır olur",
    "Ürüne göre",
  ],
  ["Telefonda uygulama gibi kullanım", "Var (ana ekrana eklenir, bildirim gelir)", "Ürüne göre"],
  ["Kasa, banka ve kredi kartı bakiyesi", "Var (ücretli paketlerde): hesaplar elle açılır, banka ekstresi dosya olarak yüklenip işlenir", "Var"],
  ["Bankaya canlı bağlantı", "Yok", "Ürüne göre"],
  ["Fatura, e-Fatura, e-Arşiv", "Yok. Faturanız muhasebe programınızda ya da müşavirinizde kalır", "Var"],
  ["Resmî muhasebe kaydı", "Yok. Ayın hareketleri müşavirinize tek pakette gider", "Ürüne göre"],
  ["Kontör (e-Fatura / SMS kredisi)", "Satmayız: SMS’ler bağladığınız kendi SMS hesabınızdan gider", "Var"],
];

/** H13 §5 — four promises (maestro 2026-11-10: the unverified "know what you pay" promise is out). */
export const promises: Point[] = [
  {
    term: "Kartınızdan habersiz para çekilmez.",
    text: "Sayos’ta otomatik ödeme yoktur. Paketiniz biterse ücretsiz pakete geçersiniz, verileriniz yerinde kalır.",
  },
  {
    term: "Kontör satmayız.",
    text: "Sayos AI’ın aylık soru sınırı vardır; sınır dolunca durur, faturanıza bir şey eklenmez.",
  },
  {
    term: "Destek talebiniz kaybolmaz.",
    text: "Talebinizi uygulamanın içinden açarsınız; numaralıdır ve takip edilir.",
  },
  {
    term: "Verinizin tamamını istediğiniz an dışarı alırsınız.",
    text: "Ücretsiz pakete geçseniz de verileriniz durur. Hesabınızın silinmesini isteyip bize yazarsanız ya da 6 ay hiç kullanmazsanız, önceden haber vererek sileriz.",
  },
];
