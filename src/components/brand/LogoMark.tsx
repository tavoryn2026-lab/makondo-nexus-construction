import { cn } from "@/lib/cn";

interface LogoMarkProps {
  className?: string;
  /** Colour of the frame; the beam is always green and the brace blue. */
  tone?: "light" | "dark";
}

/**
 * Placeholder brand mark in the logo's blue and green: two columns and a
 * blue diagonal brace forming an "N" under a green beam. Replaced by the
 * real "MN" logo file once supplied (docs/BRAND-ASSETS.md). Decorative, so hidden from
 * assistive technology; the wordmark text carries the name.
 */
export function LogoMark({ className, tone = "dark" }: LogoMarkProps) {
  const frame = tone === "dark" ? "#ffffff" : "#1a1b1e";
  const brace = tone === "dark" ? "#6aa6f2" : "#1a4f9e";
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
    >
      <rect x="4" y="4" width="32" height="5" fill="#3dbb7e" />
      <path d="M6 13h6v23H6zM28 13h6v23h-6z" fill={frame} />
      <path d="M12 13h3.6L28 30.4V36h-3.6L12 18.6z" fill={brace} />
    </svg>
  );
}
