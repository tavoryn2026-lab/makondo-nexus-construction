import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

export type SectionTone = "light" | "white" | "dark";

const toneClasses: Record<SectionTone, string> = {
  light: "bg-concrete-50 text-charcoal-950 blueprint-light",
  white: "bg-white text-charcoal-950",
  dark: "bg-charcoal-950 text-white nexus-glow",
};

const spacingClasses = {
  sm: "py-12 sm:py-16",
  md: "py-16 sm:py-24",
  lg: "py-20 sm:py-32",
} as const;

interface SectionProps extends ComponentPropsWithoutRef<"section"> {
  tone?: SectionTone;
  spacing?: keyof typeof spacingClasses;
  /** Class names for the inner container. */
  containerClassName?: string;
}

/** A full-width page band with consistent vertical rhythm and a light or dark theme. */
export function Section({
  tone = "light",
  spacing = "md",
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      data-tone={tone}
      className={cn("group/section", toneClasses[tone], spacingClasses[spacing], className)}
      {...props}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
