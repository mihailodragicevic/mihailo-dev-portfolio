"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion } from "@/lib/animations";

/**
 * Re-mounts on every route change (e.g. switching SR ↔ EN) and fades the
 * new page in.
 *
 * IMPORTANT: this wrapper must never end up with a `transform` (or
 * will-change: transform) inline style — it wraps the whole page, and a
 * transformed ancestor becomes the containing block for position: fixed,
 * which silently breaks every ScrollTrigger pin below it. That's why the
 * fade is opacity-only and clears its inline props when done.
 */
export default function Template({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      ref.current,
      { autoAlpha: 0 },
      {
        autoAlpha: 1,
        duration: 0.5,
        ease: "power2.out",
        clearProps: "opacity,visibility",
      }
    );
    return () => {
      tween.kill();
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
