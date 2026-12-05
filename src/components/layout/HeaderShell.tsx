"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Sticky header frame. Becomes more compact, with a hairline border and
 * shadow, once the page has scrolled. Only this wrapper is a client component.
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
        "sticky top-0 z-50 border-b text-white transition-[height,background-color,border-color,box-shadow] duration-300 ease-out-expo",
        scrolled
          ? "h-16 border-white/10 bg-charcoal-950/95 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.6)] backdrop-blur-md"
          : "h-20 border-transparent bg-charcoal-950",
      )}
    >
      {children}
    </header>
  );
}
