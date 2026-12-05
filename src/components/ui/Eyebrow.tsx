import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type EyebrowProps = ComponentPropsWithoutRef<"p">;

/** Small mono label with a brand-colour rule, used above headings. */
export function Eyebrow({ className, children, ...props }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-eyebrow font-medium tracking-[0.2em] uppercase",
        "text-lime-400",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="h-0.5 w-8 bg-lime-400" />
      {children}
    </p>
  );
}
