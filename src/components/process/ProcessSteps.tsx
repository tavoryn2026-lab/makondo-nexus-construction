import { Reveal } from "@/components/ui/Reveal";
import type { ProcessStep } from "@/types/content";

/**
 * The four-step way of working as a connected timeline: numbered nodes on a
 * line that draws across as it scrolls into view (where motion is allowed).
 */
export function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  return (
    <div className="process relative">
      {/* The connecting line: a faint track and a lime line drawn over it. */}
      <div
        aria-hidden="true"
        className="absolute top-6 bottom-6 left-6 w-px bg-white/10 lg:top-6 lg:right-[12.5%] lg:bottom-auto lg:left-[12.5%] lg:h-px lg:w-auto"
      >
        <div className="process-line absolute inset-0 origin-top bg-linear-to-b from-lime-400 to-lime-400/30 lg:origin-left lg:bg-linear-to-r" />
      </div>
      <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
        {steps.map((step, index) => (
          <Reveal
            as="li"
            key={step.number}
            delay={(index % 4) as 0 | 1 | 2 | 3}
            className="group relative grid grid-cols-[3rem_1fr] gap-5 lg:grid-cols-1 lg:justify-items-center lg:text-center"
          >
            <span
              aria-hidden="true"
              className="relative z-10 grid size-12 place-items-center rounded-full border border-lime-400/50 bg-charcoal-950 font-mono text-sm text-lime-400 shadow-[0_0_0_6px_var(--color-charcoal-950)] transition-colors duration-300 group-hover:bg-lime-400 group-hover:text-charcoal-950"
            >
              {String(step.number).padStart(2, "0")}
            </span>
            <div className="rounded-lg glass p-5 lg:mt-2 lg:w-full lg:text-left">
              <h3 className="font-display text-h3 font-semibold text-white">
                <span className="sr-only">Step {step.number}: </span>
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-steel-300">{step.summary}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
