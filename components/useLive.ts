"use client";

import { useEffect, useState, type RefObject } from "react";

/** Tačno samo dok je element na ekranu, kartica otvorena i pokret dozvoljen. */
export function useLive(ref: RefObject<Element | null>) {
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    const sync = () => setLive(seen && !document.hidden && !still.matches);
    const io = new IntersectionObserver(
      ([entry]) => {
        seen = entry.isIntersecting;
        sync();
      },
      { rootMargin: "-25% 0px -25% 0px" },
    );
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    still.addEventListener("change", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      still.removeEventListener("change", sync);
    };
  }, [ref]);

  return live;
}
