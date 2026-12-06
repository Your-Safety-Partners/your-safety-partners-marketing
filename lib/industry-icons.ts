import {
  Building2,
  Factory,
  Flame,
  HardHat,
  HeartPulse,
  Package,
  Recycle,
  ShoppingCart,
  Tractor,
  Truck,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

export function iconForIndustryLabel(label: string): LucideIcon {
  const t = label.toLowerCase();
  if (t.includes("construction")) return HardHat;
  if (t.includes("manufacturing")) return Factory;
  if (t.includes("warehous") || t.includes("logistics")) return Package;
  if (t.includes("food") || t.includes("hospitality")) return UtensilsCrossed;
  if (t.includes("agriculture")) return Tractor;
  if (t.includes("healthcare") || t.includes("aged")) return HeartPulse;
  if (t.includes("transport")) return Truck;
  if (t.includes("retail")) return ShoppingCart;
  if (t.includes("oil") || t.includes("gas")) return Flame;
  if (t.includes("waste") || t.includes("remediation")) return Recycle;
  return Building2;
}
