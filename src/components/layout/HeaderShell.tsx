"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Sticky header frame. Once the page has scrolled it gains a translucent
 * background, hairline border and shadow, and the logo scales down slightly.
 * The height never changes (always 80 px), so nothing below it moves.
 * Only this wrapper is a client component.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled || undefined}
      className={cn(
        "group/header sticky top-0 z-50 h-20 border-b text-white transition-[background-color,border-color,box-shadow] duration-300 ease-out-expo",
        scrolled
          ? "border-white/10 bg-charcoal-950/95 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.6)] backdrop-blur-md"
          : "border-transparent bg-charcoal-950",
      )}
    >
      {children}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px beam opacity-60" />
    </header>
  );
}
