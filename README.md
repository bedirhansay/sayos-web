# SAYOS web sitesi

SAYOS ofis yönetim programının tanıtım sitesi (sayos.com.tr). Next.js 16 (App Router, Cache Components), Tailwind CSS 4, TypeScript.
Tüm sayfalar derleme anında statik üretilir.

## Çalıştırma

```bash
nvm use            # Node >= 22.13
pnpm install
pnpm dev           # http://localhost:3000
pnpm build && pnpm start
```

`NEXT_PUBLIC_SITE_URL` canonical adresleri, sitemap'i ve paylaşım kartlarını belirler; her ortamda ayarlayın (`.env.example`).

## İçerik nereden geliyor

| Ne | Kaynak | Güncelleme |
|---|---|---|
| Videolar, ekran görüntüleri, logolar | `../../bihesap-kahya-app/promo-video/out`, `promo-video/public/ui3`, `web/public/brand` | `pnpm media` (yalnız eksikleri üretir; `--force` hepsini) |
| Eğitim videoları ve filmler (video, kapak, altyazı, bölümler, metin) | `promo-video/out/sayos-ogrenim/` (NN-ad.mp4 + .srt + BENIOKU.md bölümü), film klasörü (ad.mp4 + ad.srt + bolumler.txt, isteğe bağlı kapak.jpg); film listesi `scripts/build-videos.mjs` FILMS | `pnpm videos` → `public/media/{egitim,film}` + `src/content/generated/{tutorials,films}.json`; eksik teslim yayınlanmaz, yalnız uyarı |
| Özellik sayfaları | `src/content/features.ts` | elle; yalnız uygulamada olan özellikler |
| Planlar ve fiyatlar | `src/lib/site.ts` | API plan seed'i (`api/src/modules/system/seeder/plan-seed.service.ts`) ile birlikte |

Kaynak klasör farklıysa: `KAHYA_SRC=/yol/bihesap-kahya-app pnpm media`.

Marka adı sitede her yerde **Kahya** (şapkasız) yazılır; betikler altyazı ve metinlerdeki "Kâhya"yı dönüştürür.

## SEO

- Sayfa başına canonical, Open Graph ve Twitter kartı (`src/lib/seo.ts` → `pageMetadata`)
- JSON-LD (`schema-dts` ile tipli): Organization, WebSite, SoftwareApplication + fiyat teklifleri, FAQPage, BreadcrumbList, VideoObject (metinle), ItemList
- `sitemap.xml` (görsel ve video uzantılarıyla), `robots.txt`, `manifest.webmanifest`, `llms.txt`
- Özellik ve eğitim sayfalarına `next/og` ile üretilen paylaşım görselleri
- Denetim: `npx lighthouse@12 <url> --only-categories=seo,accessibility,performance,best-practices`
