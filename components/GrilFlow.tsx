"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/dictionary";
import { useLive } from "./useLive";

const STEP_MS = 4200;

const sales = [
  { name: "Mali hamburger", count: 11 },
  { name: "Pomfrit", count: 9 },
  { name: "Limunada", count: 7 },
  { name: "Pohovani kačkavalj", count: 5 },
];

function Ticket({ label, fresh }: { label: string; fresh?: boolean }) {
  return (
    <div className="tk">
      <span className={fresh ? "tk-l fresh" : "tk-l"}>{label}</span>
      <span className="tk-n">1 × Mali hamburger, tostiran</span>
      <span className="tk-s">Kečap, urnebes, luk, kupus</span>
      <span className="tk-n gap">1 × Pomfrit</span>
      <span className="tk-s">Kečap, majonez</span>
    </div>
  );
}

/** Priča o jednoj porudžbini kroz tri ekrana. Ekrani su nacrtani, podaci su primer. */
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

  return (
    <>
      <div ref={ref} className="stage" data-step={step} lang="sr-Latn">
        <div className="dev d-phone d-kup" role="img" aria-label={t.customer}>
          <div className="ly l0">
            <p className="h1">Vaša porudžbina</p>
            <div className="items">
              <div className="item">
                <svg width="76" height="60" viewBox="0 0 76 60" aria-hidden="true">
                  <path d="M8 26C8 12 21 4 38 4s30 8 30 22z" fill="#D98A3D" />
                  <path d="M5 31c5-5 9 4 15 0s9 4 15 0 9 4 15 0 9 4 15 0 5 1 6 2v5H5z" fill="#6E9A3A" />
                  <rect x="7" y="37" width="62" height="8" rx="4" fill="#5A2A18" />
                  <path d="M8 48h60c0 5-4 8-9 8H17c-5 0-9-3-9-8z" fill="#D98A3D" />
                  <path d="M26 13l4 2M38 10l4 1M49 15l4 2" stroke="#FFF3E0" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
                <span className="item-n"><span>Mali hamburger</span><span>250</span></span>
                <span className="item-s">Tostiran. Kečap, urnebes, luk, kupus</span>
              </div>
              <div className="item">
                <svg width="62" height="60" viewBox="0 0 62 60" aria-hidden="true">
                  <path d="M14 26 11 6h7l2 20zM22 24V3h7v21zM31 24 33 2l7 1-3 22zM41 26l5-19 6 2-6 19z" fill="#E9B44A" />
                  <path d="M8 22c8 7 37 7 46 0l-5 34H13z" fill="#C41824" />
                </svg>
                <span className="item-n"><span>Pomfrit</span><span>200</span></span>
                <span className="item-s">Kečap, majonez</span>
              </div>
            </div>
            <div className="gbtn order"><span>Poruči</span><span>450 RSD</span></div>
          </div>
          <div className="ly l1 wait">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#C41824" strokeWidth="5" aria-hidden="true">
              <circle cx="32" cy="32" r="27" />
              <path d="M32 16v17l11 7" strokeLinecap="round" />
            </svg>
            <p className="h2">Poslato u lokal</p>
            <p className="sub">Čekamo da radnik prihvati porudžbinu.</p>
          </div>
          <div className="ly l2 gap14">
            <p className="sub strong">Porudžbina 12</p>
            <p className="h3">U pripremi</p>
            <p className="say">Gotovo za oko 10 minuta. Javićemo vam.</p>
            <div className="bars">
              <div className="bar on">Prihvaćeno</div>
              <div className="bar on">U pripremi</div>
              <div className="bar">Spremno</div>
            </div>
          </div>
          <div className="ly l3 red gap14">
            <p className="h3">Spremno!</p>
            <p className="say">Porudžbina vas čeka u lokalu.</p>
            <div className="point"><b>+1 poen</b><span>20 poena je besplatan obrok do 500 RSD.</span></div>
          </div>
        </div>

        <div className="dev d-tab" role="img" aria-label={t.staff}>
          <div className="tab-top"><b>Porudžbine</b><span>Zatvori poručivanje</span></div>
          <div className="ly l0 tab-ly none"><span>Nema novih porudžbina</span></div>
          <div className="ly l1 tab-ly"><Ticket label="Nova porudžbina 12, Ana" fresh /><div className="gbtn big">Prihvati</div></div>
          <div className="ly l2 tab-ly"><Ticket label="U pripremi, porudžbina 12, Ana" /><div className="gbtn big dark">Spremno je</div></div>
          <div className="ly l3 tab-ly">
            <div className="tk"><span className="tk-l">Porudžbina 12, Ana</span><span className="tk-w">Čeka kupca</span></div>
            <div className="gbtn big dark">Preuzeto</div>
          </div>
        </div>

        <div className="dev d-phone d-vl" role="img" aria-label={t.owner}>
          <div className="own">
            <p className="sub strong">Danas</p>
            <p className="sum">6.750</p>
            <p className="strong">RSD iz 18 porudžbina</p>
            <div className="sales">
              {sales.map((row) => (
                <div key={row.name}>
                  <span><span>{row.name}</span><span>{row.count}</span></span>
                  <i style={{ width: `${(row.count / 11) * 100}%` }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ol className="steps" data-auto={auto ? "1" : "0"}>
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
