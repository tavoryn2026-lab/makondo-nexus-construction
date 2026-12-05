import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { formatZAR } from "@/lib/format";
import type { ServiceTier } from "@/types/content";

/** Priced service tiers with their limits and an enquiry link each. */
export function TierCards({ tiers }: { tiers: ServiceTier[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
      {tiers.map((tier, index) => (
        <Reveal
          as="li"
          key={tier.slug}
          delay={(index % 3) as 0 | 1 | 2}
          id={tier.slug}
          aria-labelledby={`${tier.slug}-title`}
          className="card-beam group relative flex flex-col overflow-hidden rounded-xl glass p-6 transition-[transform,border-color] duration-500 ease-out-expo hover:-translate-y-1 hover:border-lime-400/30 sm:p-8"
        >
          <span
            aria-hidden="true"
            className="flex items-center justify-between font-mono text-[0.6875rem] tracking-[0.18em] text-steel-400 uppercase"
          >
            Scope {String(index + 1).padStart(2, "0")}
            <span className="flex gap-1">
              {[0, 1, 2].map((bar) => (
                <span
                  key={bar}
                  className={bar <= index ? "h-3 w-1 bg-lime-400" : "h-3 w-1 bg-white/15"}
                />
              ))}
            </span>
          </span>
          <h3 id={`${tier.slug}-title`} className="mt-6 text-h3 font-semibold">
            {tier.title}
          </h3>
          <p className="mt-5 flex items-baseline gap-2 border-y border-white/10 py-5">
            <span className="font-mono text-xs tracking-widest text-steel-400 uppercase">
              From{" "}
            </span>
            <span className="font-display text-h2 font-extrabold font-stretch-expanded">
              {tier.fromZAR ? formatZAR(tier.fromZAR) : "Quotation"}
            </span>
          </p>
          <p className="mt-4 text-steel-300">{tier.summary}</p>
          <ul className="mt-6 flex-1 space-y-2 text-sm">
            {tier.limits.map((limit) => (
              <li key={limit} className="flex gap-3">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-lime-400" />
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
