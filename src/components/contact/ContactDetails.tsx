import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { Badge } from "@/components/ui/Badge";
import { site } from "@/content/site";

const icons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  Phone,
  Email: Mail,
  Office: MapPin,
  "Office hours": Clock,
};

/**
 * Contact information panel. Every value is a placeholder and carries a
 * visible "Placeholder" tag. Placeholder values are plain text, not links, so
 * nobody tries to call or email a made-up address.
 */
export function ContactDetails() {
  const items = Object.values(site.contact);
  return (
    <div className="border-t-4 border-orange-500 bg-charcoal-950 p-6 text-white sm:p-8">
      <h2 className="text-h3 font-semibold">Contact details</h2>
      <p className="mt-3 text-sm text-steel-300">
        These details are placeholders for a fictional company. A real business would list its
        verified phone number, email and address here.
      </p>
      <dl className="mt-8 space-y-6">
        {items.map((item) => {
          const Icon = icons[item.label] ?? MapPin;
          return (
            <div key={item.label} className="relative pl-9">
              <dt className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-widest text-steel-400 uppercase">
                <Icon
                  aria-hidden="true"
                  className="absolute top-0.5 left-0 size-5 text-orange-500"
                />
                {item.label}
                {item.isPlaceholder ? <Badge variant="placeholder" /> : null}
              </dt>
              <dd className="mt-1 text-steel-300">{item.value}</dd>
            </div>
          );
        })}
      </dl>
      <div className="mt-8 border-t border-white/10 pt-6">
        <h3 className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-widest text-steel-400 uppercase">
          Service areas
          <Badge variant="placeholder" />
        </h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {site.serviceAreas.map((area) => (
            <li key={area} className="border border-white/20 px-3 py-1 text-sm text-steel-300">
              {area}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
