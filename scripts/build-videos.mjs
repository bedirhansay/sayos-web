// Films and training videos: the promo deliverables → public/media + src/content/generated/{tutorials,films}.json.
//   pnpm videos [--force]          (SAYOS_SRC = the sayos projects folder; defaults to this repo's parent)
//
// One rule for every video (owner 2026-12-09: "yenilendikçe koyalım ama hepsi aynı detaylı şekilde"):
// a video goes on the site only when its deliverable is complete. Nothing is listed by hand per release.
//   Training video NN: medya/egitim-videolari/NN-ad/NN-ad.mp4 + its "### NN · Title" section (lessons + numbered steps) in
//     medya/egitim-videolari/BENIOKU.md + a row in its table; NN-ad.srt next to it adds captions.
//   Film: medya/<dir>/<name>.mp4 + <name>.srt (transcript; captions unless `burnedIn`) + bolumler.txt ("M:SS Chapter");
//     kapak.jpg is the poster when present, else the opening title card.
// Lesson text never disappears with a video: a tutorial without a Sayos render keeps its steps (the text already in
// tutorials.json) for the feature pages, with `video: false`, so no training page or link points to it.
// What is live stays live: a published video or film whose source is not on this disk keeps its last entry while its
// files are still in public/ (only a new render replaces it; taking one down is a deliberate edit of the json).
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = process.env.SAYOS_SRC ?? resolve(root, "..");
// The media root, sayos/medya (owner 2026-12-20: fixed layout, medya/BENIOKU.md). Read directly, not through the
// promo-video/out shortcut. MEDYA_DIR overrides.
const MEDYA = process.env.MEDYA_DIR ?? join(src, "medya");
const promo = (...p) => join(MEDYA, ...p);
const pub = (...p) => join(root, "public", ...p);
const gen = (...p) => join(root, "src/content/generated", ...p);
const force = process.argv.includes("--force");
// A wrong SAYOS_SRC must stop the build, not unpublish every video (a worktree's parent is not the projects folder).
if (!existsSync(promo())) {
  console.error(`✗ ${promo()} not found: set SAYOS_SRC to the sayos projects folder (or MEDYA_DIR to its medya)`);
  process.exit(1);
}

/**
 * Films: each placed on one page of the site (`place`, at its #film section). Add a row when a new film is
 * commissioned. `kind`: "module" (an add-on's film: needs bolumler.txt, numbered on the training hub) or "promo" (the
 * advertisement: no chapters). `cover`: the poster file's name in its folder (default kapak.jpg / kapak.png).
 * `also`: further pages that play the same film, each with its own heading ({ place, title, summary? }).
 */
const FILMS = [
  {
    // One promo film on two pages (owner 2026-12-10): the same files, its own heading on each page (`also`).
    slug: "sayos-tanitim",
    kind: "promo",
    dir: "tanitim-filmleri/sayos-tanitim",
    name: "SAYOS-tanitim",
    title: "Sayos, 3 dakikada",
    summary: "Ofisinizi, müşterilerinizi, cari ve kasanızı ya da eğitim kurumunuzu yönetin: güne başladığınız ana sayfadan cari, kasa ve banka, teklif ve ödeme planlarına; personelden görevlere, stoktan araçlara, e-postadan randevuya, raporlardan Sayos AI'a Sayos'un ekranları.",
    place: "/",
    also: [{ place: "/features", title: "Sayos nedir?" }],
    burnedIn: true,
  },
  {
    slug: "egitim-modulu",
    kind: "module",
    dir: "egitim-videolari/25-eğitim-modülü",
    name: "25-eğitim-modülü",
    title: "Eğitim",
    summary: "Öğrenci ve veli kaydından ödeme planına, yoklamadan veli portalına Eğitim modülü baştan sona.",
    addon: "education",
    place: "/solutions/education",
    // The site gets the clean render; subtitles come from the .srt next to it as a track (one version, owner 2026-12-20).
    burnedIn: false,
  },
];

// The tutorials' folders are Turkish; the site's addresses are English. A new video needs its address here.
const TRAINING_SLUGS = {
  "baslarken": "getting-started", "ana-sayfa-ve-kisayollar": "home-and-shortcuts", "e-posta": "email",
  "gorevler-takimlar-ve-takvim": "tasks-teams-and-calendar", "projeler": "projects", "cari": "accounts",
  "odeme-planlari-ve-vadeler": "payment-plans-and-due-dates", "masraflar-ve-kategoriler": "expenses-and-categories",
  "dokumanlar-sozlesmeler-ve-demirbas": "documents-contracts-and-assets", "personel-ve-izinler": "staff-and-leave",
  "talepler-ve-onaylar": "requests-and-approvals", "raporlar": "reports", "ayarlar-ve-araclar": "settings-and-tools",
  "sayos-ai": "sayos-ai", "egitim": "education", "kasa-banka-ve-hareketler": "cash-and-bank", "stok": "stock",
  "ayarlar-ve-destek": "settings-and-support", "randevu": "appointments", "filo": "fleet",
  "satis-firsatlari": "sales-opportunities",
  "satin-alma": "purchasing",
  "belge-kutusu": "document-inbox",
  // Portal episodes (2026-12-19): the 10 parent and 11 teacher lessons, one video each; old lesson pages 301 here.
  "veli-portali": "parent-portal", "ogretmen-portali": "teacher-portal",
};

// Renders not to take yet although they are here: a module not on sale, or a re-render the video team has not signed
// off ("siteye hazır"). A held video already on the site stays as it is; one never published stays text only. Remove
// the row on the stated signal; the next `pnpm videos` takes the render.
const HELD = {
  "15": "Kasa ve banka: sahip satışa açana kadar gizli (2026-12-10)",
};

// Closed modules (Filmler PRD FM-1, 2026-12-22): the topic leaves the site for good, its files stay on disk and its
// old address redirects (next.config.ts). Satış fırsatları closed with SA-0, Satın alma with ST-0.
const RETIRED = {
  "20": "Satış fırsatları kapandı (SA-0)",
  "21": "Satın alma kapandı (ST-0)",
};

// Deliverables may still say Kâhya in places; the site says Sayos.
const SUFFIX = { "da": "ta", "daki": "taki", "dan": "tan", "yı": "u", "ya": "a", "nın": "un", "yla": "la" };
const brand = (s) =>
  s
    .replace(/K[âa]hya AI/g, "SAYOS AI")
    .replace(/K[âa]hya(['’])(daki|da|dan|yı|ya|nın|yla)\b/g, (_, q, x) => `SAYOS${q}${SUFFIX[x]}`)
    .replace(/K[âa]hya/g, "SAYOS")
    .replace(/Câri/g, "Cari")
    .replace(/câri/g, "cari")
    .replace(/ veya /g, " ya da ")
    .replace(/ & /g, " ve ");

const slugify = (s) =>
  s
    .toLocaleLowerCase("tr")
    .replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u")
    .replace(/â/g, "a")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const trainingSlug = (title) => {
  const en = TRAINING_SLUGS[slugify(title.replace(/:.*/, ""))];
  if (!en) throw new Error(`No address for tutorial "${title}": add it to TRAINING_SLUGS in scripts/build-videos.mjs`);
  return en;
};

/** "### NN · Title" sections of a BENIOKU → { no, title, lessons, file?, seconds? }. */
function readme(path) {
  if (!existsSync(path)) return [];
  const md = brand(readFileSync(path, "utf8"));
  const table = new Map();
  for (const m of md.matchAll(/^\| (\d\d) · (.+?) \| `(.+?)\.mp4` \| (\d+):(\d\d) \|/gm))
    table.set(m[1], { file: m[3], seconds: Number(m[4]) * 60 + Number(m[5]) });
  const out = [];
  for (const section of md.split(/^### /m).slice(1)) {
    const [head, ...rest] = section.split("\n");
    const hm = head.match(/^(\d\d) · (.+)$/);
    if (!hm) continue;
    const lessons = [];
    for (const block of rest.join("\n").split(/^---$/m)[0].split(/^\*\*/m).slice(1)) {
      const [title, ...lines] = block.split("\n");
      const steps = lines.map((l) => l.match(/^\d+\. (.+)$/)?.[1]).filter(Boolean);
      lessons.push({ title: title.replace(/\*\*$/, "").trim(), steps });
    }
    if (lessons.length) out.push({ no: hm[1], title: hm[2].trim(), lessons, ...table.get(hm[1]) });
  }
  return out;
}

/** The day the render was made: the video's upload date for search engines. */
const published = (file) => new Date(statSync(file).mtimeMs).toISOString().slice(0, 10);

const probe = (file) =>
  Math.round(Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).toString()));

/** Rebuilt when missing, older than its source, or with --force. */
function stale(target, source) {
  mkdirSync(dirname(target), { recursive: true });
  return force || !existsSync(target) || statSync(target).mtimeMs < statSync(source).mtimeMs;
}

const seconds = (file) =>
  Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).toString());

/**
 * A video encode must be as long as its source: on 2026-12-13 the Eğitim film's encode stopped at 4:51 of 6:03 and the
 * cut file went live with chapters and captions past its end. A gap over a second deletes the output and stops the run.
 */
function assertSameLength(input, target) {
  const want = seconds(input), got = seconds(target);
  if (Math.abs(want - got) > 1) {
    rmSync(target, { force: true });
    throw new Error(`${target.replace(root + "/", "")}: ${got.toFixed(1)} s, source ${want.toFixed(1)} s — encode incomplete, file removed`);
  }
}

function ffmpeg(input, args, target) {
  if (!stale(target, input)) return;
  console.log("→", target.replace(root + "/", ""));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", input, ...args, target], { stdio: "inherit" });
  if (target.endsWith(".mp4")) assertSameLength(input, target);
}

const h264 = (crf, extra = []) => [
  "-c:v", "libx264", "-preset", "slow", "-crf", String(crf), "-pix_fmt", "yuv420p", "-movflags", "+faststart", ...extra,
];

function srtCues(path) {
  return readFileSync(path, "utf8")
    .replace(/\r/g, "")
    .trim()
    .split(/\n\n+/)
    .map((cue) => {
      const lines = cue.split("\n");
      const s = lines[1]?.match(/^(\d\d):(\d\d):(\d\d)/);
      return s ? { t: Number(s[1]) * 3600 + Number(s[2]) * 60 + Number(s[3]), text: brand(lines.slice(2).join(" ")) } : null;
    })
    .filter(Boolean);
}

function vtt(srt, target) {
  if (!stale(target, srt)) return;
  const body = brand(readFileSync(srt, "utf8").replace(/\r/g, "")).replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, "$1.$2");
  writeFileSync(target, "WEBVTT\n\n" + body.trim() + "\n");
}

async function poster(video, target, { cover, at, width = 1280, delogo = false }) {
  const source = cover ?? video;
  if (!stale(target, source)) return;
  console.log("→", target.replace(root + "/", ""));
  let input = cover;
  if (!cover) {
    input = target + ".png";
    // A lesson's opening card has the Sayos logo bottom left, right under the player's play button (owner 2026-12-20:
    // only "yos" showed): the poster drops it (delogo fills it from the card's gradient). The video keeps it.
    const vf = delogo ? ["-vf", "delogo=x=150:y=915:w=230:h=80"] : [];
    execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", String(at), "-i", video, "-frames:v", "1", ...vf, input]);
  }
  await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toFile(target);
  if (!cover) execFileSync("rm", [input]);
}

/** A short hash of a video's published files: it goes into their address, so a re-render is a new URL for every cache. */
const mediaVersion = (...files) => {
  const h = createHash("sha1");
  for (const f of files) if (existsSync(f)) h.update(readFileSync(f));
  return h.digest("hex").slice(0, 8);
};

/** Every render opens on its title card; by 2.5 s its text has settled. */
const OPENING_CARD_AT = 2.5;

// The portals' one video each is their "all lessons" cut (owner 2026-12-20); it keeps its address (parent-portal,
// teacher-portal) and gets this name everywhere. The Eğitim page plays it in the portal's section (src/content/films.ts).
const TITLE = { "23": "Veli portalı: tüm dersler", "24": "Öğretmen portalı: tüm dersler" };

// ── Training videos ─────────────────────────────────────────────────────────────────────────────────────────────
const NEW = promo("egitim-videolari");
// The two portal episodes are the "all lessons" cuts kept with the parent / teacher lessons (owner 2026-12-20).
const ELSEWHERE = {
  "23-veli-portali": promo("egitim-videolari/23-veli-tum-dersler/23-veli-tum-dersler"),
  "24-ogretmen-portali": promo("egitim-videolari/24-ogretmen-tum-dersler/24-ogretmen-tum-dersler"),
};
// Each lesson sits in its own folder (owner 2026-12-20): egitim-videolari/NN-ad/NN-ad.{mp4,srt}; BENIOKU.md at the root.
// Numbered folders that are not office lessons by their own name: 23/24 are read through ELSEWHERE (their site
// address stays 23-veli-portali / 24-ogretmen-portali), 25 is the Eğitim film (FILMS). Folder names may be NFD on disk.
const NOT_LESSONS = new Set(["23-veli-tum-dersler", "24-ogretmen-tum-dersler", "25-eğitim-modülü"].map((d) => d.normalize("NFC")));
const srcOf = (render) => ELSEWHERE[render] ?? join(NEW, render, render);
const renders = [
  ...(existsSync(NEW) ? readdirSync(NEW).filter((d) => /^\d\d-/.test(d) && !NOT_LESSONS.has(d.normalize("NFC")) && existsSync(join(NEW, d, `${d}.mp4`))).map((d) => `${d}.mp4`) : []),
  ...Object.keys(ELSEWHERE).filter((r) => existsSync(`${ELSEWHERE[r]}.mp4`)).map((r) => `${r}.mp4`),
];
const fresh = new Map(readme(join(NEW, "BENIOKU.md")).map((t) => [t.no, t]));
// The text already on the site (the last build's) is the base; a Sayos BENIOKU section replaces it video by video.
const readJson = (p) => (existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : []);
const old = new Map(readJson(gen("tutorials.json")).map((t) => [t.no, t]));
const live = (files) => files.every((f) => existsSync(pub(f)));

const tutorials = [];
for (const no of [...new Set([...old.keys(), ...fresh.keys()])].sort()) {
  if (RETIRED[no]) continue;
  const t = fresh.get(no) ?? old.get(no);
  const n = fresh.get(no);
  const render = n?.file && renders.includes(`${n.file}.mp4`) && !HELD[no] ? n.file : null;
  if (HELD[no]) console.warn(`! ${no} · ${t.title}: held — ${HELD[no]}`);
  const entry = { no, slug: trainingSlug(t.title), title: TITLE[no] ?? t.title, lessons: t.lessons.map((l) => ({ title: l.title, steps: l.steps })), video: false, file: "", v: "", seconds: 0, captions: false, published: "" };
  if (render) {
    const input = `${srcOf(render)}.mp4`;
    ffmpeg(input, ["-r", "15", ...h264(30, ["-tune", "stillimage", "-c:a", "aac", "-b:a", "64k", "-ac", "1"])], pub("media/egitim", `${render}.mp4`));
    const seconds = probe(input);
    // Cover = the opening card (chapter title + its lessons), the same on every video (owner 2026-12-10).
    await poster(input, pub("media/egitim", `${render}.webp`), { at: OPENING_CARD_AT, delogo: true });
    const srt = `${srcOf(render)}.srt`;
    if (existsSync(srt)) {
      vtt(srt, pub("media/egitim", `${render}.vtt`));
      // Each lesson opens on a card with its name, which is also its first caption: that cue is the lesson's start.
      // The card may number it ("Dördüncü ders: Ödevler", 2026-12-19).
      const cues = srtCues(srt);
      const isCard = (text, title) => text === title || (/^\S+( \S+)? ders: /.test(text) && text.endsWith(`: ${title}`));
      let from = 0;
      entry.lessons = t.lessons.map((l) => {
        const cue = cues.find((c) => c.t >= from && isCard(c.text.trim(), l.title));
        if (!cue) return l;
        from = cue.t;
        return { ...l, t: cue.t };
      });
    }
    const v = mediaVersion(...["mp4", "webp", "vtt"].map((x) => pub("media/egitim", `${render}.${x}`)));
    Object.assign(entry, { video: true, file: render, v, seconds, captions: existsSync(srt), published: published(input) });
  } else if (old.get(no)?.video && live([`media/egitim/${old.get(no).file}.mp4`, `media/egitim/${old.get(no).file}.webp`])) {
    const o = old.get(no);
    Object.assign(entry, { video: true, file: o.file, v: o.v ?? mediaVersion(...["mp4", "webp", "vtt"].map((x) => pub("media/egitim", `${o.file}.${x}`))), seconds: o.seconds, captions: o.captions, published: o.published, lessons: o.lessons });
    if (!HELD[no]) console.warn(`! ${no} · ${t.title}: source render not here — the published video stays as it is`);
  } else if (n && !HELD[no]) {
    console.warn(`! ${no} · ${n.title}: BENIOKU section without its mp4 — text only, no video page yet`);
  }
  tutorials.push(entry);
}
for (const f of renders) {
  const no = f.slice(0, 2);
  if (!fresh.has(no)) console.warn(`! ${f}: no "### ${no} · …" section in egitim-videolari/BENIOKU.md — not published`);
}
writeFileSync(gen("tutorials.json"), JSON.stringify(tutorials, null, 2) + "\n");

// ── Films ───────────────────────────────────────────────────────────────────────────────────────────────────────
const films = [];
const oldFilms = new Map(readJson(gen("films.json")).map((f) => [f.slug, f]));
for (const f of FILMS) {
  const d = promo(f.dir);
  const mp4 = join(d, `${f.name}.mp4`);
  const srt = join(d, `${f.name}.srt`);
  const chaptersFile = join(d, "bolumler.txt");
  const missing = [mp4, srt, ...(f.kind === "module" ? [chaptersFile] : [])].filter((p) => !existsSync(p));
  if (missing.length) {
    const what = missing.map((p) => p.replace(d + "/", "")).join(", ");
    const kept = oldFilms.get(f.slug);
    if (kept && live([`media/film/${f.slug}.mp4`, `media/film/${f.slug}.webp`])) {
      films.push({ ...kept, v: kept.v ?? mediaVersion(...["mp4", "webp", "vtt"].map((x) => pub("media/film", `${f.slug}.${x}`))), kind: f.kind, title: f.title, summary: f.summary, place: f.place, also: f.also, addon: f.addon, section: f.section });
      console.warn(`! film ${f.slug}: source incomplete (${what}) — the published film stays as it is`);
    } else console.warn(`! film ${f.slug}: not published, missing ${what}`);
    continue;
  }
  const chapters = (f.kind === "module" ? readFileSync(chaptersFile, "utf8") : "")
    .split("\n")
    .map((l) => l.trim().match(/^(\d+):(\d\d)\s+(.+)$/))
    .filter(Boolean)
    .map((m) => ({ t: Number(m[1]) * 60 + Number(m[2]), title: brand(m[3]) }));
  ffmpeg(mp4, h264(25, ["-c:a", "aac", "-b:a", "128k"]), pub("media/film", `${f.slug}.mp4`));
  if (!f.burnedIn) vtt(srt, pub("media/film", `${f.slug}.vtt`));
  const seconds = probe(mp4);
  const cover = [".jpg", ".png"].map((x) => join(d, `${f.cover ?? "kapak"}${x}`)).find(existsSync);
  await poster(mp4, pub("media/film", `${f.slug}.webp`), { cover, at: OPENING_CARD_AT });
  films.push({
    slug: f.slug,
    kind: f.kind,
    place: f.place,
    also: f.also,
    v: mediaVersion(...["mp4", "webp", "vtt"].map((x) => pub("media/film", `${f.slug}.${x}`))),
    title: f.title,
    summary: f.summary,
    addon: f.addon,
    section: f.section,
    captions: !f.burnedIn,
    seconds,
    published: published(mp4),
    chapters,
    transcript: srtCues(srt),
  });
}
writeFileSync(gen("films.json"), JSON.stringify(films, null, 2) + "\n");

// ── Blur placeholders for the posters (the rest of blur.json is build-media's) ─────────────────────────────────
const blurPath = gen("blur.json");
const blur = Object.fromEntries(
  Object.entries(JSON.parse(readFileSync(blurPath, "utf8"))).filter(([k]) => !/^\/media\/(film|egitim)\//.test(k)),
);
const posters = [
  ...tutorials.filter((t) => t.video).map((t) => `/media/egitim/${t.file}.webp`),
  ...films.map((f) => `/media/film/${f.slug}.webp`),
];
for (const p of posters) {
  const buf = await sharp(pub(p.slice(1))).resize({ width: 16 }).webp({ quality: 50 }).toBuffer();
  blur[p] = `data:image/webp;base64,${buf.toString("base64")}`;
}
writeFileSync(blurPath, JSON.stringify(Object.fromEntries(Object.entries(blur).sort()), null, 1) + "\n");

console.log(`videos ok: ${tutorials.filter((t) => t.video).length}/${tutorials.length} training videos, ${films.length} film(s)`);
