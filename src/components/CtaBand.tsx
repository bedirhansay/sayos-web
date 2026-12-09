import { BrandGlyph } from "@/components/BrandGlyph";
import { site } from "@/lib/site";

/**
 * The closing call. `tex` gives it the home hero's pine ground (Paket G pages); the training pages keep the plain
 * band until they are redesigned.
 */
export function CtaBand({
  title = "Ofisinizi Sayos’a taşıyın",
  body = "Hesabınızı birkaç dakikada açabilirsiniz. Sorunuz varsa bize yazın, biz dönelim.",
  tex = false,
  request,
}: {
  title?: string;
  body?: string;
  tex?: boolean;
  /** Replaces "Ücretsiz başlayın" where a sign-up would not open the thing (an add-on opened only on request). */
  request?: { href: string; label: string };
}) {
  // Owner 2026-12-09 ("iki koyu altlı üstlü"): the call is a panel on the page's own ground, never a dark band glued to
  // the dark footer. The logo's drops, large and faint, are its one picture.
  return (
    <section className="py-10 md:py-14">
      <div className="wrap">
        <div
          className={`band-dark relative isolate overflow-hidden rounded-3xl px-6 py-10 md:px-12 md:py-14 ${tex ? "pine-tex" : ""}`}
        >
          <BrandGlyph
            size={420}
            tone="dark"
            className="pointer-events-none absolute -right-16 -bottom-24 -z-10 hidden w-[26rem] opacity-[0.14] md:block"
          />
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="title">{title}</h2>
              <p className="lead mt-4 text-ink/80">{body}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {request ? (
                <a href={request.href} className="btn btn-brass">
                  {request.label}
                </a>
              ) : (
                <a href={site.app.register} className="btn btn-brass">
                  Ücretsiz başlayın
                </a>
              )}
              <a href="/contact" className="btn btn-line-dark">
                Bize yazın
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
