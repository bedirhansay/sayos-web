/**
 * Feature pages. Every claim here is checked against the app (tutorial
 * recordings in promo-video/out/07-ogrenim and the plan seed). Do not add a
 * capability the product does not ship.
 */
import type { FeaturePart } from "@/components/FeatureParts";

export type Feature = {
  slug: string;
  /** Short name used in menus and lists. */
  name: string;
  /** One line under the name in lists. */
  summary: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  lead: string;
  /** Media under /public. */
  screen: { src: string; alt: string; phone?: boolean };
  /** Slugs in src/content/generated/tutorials.json. */
  tutorials: string[];
  points: { title: string; body: string }[];
  faq: { q: string; a: string }[];
  /** A second real screen, shown under "neler var" (features without parts). */
  second?: { src: string; alt: string };
  /** A feature told in tabbed parts, each with its own real screen; replaces the single screen and the points grid. */
  parts?: FeaturePart[];
};

export const features: Feature[] = [
  {
    slug: "accounts",
    name: "Cari ve bakiye takibi",
    summary: "Kim kime ne kadar borçlu, tek bakışta.",
    metaTitle: "Cari hesap takip programı",
    metaDescription:
      "Müşteri ve tedarikçi carilerinizi Sayos’ta tutun: satış, tahsilat, alış ve ödeme kaydı, yürüyen bakiye, WhatsApp ve e-postayla ekstre paylaşımı.",
    title: "Kim, kime, ne kadar borçlu? Her an belli",
    lead:
      "Müşteri ve tedarikçi kartlarında bakiye ve tüm hareketler bir arada durur. Satışı, tahsilatı, alışı ve ödemeyi kaydedin. Bakiye anında güncellenir, ekstreyi paylaşın.",
    screen: { src: "/screens/cari.webp", alt: "Sayos’ta bir müşterinin cari kartı: bakiye, hareketler ve yürüyen bakiye" },
    tutorials: ["accounts", "payment-plans-and-due-dates"],
    parts: [
      {
        key: "liste",
        tab: "Cari listesi",
        title: "Her müşterinin bakiyesi tek listede",
        body: "Müşteri ve tedarikçi kartlarında bakiye ve tüm hareketler bir arada durur. Eski borçları açılış bakiyesi olarak girer ya da Excel’den aktarırsınız.",
        points: [
          "Satış, tahsilat, alış ve ödeme kaydı; bakiye anında güncellenir.",
          "Önceden kalan borç açılış bakiyesi olarak girilir.",
          "Müşteri, tedarikçi ve bakiyeler hazır şablonla Excel’den alınır.",
        ],
        screen: { src: "/media/ozellikler/cari-liste.webp", alt: "Sayos’ta cari listesi: müşteriler ve bakiyeleri. Örnek veri.", width: 2400, height: 906 },
      },
      {
        key: "ekstre",
        tab: "Ekstre",
        title: "Ekstre linkle gider, müşteri giriş yapmadan görür",
        body: "Cari kartında Ekstre gönder ile WhatsApp, e-posta ya da link seçersiniz. Müşteri dönem hareketlerini ve yürüyen bakiyeyi giriş yapmadan görür.",
        points: [
          "WhatsApp, e-posta, link, PDF ya da Excel olarak paylaşılır.",
          "Her hareket yürüyen bakiyesiyle görünür.",
          "Linki istediğiniz an kapatırsınız.",
        ],
        screen: { src: "/media/ozellikler/cari-ekstre.webp", alt: "Müşterinin linkten açtığı hesap ekstresi: hareketler ve yürüyen bakiye. Örnek veri.", width: 2400, height: 1520 },
      },
      {
        key: "tahsilat",
        tab: "Tahsilat",
        title: "Gelen parayı kartın üstünden girin",
        body: "Cari kartındaki Tahsilat al ile gelen parayı kaydedersiniz; bakiye, sonraki vade ve son tahsilat aynı anda güncellenir.",
        points: [
          "Yaptığınız iş satış, gelen para tahsilat olarak girilir.",
          "Tahsilatı açık vadelere ve taksitlere işaretleyerek dağıtırsınız.",
          "Vadesi geçen tahsilat ana sayfanıza düşer.",
        ],
        screen: { src: "/media/ozellikler/cari-tahsilat.webp", alt: "Sayos’ta cari kartından tahsilat girişi: tutar, tarih ve açık taksitler. Örnek veri.", width: 2400, height: 1520 },
      },
    ],
    points: [
      {
        title: "Satış, tahsilat, alış, ödeme",
        body: "Yaptığınız işi satış olarak, gelen parayı tahsilat olarak girin. Tedarikçi faturası alış, ödediğiniz tutar ödeme olur. KDV oranını seçebilirsiniz.",
      },
      {
        title: "Yürüyen bakiyeli hareketler",
        body: "Her hareket listede yürüyen bakiyesiyle görünür. Bir kaydın bakiyeyi nasıl değiştirdiği açıkça okunur.",
      },
      {
        title: "Ekstreyi WhatsApp’tan gönderin",
        body: "Ekstreyi WhatsApp, e-posta, link, PDF ya da Excel olarak paylaşın. Müşteri linkten ekstresini giriş yapmadan görür. Linki istediğiniz an kapatırsınız.",
      },
      {
        title: "Açılış bakiyesi ve Excel’den aktarım",
        body: "Önceden kalan borcu açılış bakiyesi olarak girin ya da müşteri, tedarikçi ve bakiyeleri hazır şablonla Excel’den içeri alın.",
      },
      {
        title: "Görüşmeler ve notlar",
        body: "Müşteriyle yapılan görüşmeyi konu ve özetiyle kaydedin. Kim, ne zaman konuştu tüm ekip görür.",
      },
    ],
    faq: [
      {
        q: "Sayos bir muhasebe programı mı?",
        a: "Hayır. Sayos alacak ve borçlarınızı cari bakiye olarak takip eder. Fatura kesmez ve bankanıza bağlanmaz. Resmî muhasebe için mali müşavirinize ayın kayıtlarını tek dosyada hazırlayan Mali müşavir paketi’ni kullanabilirsiniz.",
      },
      {
        q: "Müşterim ekstresini nasıl görür?",
        a: "Cari kartında Ekstre gönder’e tıklayıp WhatsApp, e-posta ya da link seçersiniz. Müşteri linki açınca dönem hareketlerini ve yürüyen bakiyeyi giriş yapmadan görür.",
      },
      {
        q: "Eski kayıtlarımı taşıyabilir miyim?",
        a: "Evet. Ayarlar’daki Veri aktarımı ile müşteri, tedarikçi, personel, açılış bakiyesi ve hareketleri Excel şablonundan alırsınız. Yüklemeden önce önizleme ve hata kontrolü yapılır.",
      },
    ],
  },
  {
    slug: "payment-plans",
    name: "Tahsilat ve ödeme planları",
    summary: "Taksit, kira ve aidat vadesinde hatırlatılır.",
    metaTitle: "Vade ve taksit takibi, ödeme planı",
    metaDescription:
      "Taksitli tahsilat planları, düzenli ödemeler ve vade hatırlatmaları. Vadesi gelen ve geciken ödemeleri Sayos’ta tek listede görün.",
    title: "Vadeler kâğıtta değil, önünüzde",
    lead:
      "Taksitli anlaşmaları tek seferde kurun, kira ve abonelik gibi düzenli ödemeleri tanımlayın. Vadeler takvime ve Ana Sayfa’ya düşer. Zamanı gelince hatırlatılırsınız.",
    screen: { src: "/screens/home.webp", alt: "Sayos tahsilat planı: üç taksit, tahsil edilen ve kalan tutar" },
    second: { src: "/media/cozumler/finans-planlar.webp", alt: "Tahsilat planları listesi: sıradaki taksit, tahsil edilen ve kalan. Örnek veri." },
    tutorials: ["payment-plans-and-due-dates", "expenses-and-categories"],
    points: [
      {
        title: "Taksitli tahsilat planı",
        body: "Aylık tutarı, ayın kaçında alınacağını ve başlangıç–bitiş ayını seçin. Taksitler tek seferde oluşur.",
      },
      {
        title: "Vadesi gelenler listesi",
        body: "Geciken ve yaklaşan taksitler bir arada. Ödeme geldiğinde Tahsilatı işle ile taksit cariye tahsilat olarak yazılır.",
      },
      {
        title: "Düzenli ödemeler",
        body: "Kira, aidat ve abonelikleri sıklığı ve masraf kategorisiyle tanımlayın. Her vadede hatırlatılırsınız.",
      },
      {
        title: "Masraflar ve kategoriler",
        body: "Giderleri kategoriyle kaydedin. Masraf dağılımı paranın nereye gittiğini gösterir.",
      },
    ],
    faq: [
      {
        q: "Hatırlatmalar ne zaman gelir?",
        a: "Otomasyonlar ayarından vadeden 1, 3 ya da 7 gün önce hatırlatılmayı seçersiniz. Görev ve sözleşme bitiş tarihleri de hatırlatılır.",
      },
      {
        q: "Taksit ödendiğinde ne olur?",
        a: "Vadesi gelenler listesinde Tahsilatı işle’ye tıklarsınız. Taksit ilgili cariye tahsilat olarak işlenir ve bakiye düşer.",
      },
    ],
  },
  {
    slug: "tasks",
    name: "Görevler, takımlar ve takvim",
    summary: "İş kimde, ne durumda. Ekip aynı panoda.",
    metaTitle: "Görev ve ekip takip programı",
    metaDescription:
      "Görev panosu, takımlara iş verme, takvim, toplantı ve duyurular. Sayos ile ofisinizin işini ve ekibini tek panodan yönetin.",
    title: "Ekibin işi tek panoda",
    lead:
      "Görevleri kişiye ya da takıma verin, panoda Yapılacak’tan Tamamlandı’ya ilerletin. Toplantılar, vadeler, izinler ve teslimler aynı takvimde buluşur.",
    screen: { src: "/screens/claim.webp", alt: "Sayos’ta görev detayı: durum, sorumlu, takım ve proje" },
    second: { src: "/media/home/s2-gorev.webp", alt: "Görevler panosu: yapılacak, devam eden ve biten işler. Örnek veri." },
    tutorials: ["tasks-teams-and-calendar", "projects"],
    points: [
      {
        title: "Görev panosu",
        body: "Yapılacak, Devam ediyor, Tamamlandı. Önceliği, projeyi, bitiş tarihini ve sorumluyu seçin. Takip edenler de eklenebilir.",
      },
      {
        title: "Takıma iş verin",
        body: "Sorumluyu boş bırakıp görevi takıma verin. İş takımın havuzuna düşer, uygun olan Üstlen ile alır ve ekip görür.",
      },
      {
        title: "Takımlar",
        body: "Satış, Muhasebe, Proje Ekibi… Her takımın açık görevleri, yaklaşan teslimleri, üyeleri ve lideri bir sayfada.",
      },
      {
        title: "Takvim ve toplantılar",
        body: "Toplantıyı müşteriye ve projeye bağlayarak planlayın. Katılımcılara bildirim gider.",
      },
      {
        title: "Duyurular",
        body: "Tüm firmaya ya da seçili kişi ve takımlara duyuru yayınlayın. Duyuru Ana Sayfa’da görünür.",
      },
    ],
    faq: [
      {
        q: "Bir e-postayı göreve çevirebilir miyim?",
        a: "Evet. E-postayı açıp Göreve çevir’e tıklarsınız. Başlık e-postadan gelir, ekleri kopyalamak isteğe bağlıdır. E-posta ile görev birbirine bağlı kalır.",
      },
    ],
  },
  {
    slug: "projects",
    name: "Projeler",
    summary: "Her işin ilerlemesi, bütçesi ve geçmişi.",
    metaTitle: "Proje takip programı",
    metaDescription:
      "Müşteriye bağlı projeler, ilerleme ve proje sağlığı, görevler, toplantılar, dosyalar ve geçmiş. Sayos ile projelerinizi tek yerde izleyin.",
    title: "Her projenin ilerlemesi en üstte",
    lead:
      "Projeyi müşteriye, sorumluya ve ekibe bağlayın. Teslim tarihi ve bütçesini girin. Proje sayfasında ilerleme, görevler, toplantılar, dosyalar ve geçmiş ayrı sekmelerde durur.",
    screen: { src: "/screens/project.webp", alt: "Sayos proje detayı: ilerleme, bütçe, ekip ve görevler" },
    tutorials: ["projects", "tasks-teams-and-calendar"],
    points: [
      {
        title: "Proje sağlığı",
        body: "Tamamlanma oranı, geciken görevler ve teslime kalan gün proje sayfasının en üstünde.",
      },
      {
        title: "Müşteriyle bağlı",
        body: "Proje, müşterinin cari kartında da görünür. Müşteriyle ilgili her şey aynı yerde birleşir.",
      },
      {
        title: "Geçmiş",
        body: "Projede kim, ne zaman, ne yaptı. Tüm değişiklikler kayıt altında.",
      },
    ],
    faq: [
      {
        q: "Projeye bütçe girebilir miyim?",
        a: "Evet. Proje oluştururken teslim tarihi ve bütçeyi girersiniz. Proje sayfasında görünür.",
      },
    ],
  },
  {
    slug: "email",
    name: "E-posta",
    summary: "Firmanın gelen kutusu, carisiyle birlikte.",
    metaTitle: "Ofis için ortak e-posta kutusu",
    metaDescription:
      "Mevcut e-posta hesabınızı Sayos’a bağlayın: gelen kutusu, gönderenin cari kaydı, tek tıkla e-postadan görev. IMAP/SMTP destekleyen sağlayıcılarla çalışır.",
    title: "Gelen kutunuz da burada",
    lead:
      "Firmanızın e-postası Sayos’un içinde. Kişiler, faturalar ve bültenler otomatik ayrılır. Gönderenin cari kaydı ve ekler yanında görünür. İş isteyen e-postayı göreve çevirin.",
    screen: { src: "/screens/mail.webp", alt: "Sayos e-posta: kendi e-posta kutunuzu bağlama ekranı" },
    tutorials: ["email"],
    points: [
      {
        title: "Otomatik sekmeler",
        body: "Kişiler, Faturalar ve Bültenler ayrı sekmelerde. Önemli yazışmalar kalabalıkta kaybolmaz.",
      },
      {
        title: "Cari ile bağlı",
        body: "E-postayı açınca gönderenin cari kaydı ve ekleri yanında durur.",
      },
      {
        title: "E-postadan göreve",
        body: "Göreve çevir ile başlık e-postadan gelir. Sorumlu, proje, takım ve tarih verin. E-posta ile görev bağlı kalır.",
      },
    ],
    faq: [
      {
        q: "Hangi e-posta hesaplarıyla çalışır?",
        a: "IMAP ve SMTP destekleyen hesaplarla: hosting firmanızın kurumsal e-postası, Zoho, Yandex, Gmail ve iCloud (uygulama şifresiyle). Sayos kendi e-posta sunucusunu işletmez, hesabınız sağlayıcınızda kalır.",
      },
      {
        q: "Sayos benim yerime e-posta gönderir mi?",
        a: "Hayır. E-postayı siz yazar ve gönderirsiniz. Sayos AI yalnızca taslak hazırlar. Göndermek her zaman sizin elinizde.",
      },
    ],
  },
  {
    slug: "staff-and-leave",
    name: "Personel, izin ve puantaj",
    summary: "İzin talebi telefondan, günlük puantaj ve yevmiye tek kartta.",
    metaTitle: "Personel, izin ve puantaj takip programı",
    metaDescription:
      "Personel kartları, izinler ve günlük puantaj: yevmiye ve aylık hakediş takibi. Çalışan izni telefondan ister, yönetici onaylar, izin puantaja işlenir.",
    title: "İzin telefondan istenir, takvime kendiliğinden işlenir",
    lead:
      "Personeli işe giriş tarihi, departmanı ve görevine göre tutun. Çalışan izin talebini telefondan gönderir, yöneticisi onaylar. Çalışana bildirim gider, izin takvime işlenir.",
    screen: { src: "/screens/izinler.webp", alt: "Sayos’ta izin talepleri: personel, tarih, gün sayısı, durum ve onaylayan" },
    second: { src: "/media/home/s5-puantaj.webp", alt: "Devam takibi: personelin çalıştığı günler ve süreler. Örnek veri." },
    tutorials: ["staff-and-leave", "requests-and-approvals"],
    points: [
      {
        title: "Personel kartı",
        body: "Ad, telefon, işe giriş tarihi, günlük ücret, departman ve görev. Avans, maaş ve izinler bu karttan yürür.",
      },
      {
        title: "Günlük puantaj",
        body: "Her gün için çalıştı, gelmedi ya da izinli; giriş ve çıkış saati ve o günün yevmiyesi. Ayın hakediş toplamı personelin Puantaj sekmesinde.",
      },
      {
        title: "İzin talebi ve onayı",
        body: "Gün sayısı tarihlerden otomatik hesaplanır. Talep yöneticiye gider. Onay ya da red gerekçesiyle çalışana bildirilir.",
      },
    ],
    faq: [
      {
        q: "Çalışanlarımın uygulama indirmesi gerekir mi?",
        a: "Hayır. Sayos tarayıcıda çalışır. Telefonda ana ekrana eklenince mobil uygulamanız olarak cebinizde olur.",
      },
      {
        q: "İzne çıkan yöneticinin onayları ne olur?",
        a: "Yönetici, izin tarihleri için onaylarını bir vekile devreder. O tarihlerde talepler vekile gider.",
      },
      {
        q: "Sayos bordro hazırlar mı?",
        a: "Hayır. Sayos’ta günlük puantaj, yevmiye ve aylık hakediş toplamı tutulur; bordro ve SGK bildirgesi hazırlanmaz.",
      },
    ],
  },
  {
    slug: "requests-and-approvals",
    name: "Talepler ve onaylar",
    summary: "Avans, masraf ve satın alma talepleri için onay sırası.",
    metaTitle: "Talep ve onay akışı yazılımı",
    metaDescription:
      "Avans, masraf, satın alma ve belge talepleri için onay akışı. Kendi talep formunuzu kurun, onay adımlarını izleyin, vekâlet verin.",
    title: "Onaylar tek dokunuşta",
    lead:
      "Avans, masraf, satın alma, belge… Talebi açan kişi, talebin kime gideceğini önceden görür. Onaylayan kişi kimin onayladığını ve sırada kimin olduğunu izler.",
    screen: { src: "/screens/talepler.webp", alt: "Sayos Talepler: onayımı bekleyen izin ve avans talepleri" },
    tutorials: ["requests-and-approvals"],
    points: [
      {
        title: "Onay zinciri otomatik başlar",
        body: "Talep gönderildiği an akış başlar. Onayımı bekleyenler sekmesinde sizi bekleyenleri görürsünüz.",
      },
      {
        title: "Kendi talep tipiniz",
        body: "Formun alanlarını ve onaylayıcılarını siz belirlersiniz. Yeni Tip ile kendi formunuzu kurun.",
      },
      {
        title: "Vekâlet",
        body: "İzne çıkarken onaylarınızı tarih aralığı ve gerekçeyle bir vekile devredin.",
      },
      {
        title: "Gerekçeli red",
        body: "Talep onaylanır ya da gerekçesiyle reddedilir. Talep sahibi nedenini görür.",
      },
    ],
    faq: [
      {
        q: "Talebim kimde bekliyor, nasıl görürüm?",
        a: "Talebin onay adımlarında kimin onayladığı ve sırada kimin olduğu görünür. Talebi açarken de kime gideceğini önceden görürsünüz.",
      },
    ],
  },
  {
    slug: "documents-and-contracts",
    name: "Dokümanlar, sözleşmeler, demirbaş",
    summary: "Belge kimde, sözleşme ne zaman bitiyor.",
    metaTitle: "Doküman, sözleşme ve demirbaş takibi",
    metaDescription:
      "Firmanın belgeleri tek yerde, sözleşmeler bitmeden hatırlatılır, demirbaş ve zimmet kimde kayıtlı. Paylaşılan linkleri izleyin ve kapatın.",
    title: "Belgeler kaybolmaz, sözleşmeler sürpriz yapmaz",
    lead:
      "Dokümanları kimin göreceğini seçerek yükleyin. Sözleşmeleri bitiş tarihiyle girin. Bitmeden kaç gün önce hatırlatılacağını siz belirleyin. Hangi cihazın kimde olduğu zimmet kaydında.",
    screen: { src: "/screens/contracts.webp", alt: "Sayos sözleşmeler listesi ve bitiş tarihleri" },
    tutorials: ["documents-contracts-and-assets"],
    points: [
      {
        title: "Görünürlük sizde",
        body: "Her doküman özel, seçili kişilere açık ya da şirket geneli olabilir.",
      },
      {
        title: "Sözleşme hatırlatması",
        body: "Karşı taraf, başlangıç–bitiş tarihi ve bedeliyle. Bitişten önce hatırlatılırsınız.",
      },
      {
        title: "Demirbaş ve zimmet",
        body: "Marka ve seri numarasıyla demirbaş kartı. Zimmet verildiğinde kimde, ne zamandan beri olduğu kayda geçer.",
      },
      {
        title: "Paylaşılan linkler",
        body: "Dışarıya açtığınız her ekstre ve belge tek listede. Kaç kez açıldığını görün, istediğinizde kapatın.",
      },
    ],
    faq: [
      {
        q: "Sözleşmenin bittiğini nasıl öğrenirim?",
        a: "Sözleşmeyi bitiş tarihiyle girersiniz. Bitmeden kaç gün önce hatırlatılacağını siz belirlersiniz.",
      },
      {
        q: "Dışarıya paylaştığım bir belgeyi geri alabilir miyim?",
        a: "Evet. Paylaşılan her ekstre ve belge tek listede durur. Kaç kez açıldığını görür, istediğinizde linki kapatırsınız.",
      },
    ],
  },
  {
    slug: "reports",
    name: "Raporlar",
    summary: "Alacak yaşlandırma, nakit, mali müşavir paketi.",
    metaTitle: "Alacak, borç ve nakit raporları",
    metaDescription:
      "Alacak ve borç yaşlandırma, gelir-gider, tahsilat-ödeme, cari ekstre ve aylık kategori raporları. Mali müşavir paketi ve Excel’e aktarma.",
    title: "Ayın durumu tek bakışta",
    lead:
      "Kimden ne alacaklı, kime ne borçlu olduğunuzu, ay ay gelir ve giderinizi ve nakdin gerçekte ne zaman girip çıktığını görün. Ayın kayıtlarını mali müşavirinize tek dosyada gönderin.",
    screen: { src: "/screens/package.webp", alt: "Sayos Mali müşavir paketi ekranı" },
    tutorials: ["reports", "home-and-shortcuts"],
    points: [
      {
        title: "Alacaklar ve borçlar",
        body: "Yaşlandırma ile alacakların kaç gündür beklediği. Excel ya da PDF olarak indirin.",
      },
      {
        title: "Gelir, gider ve nakit",
        body: "Ay ay kâr tablosu, tahsilat ve ödemelerin gerçek tarihleri, büyüyen gider kalemleri.",
      },
      {
        title: "Mali müşavir paketi",
        body: "Ayın tüm kayıtları tek dosyada. Paketi hazırla, indir, gönder.",
      },
      {
        title: "Her liste Excel’e",
        body: "Listeyi filtreleyin, gördüğünüz liste Excel dosyası olarak insin.",
      },
    ],
    faq: [
      {
        q: "Mali müşavirim Sayos’a giriş yapmak zorunda mı?",
        a: "Hayır. Mali müşavir paketi’ni hazırlayıp indirir, dosyayı mali müşavirinize gönderirsiniz.",
      },
    ],
  },
  {
    slug: "sayos-ai",
    name: "Sayos AI",
    summary: "Sorun, hazırlasın, siz onaylayın.",
    metaTitle: "Sayos AI: ofisiniz için yapay zekâ asistanı",
    metaDescription:
      "Sayos AI kayıtlarınızı okuyup soruları yanıtlar, günün özetini çıkarır, fişten kayıt taslağı hazırlar. Onayınız olmadan hiçbir şeyi kaydetmez.",
    title: "Söyleyin, Sayos hazırlasın, siz onaylayın",
    lead:
      "Sayos AI ofisinizin kayıtlarına bakarak yanıt verir ve iş hazırlar: görev, not, tahsilat, toplantı, e-posta taslağı. Her öneri bir kart olarak gelir. Siz Onayla demeden hiçbir şey kaydedilmez.",
    screen: { src: "/screens/ai.webp", alt: "Cari kartının üstünde açılan Sayos paneli: bağlam etiketi, öneri çipleri ve Günün özeti, Tahsilat, Belgeden kayıt kartları. Örnek veri." },
    tutorials: ["sayos-ai"],
    points: [
      {
        title: "Günün özeti",
        body: "Rakamlar, görevler, vadeler ve uzun süredir aranmayan müşteriler. Ana Sayfa’daki Günün özeti düğmesiyle açılır.",
      },
      {
        title: "Fiş fotoğrafından kayıt",
        body: "Fişin fotoğrafını ekleyin. Sayos tedarikçiyi, tutarı ve tarihi okuyup alış kaydını hazırlar. Görsel saklanmaz.",
      },
      {
        title: "Tahsilat hatırlatmaları",
        body: "Vadesi geçen müşteriler için WhatsApp ekstre linki ya da e-posta taslağını toplu hazırlar.",
      },
      {
        title: "Her sayfadan Alt+K",
        body: "Bulunduğunuz sayfayı bırakmadan Sayos panelini açın, sorunuzu yazın.",
      },
      {
        title: "Önce onay, sonra kayıt",
        body: "Sayos yalnız önerir. Kaydı sizin yetkinizle siz oluşturursunuz. E-posta göndermez, yalnız taslak hazırlar.",
      },
      {
        title: "“Bunu nasıl yaparım?”",
        body: "Uygulamada bir şeyi nasıl yapacağınızı sorun. Sayos adımları anlatır ve yetkiniz olan sayfaya götürür.",
      },
    ],
    faq: [
      {
        q: "Sayos AI kendi başına kayıt değiştirir mi?",
        a: "Hayır. Yazan her iş bir öneri kartıdır. Siz Onayla’ya bastığınızda, sizin yetkinizle kaydedilir. Sayos AI e-posta göndermez, yalnızca taslak hazırlar.",
      },
      {
        q: "Sayos AI herkes için açık mı?",
        a: "Her firmada ayda 100 soru ücretsiz, daha fazlası Sayos AI ek hizmetiyle. Firma yöneticisi veri işleme koşullarını onayladıktan sonra, yetkisi olan kullanıcılar kullanır.",
      },
      {
        q: "Konuşmalar ne kadar saklanır?",
        a: "Sayos AI konuşmaları 180 gün sonra otomatik silinir. Fiş görselleri yalnızca okunur, saklanmaz.",
      },
    ],
  },
];

export const featureBySlug = (slug: string) => features.find((f) => f.slug === slug);
