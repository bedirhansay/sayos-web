// Turns the promo deliverables' text (tutorial README, film subtitles) into
// JSON the site renders: src/content/generated/*.json.  pnpm content
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = process.env.SAYOS_SRC ?? resolve(root, "..");
const outDir = join(root, "src/content/generated");
mkdirSync(outDir, { recursive: true });
// The product is SAYOS since 2026-12-09; the promo sources still say "Kâhya" (with the case suffix after it).
const SUFFIX = { "da": "ta", "daki": "taki", "dan": "tan", "yı": "u", "ya": "a", "nın": "un", "yla": "la" };
const brand = (s) =>
  s
    .replace(/K[âa]hya AI/g, "SAYOS AI")
    .replace(/K[âa]hya(['’])(daki|da|dan|yı|ya|nın|yla)\b/g, (_, q, x) => `SAYOS${q}${SUFFIX[x]}`)
    .replace(/K[âa]hya/g, "SAYOS")
    .replace(/Câri/g, "Cari")
    .replace(/câri/g, "cari")
    // House style: "ya da" and "ve", not "veya" and "&" (2026-11-12 audit P2-12).
    .replace(/ veya /g, " ya da ")
    .replace(/ & /g, " ve ");

// The tutorials' folders are Turkish; the site's addresses are English.
const TRAINING_SLUGS = {
  "baslarken": "getting-started", "ana-sayfa-ve-kisayollar": "home-and-shortcuts", "e-posta": "email",
  "gorevler-takimlar-ve-takvim": "tasks-teams-and-calendar", "projeler": "projects", "cari": "accounts",
  "odeme-planlari-ve-vadeler": "payment-plans-and-due-dates", "masraflar-ve-kategoriler": "expenses-and-categories",
  "dokumanlar-sozlesmeler-ve-demirbas": "documents-contracts-and-assets", "personel-ve-izinler": "staff-and-leave",
  "talepler-ve-onaylar": "requests-and-approvals", "raporlar": "reports", "ayarlar-ve-araclar": "settings-and-tools",
};
const trainingSlug = (tr) => {
  const en = TRAINING_SLUGS[tr];
  if (!en) throw new Error(`No English slug for tutorial "${tr}": add it to TRAINING_SLUGS in scripts/build-content.mjs`);
  return en;
};

const slugify = (s) =>
  s
    .toLocaleLowerCase("tr")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .replace(/â/g, "a")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Tutorials
const md = brand(
  readFileSync(join(src, "promo-video/out/07-ogrenim/BENIOKU.md"), "utf8"),
);
const table = new Map();
for (const m of md.matchAll(
  /^\| (\d\d) · (.+?) \| `(.+?)\.mp4` \| (\d+):(\d\d) \|/gm,
)) {
  table.set(m[1], { file: m[3], seconds: Number(m[4]) * 60 + Number(m[5]) });
}
const tutorials = [];
const sections = md.split(/^### /m).slice(1);
for (const section of sections) {
  const [head, ...rest] = section.split("\n");
  const hm = head.match(/^(\d\d) · (.+)$/);
  if (!hm) continue;
  const body = rest.join("\n").split(/^---$/m)[0];
  const lessons = [];
  for (const block of body.split(/^\*\*/m).slice(1)) {
    const [title, ...lines] = block.split("\n");
    const steps = lines
      .map((l) => l.match(/^\d+\. (.+)$/)?.[1])
      .filter(Boolean);
    lessons.push({ title: title.replace(/\*\*$/, "").trim(), steps });
  }
  const meta = table.get(hm[1]);
  tutorials.push({
    no: hm[1],
    // The address is English (/training/<slug>); the Turkish heading's slug only keys the map.
    slug: trainingSlug(slugify(hm[2].replace(/:.*/, ""))),
    title: hm[2],
    file: meta.file,
    seconds: meta.seconds,
    lessons,
  });
}
writeFileSync(
  join(outDir, "tutorials.json"),
  JSON.stringify(tutorials, null, 2) + "\n",
);

// Film transcripts
function transcript(path) {
  const cues = readFileSync(path, "utf8")
    .replace(/\r/g, "")
    .trim()
    .split(/\n\n+/);
  return cues.map((cue) => {
    const lines = cue.split("\n");
    const start = lines[1].match(/^(\d\d):(\d\d):(\d\d)/);
    return {
      t: Number(start[1]) * 3600 + Number(start[2]) * 60 + Number(start[3]),
      text: brand(lines.slice(2).join(" ")),
    };
  });
}
writeFileSync(
  join(outDir, "films.json"),
  JSON.stringify(
    {
      tanitim: transcript(
        join(src, "promo-video/out/01-ana-film/Kahya-tanitim.srt"),
      ),
      reklam: transcript(
        join(src, "promo-video/out/02-reklam/Kahya-reklam.srt"),
      ),
    },
    null,
    2,
  ) + "\n",
);
console.log(`content ok: ${tutorials.length} tutorials`);
