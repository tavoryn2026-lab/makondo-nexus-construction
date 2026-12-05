import { Building2, ClipboardList, Construction, Hammer, Home, PencilRuler } from "lucide-react";
import type { ServiceIcon as ServiceIconName } from "@/types/content";

const icons = { Home, Building2, Hammer, Construction, ClipboardList, PencilRuler } as const;

/** Decorative icon for a service; the service title carries the meaning. */
export function ServiceIcon({ name, className }: { name: ServiceIconName; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" strokeWidth={1.5} className={className} />;
}
