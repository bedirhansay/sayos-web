/* eslint-disable @next/next/no-img-element -- a 1 KB static SVG; next/image adds nothing here */
import markOnDark from "@/assets/brand/sayos-mark.svg";
import markOnLight from "@/assets/brand/sayos-mark-light.svg";

/** Sayos's three-drop mark, used wherever the site points at Sayos AI (instead of a generic sparkle). */
export function BrandGlyph({ size = 20, tone = "light", className }: { size?: number; tone?: "light" | "dark"; className?: string }) {
  return (
    <img
      src={(tone === "light" ? markOnLight : markOnDark).src}
      alt=""
      aria-hidden
      width={size}
      height={size}
      className={className}
    />
  );
}
