import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { RecordsDashboardMock } from "@/components/mockups/RecordsDashboardMock";
import { WorkbookMock } from "@/components/mockups/WorkbookMock";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import type { ServiceLine } from "@/types/content";

/**
 * The two service lines as wide split panels: copy on one side, a layered
 * interface mock-up on the other, alternating sides. The mock-ups use sample
 * figures and are labelled as illustrations.
 */
export function ServiceShowcase({ lines }: { lines: ServiceLine[] }) {
  return (
    <ul className="space-y-8 lg:space-y-10">
      {lines.map((line, index) => {
        const flip = index % 2 === 1;
        return (
          <Reveal
            as="li"
            key={line.slug}
            className="group relative overflow-hidden rounded-xl border border-white/10 bg-linear-to-b from-charcoal-800 to-charcoal-900 transition-[border-color] duration-500 hover:border-lime-400/30"
          >
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-y-0 w-2/3 arch-grid [mask-image:linear-gradient(to_left,#000,transparent)] opacity-70",
                flip ? "left-0 [mask-image:linear-gradient(to_right,#000,transparent)]" : "right-0",
              )}
            />
            <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
              <div className={cn("lg:col-span-5", flip && "lg:order-2 lg:col-start-8")}>
                <p className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-lime-400 uppercase">
                  <span className="text-steel-400">{String(index + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-white/25" />
                  {line.eyebrow}
                </p>
                <h3 className="mt-5 text-h2 font-bold">{line.title}</h3>
                <p className="mt-4 text-steel-300">{line.summary}</p>
                <ul className="mt-6 space-y-3 text-sm">
                  {line.highlights.map((item) => (
                    <li key={item} className="flex gap-3 border-t border-white/10 pt-3">
                      <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-lime-400" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={line.href}
                  className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-lime-300 underline-offset-4 hover:underline"
                >
                  Learn more
                  <span className="sr-only">
                    {" "}
                    about {line.title.charAt(0).toLowerCase() + line.title.slice(1)}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
              <div className={cn("relative min-w-0 lg:col-span-7", flip && "lg:order-1")}>
                <div className="mock-stage relative">
                  {index === 0 ? (
                    <WorkbookMock className="relative z-10 transition-transform duration-700 ease-out-expo group-hover:-translate-y-1" />
                  ) : (
                    <RecordsDashboardMock className="relative z-10 transition-transform duration-700 ease-out-expo group-hover:-translate-y-1" />
                  )}
                  {/* A second sheet behind, for layered depth */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "rounded-xl/70 absolute -top-5 h-full w-[88%] rounded-lg glass",
                      flip ? "-left-5" : "-right-5",
                    )}
                  />
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}
