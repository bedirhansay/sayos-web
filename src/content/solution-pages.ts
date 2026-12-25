import type { SyChip, SyMoment, SyShot, SyStep, SyTone } from "@/components/site/parts";
import { stepSamples, type SyStepSample } from "./site-samples";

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
    | { kind: "pipeline" };
};

export type SolutionPageContent = {
  slug: string;
  tone: SyTone;
  hero: { pill: string; title: string; lead: string; desk: SyShot; phone: SyShot; chips: [SyChip, SyChip] };
  roles: { eyebrow: string; title: string; text: string };
  rows: SolutionRow[];
  day: { eyebrow: string; title: string; text: string; moments: SyMoment[] };
  modules: { title: string; text: string };
  steps: { text: string; items: [SyStep, SyStep, SyStep]; sample: SyStepSample };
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
        { icon: "clip", tone: "egitim", title: "Yoklama alındı", text: "Papatya 3-C · 5 öğrenci" },
        { icon: "door", tone: "egitim", title: "Okul çıkışı", text: "Veli geliyor" },
      ],
    },
    roles: {
      eyebrow: "Sayos Eğitim",
      title: "Yoklama alınır, veli haberdar olur.",
      text: "Öğretmen sınıfta işaretler; yönetici listesinde, veli telefonunda görür. Okul çıkışına ve aidata da sekmelerden bakın: herkes yalnız kendi yetkisi kadarını görür.",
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
      text: "Modülleri açıp kapatın, ekranlar karşınızda değişsin. Kullanmadığınız modül hiçbir ekranda yer tutmaz.",
    },
    steps: {
      text: "Kurulum yok; Sayos tarayıcıda çalışır, telefonda ana ekrana eklenir.",
      items: [
        { title: "Hesabınızı açın", text: "Kurumunuz 30 gün boyunca Eğitim paketinin tamamını dener." },
        { title: "Verinizi aktarın", text: "Öğrencileri Excel’den içe aktarırsınız; isterseniz listenizi gönderin, aktarımı birlikte yapalım." },
        { title: "Öğretmen ve velileri davet edin", text: "Öğretmen ve veli kendi telefonundan, kendi rolüyle girer." },
      ],
      sample: stepSamples.education,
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
      text: "Modülleri açıp kapatın, ekranlar karşınızda değişsin. Kullanmadığınız modül hiçbir ekranda yer tutmaz.",
    },
    steps: {
      text: "Kurulum yok; Sayos tarayıcıda çalışır, telefonda ana ekrana eklenir.",
      items: [
        trialStep,
        { title: "Verinizi aktarın", text: "Müşteri, tedarikçi ve açılış bakiyelerini Excel şablonuyla içe aktarırsınız; isterseniz birlikte taşırız." },
        { title: "Ekibinizi davet edin", text: "Herkes kendi telefonundan, kendi rolüyle girer." },
      ],
      sample: stepSamples.office,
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
        visual: { kind: "pipeline" },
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
      text: "Modülleri açıp kapatın, ekranlar karşınızda değişsin. Kullanmadığınız modül hiçbir ekranda yer tutmaz.",
    },
    steps: {
      text: "Kurulum yok; Sayos tarayıcıda çalışır, telefonda ana ekrana eklenir.",
      items: [
        trialStep,
        { title: "Verinizi aktarın", text: "Müşteri listenizi birlikte taşırız." },
        { title: "Ekibinizi davet edin", text: "Herkes kendi telefonundan, kendi rolüyle girer." },
      ],
      sample: stepSamples.crm,
    },
    faq: crm.faq,
    closing: { title: "Satış ekibinizi Sayos’a taşıyın.", text: "30 gün ücretsiz deneyin; aktarımı birlikte yaparız." },
  },
];

export const solutionPageBySlug = (slug: string) => solutionPages.find((p) => p.slug === slug);
