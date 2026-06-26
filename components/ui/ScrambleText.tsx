"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, LOADER_DONE_EVENT } from "@/lib/animations";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#@$%&/<>*";

/**
 * Decodes text with a scramble/glitch effect once the loader finishes.
 */
export default function ScrambleText({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (prefersReducedMotion()) {
      el.textContent = text;
      return;
    }

    let raf = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const run = () => {
      timeout = setTimeout(() => {
        let frame = 0;
        const totalFrames = text.length * 3 + 12;

        const tick = () => {
          frame++;
          const resolved = Math.floor((frame / totalFrames) * text.length);
          let out = "";
          for (let i = 0; i < text.length; i++) {
            if (i < resolved) out += text[i];
            else if (text[i] === " ") out += " ";
            else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }
          el.textContent = out;
          if (frame < totalFrames) raf = requestAnimationFrame(tick);
          else el.textContent = text;
        };
        raf = requestAnimationFrame(tick);
      }, delay);
    };

    window.addEventListener(LOADER_DONE_EVENT, run, { once: true });
    // Fallback if the loader already finished (e.g. client navigation)
    if (!document.body.classList.contains("is-loading")) run();

    return () => {
      window.removeEventListener(LOADER_DONE_EVENT, run);
      clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, [text, delay]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {text}
    </span>
  );
}
