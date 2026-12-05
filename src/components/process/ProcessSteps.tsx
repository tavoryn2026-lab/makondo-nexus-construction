import { Reveal } from "@/components/ui/Reveal";
import type { ProcessStep } from "@/types/content";

/** The four-step way of working, as a numbered list for dark sections. */
export function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <Reveal
          as="li"
          key={step.number}
          delay={(index % 4) as 0 | 1 | 2 | 3}
          className="card-beam relative flex flex-col bg-charcoal-950 p-6"
        >
          <span aria-hidden="true" className="font-mono text-sm text-blue-400">
            {String(step.number).padStart(2, "0")}
          </span>
          <h3 className="mt-4 font-display text-h3 font-semibold text-white">
            <span className="sr-only">Step {step.number}: </span>
            {step.title}
          </h3>
          <p className="mt-2 text-sm text-steel-300">{step.summary}</p>
        </Reveal>
      ))}
    </ol>
  );
}
