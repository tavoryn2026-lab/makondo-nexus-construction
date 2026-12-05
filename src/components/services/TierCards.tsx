import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { formatZAR } from "@/lib/format";
import type { ServiceTier } from "@/types/content";

/** Priced service tiers with their limits and an enquiry link each. */
export function TierCards({ tiers }: { tiers: ServiceTier[] }) {
  return (
    <ul className="grid gap-px bg-concrete-200 md:grid-cols-3">
      {tiers.map((tier, index) => (
        <Reveal
          as="li"
          key={tier.slug}
          delay={(index % 3) as 0 | 1 | 2}
          id={tier.slug}
          aria-labelledby={`${tier.slug}-title`}
          className="card-beam relative flex flex-col bg-white p-6 transition-shadow duration-300 hover:z-10 hover:shadow-[0_24px_48px_-24px_rgb(26_27_30/0.35)] sm:p-8"
        >
          <h3 id={`${tier.slug}-title`} className="text-h3 font-semibold">
            {tier.title}
          </h3>
          <p className="mt-4">
            <span className="text-sm text-charcoal-600">From </span>
            <span className="font-display text-h2 font-bold">
              {tier.fromZAR ? formatZAR(tier.fromZAR) : "Quotation"}
            </span>
          </p>
          <p className="mt-4 text-charcoal-600">{tier.summary}</p>
          <ul className="mt-6 flex-1 space-y-2 text-sm">
            {tier.limits.map((limit) => (
              <li key={limit} className="flex gap-3">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue-700" />
                {limit}
              </li>
            ))}
          </ul>
          <ButtonLink
            href={`/contact?service=${tier.slug}`}
            variant="outline"
            arrow
            className="mt-8 self-start"
          >
            {tier.enquiryLabel}
            <span className="sr-only"> ({tier.title})</span>
          </ButtonLink>
        </Reveal>
      ))}
    </ul>
  );
}
