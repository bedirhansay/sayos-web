import { AtSign, Boxes, CalendarCheck, Car, DoorOpen, FileSignature, GraduationCap, Sparkles, type LucideIcon } from "lucide-react";

import type { Addon } from "@/content/addons";

/** One icon per add-on, shared by the menus and the add-on tiles so an add-on looks the same everywhere. */
export const addonIcons: Record<Addon["slug"], LucideIcon> = {
  email: AtSign,
  inventory: Boxes,
  quotes: FileSignature,
  "sayos-ai": Sparkles,
  fleet: Car,
  "customer-portal": DoorOpen,
  education: GraduationCap,
  appointments: CalendarCheck,
};
