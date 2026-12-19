import { educationExtra, educationTiers, lira } from "./plans";

/** H14 §1 (owner decision 2026-11-11): support hours and response times; also in llms.txt. */
export const supportAnswer =
  "Sorununuzu uygulamada Destek › Yeni talep ile yazarsınız; her talebin bir numarası olur ve yanıtımız aynı yerde görünür. Hafta içi 09.00–18.00 (İstanbul) arasında çalışırız, resmî tatillerde çalışmayız. İlk yanıtı en geç 1 iş günü içinde veririz, sorunu 3 iş günü içinde çözmeyi hedefleriz; daha uzun sürecekse talebe yazarız. Giriş yapamıyorsanız ya da verileriniz kaybolduysa info@sayos.com.tr adresine firma adınızla yazın: acil durumlara 1 iş saati içinde döneriz, 1 iş günü içinde çözmeyi hedefleriz. Yeni özellik önerilerine 3 iş günü içinde yanıt veririz. Destek her pakette aynıdır.";

export const generalFaq = [
  {
    q: "Sayos nedir?",
    a: "Sayos, küçük ve orta ölçekli ofisler için web tabanlı bir ofis yönetim yazılımıdır. Cari bakiyeleri, ödeme planlarını, görevleri ve projeleri, e-postayı, personel ve izinleri, talep ve onayları, dokümanları ve raporları tek yerde toplar.",
  },
  {
    q: "Sayos hangi çözümlerden oluşur?",
    a: "Dört çözümden: Ofis yönetimi (ekip, görev, izin ve onaylar), CRM yani müşteri ilişkileri (görüşmeler ve takip günleri), Finans ve cari (cari, tahsilat, taksit, alacak ve borç raporları) ile kurs, etüt merkezi ve özel okullar için Eğitim (öğrenci, sınıf, yoklama, sınav ve veli portalı). İhtiyacınız olanı seçersiniz, kullanmadıklarınız menüde görünmez.",
  },
  {
    q: "Kurulum gerekir mi?",
    a: "Hayır. Sayos tarayıcıda çalışır. Bilgisayardan, tabletten ve telefondan açılır. Telefonda ana ekrana eklediğinizde mobil uygulamanız olarak cebinizde olur.",
  },
  {
    q: "Muhasebe programımı bırakmam gerekir mi?",
    a: "Hayır. Sayos fatura kesmez ve resmî kayıt tutmaz. Faturanız ve beyannameniz muhasebe programınızda ya da müşavirinizde kalır. Sayos cari, tahsilat, ekip ve müşteri takibini yönetir. Ay sonunda hareketlerinizi Mali müşavir paketi’yle tek dosyada müşavirinize verirsiniz.",
  },
  {
    q: "Kim neyi görebilir?",
    a: "Hazır roller vardır: İşletme sahibi, Ofis yöneticisi, Ekip yöneticisi ve Personel. Her modülde görüntüleme, oluşturma, güncelleme, silme ve onaylama yetkisi ayrı ayrı verilir. Kendi rolünüzü de oluşturabilirsiniz.",
  },
  {
    q: "Hesabımı nasıl korurum?",
    a: "Kayıttan sonra e-posta adresinize gelen 6 haneli kodla adresinizi doğrularsınız; doğrulayana kadar ekip daveti, toplu gönderim ve tam dışa aktarım kapalı kalır. Hesap güvenliği sayfasında iki adımlı doğrulamayı açabilir, hesabınızın açık olduğu cihazları görüp istemediğinizden çıkış yapabilirsiniz.",
  },
  {
    q: "Birden fazla şubem var, kullanabilir miyim?",
    a: "Evet. Çoklu şubeyi açtığınızda her ofisin kayıtları ayrı tutulur. Ekibi şubelere Kullanıcılar sayfasından atarsınız.",
  },
  {
    q: "Verilerimi dışarı alabilir miyim?",
    a: "Evet. E-postanız doğrulandıktan sonra Firma ayarlarından verinizin tamamını dışa aktarırsınız. Ücretsiz pakete geçseniz de verileriniz durur. Hesabınızın silinmesini isteyip bize yazarsanız ya da 6 ay hiç kullanmazsanız, önceden haber vererek sileriz.",
  },
  {
    q: "Yanlışlıkla sildiğim kaydı geri alabilir miyim?",
    a: "Evet. Silinen kayıtlar 30 gün Silinenler sayfasında bekler. Geri yükle ile eski yerine döner.",
  },
  {
    q: "Destek nasıl çalışır, ne kadar sürede dönersiniz?",
    a: supportAnswer,
  },
];

/** "50 öğrenciye kadar 14.990 ₺, …" from the one price list. */
const tiersText = `${educationTiers.map((t) => `${t.students} öğrenciye kadar ${lira(t.price)} (${t.storageGb} GB dosya alanı)`).join(", ")}, yıllık ve KDV hariç`;
const extraText = `${educationTiers[educationTiers.length - 1].students} öğrenciden fazlası için her ek ${educationExtra.students} öğrenci yıllık ${lira(educationExtra.price)}, KDV hariç.`;

export const pricingFaq = [
  {
    q: "Fiyat neye göre belirlenir?",
    a: `Ofis için kullanıcı sayısına göre: Ücretsiz, Başlangıç, Ekip, Büyüyen ve Kurumsal; bize yazın, ihtiyacınıza uyan paketi ve fiyatını iletelim. Eğitim kurumları için öğrenci sayısına göre ve fiyat açık: ${tiersText}. ${extraText} Veli portalı, randevu ve tahsilat dahildir; öğretmen ve personel sayısı sınırsızdır.`,
  },
  {
    q: "Deneme süresi var mı?",
    a: "Evet, 30 gün. Ofisler bu sürede Kurumsal paketi dener; E-posta, Araçlar ve Sayos AI ek hizmetleri kapalıdır, talep ile açılır. Eğitim kurumları Eğitim paketinin tamamını dener. Süre bitince firma Ücretsiz pakete geçer, verileri yerinde kalır.",
  },
  {
    q: "Nasıl satın alırım?",
    a: "Paketi (Eğitim dahil) uygulamada Ayarlar › Paket’ten, ek hizmeti Ayarlar › Modüller’den talep edersiniz ya da bize e-posta gönderirsiniz. Ödeme bilgilerini size iletiriz. Ödeme gelince çözümünüz açılır ve faturanız kesilir.",
  },
  {
    q: "Sayos kartımdan otomatik ödeme alır mı?",
    a: "Hayır. Sayos’ta otomatik ödeme ve kartla ödeme yoktur. Paket talebiniz uygulama içinden alınır, ödeme bilgilerini size iletiriz, ekibimiz paketinizi açar.",
  },
  {
    q: "Sonradan başka bir çözüm ya da ek hizmet ekleyebilir miyim?",
    a: "Evet. Uygulamada Ayarlar › Modüller’den talep edersiniz, onaylanınca hesabınızda açılır. Kullanmadığınız bölümler menüde görünmez.",
  },
  {
    q: "Paketimden fazla kullanıcı gerekirse?",
    a: "Ek kullanıcı alırsınız; üst pakete geçmeniz gerekmez.",
  },
];
