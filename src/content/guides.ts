import { still } from "./media";

/**
 * Guides: plain answers to the questions an office asks before choosing software. The first paragraph answers the
 * question in a sentence or two (search and AI answers quote it). Sayos claims follow src/content/features.ts and
 * the plan catalogue (src/content/plans.ts); no figures we cannot stand behind.
 */
export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** The short answer, first on the page. */
  answer: string;
  /** `screen`: a real app screen shown at the end of the section. */
  sections: { heading: string; body: string[]; list?: string[]; screen?: { src: string; alt: string } }[];
  faq: { q: string; a: string }[];
  /** Feature slugs to read next. */
  related: string[];
  /** The sector page this guide belongs to (src/content/sectors.ts), linked beside the related features. */
  sector?: string;
  updated: string;
};

export const guides: Guide[] = [
  {
    slug: "what-is-office-management-software",
    title: "Ofis yönetim programı nedir, nasıl seçilir?",
    metaTitle: "Ofis yönetim programı nedir? Seçerken bakılacak 7 şey",
    metaDescription:
      "Ofis yönetim programı görevleri, carileri, personel izinlerini ve onayları tek yerde toplar. Seçerken nelere bakılacağını sade bir dille anlattık.",
    answer:
      "Ofis yönetim programı, bir ofisin günlük işlerini tek uygulamada toplayan yazılımdır: kimin hangi işi yaptığı, müşteri ve tedarikçilerle alacak-borç durumu, personelin izni, onay bekleyen talepler ve belgeler. Amaç, bu bilgilerin Excel dosyalarına, mesaj gruplarına ve kâğıtlara dağılmasını önlemektir.",
    sections: [
      {
        heading: "Ofis yönetim programı ne işe yarar?",
        body: [
          "Küçük ve orta ölçekli bir ofiste aynı soru her gün birkaç kez sorulur: iş kimde, müşteriyle en son ne konuşuldu, kim kime ne kadar borçlu, bu hafta kim izinli? Cevaplar farklı yerlerde durduğunda biri sormadan kimse bilmez.",
          "Ofis yönetim programı bu cevapları tek kayda bağlar. Bir görev müşteri kartına, bir tahsilat cari bakiyeye, bir izin talebi personelin takvimine aynı anda işlenir. Böylece aynı bilgi birkaç yere ayrı ayrı yazılmaz.",
        ],
      },
      {
        heading: "Muhasebe programından farkı ne?",
        body: [
          "Muhasebe programı resmî kayıt içindir: fatura, yevmiye, beyanname. Ofis yönetim programı ise ofisin günlük işini izler: görevler, müşteri görüşmeleri, cari bakiye, izinler, onaylar.",
          "İkisi birbirinin yerine geçmez. Sayos da bir muhasebe programı değildir; fatura kesmez ve bankanıza bağlanmaz. Ay sonunda kayıtları mali müşavirinize tek dosyada gönderirsiniz.",
        ],
      },
      {
        heading: "Seçerken bakılacak 7 şey",
        body: ["Bir programı denemeden önce şu soruları sorun:"],
        list: [
          "Tek kayıt: Bir iş müşteri kartından satışa, tahsilata ve rapora aynı kayıtla ilerliyor mu, yoksa her adımda yeniden mi yazılıyor?",
          "Telefon: Çalışan izin ya da avans talebini telefondan açabiliyor mu, yönetici oradan onaylayabiliyor mu?",
          "Yetki: Kimin neyi göreceğini, neyi değiştireceğini modül modül belirleyebiliyor musunuz?",
          "Sadelik: Kullanmadığınız modüller menüden gizlenebiliyor mu?",
          "Veri aktarımı: Mevcut müşteri, tedarikçi ve açılış bakiyelerinizi Excel'den içeri alabiliyor musunuz?",
          "Verinin yeri: Kayıtlarınız nerede tutuluyor, yedekleniyor mu, silinen kayıt geri alınabiliyor mu?",
          "Deneme: Kart bilgisi vermeden, kendi verinizle deneyebiliyor musunuz?",
        ],
      },
      {
        heading: "Sayos bunları nasıl karşılıyor?",
        screen: { src: "/media/home/s2-gorev.webp", alt: "Sayos’ta görevler: sorumlusu ve bitiş tarihiyle iş listesi. Örnek veri." },
        body: [
          "Sayos’ta Ofis yönetimi, CRM (müşteri ilişkileri) ile Finans ve cari çözümleri var; kurs ve okullar için Eğitim de eklenir. İhtiyacınız olanı açarsınız; menü yalnızca onları gösterir. Tarayıcıda çalışır, telefonda ana ekrana eklenir.",
          "Kayıt olan her firma 30 gün Kurumsal paketi dener, süre bitince Ücretsiz pakete geçer ve verileri yerinde kalır. Veriler her gün yedeklenir; silinen kayıt 30 gün içinde geri alınır.",
        ],
      },
    ],
    faq: [
      {
        q: "Ofis yönetim programı kimler için uygun?",
        a: "Birden fazla kişinin aynı müşteriler, işler ve ödemeler üzerinde çalıştığı her ofis için: mali müşavir büroları, mimarlık ve mühendislik ofisleri, toptancılar, servis firmaları, ajanslar ve benzerleri.",
      },
      {
        q: "Excel ile devam etsem ne kaybederim?",
        a: "Excel tek kişinin hesabı için iyidir. Birden fazla kişi aynı dosyaya yazdığında hangi sürümün doğru olduğu, kimin neyi değiştirdiği ve hatırlatmalar kaybolur. Program bunları kendisi tutar.",
      },
    ],
    related: ["tasks", "accounts", "staff-and-leave"],
    updated: "2026-11-12",
  },
  {
    slug: "accounts-excel-or-software",
    title: "Cari hesap takibi: Excel mi, program mı?",
    metaTitle: "Cari hesap takibi Excel'de mi programda mı yapılmalı?",
    metaDescription:
      "Cari hesap takibini Excel'de yapmanın nerede yettiğini, nerede sorun çıkardığını ve cari takip programına ne zaman geçmek gerektiğini anlattık.",
    answer:
      "Az sayıda müşteriniz varsa ve kayıtları tek kişi tutuyorsa Excel yeterli olabilir. Müşteri sayısı arttığında, birden fazla kişi kayıt girdiğinde ya da taksit ve vade takibi gerektiğinde cari takip programı hem hatayı hem zamanı azaltır.",
    sections: [
      {
        heading: "Cari hesap nedir?",
        body: [
          "Cari hesap, bir müşteri ya da tedarikçiyle aranızdaki alacak ve borç hareketlerinin kaydıdır. Satış ve alış bakiyeyi bir yöne, tahsilat ve ödeme diğer yöne götürür. Sonuçta kimden ne kadar alacaklı, kime ne kadar borçlu olduğunuzu gösterir.",
        ],
      },
      {
        heading: "Excel nerede yeter?",
        body: ["Excel şu durumlarda işinizi görür:"],
        list: [
          "Müşteri ve tedarikçi sayınız azsa,",
          "Kayıtları tek kişi giriyorsa,",
          "Taksitli satış ya da vadeli ödeme takibiniz yoksa,",
          "Ekstreyi müşteriye nadiren gönderiyorsanız.",
        ],
      },
      {
        heading: "Excel nerede zorlanır?",
        body: [
          "Bakiye formüllerle hesaplandığında, bir satır eksik ya da yanlış yere girildiğinde hata fark edilmeden büyür. Birden fazla kişi aynı dosyayı kullandığında hangi kopyanın güncel olduğu belirsizleşir.",
          "Vadesi geçen ödemeleri bulmak için listeyi elle süzmek gerekir, hatırlatma kendiliğinden gelmez. Müşteriye ekstre göndermek için dosyayı ayrıca hazırlamak gerekir.",
        ],
      },
      {
        heading: "Cari takip programı ne kazandırır?",
        screen: { src: "/media/ozellikler/cari-liste.webp", alt: "Sayos’ta cari listesi: her müşterinin bakiyesi. Örnek veri." },
        body: ["Bir cari takip programında:"],
        list: [
          "Her hareket kaydedildiği anda bakiye güncellenir; yürüyen bakiye satır satır görünür.",
          "Taksitli tahsilatlar ödeme planına bağlanır, vadesi gelen ve geciken ödemeler tek listede çıkar.",
          "Ekstre müşteriye WhatsApp, e-posta ya da link olarak gider.",
          "Alacak yaşlandırma raporu kimin ne kadar süredir ödemediğini gösterir.",
          "Kimin hangi kaydı ne zaman girdiği izlenir.",
        ],
      },
      {
        heading: "Excel'den geçiş zor mu?",
        body: [
          "Değil. Sayos'ta müşteri, tedarikçi ve açılış bakiyelerini hazır bir şablonla Excel'den içeri alırsınız; içeri almadan önce bir önizleme görürsünüz. İsterseniz bu aktarımı bizim ekibimiz yapar.",
          "Sayos bir muhasebe programı değildir: fatura kesmez ve bankanıza bağlanmaz. Cari bakiyenizi takip eder; resmî kayıt için ayın hareketlerini mali müşavirinize tek dosyada gönderirsiniz.",
        ],
      },
    ],
    faq: [
      {
        q: "Cari takip programı muhasebe programının yerine geçer mi?",
        a: "Hayır. Cari takip programı alacak ve borç durumunu izler. Fatura, resmî defter ve beyanname muhasebe programında ve mali müşavirinizde kalır.",
      },
      {
        q: "Mevcut Excel dosyalarımı aktarabilir miyim?",
        a: "Evet. Sayos'ta müşteri, tedarikçi ve açılış bakiyeleri hazır şablonla Excel'den aktarılır; aktarmadan önce önizleme görürsünüz.",
      },
    ],
    related: ["accounts", "payment-plans", "reports"],
    updated: "2026-11-12",
  },
  {
    slug: "how-to-track-staff-leave",
    title: "Personel izin takibi nasıl yapılır?",
    metaTitle: "Personel izin takibi nasıl yapılır? Pratik bir yöntem",
    metaDescription:
      "Personel izin takibinde yıllık izin hakları, izin talebi ve onayı, kalan izin hesabı ve takvim. Küçük bir ofiste izin takibini düzenli tutmanın yolu.",
    answer:
      "İzin takibi için üç şeyi düzenli tutmak yeter: her çalışanın yıllık izin hakkı, kullandığı ve kalan izin, ve kimin hangi gün izinli olduğu. Bunu talep ve onay üzerinden yürütürseniz kayıtlar kendiliğinden oluşur ve takvim her zaman günceldir.",
    sections: [
      {
        heading: "Yıllık izin hakkı ne kadar?",
        body: [
          "4857 sayılı İş Kanunu'na göre en az bir yıl çalışmış işçinin yıllık ücretli izni, hizmet süresine göre şöyledir:",
        ],
        list: [
          "1 yıldan 5 yıla kadar (5 yıl dahil): en az 14 gün,",
          "5 yıldan fazla, 15 yıldan az: en az 20 gün,",
          "15 yıl (dahil) ve daha fazla: en az 26 gün.",
          "18 yaşından küçük ve 50 yaşından büyük işçilere verilecek izin 20 günden az olamaz.",
        ],
      },
      {
        heading: "İzin takibinde sık yapılan hatalar",
        body: [
          "İzin talepleri sözlü ya da mesajla gelir, onay kimsede kayıtlı kalmaz. Kalan izin yıl sonunda elle hesaplanır ve çalışanla anlaşmazlık çıkar. Kimin hangi gün izinli olduğu yalnızca yöneticinin aklındadır; iş planlanırken unutulur.",
        ],
      },
      {
        heading: "Düzenli bir izin takibi nasıl kurulur?",
        body: ["Şu sırayı izleyin:"],
        list: [
          "Her çalışanın işe giriş tarihini ve yıllık izin hakkını kaydedin.",
          "İzinler yalnızca talep olarak gelsin: tarih, tür (yıllık, ücretsiz, mazeret) ve açıklama.",
          "Talebi yönetici onaylasın ya da reddetsin; karar ve tarih kayıtta kalsın.",
          "Onaylanan izin takvime ve puantaja işlensin.",
          "Kalan izin her talepte kendiliğinden hesaplansın.",
        ],
      },
      {
        heading: "Sayos'ta izin takibi",
        screen: { src: "/screens/izinler.webp", alt: "Sayos’ta izin talepleri: personel, tarih, gün sayısı ve durum. Örnek veri." },
        body: [
          "Sayos'ta çalışan izni telefondan ister; talep yöneticinin Onayınızı bekleyenler listesine düşer. Onaylanan izin takvime ve puantaja işlenir, kalan hak personel kartında görünür.",
          "Avans, masraf ve satın alma talepleri de aynı onay akışından geçer. Onay adımlarını siz belirlersiniz, yokken yerinize birine vekâlet verebilirsiniz.",
        ],
      },
    ],
    faq: [
      {
        q: "Yıllık izin bölünerek kullanılabilir mi?",
        a: "İş Kanunu'na göre yıllık izin tarafların anlaşmasıyla bölümler hâlinde kullanılabilir; bölümlerden biri on günden az olamaz. Güncel düzenlemeyi ve iş sözleşmenizi kontrol edin.",
      },
      {
        q: "Bu bilgiler hukuki danışmanlık yerine geçer mi?",
        a: "Hayır. Buradaki bilgiler genel bilgilendirme içindir; kendi durumunuz için mali müşavirinize ya da bir iş hukukçusuna danışın.",
      },
    ],
    related: ["staff-and-leave", "requests-and-approvals", "tasks"],
    updated: "2026-11-12",
  },
  {
    slug: "how-to-track-cash-and-bank",
    title: "Kasa ve banka takibi nasıl yapılır?",
    metaTitle: "Kasa ve banka takibi nasıl yapılır?",
    metaDescription:
      "Kasa, banka hesabı ve kredi kartı bakiyelerini düzenli izlemenin yolu. Küçük bir ofiste paranın nerede durduğunu düzenli tutmak için pratik bir sıra.",
    answer:
      "Kasa ve banka takibi, paranın hangi kasada ve hangi banka hesabında durduğunu, kredi kartına ne kadar borçlu olduğunuzu her an bilmek demektir. Her hesabı bir kez açılış bakiyesiyle kaydedip para hareket ettikçe aynı hesaba işlerseniz bakiyeler güncel kalır.",
    sections: [
      {
        heading: "Cari takibinden farkı ne?",
        body: [
          "Cari takibi kimden alacaklı, kime borçlu olduğunuzu gösterir. Kasa ve banka takibi ise paranın şu an nerede durduğunu: merkez kasada mı, hangi banka hesabında, kredi kartının borcu ne kadar.",
          "İkisi birbirini tamamlar. Müşteri ödediğinde cari bakiyesi düşer; para da bir kasaya ya da banka hesabına girer.",
        ],
      },
      {
        heading: "Düzenli bir kasa ve banka takibi nasıl kurulur?",
        body: ["Şu sırayı izleyin:"],
        list: [
          "Her kasayı, banka hesabını ve kredi kartını ayrı bir hesap olarak açın.",
          "Bir başlangıç günü seçin ve o günkü bakiyeyi açılış olarak yazın. Kredi kartında açılış, o günkü kart borcudur.",
          "Kartın hesap kesim ve son ödeme gününü not edin; ödeme günü kaçmasın.",
          "Kasadan bankaya yatırılan para iki hesap arasında aktarımdır, gelir ya da gider değildir.",
          "Ay sonunda banka ekstresindeki bakiyeyi kendi kaydınızla karşılaştırın.",
        ],
      },
      {
        heading: "Sayos'ta kasa ve banka",
        body: [
          "Sayos'ta Kasa ve banka bölümüyle kasalarınızı, banka hesaplarınızı ve kredi kartlarınızı bakiyeleriyle tutarsınız. Hesap eklerken ad yeter; banka, şube, IBAN, kartın son 4 hanesi, limiti, hesap kesim ve son ödeme günü isteğe bağlı. Hesap TL, dolar ya da euro olarak açılır.",
          "Hesabı eklerken açılış bakiyesini ve tarihini, kredi kartında açılıştaki kart borcunu yazarsınız. Kasa ve bankada bakiye, kartta kart borcu, kullanılabilir limit ve son ödeme günü görünür.",
        ],
      },
      {
        heading: "Çek ve senet",
        body: [
          "Alınan ve verilen çek ile senetleri aynı bölümde, Çek ve senet sekmesinde tutarsınız. Kaydı eklerken cari hareketi de birlikte işlenir; çek portföyde, tahsilde, verilen ya da kapanan olarak izlenir.",
          "Tahsil edilen çek seçtiğiniz kasaya ya da banka hesabına girer, ödenen verilen çek seçtiğiniz hesaptan çıkar. Alınan çeki bir tedarikçiye ciro edebilirsiniz. Karşılıksız çıkan ya da iade edilen çekte cari hareketi geri alınır; müşteri yeniden borçlu görünür. Vadesi yaklaşan ve gelen çek için bildirim gelir.",
        ],
      },
      {
        heading: "Sayos ne yapmaz?",
        body: [
          "Sayos bankanıza bağlanmaz, hesap hareketlerini kendiliğinden çekmez ve fatura kesmez.",
        ],
      },
    ],
    faq: [
      {
        q: "Kasa ve banka Sayos'ta var mı?",
        a: "Evet. Kasa ve banka ücretli paketlerin hepsinde dahildir; Ücretsiz pakette yoktur. Firmanızda kapalı gelir, Ayarlar › Modüller’den açarsınız.",
      },
      {
        q: "Kasa ve banka kayıtları resmî kaydın yerine geçer mi?",
        a: "Hayır. Sayos resmî kayıt tutmaz; kasa ve banka kayıtları ofisin günlük takibi içindir. Resmî defterleriniz muhasebe programınızda ya da müşavirinizde kalır.",
      },
    ],
    related: ["accounts", "payment-plans", "reports"],
    updated: "2026-11-25",
  },
  {
    slug: "how-to-inform-parents-in-nursery",
    title: "Kreşte veli bilgilendirme nasıl yapılır?",
    metaTitle: "Kreşte veli bilgilendirme nasıl yapılır?",
    metaDescription:
      "Günlük karne, sınıf fotoğrafları, yemek listesi ve ilaç saatleriyle velileri düzenli ve tek kanaldan bilgilendirmenin adımları.",
    answer:
      "Kreşte veli bilgilendirmenin en sağlam yolu, her bilginin tek kanaldan ve her gün aynı düzenle gitmesidir: gün sonunda günlük karne, haftanın yemek listesi, ilaç saatleri, sınıf fotoğrafları ve duyurular. Veli neyi nerede bulacağını bilince kurumu aramaz; öğretmen de aynı şeyi her veliye ayrı ayrı yazmaz.",
    sections: [
      {
        heading: "Veliler neyi, ne zaman bilmek ister?",
        body: ["Küçük yaştaki çocuğun velisi günü merak eder. Sorular çoğu kurumda aynıdır:"],
        list: [
          "Gün sonunda: Çocuğum yedi mi, uyudu mu, günü nasıl geçti?",
          "Hafta başında: Bu hafta ne yenecek, alerjisine dokunan bir yemek var mı?",
          "İlaç verilecekse: Saatinde verildi mi, kim verdi?",
          "Çıkışta: Çocuğumu kim aldı, saat kaçta?",
          "Gün içinde: Sınıfta ne yaptılar, paylaşılan bir fotoğraf var mı?",
        ],
      },
      {
        heading: "Mesaj grupları neden yetmez?",
        body: [
          "Sınıf grubu hızlı başlar, sonra karışır: duyuru sohbetin altında kalır, öğretmenin kişisel numarası herkese açılır, eski bir mesajı bulmak zorlaşır.",
          "Fotoğraf paylaşımında ayrı bir sorun vardır: fotoğrafının paylaşılmasına izin vermeyen bir velinin çocuğu da gruba düşebilir. Bilgilendirme kurumun kendi kaydında durduğunda kimin neyi gördüğü ve hangi çocuğun fotoğraf izni olduğu bellidir.",
        ],
      },
      {
        heading: "Düzenli bilgilendirme için dört alışkanlık",
        body: ["Program ne olursa olsun, şu düzen veliyi rahatlatır:"],
        list: [
          "Günlük karneyi her gün aynı saatte, aynı başlıklarla gönderin.",
          "Haftanın yemek listesini hafta başında, içerdiği alerjenlerle birlikte paylaşın.",
          "İlaç isteğini yazılı ve veli onaylı alın; verildiğinde saatiyle kaydedin.",
          "Duyuruyu tek yerden yapın; veli eski duyuruları da orada bulsun.",
        ],
        screen: { src: still("/media/egitim-modul/lila/yonetici-yemek-kit.webp"), alt: "Sayos Eğitim: haftanın yemek listesi; öğünler ve içerdiği alerjenler. Örnek veri." },
      },
      {
        heading: "Sayos’ta nasıl işler?",
        body: [
          "Sayos Eğitim’de öğretmen günlük karneyi telefondan doldurup gönderir; veli çocuğunun gününü veli portalında görür. Yemek listesi öğün öğün, alerjenleriyle girilir; bir yemek bir çocuğun kayıtlı alerjisine dokunursa sınıf öğretmeni ve yönetici uyarılır.",
          "Veli ilacı, dozu ve saatiyle portaldan ister, onayını verir. Saati gelen ilaç öğretmenin listesine düşer; öğretmen Verildi ya da Verilemedi der, veli bunu saatiyle görür. Çıkışta teslim ve sınıf paylaşımları da aynı portaldadır.",
        ],
        screen: { src: still("/media/egitim-modul/lila/yonetici-ilac-kit.webp"), alt: "Sayos Eğitim: ilaç takibi; saati gelen ilaçlar ve verilen doz. Örnek veri." },
      },
    ],
    faq: [
      {
        q: "Veli portalına girmek için uygulama indirmek gerekir mi?",
        a: "Hayır. Veli portalı tarayıcıda açılır; veli e-postasına gelen kodla girer. Telefonun ana ekranına ekleyince mobil uygulaması olarak cebinde olur.",
      },
      {
        q: "Fotoğraf izni vermeyen velinin çocuğu ne olur?",
        a: "Öğrencinin kartında fotoğraf izni kayıtlıdır. İzni olmayan bir çocuk paylaşımda yer alıyorsa paylaşım, o çocuğun velisinin onayını bekler.",
      },
    ],
    related: [],
    sector: "nursery-and-preschool",
    updated: "2026-12-19",
  },
  {
    slug: "attendance-tracking-in-courses",
    title: "Kurslarda yoklama ve devamsızlık takibi nasıl yapılır?",
    metaTitle: "Kurslarda yoklama ve devamsızlık takibi nasıl yapılır?",
    metaDescription:
      "Ders ders yoklama almak, devamsızlığı veliye bildirmek ve öğrencinin devam durumunu dönem boyunca izlemek için adım adım yöntem.",
    answer:
      "Yoklama her dersin başında, birkaç saniyede ve tek yerde alınmalı; devamsızlık da o anda veliye görünür olmalı. Kâğıtta tutulan yoklama ay sonunda sayılır; geciken bilgi veliye de geç ulaşır.",
    sections: [
      {
        heading: "Yoklama neden aksar?",
        body: ["Kurslarda yoklama çoğu zaman şu nedenlerle düzensizleşir:"],
        list: [
          "Liste kâğıtta, öğretmenin çantasında kalır; devamsızlık ancak ay sonunda sayılır.",
          "Her öğretmen kendi tablosunu tutar; öğrencinin bütün derslerdeki durumu tek yerde görünmez.",
          "Veli, çocuğunun gelmediğini günler sonra öğrenir.",
        ],
      },
      {
        heading: "İyi bir yoklama düzeni",
        body: ["Yoklama düzeni sade olduğunda her derste alınır:"],
        list: [
          "Yoklama ders programına bağlı olsun: öğretmen dersini açınca sınıf listesi hazır gelsin.",
          "Herkes Geldi olarak gelsin, yalnız gelmeyen işaretlensin; yoklama saniyeler sürsün.",
          "Veli çocuğunun devam durumunu kendisi görebilsin.",
          "Devamsızlık öğrencinin kartında birikip dönem boyunca izlenebilsin.",
        ],
      },
      {
        heading: "Sayos’ta yoklama",
        body: [
          "Sayos Eğitim’de sınıfın ders programı bir kez girilir. Öğretmen telefondan dersini açar; herkes Geldi gelir, yalnız gelmeyene dokunur. Veli, çocuğunun hangi derse gelmediğini veli portalında görür.",
          "Yönetici bütün sınıfların yoklamasını ders ders görür; öğrencinin kartında devam durumu, son sınavı, ödevleri ve ödemesi yan yanadır.",
        ],
        screen: { src: still("/media/egitim-modul/lila/yonetici-yoklama-kit.webp"), alt: "Sayos Eğitim: sınıfın yoklaması, ders ders. Örnek veri." },
      },
    ],
    faq: [
      {
        q: "Yoklamayı kim alır?",
        a: "Dersin öğretmeni, telefondan. Yönetici bütün sınıfların yoklamasını bilgisayardan da görür.",
      },
      {
        q: "Veli devamsızlığı nasıl görür?",
        a: "Veli portalında. Veli e-postasına gelen kodla girer, çocuğunun yoklamasını, programını ve duyuruları görür.",
      },
    ],
    related: [],
    sector: "tutoring-and-study-centers",
    updated: "2026-12-19",
  },
  {
    slug: "how-to-track-course-installments",
    title: "Kurs taksitleri nasıl takip edilir?",
    metaTitle: "Kurs taksitleri nasıl takip edilir?",
    metaDescription:
      "Kayıtta ödeme planı kurmak, vadesi gelen taksitleri görmek, veliye otomatik hatırlatma göndermek ve tahsilatı işlemek için pratik düzen.",
    answer:
      "Kurs taksitlerini takip etmenin yolu, ödeme planını kayıt anında kurmak ve her taksidin vadesini, ödenen ve kalan tutarını aynı kayıtta tutmaktır. Böylece vadesi gelen taksit kendiliğinden önünüze çıkar, veliye hatırlatma zamanında gider.",
    sections: [
      {
        heading: "Taksitler neden karışır?",
        body: ["Taksit takibi çoğu kursta bir tabloyla başlar ve şu noktalarda zorlaşır:"],
        list: [
          "Taksitler elle hesaplanır; indirim ya da ara ödeme olunca tablo bozulur.",
          "Hangi taksidin geciktiği, tablo açılıp satır satır bakılınca anlaşılır.",
          "Veliye hatırlatma, biri hatırlarsa yapılır.",
        ],
      },
      {
        heading: "Adım adım taksit takibi",
        body: ["Düzenli bir taksit takibi şu adımlardan oluşur:"],
        list: [
          "Kayıtta ödeme planını kurun: toplam tutar, taksit sayısı ve vadeler bir kerede oluşsun.",
          "Vadesi gelen ve geçen taksitleri tek listede görün.",
          "Vadesi yaklaşan taksit için veliye hatırlatma gitsin.",
          "Ödeme gelince tahsilatı işleyin; kalan tutar kendiliğinden güncellensin.",
          "Veli kendi taksitlerini, ödediklerini ve kalanı görebilsin.",
        ],
      },
      {
        heading: "Sayos’ta ödeme planı",
        body: [
          "Sayos’ta her öğrenci ya da veli bir cari kayıttır. Kayıt ücreti ödeme planıyla taksitlere bölünür; vadesi geçen taksit Ana Sayfa’da gün sayısıyla görünür. Vadesi yaklaşan taksit için veliye e-postayla hatırlatma gider.",
          "Veli taksitlerini veli portalında görür. Kartla online ödeme yoktur; tahsilatı aldığınız yoldan işlersiniz.",
        ],
        screen: { src: "/media/cozumler/finans-planlar.webp", alt: "Sayos’ta tahsilat planları: sıradaki taksit, tahsil edilen ve kalan. Örnek veri." },
      },
    ],
    faq: [
      {
        q: "Veli taksitlerini görebilir mi?",
        a: "Evet, veli portalında. Veli e-postasına gelen kodla girer; taksitlerini, ödediklerini ve kalanı kendisi görür.",
      },
      {
        q: "Veliye hatırlatma otomatik mi gider?",
        a: "Evet. Hatırlatmalar’da müşterilere giden hatırlatmayı açtığınızda, vadesi yaklaşan taksit için veliye e-postayla hatırlatma gider.",
      },
    ],
    related: ["payment-plans", "accounts"],
    sector: "language-art-and-sports-courses",
    updated: "2026-12-19",
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
