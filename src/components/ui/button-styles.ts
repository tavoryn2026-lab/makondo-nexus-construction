import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "md" | "lg";

/**
 * Shared button styles so <Button> and <ButtonLink> look identical.
 * - primary: lime with charcoal text (15:1). Never white text on lime.
 * - secondary: white outline, for the main call beside a primary button.
 * - outline: quieter hairline outline, for actions inside panels.
 * - ghost: text only, for low-emphasis actions.
 * All variants share one timing (200 ms) and press down 1 px when activated.
 */
const base =
  "group/button relative inline-flex rounded-md items-center justify-center gap-3 max-w-full text-center font-semibold tracking-tight sm:whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out-expo active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-lime-400 text-charcoal-950 hover:bg-lime-300 focus-visible:bg-lime-300 active:bg-lime-500 shadow-[inset_0_-3px_0_0_rgb(0_0_0/0.18)] hover:shadow-[inset_0_-3px_0_0_rgb(0_0_0/0.18),0_0_36px_-6px_rgb(194_241_75/0.45)] focus-visible:shadow-[inset_0_-3px_0_0_rgb(0_0_0/0.18),0_0_36px_-6px_rgb(194_241_75/0.45)]",
  secondary:
    "border border-white/40 text-white hover:border-white hover:bg-charcoal-800 hover:text-white focus-visible:border-white focus-visible:bg-charcoal-800 focus-visible:text-white",
  outline:
    "border border-white/25 text-white hover:border-white/60 hover:bg-charcoal-950 hover:text-white focus-visible:border-white/60 focus-visible:bg-charcoal-950 focus-visible:text-white",
  ghost:
    "px-0! text-current underline-offset-4 hover:text-lime-400 hover:underline focus-visible:text-lime-400 focus-visible:underline",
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
