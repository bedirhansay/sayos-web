/* eslint-disable @next/next/no-img-element -- small static SVGs; next/image adds nothing here */
import Link from "next/link";

import { cn } from "@/lib/cn";

/**
 * The SAYOS lockup. In the header (`compact`) the full menu leaves no room for the wordmark between 1280 and
 * 1535 px, so there the S mark stands alone; every other width shows mark and wordmark.
 */
export function Logo({ tone = "light", compact, className }: { tone?: "light" | "dark"; compact?: boolean; className?: string }) {
  const suffix = tone === "light" ? "" : "-light";
  return (
    <Link href="/" aria-label="SAYOS ana sayfa" className={cn("inline-flex min-h-11 shrink-0 items-center", className)}>
      <img
        src={`/brand/sayos-lockup${suffix}.svg`}
        alt="SAYOS"
        width={122}
        height={32}
        className={cn("h-8 w-[121px] max-w-none", compact && "xl:max-[1439px]:hidden")}
      />
      {compact && (
        <img src={`/brand/sayos-mark${suffix}.svg`} alt="SAYOS" width={32} height={32} className="hidden size-7 max-w-none xl:max-[1439px]:block" />
      )}
    </Link>
  );
}
