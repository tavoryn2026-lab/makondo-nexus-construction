import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import type { ServiceLine } from "@/types/content";

/**
 * The two service lines as large dark cards with blueprint line art, linking
 * to their pages. The whole card is one link; the drawing is decorative.
 */
export function ServiceLineCards({ lines }: { lines: ServiceLine[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {lines.map((line, index) => (
        <Reveal as="li" key={line.slug} delay={(index % 2) as 0 | 1} className="card-beam relative">
          <Link
            href={line.href}
            className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-charcoal-900 p-6 text-white transition-[border-color,transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-1 hover:border-blue-400/50 hover:shadow-[0_30px_60px_-30px_rgb(59_130_224/0.5)] focus-visible:border-blue-400/50 sm:p-10"
          >
            <ServiceArt kind={index === 0 ? "boq" : "records"} />
            <span
              aria-hidden="true"
              className="absolute top-4 right-6 font-display text-7xl font-extrabold text-transparent font-stretch-expanded [-webkit-text-stroke:1px_rgb(255_255_255/0.14)] sm:text-8xl"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="relative font-mono text-xs tracking-widest text-blue-400 uppercase">
              {line.eyebrow}
            </span>
            <h3 className="relative mt-4 max-w-sm text-h2 font-bold">{line.title}</h3>
            <p className="relative mt-4 max-w-md text-steel-300">{line.summary}</p>
            <ul className="relative mt-6 flex-1 space-y-2 text-sm text-steel-300">
              {line.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-green-400" />
                  {item}
                </li>
              ))}
            </ul>
            <span className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-green-400">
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

/** Faint technical drawing in the card's lower right corner. */
function ServiceArt({ kind }: { kind: "boq" | "records" }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 220 180"
      fill="none"
      className="pointer-events-none absolute -right-8 -bottom-10 w-44 opacity-20 transition-opacity duration-300 group-hover:opacity-45 sm:w-56"
      stroke="#6aa6f2"
      strokeWidth="1.2"
    >
      {kind === "boq" ? (
        <>
          <rect x="30" y="20" width="160" height="140" />
          {[44, 62, 80, 98, 116, 134].map((y) => (
            <path key={y} d={`M30 ${y}h160`} strokeOpacity="0.6" />
          ))}
          <path d="M58 20v140M120 20v140M150 20v140" strokeOpacity="0.6" />
          <path d="M30 80h160v18H30z" stroke="#5fd39a" />
          <circle cx="172" cy="89" r="6" stroke="#5fd39a" />
          <path d="M8 170l40-40M18 170l40-40" strokeOpacity="0.4" />
        </>
      ) : (
        <>
          <path d="M40 60h60l10 12h70v88H40z" />
          <path d="M40 80h140" strokeOpacity="0.6" />
          <path d="M60 40h60l10 12h50" strokeOpacity="0.5" />
          <rect x="60" y="100" width="40" height="40" strokeOpacity="0.7" />
          <rect x="120" y="100" width="40" height="40" stroke="#5fd39a" />
          <path d="M128 120l8 8 16-16" stroke="#5fd39a" />
        </>
      )}
    </svg>
  );
}
