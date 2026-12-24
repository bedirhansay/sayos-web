import { site } from "@/lib/site";

import { SyClosing } from "./site/parts";

/** The closing call of every page: the new design's dark block (SyClosing), inside the page's column. */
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
  return (
    <div className="sy">
      <div className="sy-wrap">
        <SyClosing
          title={title}
          text={body}
          primary={request ?? { href: site.app.register, label: "Ücretsiz başlayın" }}
          secondary={{ href: "/contact", label: "Bize yazın" }}
        />
      </div>
    </div>
  );
}
