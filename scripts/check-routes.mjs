// The site's addresses are English since 2026-11-12 and nothing redirects the old Turkish ones (owner 2026-12-09:
// no redirect rules). This guard keeps a Turkish section address from creeping back into a link. Runs in `pnpm lint`.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const turkish = ["cozumler", "ozellikler", "sektorler", "fiyatlar", "sss", "rehber", "egitim", "iletisim", "tanitim-filmi", "api/iletisim"];
const old = new RegExp(`(?<![\\w/.-])/(${turkish.join("|")})(?=[/"'\`#?\\s)\\]]|$)`);
const walk = (dir) =>
  readdirSync(join(root, dir)).flatMap((n) => {
    const p = join(dir, n);
    return statSync(join(root, p)).isDirectory() ? walk(p) : [p];
  });
const errors = [];
for (const file of [...walk("src"), "next.config.ts"].filter((f) => /\.(ts|tsx|mjs|css)$/.test(f))) {
  readFileSync(join(root, file), "utf8")
    .split("\n")
    .forEach((line, i) => {
      if (old.test(line)) errors.push(`${file}:${i + 1}: Turkish address: ${line.trim().slice(0, 100)}`);
    });
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("routes ok: no Turkish address in the source");
