import { AtSign, Boxes, Car, DoorOpen, FileSignature, GraduationCap, PackagePlus, Sparkles, type LucideIcon } from "lucide-react";

import type { Addon } from "@/content/addons";

/** One icon per add-on, shared by the menus and the add-on tiles so an add-on looks the same everywhere. */
export const addonIcons: Record<Addon["slug"], LucideIcon> = {
  email: AtSign,
  inventory: Boxes,
  quotes: FileSignature,
  "sayos-ai": Sparkles,
  fleet: Car,
  "business-pack": PackagePlus,
  "customer-portal": DoorOpen,
  education: GraduationCap,
};
