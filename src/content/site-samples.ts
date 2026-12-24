/**
 * Sample records inside the site's drawn screens (steps and sales board). Every name and firm is made up; mail
 * addresses end in .example. Amounts here are deals on the sample board, never a Sayos price.
 */
export type SyMember = { name: string; role: string; joined?: boolean };
export type SyStepSample = {
  org: { label: string; name: string; mail: string };
  /** The list carried over: the spreadsheet's file name, its column letters' headings, rows, and the result line. */
  list: { file: string; heads: [string, string]; rows: [string, string][]; done: string };
  team: [SyMember, SyMember, SyMember];
};

export const stepSamples = {
  education: {
    org: { label: "Kurum adı", name: "Lila Bahçe Okulları", mail: "ece@lilabahce.example" },
    list: {
      file: "ogrenci-listesi.xlsx",
      heads: ["Öğrenci", "Sınıf"],
      rows: [
        ["Defne Aksoy", "6-A"],
        ["Kerem Yalın", "6-A"],
        ["Mira Tuna", "5-B"],
      ],
      done: "128 öğrenci aktarıldı",
    },
    team: [
      { name: "Selin Arca", role: "Öğretmen", joined: true },
      { name: "Onur Aksoy", role: "Veli", joined: true },
      { name: "Ece Demirel", role: "Yönetici" },
    ],
  },
  office: {
    org: { label: "Firma adı", name: "Çınaraltı Mobilya", mail: "ece@cinaralti.example" },
    list: {
      file: "musteri-listesi.xlsx",
      heads: ["Müşteri", "Şehir"],
      rows: [
        ["Kuzey Yapı", "Bolu"],
        ["Ada Kırtasiye", "Düzce"],
        ["Mavi Atölye", "Ankara"],
      ],
      done: "86 müşteri aktarıldı",
    },
    team: [
      { name: "Ece Demirel", role: "Yönetici", joined: true },
      { name: "Selin Arca", role: "Muhasebe", joined: true },
      { name: "Onur Tuna", role: "Ekip" },
    ],
  },
  crm: {
    org: { label: "Firma adı", name: "Çınaraltı Mobilya", mail: "ece@cinaralti.example" },
    list: {
      file: "musteri-listesi.xlsx",
      heads: ["Müşteri", "Yetkili"],
      rows: [
        ["Kuzey Yapı", "Derya Ak"],
        ["Ada Kırtasiye", "Mert Su"],
        ["Mavi Atölye", "Pınar Ada"],
      ],
      done: "86 müşteri aktarıldı",
    },
    team: [
      { name: "Selin Arca", role: "Satış", joined: true },
      { name: "Onur Tuna", role: "Satış", joined: true },
      { name: "Ece Demirel", role: "Yönetici" },
    ],
  },
} satisfies Record<string, SyStepSample>;

export type SyDeal = { firm: string; what: string; amount: string; owner: string; next: string; won?: boolean };
/** The sales board: three stages. The last deal of "Teklif" is the one that moves on to "Kazanıldı". */
export const salesBoard: { title: string; deals: SyDeal[] }[] = [
  {
    title: "Görüşme",
    deals: [
      { firm: "Kuzey Yapı", what: "Ofis mobilyası", amount: "184.000 TL", owner: "Selin Arca", next: "Bugün ara" },
      { firm: "Ada Kırtasiye", what: "Raf sistemi", amount: "42.500 TL", owner: "Onur Tuna", next: "28 Aralık" },
    ],
  },
  {
    title: "Teklif",
    deals: [
      { firm: "Mavi Atölye", what: "Çalışma masası", amount: "96.000 TL", owner: "Selin Arca", next: "Yanıt bekliyor" },
      { firm: "Deniz Otel", what: "Lobi takımı", amount: "310.000 TL", owner: "Onur Tuna", next: "Kabul edildi", won: true },
    ],
  },
  {
    title: "Kazanıldı",
    deals: [{ firm: "Poyraz Kafe", what: "Masa ve sandalye", amount: "78.000 TL", owner: "Selin Arca", next: "Satışa dönüştü", won: true }],
  },
];
