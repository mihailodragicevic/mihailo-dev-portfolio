"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Dictionary } from "@/content/dictionary";
import { Pic } from "./Pic";
import { useLive } from "./useLive";

/** Koliko dugo traje jedan korak. Ista vrednost puni i liniju iznad koraka. */
const STEP_MS = 1500;

/** Koji telefon je u prvom planu na kom koraku. */
const ACTIVE = ["kp", "rd", "kp", "pn"] as const;
/** Koji ekran telefon kupca, odnosno radnika, pokazuje na kom koraku. */
const CUSTOMER = ["meni-30", "status", "status", "status"];
const STAFF = ["nova", "nova", "priprema", "priprema"];

function Screen({ name, alt, on }: { name: string; alt: string; on: boolean }) {
  return (
    <div className={on ? "sl on" : "sl"} aria-hidden={!on}>
      <Pic name={`gril-${name}`} widths={[300, 600]} width={600} height={1180} alt={on ? alt : ""} sizes="286px" />
    </div>
  );
}

/** Priča o jednoj porudžbini kroz prave ekrane iz test verzije aplikacije. */
export function GrilFlow({ t }: { t: Dictionary["gril"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const live = useLive(ref);
  const [step, setStep] = useState(0);
  const [manual, setManual] = useState(false);
  const auto = live && !manual;

  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => setStep((s) => (s + 1) % 4), STEP_MS);
    return () => clearTimeout(id);
  }, [auto, step]);

  const dev = (id: (typeof ACTIVE)[number]) => `dev d-phone d-shot d-${id}${ACTIVE[step] === id ? " act" : ""}`;
  const alt: Record<string, string> = { "meni-30": t.screens.menu, status: t.screens.status, nova: t.screens.fresh, priprema: t.screens.prep };

  return (
    <>
      <div ref={ref} className="stage" data-step={step}>
        <div className={dev("kp")}>
          {["meni-30", "status"].map((n) => <Screen key={n} name={n} alt={alt[n]} on={CUSTOMER[step] === n} />)}
        </div>
        <div className={dev("rd")}>
          {["nova", "priprema"].map((n) => <Screen key={n} name={n} alt={alt[n]} on={STAFF[step] === n} />)}
        </div>
        <div className={dev("pn")}>
          <Screen name="poeni-30" alt={t.screens.points} on />
        </div>
      </div>

      <ol className="steps" data-auto={auto ? "1" : "0"} style={{ "--step": `${STEP_MS}ms` } as CSSProperties}>
        {t.steps.map((item, i) => (
          <li key={item.title}>
            <button type="button" className="step" aria-pressed={step === i} onClick={() => { setManual(true); setStep(i); }}>
              <b>{item.title}</b>
              <span>{item.text}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="sample">{t.sample}</p>
    </>
  );
}
