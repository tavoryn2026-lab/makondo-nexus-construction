import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "md" | "lg";

/**
 * Shared button styles so <Button> and <ButtonLink> look identical.
 * - primary: green with charcoal text (7.1:1). Never white text on green.
 * - secondary: white outline, for dark backgrounds.
 * - outline: charcoal outline, for light backgrounds.
 * - ghost: text only, for low-emphasis actions.
 * All variants share one timing (200 ms) and press down 1 px when activated.
 */
const base =
  "group/button relative inline-flex items-center justify-center gap-3 max-w-full text-center font-semibold tracking-tight sm:whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out-expo active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-green-500 text-charcoal-950 hover:bg-green-400 focus-visible:bg-green-400 active:bg-green-600 shadow-[inset_0_-3px_0_0_rgb(0_0_0/0.18)] hover:shadow-[inset_0_-3px_0_0_rgb(0_0_0/0.18),0_0_36px_-6px_rgb(61_187_126/0.65)] focus-visible:shadow-[inset_0_-3px_0_0_rgb(0_0_0/0.18),0_0_36px_-6px_rgb(61_187_126/0.65)]",
  secondary:
    "border border-white/40 text-white hover:border-white hover:bg-white hover:text-charcoal-950 focus-visible:border-white focus-visible:bg-white focus-visible:text-charcoal-950",
  outline:
    "border border-charcoal-950/30 text-charcoal-950 hover:border-charcoal-950 hover:bg-charcoal-950 hover:text-white focus-visible:border-charcoal-950 focus-visible:bg-charcoal-950 focus-visible:text-white",
  ghost:
    "px-0! text-current underline-offset-4 hover:text-blue-700 hover:underline focus-visible:text-blue-700 focus-visible:underline",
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
