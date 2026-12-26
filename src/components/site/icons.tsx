import type { ReactNode } from "react";

/** The site's own 24×24 stroke icons (design 2026-12-24): one weight, round joins. */
const paths = {
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5" />
      <path d="M16 5.2a3 3 0 010 5.6M18 14.5c1.7.7 2.7 2.2 3 4.5" />
    </>
  ),
  cal: (
    <>
      <rect x="4" y="5.5" width="16" height="14" rx="2.5" />
      <path d="M8 3.5v4M16 3.5v4M4 10h16" />
    </>
  ),
  chat: <path d="M5 6.5h14a1.5 1.5 0 011.5 1.5v8a1.5 1.5 0 01-1.5 1.5h-7l-4.5 3v-3H5A1.5 1.5 0 013.5 16V8A1.5 1.5 0 015 6.5z" />,
  card: (
    <>
      <rect x="3.5" y="6" width="17" height="12" rx="2.5" />
      <path d="M3.5 10.5h17M7 14.5h4" />
    </>
  ),
  img: (
    <>
      <rect x="4" y="5" width="16" height="14" rx="2.5" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="M5 17l4.5-4 3.5 3 2.5-2 3.5 3" />
    </>
  ),
  book: (
    <>
      <path d="M5 5.5h9a3 3 0 013 3v10H8a3 3 0 01-3-3z" />
      <path d="M8 18.5a3 3 0 010-6h9" />
    </>
  ),
  chart: (
    <>
      <path d="M5 19V5M5 19h14" />
      <path d="M9 16v-5M13 16V8M17 16v-3" />
    </>
  ),
  clip: (
    <>
      <rect x="6" y="5" width="12" height="15" rx="2" />
      <path d="M9.5 5V4h5v1M9 10h6M9 13.5h6M9 17h3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.5l7 2.5v5.5c0 4.2-2.9 7.4-7 9-4.1-1.6-7-4.8-7-9V6z" />
      <path d="M9 12l2.2 2.2L15 10" />
    </>
  ),
  bell: (
    <>
      <path d="M6.5 16.5V11a5.5 5.5 0 0111 0v5.5l1.5 2h-14z" />
      <path d="M10 20.5a2 2 0 004 0" />
    </>
  ),
  task: (
    <>
      <path d="M5 7l1.5 1.5L9 6M5 13l1.5 1.5L9 12M5 19l1.5 1.5L9 18" />
      <path d="M12 7.5h7M12 13.5h7M12 19.5h7" />
    </>
  ),
  bag: (
    <>
      <path d="M5 8.5h14l-1 11H6z" />
      <path d="M9 8.5V7a3 3 0 016 0v1.5" />
    </>
  ),
  door: (
    <>
      <path d="M7 20V5.5A1.5 1.5 0 018.5 4h7A1.5 1.5 0 0117 5.5V20M4.5 20h15" />
      <circle cx="13.6" cy="12.5" r=".8" />
    </>
  ),
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="M4.5 7.5l7.5 5.5 7.5-5.5" />
    </>
  ),
  bill: (
    <>
      <path d="M6 20V5.5A1.5 1.5 0 017.5 4h9A1.5 1.5 0 0118 5.5V20l-3-1.8-3 1.8-3-1.8z" />
      <path d="M9 8.5h6M9 12h6" />
    </>
  ),
  box: (
    <>
      <path d="M4.5 8L12 4l7.5 4v8L12 20l-7.5-4z" />
      <path d="M4.5 8l7.5 4 7.5-4M12 12v8" />
    </>
  ),
  bank: <path d="M4 9.5L12 5l8 4.5zM5 19.5h14M7 12v5M12 12v5M17 12v5" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  lock: (
    <>
      <rect x="5.5" y="10.5" width="13" height="9" rx="2.2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" />
    </>
  ),
  fork: <path d="M7 4v7a2 2 0 004 0V4M9 11v9M16.5 4c-1.7 1.6-2.5 3.8-2.5 6.5h3V20" />,
  pill: (
    <>
      <rect x="3.5" y="9" width="17" height="7" rx="3.5" transform="rotate(-35 12 12.5)" />
      <path d="M9.6 8.1l4.8 6.9" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="5" />
      <path d="M9 13.2L7.5 20l4.5-2.3 4.5 2.3-1.5-6.8" />
    </>
  ),
  note: (
    <>
      <rect x="5" y="4" width="14" height="16" rx="2.5" />
      <path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4" />
    </>
  ),
  ruler: (
    <>
      <rect x="3.5" y="8" width="17" height="8" rx="2" />
      <path d="M7.5 8v3M12 8v4M16.5 8v3" />
    </>
  ),
  poll: (
    <>
      <rect x="4" y="4.5" width="16" height="15" rx="2.5" />
      <path d="M7.5 9.5l1.2 1.2 2-2.2M7.5 14.8l1.2 1.2 2-2.2M13.5 10h3M13.5 15.2h3" />
    </>
  ),
  send: (
    <>
      <path d="M13 4H7.5A1.5 1.5 0 006 5.5v13A1.5 1.5 0 007.5 20h9a1.5 1.5 0 001.5-1.5V9z" />
      <path d="M13 4v5h5M9 14.5h6M12.8 12.3l2.2 2.2-2.2 2.2" />
    </>
  ),
  bus: (
    <>
      <rect x="4.5" y="4.5" width="15" height="13" rx="2.5" />
      <path d="M4.5 11.5h15M8 14.5h.01M16 14.5h.01M7 17.5v2M17 17.5v2" />
    </>
  ),
  truck: (
    <>
      <path d="M5 16.5H3.5v-9A1.5 1.5 0 015 6h8.5v10.5h-4M13.5 9.5h4l3 3.5v3.5h-1.5M13.5 16.5h1" />
      <circle cx="7.2" cy="17" r="2" />
      <circle cx="16.8" cy="17" r="2" />
    </>
  ),
  home: <path d="M4 11l8-6.5 8 6.5M6 9.5V19h12V9.5M10 19v-5h4v5" />,
  flow: (
    <>
      <rect x="4" y="4.5" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="13" width="6.5" height="6.5" rx="1.5" />
      <path d="M7.2 11v3.8a1.5 1.5 0 001.5 1.5h4.8" />
    </>
  ),
  screen: (
    <>
      <rect x="3.5" y="5" width="17" height="11" rx="2" />
      <path d="M9 19.5h6M12 16v3.5" />
    </>
  ),
  scan: <path d="M4 8V5.5A1.5 1.5 0 015.5 4H8M16 4h2.5A1.5 1.5 0 0120 5.5V8M20 16v2.5a1.5 1.5 0 01-1.5 1.5H16M8 20H5.5A1.5 1.5 0 014 18.5V16M8 9h8M8 12h8M8 15h5" />,
  down: <path d="M12 4v10.5M8 11l4 4 4-4M5 19.5h14" />,
} satisfies Record<string, ReactNode>;

export type SyIconName = keyof typeof paths;

export function SyIcon({ name, size = 22 }: { name: SyIconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

/** The icon in its tinted square (44 px, or 38 px `sm`); `fill` is the solid accent with a white icon. */
export function SyBadge({ name, size, fill }: { name: SyIconName; size?: "sm"; fill?: boolean }) {
  return (
    <span className="sy-badge" data-size={size} data-fill={fill || undefined}>
      <SyIcon name={name} size={size === "sm" ? 19 : 22} />
    </span>
  );
}
