import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import type { ProcessStep } from "@/types/content";

/** Compact numbered overview of the process for dark sections; links to each stage. */
export function ProcessTeaser({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <Reveal
          as="li"
          key={step.number}
          delay={(index % 4) as 0 | 1 | 2 | 3}
          className="bg-charcoal-950"
        >
          <Link
            href={`/process#stage-${step.number}`}
            className="group flex h-full flex-col p-6 transition-colors hover:bg-charcoal-900"
          >
            <span aria-hidden="true" className="font-mono text-sm text-orange-500">
              {String(step.number).padStart(2, "0")}
            </span>
            <span className="mt-4 font-display text-h3 font-semibold text-white group-hover:text-orange-400">
              <span className="sr-only">Stage {step.number}: </span>
              {step.title}
            </span>
            <span className="mt-2 text-sm text-steel-300">{step.summary}</span>
          </Link>
        </Reveal>
      ))}
    </ol>
  );
}
