import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { ProcessStep } from "@/types/content";

/**
 * The full eight-stage process as an ordered list. A vertical rule links the
 * stage numbers and fills with orange as the visitor scrolls; each stage lists what happens and what the client
 * provides.
 */
export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="relative">
      {steps.map((step, index) => (
        <Reveal
          as="li"
          key={step.number}
          id={`stage-${step.number}`}
          aria-labelledby={`stage-${step.number}-title`}
          className="relative grid gap-6 pb-14 pl-16 last:pb-0 sm:pl-24 lg:grid-cols-12 lg:gap-10"
        >
          {index < steps.length - 1 ? (
            <span
              aria-hidden="true"
              className="absolute top-14 bottom-0 left-6 w-px bg-concrete-200 sm:left-8"
            >
              {/* Fills from top to bottom as the stage scrolls through view
                  (CSS scroll-driven animation); rests at full length. */}
              <span className="timeline-progress absolute inset-0 bg-orange-500" />
            </span>
          ) : null}
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 flex size-12 items-center justify-center border-2 border-orange-500 bg-charcoal-950 font-mono text-sm font-medium text-white sm:size-16 sm:text-base"
          >
            {String(step.number).padStart(2, "0")}
          </span>
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-widest text-orange-700 uppercase">
              Stage {step.number} of {steps.length}
            </p>
            <h2 id={`stage-${step.number}-title`} className="mt-2 text-h2 font-bold">
              {step.title}
            </h2>
            <p className="mt-4 text-lead text-charcoal-600">{step.summary}</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            <div>
              <h3 className="font-mono text-xs tracking-widest uppercase">What happens</h3>
              <ul className="mt-3 space-y-3 text-sm text-charcoal-600">
                {step.details.map((detail) => (
                  <li key={detail} className="flex gap-3">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-orange-700" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-l-2 border-orange-500 bg-white p-5">
              <h3 className="font-mono text-xs tracking-widest uppercase">What you provide</h3>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-sm text-charcoal-600 marker:text-orange-700">
                {step.clientProvides.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
