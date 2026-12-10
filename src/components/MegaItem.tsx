"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";

/**
 * A header item with a mega panel. The panel opens on hover and keyboard focus (CSS); Esc closes it and puts focus
 * back on the item's link, and it stays closed until the pointer or focus leaves the item.
 */
export function MegaItem({ children }: { children: ReactNode }) {
  const [closed, setClosed] = useState(false);

  const onKeyDown = (e: KeyboardEvent<HTMLLIElement>) => {
    if (e.key !== "Escape" || closed) return;
    setClosed(true);
    e.currentTarget.querySelector<HTMLAnchorElement>(":scope > a")?.focus();
  };

  return (
    <li
      className="group flex h-[56px] items-center"
      data-closed={closed || undefined}
      onKeyDown={onKeyDown}
      onPointerLeave={() => setClosed(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setClosed(false);
      }}
    >
      {children}
    </li>
  );
}
