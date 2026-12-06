import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { sampleLabel } from "@/content/sample-visuals";

interface WindowFrameProps {
  title: string;
  children: ReactNode;
  className?: string;
  /** Status text beside the title, with a live-looking light. */
  status?: string;
}

/**
 * An application window for interface mock-ups: title bar, status light and
 * an "Illustration · sample figures" label. Decorative: the whole frame is
 * hidden from assistive technology, and the page text says the same thing.
 */
export function WindowFrame({ title, children, className, status }: WindowFrameProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "mock-window overflow-hidden rounded-lg glass text-left text-white select-none",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-white/10 bg-charcoal-950/60 px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </span>
        <span className="truncate font-mono text-[0.6875rem] tracking-wider text-steel-300">
          {title}
        </span>
        {status ? (
          <span className="ml-auto flex shrink-0 items-center gap-2 font-mono text-[0.625rem] tracking-[0.16em] text-lime-400 uppercase">
            <span className="status-light size-1.5 rounded-full bg-lime-400" />
            {status}
          </span>
        ) : null}
      </div>
      {children}
      <div className="border-t border-white/10 bg-charcoal-950/60 px-4 py-2 font-mono text-[0.625rem] tracking-[0.18em] text-steel-400 uppercase">
        {sampleLabel}
      </div>
    </div>
  );
}
