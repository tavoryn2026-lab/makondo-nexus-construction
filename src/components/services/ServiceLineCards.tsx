import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import type { ServiceLine } from "@/types/content";

/** The two service lines as cards linking to their pages. */
export function ServiceLineCards({ lines }: { lines: ServiceLine[] }) {
  return (
    <ul className="grid gap-px bg-concrete-200 md:grid-cols-2">
      {lines.map((line, index) => (
        <Reveal
          as="li"
          key={line.slug}
          delay={(index % 2) as 0 | 1}
          className="card-beam relative bg-white"
        >
          <Link
            href={line.href}
            className="group flex h-full flex-col p-6 transition-colors duration-200 hover:bg-charcoal-950 focus-visible:bg-charcoal-950 sm:p-10"
          >
            <span className="font-mono text-xs tracking-widest text-blue-700 uppercase group-hover:text-blue-400 group-focus-visible:text-blue-400">
              {line.eyebrow}
            </span>
            <h3 className="mt-4 text-h2 font-bold transition-colors duration-200 group-hover:text-white group-focus-visible:text-white">
              {line.title}
            </h3>
            <p className="mt-4 text-charcoal-600 transition-colors duration-200 group-hover:text-steel-300 group-focus-visible:text-steel-300">
              {line.summary}
            </p>
            <ul className="mt-6 flex-1 space-y-2 text-sm transition-colors duration-200 group-hover:text-steel-300 group-focus-visible:text-steel-300">
              {line.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue-700" />
                  {item}
                </li>
              ))}
            </ul>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200 group-hover:text-blue-400 group-focus-visible:text-blue-400">
              Learn more
              <span className="sr-only">about {line.title.toLowerCase()}</span>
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
