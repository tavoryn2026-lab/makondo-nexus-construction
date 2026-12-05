import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "md" | "lg";

/**
 * Shared button styles so <Button> and <ButtonLink> look identical.
 * - primary: orange with charcoal text (5.7:1). Never white text on orange.
 * - secondary: white outline, for dark backgrounds.
 * - outline: charcoal outline, for light backgrounds.
 * - ghost: text only, for low-emphasis actions.
 * All variants share one timing (200 ms) and press down 1 px when activated.
 */
const base =
  "group/button relative inline-flex items-center justify-center gap-3 max-w-full text-center font-semibold tracking-tight sm:whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out-expo active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-orange-500 text-charcoal-950 hover:bg-orange-400 focus-visible:bg-orange-400 active:bg-orange-600 shadow-[inset_0_-3px_0_0_rgb(0_0_0/0.18)]",
  secondary:
    "border border-white/40 text-white hover:border-white hover:bg-white hover:text-charcoal-950 focus-visible:border-white focus-visible:bg-white focus-visible:text-charcoal-950",
  outline:
    "border border-charcoal-950/30 text-charcoal-950 hover:border-charcoal-950 hover:bg-charcoal-950 hover:text-white focus-visible:border-charcoal-950 focus-visible:bg-charcoal-950 focus-visible:text-white",
  ghost:
    "px-0! text-current underline-offset-4 hover:text-orange-700 hover:underline focus-visible:text-orange-700 focus-visible:underline",
};

const sizes: Record<ButtonSize, string> = {
  // Minimum 44 px target height (WCAG 2.5.8 recommends at least 24 px).
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-14 px-5 text-base sm:px-7",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return cn(base, variants[variant], sizes[size], className);
}
