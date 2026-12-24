import type { SyChip, SyModule, SyMoment, SyRole, SyShot, SyStep, SyTeamMember, SyTone } from "@/components/site/parts";

import { addonBySlug } from "./addons";
import { shots } from "./site-shots";
import { solutionBySlug } from "./solutions";

/**
 * The three solution pages of the new design (2026-12-24): Sayos Eğitim (purple), Sayos Ofis (green), Sayos CRM (warm
 * orange). One shape for all: opening → roles → feature rows → a day → modules → three steps → questions → closing.
 * Wording comes from the pages these replace (solutions.ts, addons.ts): only what the app does today.
 */
export type SolutionRow = {
  eyebrow: string;
  title: string;
  text: string;
  points: string[];
  visual:
    | { kind: "browser"; shot: SyShot }
    | { kind: "phones"; shots: SyShot[] }
    | { kind: "pipeline"; stages: { title: string; cards: number; hot?: boolean }[]; phone: SyShot };
};

export type SolutionPageContent = {
  slug: string;
  tone: SyTone;
  hero: { pill: string; title: string; lead: string; desk: SyShot; phone: SyShot; chips: [SyChip, SyChip] };
  roles: { eyebrow: string; title: string; text: string; pill: string; items: [SyRole, SyRole, SyRole] };
  rows: SolutionRow[];
  day: { eyebrow: string; title: string; text: string; moments: SyMoment[] };
  modules: { title: string; text: string; items: SyModule[] };
  steps: { text: string; items: [SyStep, SyStep, SyStep]; team: SyTeamMember[] };
  faq: { q: string; a: string }[];
  closing: { title: string; text: string };
};

const office = solutionBySlug("office-management")!;
const crm = solutionBySlug("crm")!;
const education = addonBySlug("education")!;

const trialStep: SyStep = {
  title: "Hesabınızı açın",
  text: "30 gün Kurumsal paketi ücretsiz deneyin; süre bitince Ücretsiz pakette devam edersiniz.",
};

export const solutionPages: SolutionPageContent[] = [
  {
    slug: "education",
    tone: "egitim",
    hero: {
      pill: "Okullar, kreşler ve kurslar için",
      title: "Yoklama telefondan, not ve taksit velinin cebinde.",
      lead: "Öğrencilerinizi, sınıflarınızı ve ders programınızı Sayos’ta tutarsınız. Öğretmen yoklamayı telefondan alır; veli çocuğunun programını, notlarını ve taksitlerini görür.",
      desk: shots.schoolOverview,
      phone: shots.parentHome,
      chips: [
        { icon: "clip", tone: "egitim", title: "Yoklama alındı", text: "Papatya 3-C · 12 öğrenci" },
        { icon: "door", tone: "egitim", title: "Okul çıkışı 15.40", text: "Veli geliyor" },
      ],
    },
    roles: {
      eyebrow: "Sayos Eğitim",
      title: "Üç rol, tek sistem.",
      text: "Yönetici, öğretmen ve veli aynı kaydı görür; herkes yalnız kendi yetkisi kadarını.",
      pill: "Tek kayıt, tek yetki düzeni",
      items: [
        { icon: "chart", title: "Yönetici", text: "Kayıt, sınıf, aidat ve raporları bilgisayardan yönetir. Kimin neyi göreceğini belirler." },
        { icon: "clip", title: "Öğretmen", text: "Yoklamayı, günlük karneyi, ödevi ve notu telefonundan girer." },
        { icon: "users", title: "Veli", text: "Çocuğunun gününü, ödemelerini ve okulun duyurularını telefonundan takip eder." },
      ],
    },
    rows: [
      {
        eyebrow: "Yönetici",
        title: "Kayıttan tahsilata, okulun tamamı tek ekranda.",
        text: "Öğrenci kaydı, sınıflar, ders programı, aidat ve taksitler aynı yerde. Geciken ödeme kendiliğinden öne çıkar.",
        points: [
          "Ödenen, bekleyen ve geciken aidat tek bakışta",
          "Sınıf sınıf yoklama ve ders takibi",
          "Rol bazlı yetki: kim neyi görür, siz belirlersiniz",
        ],
        visual: { kind: "browser", shot: shots.schoolFees },
      },
      {
        eyebrow: "Öğretmen",
        title: "Yoklama ve günlük karne birkaç dokunuşla.",
        text: "Öğretmen ayrı bir programa girmez; sınıftayken telefonundan işaretler, veli aynı anda görür.",
        points: [
          "Yoklama: herkes geldi sayılır, gelmeyeni seçersiniz",
          "Günlük karne bütün sınıfa tek seferde",
          "Ödev, sınav notu ve anı paylaşımı aynı uygulamada",
        ],
        visual: { kind: "phones", shots: [shots.teacherAttendance, shots.teacherDaily] },
      },
      {
        eyebrow: "Veli",
        title: "Veli, çocuğunun gününü telefonundan takip eder.",
        text: "Çocuğun devamı, yemeği, ödevi ve sınav sonucu velinin telefonunda. Aidatını görür, ödeme bildirimini oradan yapar.",
        points: [
          "Okul çıkışı: “Geliyorum” ve “Geldim” bildirimi",
          "Taksit takvimi ve dekont gönderme",
          "Öğretmenle yazışma, anket ve etkinlik yanıtı",
        ],
        visual: { kind: "phones", shots: [shots.parentHome, shots.parentPayments] },
      },
      {
        eyebrow: "Öğrenci teslim",
        title: "Çocuğu kimin, kaçta, kime teslim ettiği kayıtta.",
        text: "Çıkışta veli “Geliyorum”, kapıya varınca “Geldim” der; görevli telefonundaki bekleyenler listesinde görür, “Teslim et” der.",
        points: [
          "Başkası alacaksa veli o güne özel, tek kullanımlık kod üretir",
          "Sürekli alan kişiyi veli bir kez yetkili ekler",
          "Teslim alamaz işaretli veli için personele uyarı çıkar",
        ],
        visual: { kind: "phones", shots: [shots.teacherPickup, shots.parentAttendance] },
      },
    ],
    day: {
      eyebrow: "Bir okul günü",
      title: "Sabah yoklamadan akşam ödeve.",
      text: "Gün boyunca olan her şey aynı kayda düşer; kimse kimseyi aramak zorunda kalmaz.",
      moments: [
        { time: "08.30", icon: "clip", title: "Yoklama", text: "Öğretmen işaretler, gelmeyen çocuğun velisi haberdar olur." },
        { time: "12.15", icon: "fork", title: "Yemek ve günlük karne", text: "Ne yedi, uyudu mu: veli öğleden sonra görür." },
        { time: "14.00", icon: "img", title: "Anı", text: "Sınıftan bir kare, velilerin telefonunda." },
        { time: "15.40", icon: "door", title: "Okul çıkışı", text: "Veli “Geliyorum” der, kapıda bekleyen görünür." },
        { time: "Akşam", icon: "card", title: "Ödev ve aidat", text: "Ödev listesi ve sıradaki taksit tek ekranda." },
      ],
    },
    modules: {
      title: "İhtiyacınız olanı açın.",
      text: "Her modül tek tek açılıp kapanır. Kullanmadığınız, ekranda yer tutmaz.",
      items: [
        { icon: "clip", title: "Yoklama", text: "Ders ders, sınıf sınıf" },
        { icon: "book", title: "Günlük karne", text: "Yemek, uyku, etkinlik" },
        { icon: "img", title: "Anılar", text: "Fotoğraf izniyle paylaşım" },
        { icon: "chat", title: "Mesajlar", text: "Veli ve öğretmen yazışması" },
        { icon: "task", title: "Ödev", text: "Verme ve kontrol" },
        { icon: "chart", title: "Sınav ve karne", text: "Sonuç, ortalama, dönem karnesi" },
        { icon: "cal", title: "Etkinlik ve takvim", text: "Katılım yanıtı" },
        { icon: "fork", title: "Yemek menüsü", text: "Alerjen uyarısıyla" },
        { icon: "pill", title: "İlaç takibi", text: "İstek ve verildi kaydı" },
        { icon: "door", title: "Öğrenci teslim", text: "Kapıda kim bekliyor" },
        { icon: "card", title: "Aidat ve taksit", text: "Plan, tahsilat, dekont" },
        { icon: "bell", title: "Duyuru ve anket", text: "Okul sorar, veli yanıtlar" },
      ],
    },
    steps: {
      text: "Kurulum yok; Sayos tarayıcıda çalışır, telefonda ana ekrana eklenir.",
      items: [
        { title: "Hesabınızı açın", text: "Kurumunuz 30 gün boyunca Eğitim paketinin tamamını dener." },
        { title: "Verinizi aktarın", text: "Öğrencileri Excel’den içe aktarırsınız; isterseniz listenizi gönderin, aktarımı birlikte yapalım." },
        { title: "Öğretmen ve velileri davet edin", text: "Öğretmen ve veli kendi telefonundan, kendi rolüyle girer." },
      ],
      team: [
        { icon: "clip", label: "Öğretmen" },
        { icon: "users", label: "Veli" },
        { icon: "chart", label: "Yönetici", green: true },
      ],
    },
    faq: education.faq,
    closing: { title: "Okulunuzu Sayos’a taşıyın.", text: "30 gün ücretsiz deneyin; aktarımı birlikte yaparız." },
  },
  {
    slug: "office-management",
    tone: "ofis",
    hero: {
      pill: "Ofisler ve işletmeler için",
      title: office.seo.h1,
      lead: office.lead,
      desk: shots.officeHome,
      phone: shots.officeRequests,
      chips: [
        { icon: "cal", tone: "ofis", title: "İzin talebi", text: "Telefondan gönderildi" },
        { icon: "task", tone: "ofis", title: "Onay bekliyor", text: "Masraf talebi" },
      ],
    },
    roles: {
      eyebrow: "Sayos Ofis",
      title: "Bütün ekip içeride.",
      text: "Sayos yalnız yöneticinin değil, bütün ekibin aracı. Herkes kendi işini kendi ekranından yürütür.",
      pill: "Tek kayıt, tek yetki düzeni",
      items: [
        { icon: "chart", title: "Yönetici", text: "Kim kaç iş bitirdi, nerede gecikme var, hangi onay kimde bekliyor: raporlardan görür, onayı tek listeden verir." },
        { icon: "task", title: "Ekip", text: "Görevini kendi ekranından yürütür; izin, avans ve masraf talebini telefondan gönderir." },
        { icon: "card", title: "Muhasebe", text: "Cari bakiyeleri, tahsilat ve ödeme planlarını, kasa ve bankayı izler." },
      ],
    },
    rows: [
      {
        eyebrow: "Görev",
        title: "Ekibiniz bugün ne yaptı?",
        text: office.firstLead,
        points: [
          "Görev özeti: kişi bazında biten, geciken ve açık işler tek raporda",
          "Görev kişiye ya da takıma verilir; uygun olan Üstlen ile alır",
          "Ana Sayfa › Ekip bugün: kim izinde, ne zaman dönüyor",
        ],
        visual: { kind: "browser", shot: shots.officeTasks },
      },
      {
        eyebrow: "Talep ve onay",
        title: "İzin telefondan istenir, tek dokunuşla onaylanır.",
        text: "İzin, avans, masraf ve satın alma talepleri hazır gelir. Kendi formunuzu ve onaylayıcılarını da tanımlarsınız.",
        points: [
          "Onayımı bekleyenler: hangi onay kimde, tek listede",
          "Onay süreleri raporu: hangi talep ne kadar bekledi",
          "Puantaj: giriş-çıkış saati ve yevmiye, personelin kartında",
        ],
        visual: { kind: "phones", shots: [shots.officeRequests, shots.officeTasksPhone] },
      },
      {
        eyebrow: "Tahsilat",
        title: "Vade gelmeden önünüzde.",
        text: "Taksitli anlaşmayı bir kez kurarsınız, taksitler tek seferde oluşur. Vadesi gelen ödeme Ana Sayfa’ya düşer.",
        points: [
          "Cari: bakiye ve hesap ekstresi her müşteri ve tedarikçide",
          "Taksit, kira, aidat ve abonelik vadesinde hatırlatılır",
          "Kasa ve banka: paranın hangi kasada, hangi hesapta durduğu",
        ],
        visual: { kind: "browser", shot: shots.officePlans },
      },
    ],
    day: {
      eyebrow: "Bir iş günü",
      title: "Sabah görevden akşam rapora.",
      text: "Gün boyunca olan her şey aynı kayda düşer; kimseyi aramadan görürsünüz.",
      moments: [
        { time: "09.00", icon: "task", title: "Görevler", text: "İş kişiye ya da takıma verilir; sorumlusu ve bitiş tarihi bellidir." },
        { time: "11.30", icon: "cal", title: "İzin talebi", text: "Personel telefondan ister, yönetici tek dokunuşla onaylar." },
        { time: "14.00", icon: "chat", title: "Görüşme", text: "Not müşterinin kartına yazılır, takip günü seçilir." },
        { time: "16.00", icon: "card", title: "Tahsilat", text: "Anında kayıtta, bakiyeye hemen yansır." },
        { time: "Akşam", icon: "chart", title: "Rapor", text: "Görev özeti: kişi kişi biten ve geciken iş." },
      ],
    },
    modules: {
      title: "İhtiyacınız olanı açın.",
      text: "Her modül tek tek açılıp kapanır. Kullanmadığınız, ekranda yer tutmaz.",
      items: [
        { icon: "task", title: "Görevler", text: "Kişiye ya da takıma" },
        { icon: "cal", title: "Takvim", text: "Ekip aynı panoda" },
        { icon: "users", title: "Personel ve izin", text: "İzin talebi telefondan" },
        { icon: "clip", title: "Puantaj", text: "Giriş-çıkış ve yevmiye" },
        { icon: "shield", title: "Talepler ve onaylar", text: "Avans, masraf, satın alma" },
        { icon: "bag", title: "Projeler", text: "İlerleme, bütçe, geçmiş" },
        { icon: "book", title: "Belgeler ve sözleşmeler", text: "Sözleşme ne zaman bitiyor" },
        { icon: "card", title: "Tahsilat planları", text: "Taksit, kira, aidat" },
        { icon: "door", title: "Kasa ve banka", text: "Para hangi hesapta" },
        { icon: "chat", title: "Teklif", text: "Kendi antetinizle" },
        { icon: "chart", title: "Raporlar", text: "Alacak, nakit, müşavir paketi" },
        { icon: "bell", title: "Duyurular", text: "Ekibe tek yerden" },
      ],
    },
    steps: {
      text: "Kurulum yok; Sayos tarayıcıda çalışır, telefonda ana ekrana eklenir.",
      items: [
        trialStep,
        { title: "Verinizi aktarın", text: "Müşteri, tedarikçi ve açılış bakiyelerini Excel şablonuyla içe aktarırsınız; isterseniz birlikte taşırız." },
        { title: "Ekibinizi davet edin", text: "Herkes kendi telefonundan, kendi rolüyle girer." },
      ],
      team: [
        { icon: "chart", label: "Yönetici" },
        { icon: "task", label: "Ekip" },
        { icon: "card", label: "Muhasebe" },
      ],
    },
    faq: office.faq,
    closing: { title: "Ofisinizi Sayos’a taşıyın.", text: "30 gün ücretsiz deneyin; aktarımı birlikte yaparız." },
  },
  {
    slug: "crm",
    tone: "crm",
    hero: {
      pill: "Satış ekipleri için",
      title: crm.seo.h1,
      lead: crm.lead,
      desk: shots.customerTalks,
      phone: shots.customerCard,
      chips: [
        { icon: "chat", tone: "crm", title: "Görüşme kaydedildi", text: "Müşteri kartında" },
        { icon: "cal", tone: "crm", title: "Takip günü geldi", text: "Son görüşmeler listesinde" },
      ],
    },
    roles: {
      eyebrow: "Sayos CRM",
      title: "Müşteri bilgisi bir kişinin aklında kalmaz.",
      text: "Görüşmeyi kim yaptıysa müşteri kartına yazar. Ertesi gün telefonu başka biri açsa da konu kaldığı yerden devam eder.",
      pill: "Tek müşteri kartı, ortak kayıt",
      items: [
        { icon: "chat", title: "Görüşen", text: "Görüşmeyi kişisi ve notuyla müşteri kartına yazar, takip gününü seçer." },
        { icon: "users", title: "Ekip", text: "Kim bakarsa baksın aynı bilgiyi görür: iletişim bilgileri, kişiler, notlar ve görüşme geçmişi." },
        { icon: "chart", title: "Yönetici", text: "Kimle en son ne konuşuldu, sırada ne var: Ana Sayfa’daki Son görüşmeler listesinde görür." },
      ],
    },
    rows: [
      {
        eyebrow: "Görüşme",
        title: "Her görüşme kayıtta.",
        text: crm.firstLead,
        points: [
          "Görüşme kaydı: müşteri kartında, kişisi ve notuyla",
          "Takip günü gelen görüşmeler listede önünüze çıkar",
          "Ana Sayfa › Son görüşmeler: kimle en son ne konuşuldu",
        ],
        visual: { kind: "browser", shot: shots.customerTalks },
      },
      {
        eyebrow: "Satış fırsatları",
        title: "İlk görüşmeden teklife, satışın bütün adımları.",
        text: "Kiminle ne konuşuldu, sırada ne var, hangi teklif bekliyor: müşteri kartında ve ana sayfanızda.",
        points: [
          "Her görüşme müşteri kartına kaydedilir",
          "Takip günü gelince ana sayfanıza düşer",
          "Satış fırsatları aşama aşama izlenir, teklif tek dokunuşla hazırlanır",
        ],
        visual: {
          kind: "pipeline",
          stages: [
            { title: "Görüşme", cards: 3 },
            { title: "Teklif", cards: 2 },
            { title: "Kazanıldı", cards: 1, hot: true },
          ],
          phone: shots.customerCard,
        },
      },
      {
        eyebrow: "Teklif",
        title: "Teklif kendi antetinizle, kabul linkten.",
        text: "Kendi antetinizle teklif hazırlarsınız, müşteri linkten açıp kabul eder; kabul edilen teklif satışa dönüşür.",
        points: [
          "Teklif ücretli paketlerin hepsinde dahildir",
          "Ayarlar › Modüller’den açarsınız",
          "Müşterinin e-postaları kartında görünür (E-posta ek hizmeti)",
        ],
        visual: { kind: "browser", shot: shots.offer },
      },
    ],
    day: {
      eyebrow: "Bir satış günü",
      title: "Takip gününden kabul edilen teklife.",
      text: "Görüşme, takip ve teklif aynı müşteri kartında durur.",
      moments: [
        { time: "09.30", icon: "cal", title: "Takip günü", text: "Günü gelen görüşme listede önünüze çıkar." },
        { time: "11.00", icon: "chat", title: "Görüşme", text: "Kişisi ve notuyla müşteri kartına yazılır." },
        { time: "14.00", icon: "clip", title: "Teklif", text: "Kendi antetinizle hazırlanır, müşteri linkten açar." },
        { time: "16.30", icon: "check", title: "Kabul", text: "Kabul edilen teklif satışa dönüşür." },
      ],
    },
    modules: {
      title: "İhtiyacınız olanı açın.",
      text: "Her modül tek tek açılıp kapanır. Kullanmadığınız, ekranda yer tutmaz.",
      items: [
        { icon: "users", title: "Müşteri kartı", text: "Kişiler, notlar, geçmiş" },
        { icon: "chat", title: "Görüşmeler", text: "Kişisi ve notuyla" },
        { icon: "cal", title: "Takip günü", text: "Günü gelen önünüzde" },
        { icon: "chart", title: "Satış fırsatları", text: "Aşama aşama" },
        { icon: "clip", title: "Teklif", text: "Kendi antetinizle" },
        { icon: "bell", title: "Randevu", text: "Boş saatten verilir" },
        { icon: "book", title: "E-posta", text: "Müşterinin kartında, ek hizmet" },
        { icon: "door", title: "Müşteri portalı", text: "Ekstresini kendisi görür" },
      ],
    },
    steps: {
      text: "Kurulum yok; Sayos tarayıcıda çalışır, telefonda ana ekrana eklenir.",
      items: [
        trialStep,
        { title: "Verinizi aktarın", text: "Müşteri listenizi birlikte taşırız." },
        { title: "Ekibinizi davet edin", text: "Herkes kendi telefonundan, kendi rolüyle girer." },
      ],
      team: [
        { icon: "chat", label: "Satış" },
        { icon: "users", label: "Ekip" },
        { icon: "chart", label: "Yönetici" },
      ],
    },
    faq: crm.faq,
    closing: { title: "Satış ekibinizi Sayos’a taşıyın.", text: "30 gün ücretsiz deneyin; aktarımı birlikte yaparız." },
  },
];

export const solutionPageBySlug = (slug: string) => solutionPages.find((p) => p.slug === slug);
