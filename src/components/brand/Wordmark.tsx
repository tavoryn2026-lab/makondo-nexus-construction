import { brand } from "@/config/brand";
import { cn } from "@/lib/cn";
import { LogoMark } from "./LogoMark";

interface WordmarkProps {
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  sm: { mark: "size-8", primary: "text-sm", secondary: "text-[0.5625rem]", gap: "gap-2.5" },
  md: {
    mark: "size-10",
    primary: "text-base sm:text-lg",
    secondary: "text-[0.625rem]",
    gap: "gap-3",
  },
  lg: { mark: "size-14", primary: "text-2xl", secondary: "text-xs", gap: "gap-4" },
} as const;

/**
 * Text-based placeholder logo: mark + "MAKONDO NEXUS" in expanded Archivo,
 * with "CONSTRUCTION" in spaced mono beneath. Replaced by image files when
 * brand.logoMode is "image" (see docs/BRAND-ASSETS.md).
 */
export function Wordmark({ tone = "dark", size = "md", className }: WordmarkProps) {
  const s = sizes[size];
  return (
    <span className={cn("inline-flex items-center", s.gap, className)}>
      <LogoMark tone={tone} className={s.mark} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-extrabold tracking-tight uppercase font-stretch-expanded",
            s.primary,
            tone === "dark" ? "text-white" : "text-charcoal-950",
          )}
        >
          {brand.wordmark.primary}
        </span>{" "}
        <span
          className={cn(
            "mt-1.5 font-mono font-medium tracking-[0.42em] uppercase",
            s.secondary,
            tone === "dark" ? "text-steel-300" : "text-charcoal-600",
          )}
        >
          {brand.wordmark.secondary}
        </span>
      </span>
    </span>
  );
}
