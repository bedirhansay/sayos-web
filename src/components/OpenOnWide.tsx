"use client";

import { useEffect } from "react";

/**
 * "Kim ne yapar" headings are folded on phones (only the first open) and all open from `lg` up, where the screen
 * sits beside the list. Runs once after load and on crossing the breakpoint; no motion.
 */
export function OpenOnWide({ scope }: { scope: string }) {
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => {
      if (!mq.matches) return;
      document.querySelectorAll<HTMLDetailsElement>(`#${scope} details`).forEach((d) => (d.open = true));
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [scope]);
  return null;
}
