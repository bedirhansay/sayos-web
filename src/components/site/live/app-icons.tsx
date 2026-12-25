import sprite from "@/assets/live-icons.svg";

/** The icons inside the drawn app screens, from one cached file: the staff app's (lucide) and the parents' app's (iconsax). */
export type LineIconName =
  | "arrow-down-right"
  | "arrow-left"
  | "arrow-left-right"
  | "arrow-up-right"
  | "bell"
  | "book-open-check"
  | "calendar-check"
  | "calendar-days"
  | "calendar-heart"
  | "chart-column"
  | "chevron-down"
  | "circle-help"
  | "clipboard-check"
  | "door-open"
  | "file-badge"
  | "file-text"
  | "folder-kanban"
  | "folder-open"
  | "graduation-cap"
  | "hand-coins"
  | "house"
  | "images"
  | "landmark"
  | "layout-dashboard"
  | "list-todo"
  | "mail"
  | "megaphone"
  | "menu"
  | "message-square-text"
  | "messages-square"
  | "notebook-pen"
  | "package"
  | "phone"
  | "pill"
  | "plus"
  | "receipt-text"
  | "school"
  | "search"
  | "target"
  | "user-check"
  | "users"
  | "users-round"
  | "utensils-crossed"
  | "wallet";
export type PortalIconName =
  | "ev"
  | "menu"
  | "program"
  | "devam"
  | "odev"
  | "sinav"
  | "karne"
  | "mesaj"
  | "ani"
  | "aidat"
  | "etkinlik"
  | "yemek"
  | "ilac"
  | "duyuru"
  | "gunluk"
  | "zil"
  | "kisi"
  | "yol"
  | "geldim"
  | "anket";

export const LineIcon = ({ name }: { name: LineIconName }) => (
  <svg className="l" aria-hidden="true">
    <use href={`${sprite.src}#l-${name}`} />
  </svg>
);
export const PortalIcon = ({ name }: { name: PortalIconName }) => (
  <svg className="k" aria-hidden="true">
    <use href={`${sprite.src}#p-${name}`} />
  </svg>
);
