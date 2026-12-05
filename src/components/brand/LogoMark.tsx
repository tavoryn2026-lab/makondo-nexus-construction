import { cn } from "@/lib/cn";

interface LogoMarkProps {
  className?: string;
  /** Colour of the structural frame; the beam is always construction orange. */
  tone?: "light" | "dark";
}

/**
 * Placeholder brand mark: a structural frame (two columns and a diagonal
 * brace forming an "N") under an orange ring beam. Decorative, so hidden from
 * assistive technology; the wordmark text carries the name.
 */
export function LogoMark({ className, tone = "dark" }: LogoMarkProps) {
  const frame = tone === "dark" ? "#ffffff" : "#1a1b1e";
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
    >
      <rect x="4" y="4" width="32" height="5" fill="#f26b1d" />
      <path d="M6 13h6v23H6zM28 13h6v23h-6z" fill={frame} />
      <path d="M12 13h3.6L28 30.4V36h-3.6L12 18.6z" fill={frame} />
    </svg>
  );
}
