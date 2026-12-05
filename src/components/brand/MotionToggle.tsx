"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * Pause and play for the hero's looping motion (WCAG 2.2.2). It switches the
 * motion on when it mounts, so without JavaScript the hero stays still, and
 * it is hidden for people who ask for reduced motion, who never see motion.
 */
export function MotionToggle() {
  const ref = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const wrapper = ref.current?.closest<HTMLElement>(".tower");
    if (!wrapper) return;
    wrapper.dataset.motion = "on";
    if (paused) wrapper.setAttribute("data-paused", "");
    else wrapper.removeAttribute("data-paused");
  }, [paused]);

  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={paused}
      onClick={() => setPaused((value) => !value)}
      className="motion-toggle absolute bottom-2 left-2 z-10 inline-flex min-h-9 items-center gap-2 rounded-md glass px-3 font-mono text-[0.6875rem] tracking-[0.14em] text-steel-200 uppercase transition-colors hover:text-lime-300 motion-reduce:hidden"
    >
      {paused ? (
        <Play aria-hidden="true" className="size-3.5" />
      ) : (
        <Pause aria-hidden="true" className="size-3.5" />
      )}
      {paused ? "Play animation" : "Pause animation"}
    </button>
  );
}
