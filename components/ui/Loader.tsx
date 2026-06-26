"use client";

import { useEffect, useRef, useState } from "react";
import {
  gsap,
  splitChars,
  prefersReducedMotion,
  LOADER_DONE_EVENT,
  LOADER_SEEN_KEY,
} from "@/lib/animations";

/**
 * Full-screen intro: letters rise in one by one, hold, scatter upward,
 * then the black overlay slides up to reveal the site. Plays once per
 * session (sessionStorage flag), max ~1.8s.
 */
export default function Loader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const finish = () => {
      document.body.classList.remove("is-loading");
      window.dispatchEvent(new Event(LOADER_DONE_EVENT));
      setDone(true);
    };

    let seen = false;
    try {
      seen = sessionStorage.getItem(LOADER_SEEN_KEY) === "1";
      sessionStorage.setItem(LOADER_SEEN_KEY, "1");
    } catch {
      // storage unavailable (private mode) — just play the intro
    }

    if (seen || prefersReducedMotion()) {
      finish();
      return;
    }

    const ctx = gsap.context(() => {
      const chars = textRef.current ? splitChars(textRef.current) : [];

      const tl = gsap.timeline({ onComplete: finish });
      // 1. letters appear one by one
      tl.from(chars, {
        opacity: 0,
        y: 20,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.05,
      })
        // 2. hold 0.3s, then 3. letters scatter upward
        .to(chars, {
          y: -100,
          opacity: 0,
          duration: 0.4,
          ease: "power2.in",
          stagger: 0.03,
          delay: 0.3,
        })
        // 4. overlay slides up revealing the site
        .to(
          rootRef.current,
          { yPercent: -100, duration: 0.8, ease: "expo.inOut" },
          "-=0.4"
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-base will-change-transform"
    >
      <p
        ref={textRef}
        className="font-display text-display-md italic text-fg"
      >
        MihailoDev
      </p>
    </div>
  );
}
