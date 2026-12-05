import { Check, FileText } from "lucide-react";
import Image from "next/image";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { cn } from "@/lib/cn";
import type { Service } from "@/types/content";

const audienceLabels = { residential: "Residential", commercial: "Commercial" } as const;

/**
 * One service in full. The section id is the service slug, so links such as
 * /services#renovations-and-extensions land here.
 */
export function ServiceDetail({ service, index }: { service: Service; index: number }) {
  const reverse = index % 2 === 1;
  return (
    <article
      id={service.slug}
      aria-labelledby={`${service.slug}-title`}
      className="grid gap-10 border-t border-concrete-200 py-16 first:border-t-0 first:pt-0 last:pb-0 sm:py-20 lg:grid-cols-12 lg:gap-16"
    >
      <Reveal className={cn("min-w-0 lg:col-span-5", reverse && "lg:order-2")}>
        <div className="flex items-center gap-4">
          <ServiceIcon name={service.icon} className="size-10 text-orange-700" />
          <span aria-hidden="true" className="font-mono text-sm text-charcoal-600">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <h2 id={`${service.slug}-title`} className="mt-5 text-h2 font-bold">
          {service.title}
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Suitable for">
          {service.audience.map((audience) => (
            <li key={audience}>
              <Badge>{audienceLabels[audience]}</Badge>
            </li>
          ))}
        </ul>
        <div className="mt-6 space-y-4 text-charcoal-600">
          {service.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <Image
          src={service.image.src}
          alt={service.image.alt}
          width={service.image.width}
          height={service.image.height}
          sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
          className="mt-8 h-auto w-full"
        />
      </Reveal>
      <Reveal
        delay={1}
        className={cn("grid min-w-0 content-start gap-8 lg:col-span-7", reverse && "lg:order-1")}
      >
        <div className="border border-concrete-200 bg-white p-6 sm:p-8">
          <h3 className="text-h3 font-semibold">What is included</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {service.inclusions.map((item) => (
              <li key={item} className="flex gap-3 text-sm">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-orange-700" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="border-l-4 border-orange-500 bg-charcoal-950 p-6 text-white sm:p-8">
          <h3 className="text-h3 font-semibold">What you receive</h3>
          <ul className="mt-5 space-y-3">
            {service.deliverables.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-steel-300">
                <FileText aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-orange-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <ButtonLink href={`/contact?service=${service.slug}`} arrow className="justify-self-start">
          Discuss this service <span className="sr-only">({service.title})</span>
        </ButtonLink>
      </Reveal>
    </article>
  );
}
