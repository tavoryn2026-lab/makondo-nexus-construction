import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

interface EyebrowProps extends ComponentPropsWithoutRef<"p"> {
  tone?: "light" | "dark";
}

/** Small mono label with a brand-colour rule, used above headings. */
export function Eyebrow({ tone = "light", className, children, ...props }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-eyebrow font-medium tracking-[0.2em] uppercase",
        tone === "dark" ? "text-blue-400" : "text-blue-700",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="h-0.5 w-8 bg-linear-to-r from-current to-green-500" />
      {children}
    </p>
  );
}
