import { Check } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import type { AudiencePanel } from "@/types/content";

/** Side-by-side panels for residential and commercial clients. */
export function AudienceSplit({ panels }: { panels: AudiencePanel[] }) {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {panels.map((panel, index) => (
        <Reveal
          as="article"
          key={panel.audience}
          delay={index as 0 | 1}
          aria-labelledby={`audience-${panel.audience}`}
          className="flex flex-col border border-concrete-200 bg-white"
        >
          <Image
            src={panel.image.src}
            alt={panel.image.alt}
            width={panel.image.width}
            height={panel.image.height}
            sizes="(min-width: 1280px) 620px, (min-width: 768px) 50vw, 100vw"
            className="h-auto w-full"
          />
          <div className="flex flex-1 flex-col border-t-4 border-orange-500 p-6 sm:p-8">
            <h3 id={`audience-${panel.audience}`} className="text-h3 font-semibold">
              {panel.title}
            </h3>
            <p className="mt-3 text-charcoal-600">{panel.description}</p>
            <ul className="mt-6 flex-1 space-y-3">
              {panel.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-orange-700" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <ButtonLink href={panel.cta.href} variant="outline" arrow className="mt-8 self-start">
              {panel.cta.label}
            </ButtonLink>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
