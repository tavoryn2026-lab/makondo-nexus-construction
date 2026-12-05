import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

type RevealProps<T extends ElementType> = {
  as?: T;
  /** Delay step for staggered grids: 0 to 4. */
  delay?: 0 | 1 | 2 | 3 | 4;
} & ComponentPropsWithoutRef<T>;

/**
 * Fades and lifts content as it scrolls into view using CSS scroll-driven
 * animations. No JavaScript: browsers without support, people who prefer
 * reduced motion and no-JS visitors simply see the content immediately.
 */
export function Reveal<T extends ElementType = "div">({
  as,
  delay = 0,
  className,
  ...props
}: RevealProps<T>) {
  const Component = as ?? "div";
  return <Component data-reveal={delay} className={cn(className)} {...props} />;
}
