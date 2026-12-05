import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

interface TextLinkProps extends ComponentPropsWithoutRef<typeof Link> {
  tone?: "light" | "dark";
}

/** Inline text link with an underline that thickens and turns orange on hover. */
export function TextLink({ tone = "light", className, ...props }: TextLinkProps) {
  return (
    <Link
      className={cn(
        "font-medium underline decoration-1 underline-offset-4 transition-[text-decoration-color,text-decoration-thickness,color] duration-200 hover:decoration-2 focus-visible:decoration-2",
        tone === "dark"
          ? "text-white decoration-white/40 hover:decoration-orange-500 focus-visible:decoration-orange-500"
          : "text-charcoal-950 decoration-charcoal-950/30 hover:text-orange-700 hover:decoration-orange-700 focus-visible:text-orange-700 focus-visible:decoration-orange-700",
        className,
      )}
      {...props}
    />
  );
}
