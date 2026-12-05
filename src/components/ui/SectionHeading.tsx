import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Heading level. Each page has exactly one h1, normally in its hero. */
  as?: "h1" | "h2" | "h3";
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  id?: string;
}

const sizeByLevel = {
  h1: "text-h1 font-bold",
  h2: "text-h2 font-bold",
  h3: "text-h3 font-semibold",
} as const;

/** Eyebrow label, heading and optional intro paragraph, in a consistent pattern. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  as: Heading = "h2",
  tone = "light",
  align = "left",
  className,
  id,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <Eyebrow tone={tone} className={cn("mb-4", align === "center" && "justify-center")}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <Heading id={id} className={cn(sizeByLevel[Heading], tone === "dark" && "text-white")}>
        {title}
      </Heading>
      {intro ? (
        <p
          className={cn("mt-5 text-lead", tone === "dark" ? "text-steel-300" : "text-charcoal-600")}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
