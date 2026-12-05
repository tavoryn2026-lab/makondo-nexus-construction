import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

interface EyebrowProps extends ComponentPropsWithoutRef<"p"> {
  tone?: "light" | "dark";
}

/** Small mono label with an orange rule, used above headings. */
export function Eyebrow({ tone = "light", className, children, ...props }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-eyebrow font-medium tracking-[0.2em] uppercase",
        tone === "dark" ? "text-orange-500" : "text-orange-700",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}
