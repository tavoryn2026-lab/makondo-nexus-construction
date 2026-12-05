import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  /** Items with the same name close each other, so only one is open at a time. */
  name?: string;
  className?: string;
}

/**
 * Accessible disclosure list built on native <details>/<summary>: keyboard and
 * screen-reader support come from the browser, and it works without JavaScript.
 * Where supported, answers open and close smoothly (see .accordion-item in
 * globals.css); elsewhere, and under reduced motion, they open instantly.
 */
export function Accordion({ items, name, className }: AccordionProps) {
  return (
    <div className={cn("divide-y divide-current/15 border-y border-current/15", className)}>
      {items.map((item) => (
        <details key={item.id} name={name} className="accordion-item group/accordion">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-display text-h3 font-semibold transition-colors hover:text-orange-700 [&::-webkit-details-marker]:hidden">
            {item.title}
            <ChevronDown
              aria-hidden="true"
              className="size-5 shrink-0 text-orange-700 transition-transform duration-300 ease-out-expo group-open/accordion:rotate-180"
            />
          </summary>
          <div className="max-w-3xl pb-6 text-charcoal-600">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
