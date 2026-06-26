"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/animations";

const HOVER_SELECTOR =
  "a, button, .project-card, [data-cursor-hover], input, textarea, label";

/**
 * Replaces the native cursor with an 8px accent dot (instant) and a 40px
 * ring that trails with a lerp delay. Over interactive elements the ring
 * doubles to 80px, turns white and switches to mix-blend-mode: difference.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const dot = dotRef.current!;
    const circle = circleRef.current!;
    document.body.classList.add("custom-cursor");
    gsap.set([dot, circle], { xPercent: -50, yPercent: -50, opacity: 0 });

    // Ring trails with a 0.6s lerp; dot snaps almost instantly.
    const xTo = gsap.quickTo(circle, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(circle, "y", { duration: 0.6, ease: "power3" });
    const dotXTo = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3" });
    const dotYTo = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3" });

    let visible = false;
    const onMove = (e: MouseEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([dot, circle], { opacity: 1, duration: 0.25 });
      }
      dotXTo(e.clientX);
      dotYTo(e.clientY);
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest?.(HOVER_SELECTOR)) {
        circle.classList.add("cursor-blend");
        gsap.to(circle, { scale: 2, duration: 0.3, ease: "power3.out" });
        gsap.to(dot, { scale: 0.5, duration: 0.3 });
      }
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest?.(HOVER_SELECTOR)) {
        circle.classList.remove("cursor-blend");
        gsap.to(circle, { scale: 1, duration: 0.3, ease: "power3.out" });
        gsap.to(dot, { scale: 1, duration: 0.3 });
      }
    };
    const onLeave = () => {
      visible = false;
      gsap.to([dot, circle], { opacity: 0, duration: 0.25 });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="hidden md:block">
      <div
        id="cursor-dot"
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[110] h-2 w-2 rounded-full bg-accent will-change-transform"
      />
      <div
        id="cursor-circle"
        ref={circleRef}
        className="pointer-events-none fixed left-0 top-0 z-[109] h-10 w-10 rounded-full border border-accent will-change-transform [&.cursor-blend]:border-transparent [&.cursor-blend]:bg-white [&.cursor-blend]:mix-blend-difference"
      />
    </div>
  );
}
