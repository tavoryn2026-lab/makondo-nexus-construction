import { ArrowRight } from "lucide-react";

/** Arrow that slides right on hover or keyboard focus of the parent button or link. */
export function ButtonArrow() {
  return (
    <ArrowRight
      aria-hidden="true"
      strokeWidth={2}
      className="size-4 shrink-0 transition-transform duration-300 ease-out-expo group-hover/button:translate-x-1 group-focus-visible/button:translate-x-1"
    />
  );
}
