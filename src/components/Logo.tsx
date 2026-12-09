/* eslint-disable @next/next/no-img-element -- small static SVGs; next/image adds nothing here */
import Link from "next/link";

import lockupOnDark from "@/assets/brand/sayos-lockup.svg";
import lockupOnLight from "@/assets/brand/sayos-lockup-light.svg";
import markOnDark from "@/assets/brand/sayos-mark.svg";
import markOnLight from "@/assets/brand/sayos-mark-light.svg";
import { cn } from "@/lib/cn";

/**
 * The Sayos lockup. The files are imported (not served from public/), so their URLs carry a content hash: a new logo
 * shows at once, despite the long cache on static images.
 */
export function Logo({ tone = "light", compact, className }: { tone?: "light" | "dark"; compact?: boolean; className?: string }) {
  const lockup = tone === "light" ? lockupOnDark : lockupOnLight;
  const mark = tone === "light" ? markOnDark : markOnLight;
  return (
    <Link href="/" aria-label="Sayos ana sayfa" className={cn("inline-flex min-h-11 shrink-0 items-center", className)}>
      <img
        src={lockup.src}
        alt="Sayos"
        width={121}
        height={32}
        className={cn("h-8 w-[121px] max-w-none", compact && "xl:max-[1439px]:hidden")}
      />
      {compact && (
        <img src={mark.src} alt="Sayos" width={32} height={32} className="hidden size-7 max-w-none xl:max-[1439px]:block" />
      )}
    </Link>
  );
}
