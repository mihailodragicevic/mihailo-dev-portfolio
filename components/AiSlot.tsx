"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLive } from "./useLive";

/** Reč u naslovu koja se smenjuje. Čitači ekrana dobijaju ceo spisak odjednom. */
export function AiSlot({ words }: { words: string[] }) {
  const ref = useRef<HTMLSpanElement>(null);
  const live = useLive(ref);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 1500);
    return () => clearInterval(id);
  }, [live, words.length]);

  return (
    <>
      <span className="sro">{words.join(", ")}</span>
      <span ref={ref} className="slot" aria-hidden="true" style={{ "--i": index } as CSSProperties}>
        {words.map((word) => <span key={word}>{word}</span>)}
      </span>
    </>
  );
}
