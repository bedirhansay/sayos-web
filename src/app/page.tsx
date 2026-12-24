import type { Metadata } from "next";

import { JsonLd } from "@/components/JsonLd";
import {
  SyBand,
  SyBrowser,
  SyClosing,
  SyDay,
  SyFaq,
  SyHead,
  SyHero,
  SyModules,
  SyPage,
  SyPipeline,
  SyRoles,
  SyRow,
  SySection,
  SySolutionCards,
  SyStage,
  SySteps,
} from "@/components/site/parts";
import { shots } from "@/content/site-shots";
import { generalFaq } from "@/content/faq";
import { faqLd, pageMetadata, softwareLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({
    path: "/",
    title: "Sayos | Ofis yönetimi: cari, görev, CRM ve personel takibi",
    description: site.description,
  }),
  title: {
    absolute: "Sayos | Ofis yönetimi: cari, görev, CRM ve personel takibi",
  },
};

const start = { href: site.app.register, label: "Ücretsiz başlayın" };
const demo = { href: "/contact", label: "Tanıtım isteyin" };

const faq = generalFaq.slice(0, 6);

/** The home page (design 2026-12-24): content only; every block is a shared part (src/components/site). */
export default function HomePage() {
  return (
    <SyPage>
      <JsonLd data={[softwareLd(), faqLd(faq)]} />

      <SyHero
        pill="Ofisler, okullar ve kurslar için"
        title="Ofisinizi de okulunuzu da tek sistemden yönetin."
        lead="Sayos; görevi, onayı, müşteriyi ve tahsilatı bir araya getirir. Okullar için kayıt, yoklama, veli iletişimi ve aidat da aynı sistemde."
        primary={start}
        secondary={demo}
        desk={shots.officeHome}
        phone={shots.parentHome}
        chips={[
          { icon: "clip", tone: "egitim", title: "Yoklama alındı", text: "Papatya 3-C · 12 öğrenci" },
          { icon: "task", tone: "ofis", title: "Onay bekliyor", text: "Masraf talebi" },
        ]}
      />

      <SySolutionCards
        cards={[
          {
            tone: "egitim",
            icon: "book",
            title: "Sayos Eğitim",
            text: "Okullar, kreşler ve kurslar için: kayıt, yoklama, günlük karne, veli iletişimi, aidat ve taksit.",
            href: "/solutions/education",
            cta: "Eğitim çözümünü inceleyin",
          },
          {
            tone: "ofis",
            icon: "bag",
            title: "Sayos Ofis",
            text: "Ofisler ve işletmeler için: görev, onay, talep, tahsilat ve ödeme planı, kasa ve banka.",
            href: "/solutions/office-management",
            cta: "Ofis çözümünü inceleyin",
          },
          {
            tone: "crm",
            icon: "users",
            title: "Sayos CRM",
            text: "Satış ekipleri için: müşteri kartı, görüşmeler, takip günü, satış fırsatları, teklif ve randevu.",
            href: "/solutions/crm",
            cta: "CRM çözümünü inceleyin",
          },
        ]}
      />

      <SySection>
        <SyHead
          center
          eyebrow="Sayos Eğitim"
          title="Üç rol, tek sistem."
          text="Yönetici, öğretmen ve veli aynı kaydı görür; herkes yalnız kendi yetkisi kadarını."
        />
        <SyRoles
          pill="Tek kayıt, tek yetki düzeni"
          roles={[
            { icon: "chart", title: "Yönetici", text: "Kayıt, sınıf, aidat ve raporları bilgisayardan yönetir. Kimin neyi göreceğini belirler." },
            { icon: "clip", title: "Öğretmen", text: "Yoklamayı, günlük karneyi, ödevi ve notu telefonundan girer." },
            { icon: "users", title: "Veli", text: "Çocuğunun gününü, ödemelerini ve okulun duyurularını telefonundan takip eder." },
          ]}
        />
      </SySection>

      <SyRow
        eyebrow="Yönetici"
        title="Kayıttan tahsilata, okulun tamamı tek ekranda."
        text="Öğrenci kaydı, sınıflar, ders programı, aidat ve taksitler aynı yerde. Geciken ödeme kendiliğinden öne çıkar."
        points={[
          "Ödenen, bekleyen ve geciken aidat tek bakışta",
          "Sınıf sınıf yoklama ve ders takibi",
          "Rol bazlı yetki: kim neyi görür, siz belirlersiniz",
        ]}
      >
        <SyBrowser shot={shots.schoolFees} />
      </SyRow>
      <SyRow
        flip
        eyebrow="Öğretmen"
        title="Yoklama ve günlük karne birkaç dokunuşla."
        text="Öğretmen ayrı bir programa girmez; sınıftayken telefonundan işaretler, veli aynı anda görür."
        points={[
          "Yoklama: herkes geldi sayılır, gelmeyeni seçersiniz",
          "Günlük karne bütün sınıfa tek seferde",
          "Ödev, sınav notu ve anı paylaşımı aynı uygulamada",
        ]}
      >
        <SyStage phones={[shots.teacherAttendance, shots.teacherDaily]} />
      </SyRow>
      <SyRow
        eyebrow="Veli"
        title="Veli, çocuğunun gününü telefonundan takip eder."
        text="Çocuğun devamı, yemeği, ödevi ve sınav sonucu velinin telefonunda. Aidatını görür, ödeme bildirimini oradan yapar."
        points={[
          "Okul çıkışı: “Geliyorum” ve “Geldim” bildirimi",
          "Taksit takvimi ve dekont gönderme",
          "Öğretmenle yazışma, anket ve etkinlik yanıtı",
        ]}
      >
        <SyStage phones={[shots.parentHome, shots.parentPayments]} />
      </SyRow>

      <SySection>
        <SyHead
          center
          eyebrow="Bir okul günü"
          title="Sabah yoklamadan akşam ödeve."
          text="Gün boyunca olan her şey aynı kayda düşer; kimse kimseyi aramak zorunda kalmaz."
        />
        <SyDay
          moments={[
            { time: "08.30", icon: "clip", title: "Yoklama", text: "Öğretmen işaretler, gelmeyen çocuğun velisi haberdar olur." },
            { time: "12.15", icon: "fork", title: "Yemek ve günlük karne", text: "Ne yedi, uyudu mu: veli öğleden sonra görür." },
            { time: "14.00", icon: "img", title: "Anı", text: "Sınıftan bir kare, velilerin telefonunda." },
            { time: "15.40", icon: "door", title: "Okul çıkışı", text: "Veli “Geliyorum” der, kapıda bekleyen görünür." },
            { time: "Akşam", icon: "card", title: "Ödev ve aidat", text: "Ödev listesi ve sıradaki taksit tek ekranda." },
          ]}
        />
      </SySection>

      <SySection>
        <SyHead
          center
          eyebrow="Modüller"
          title="İhtiyacınız olanı açın."
          text="Her modül tek tek açılıp kapanır. Kullanmadığınız, ekranda yer tutmaz."
        />
        <SyModules
          modules={[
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
          ]}
        />
      </SySection>

      <SyBand
        eyebrow="Ofisler için Sayos"
        title="Görev, onay ve tahsilat aynı ekranda."
        text="Okul dışındaki işletmeler için: kim ne yapıyor, hangi onay kimde bekliyor, kimden ne zaman tahsilat var."
        action={{ href: "/solutions/office-management", label: "Ofis çözümünü inceleyin" }}
        points={[
          { icon: "task", title: "Görev ve onay", text: "İzin, masraf ve avans tek dokunuşla onaylanır." },
          { icon: "users", title: "Müşteri", text: "Her görüşme kayıtta, takip günü ana sayfada." },
          { icon: "card", title: "Tahsilat", text: "Vadesi geçen, ana sayfanıza düşer." },
        ]}
        desk={shots.officeHome}
        phone={shots.officeRequests}
      />

      <SyRow
        flip
        tone="crm"
        eyebrow="Sayos CRM"
        title="İlk görüşmeden teklife, satışın bütün adımları."
        text="Kiminle ne konuşuldu, sırada ne var, hangi teklif bekliyor: müşteri kartında ve ana sayfanızda."
        points={[
          "Her görüşme müşteri kartına kaydedilir",
          "Takip günü gelince ana sayfanıza düşer",
          "Satış fırsatları aşama aşama izlenir, teklif tek dokunuşla hazırlanır",
        ]}
      >
        <SyPipeline
          stages={[
            { title: "Görüşme", cards: 3 },
            { title: "Teklif", cards: 2 },
            { title: "Kazanıldı", cards: 1, hot: true },
          ]}
          phone={shots.customerCard}
        />
      </SyRow>

      <SySection>
        <SyHead
          center
          eyebrow="Başlamak"
          title="Üç adımda kullanıma hazır."
          text="Kurulum yok; Sayos tarayıcıda çalışır, telefonda ana ekrana eklenir."
        />
        <SySteps
          steps={[
            { title: "Hesabınızı açın", text: "30 gün Kurumsal paketi ücretsiz deneyin; süre bitince Ücretsiz pakette devam edersiniz." },
            { title: "Verinizi aktarın", text: "Öğrenci, veli ya da müşteri listenizi birlikte taşırız." },
            { title: "Ekibinizi davet edin", text: "Öğretmen ve veli kendi telefonundan, kendi rolüyle girer." },
          ]}
          team={[
            { icon: "clip", label: "Öğretmen" },
            { icon: "users", label: "Veli" },
            { icon: "task", label: "Ekip", green: true },
          ]}
        />
      </SySection>

      <SySection tone="ofis">
        <SyHead center eyebrow="Sık sorulanlar" title="Merak edilenler." />
        <SyFaq items={faq} />
      </SySection>

      <SyClosing title="Kurumunuzu Sayos’a taşıyın." text="30 gün ücretsiz deneyin; aktarımı birlikte yaparız." primary={start} secondary={demo} />
    </SyPage>
  );
}
