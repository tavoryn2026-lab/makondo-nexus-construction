import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant = "neutral" | "accent" | "fictional" | "placeholder";

const variantClasses: Record<BadgeVariant, string> = {
  neutral: "border-current/25 text-current",
  accent: "border-orange-500 bg-orange-500 text-charcoal-950",
  // Fictional and placeholder labels must stay legible on any background,
  // so they carry their own charcoal fill and white text.
  fictional: "border-orange-500 bg-charcoal-950 text-white",
  placeholder: "border-dashed border-steel-500 bg-charcoal-950 text-steel-300",
};

const defaultLabels: Partial<Record<BadgeVariant, string>> = {
  fictional: "Fictional demonstration",
  placeholder: "Placeholder",
};

interface BadgeProps extends ComponentPropsWithoutRef<"span"> {
  variant?: BadgeVariant;
}

/** Small uppercase label. `fictional` and `placeholder` have default text. */
export function Badge({ variant = "neutral", className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[0.6875rem] leading-5 font-medium tracking-[0.12em] whitespace-nowrap uppercase",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {variant === "fictional" ? (
        <span aria-hidden="true" className="size-1.5 bg-orange-500" />
      ) : null}
      {children ?? defaultLabels[variant]}
    </span>
  );
}
