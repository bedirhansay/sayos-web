// avoid-ai-design-ignore: I3 -- Check is the list mark of every plan and feature list; the add-on icons match the app's own module icons.
import {
  AtSign,
  Boxes,
  CalendarCheck,
  Car,
  DoorOpen,
  FileSignature,
  GraduationCap,
  ScanText,
  ShoppingCart,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import type { Addon } from "@/content/addons";

/** One icon per add-on, shared by the menus and the add-on tiles so an add-on looks the same everywhere. */
export const addonIcons: Record<Addon["slug"], LucideIcon> = {
  email: AtSign,
  inventory: Boxes,
  purchasing: ShoppingCart,
  "document-inbox": ScanText,
  quotes: FileSignature,
  "sayos-ai": Sparkles,
  fleet: Car,
  "customer-portal": DoorOpen,
  education: GraduationCap,
  appointments: CalendarCheck,
};
