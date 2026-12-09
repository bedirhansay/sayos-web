// Builds web-ready media in public/ from the promo-video deliverables and the
// app's brand folder. Re-run after a new render:  pnpm media [--force]
// Source root defaults to the sibling Kahya project; override with KAHYA_SRC.
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = process.env.KAHYA_SRC ?? resolve(root, "../../bihesap-kahya-app");
const out = (...p) => join(root, "public", ...p);
const promo = (...p) => join(src, "promo-video", ...p);
const force = process.argv.includes("--force");

function fresh(target) {
  mkdirSync(dirname(target), { recursive: true });
  return force || !existsSync(target);
}

async function still(input, target, width, quality = 80) {
  if (!fresh(target)) return;
  console.log("→", target.replace(root + "/", ""));
  await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(target);
}

// Brand
for (const f of ["kahya-mark.svg", "kahya-mark-light.svg", "kahya-lockup.svg", "kahya-lockup-light.svg", "kahya-app-icon.svg"]) {
  const t = out("brand", f);
  if (fresh(t)) copyFileSync(join(src, "web/public/brand", f), t);
}
await still(join(src, "web/public/brand/kahya-app-icon-1024.png"), out("brand", "kahya-app-icon-512.png").replace(".png", ".webp"), 512);
for (const [size, name] of [[180, "apple-touch-icon.png"], [192, "icon-192.png"], [512, "icon-512.png"]]) {
  const t = out(name);
  if (fresh(t)) await sharp(join(src, "web/public/brand/kahya-app-icon-1024.png")).resize(size).png().toFile(t);
}

// No hero loop (the home page shows app screens) and no OG copy: public/og/kahya-og.{jpg,webp} are kept in
// this repo because the source card in promo-video/out/06-web-hero still reads "Kâhya AI" (2026-11-12).

// Films and training videos: scripts/build-videos.mjs (pnpm videos). Teasers were Kâhya renders; none on the site.

// App screenshots (desktop 2880×1800, phone 1170×2532)
const ui = promo("public/ui3");
// Not shown on any page (2026-11-12 audit P2-8); skipped so they do not come back.
const unused = new Set(["brief.png", "leave-phone.png", "receipt.png"]);
for (const f of readdirSync(ui).filter((f) => f.endsWith(".png") && !unused.has(f))) {
  const phone = f.includes("phone");
  await still(join(ui, f), out("screens", f.replace(".png", ".webp")), phone ? 780 : 2000, 84);
}


// Tiny blurred previews, inlined as next/image placeholders so a slow image
// shows its own colours and layout instead of an empty box.
// /media/film and /media/egitim posters are build-videos' entries; kept as they are.
const blur = Object.fromEntries(
  Object.entries(JSON.parse(readFileSync(join(root, "src/content/generated/blur.json"), "utf8"))).filter(([k]) => /^\/media\/(film|egitim)\//.test(k)),
);
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(join(dir, d.name)) : [join(dir, d.name)]));
for (const file of [...walk(out("screens")), ...walk(out("media"))].filter((f) => f.endsWith(".webp") && !/\/media\/(film|egitim)\//.test(f)).sort()) {
  const buf = await sharp(file).resize({ width: 16 }).webp({ quality: 50 }).toBuffer();
  blur[file.slice(out().length)] = `data:image/webp;base64,${buf.toString("base64")}`;
}
writeFileSync(join(root, "src/content/generated/blur.json"), JSON.stringify(blur, null, 1) + "\n");
console.log("media ok");
