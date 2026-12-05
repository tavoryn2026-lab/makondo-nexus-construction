import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

interface TextLinkProps extends ComponentPropsWithoutRef<typeof Link> {
  tone?: "light" | "dark";
}

/** Inline text link with an underline that thickens and turns blue on hover. */
export function TextLink({ tone = "light", className, ...props }: TextLinkProps) {
  return (
    <Link
      className={cn(
        "font-medium underline decoration-1 underline-offset-4 transition-[text-decoration-color,text-decoration-thickness,color] duration-200 hover:decoration-2 focus-visible:decoration-2",
        tone === "dark"
          ? "text-white decoration-white/40 hover:decoration-lime-400 focus-visible:decoration-lime-400"
          : "text-white decoration-white/30 hover:text-lime-400 hover:decoration-lime-400 focus-visible:text-lime-400 focus-visible:decoration-lime-400",
        className,
      )}
      {...props}
    />
  );
}
