"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/dictionary";
import { useLive } from "./useLive";

/** Koliko dugo stoji svaka faza: zahtev, skica, gotov ekran. */
const HOLD = [3600, 2400, 4600];

export function AiDemo({ t }: { t: Dictionary["ai"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const live = useLive(ref);
  const [phase, setPhase] = useState(2);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (!live || manual) return;
    const id = setTimeout(() => setPhase((p) => (p + 1) % 3), HOLD[phase]);
    return () => clearTimeout(id);
  }, [live, manual, phase]);

  return (
    <div ref={ref} className="demo up" data-phase={phase}>
      <p className="brief-l">{t.briefLabel}</p>
      <p className="brief">{t.brief}</p>
      <div className="scr" lang="sr-Latn">
        <div className="bl n1">Nova porudžbina 12, Ana</div>
        <div className="bl n2">1 × Mali hamburger</div>
        <div className="bl n3">Kečap, urnebes, luk, kupus</div>
        <div className="gbtn bb">Prihvati</div>
      </div>
      <div className="phs" role="group" aria-label={t.phasesLabel}>
        {t.phases.map((label, i) => (
          <button key={label} type="button" aria-pressed={phase === i} onClick={() => { setManual(true); setPhase(i); }}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
