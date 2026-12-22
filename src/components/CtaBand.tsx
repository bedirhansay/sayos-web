import { site } from "@/lib/site";

/**
 * The closing call. `tex` gives it the home hero's pine ground (Paket G pages); the training pages keep the plain
 * band until they are redesigned.
 */
export function CtaBand({
  title = "Ofisinizi Sayos’a taşıyın",
  body = "Hesabınızı birkaç dakikada açabilirsiniz. Sorunuz varsa bize yazın, biz dönelim.",
  request,
}: {
  title?: string;
  body?: string;
  /** Kept for the pages that still pass it; the call looks the same everywhere now. */
  tex?: boolean;
  /** Replaces "Ücretsiz başlayın" where a sign-up would not open the thing (an add-on opened only on request). */
  request?: { href: string; label: string };
}) {
  // 2026-12-22: the call is the page's own white ground, centred and ruled off; no dark slab, no picture.
  return (
    <section className="border-t border-line">
      <div className="wrap py-20 text-center md:py-24">
        <h2 className="title mx-auto max-w-3xl">{title}</h2>
        <p className="lead mx-auto mt-4 max-w-2xl text-muted">{body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {request ? (
            <a href={request.href} className="btn btn-brass">
              {request.label}
            </a>
          ) : (
            <a href={site.app.register} className="btn btn-brass">
              Ücretsiz başlayın
            </a>
          )}
          <a href="/contact" className="btn btn-line">
            Bize yazın
          </a>
        </div>
      </div>
    </section>
  );
}
