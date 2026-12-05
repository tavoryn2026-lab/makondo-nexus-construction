import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import type { Service } from "@/types/content";
import { ServiceIcon } from "./ServiceIcon";

/** Six service cards; each links to its detailed section on the Services page. */
export function ServicesGrid({ services }: { services: Service[] }) {
  return (
    <ul className="grid gap-px bg-concrete-200 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => (
        <Reveal as="li" key={service.slug} delay={(index % 3) as 0 | 1 | 2} className="bg-white">
          <Link
            href={`/services#${service.slug}`}
            className="group flex h-full flex-col p-6 transition-colors duration-200 hover:bg-charcoal-950 focus-visible:bg-charcoal-950 sm:p-8"
          >
            <ServiceIcon
              name={service.icon}
              className="size-9 text-orange-700 transition-colors duration-200 group-hover:text-orange-500 group-focus-visible:text-orange-500"
            />
            <h3 className="mt-6 text-h3 font-semibold transition-colors duration-200 group-hover:text-white group-focus-visible:text-white">
              {service.title}
            </h3>
            <p className="mt-3 flex-1 text-charcoal-600 transition-colors duration-200 group-hover:text-steel-300 group-focus-visible:text-steel-300">
              {service.summary}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-charcoal-950 transition-colors duration-200 group-hover:text-orange-500 group-focus-visible:text-orange-500">
              Learn more
              <span className="sr-only">about {service.title.toLowerCase()}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1"
              />
            </span>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
