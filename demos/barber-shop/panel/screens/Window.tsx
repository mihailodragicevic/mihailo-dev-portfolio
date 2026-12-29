"use client";

import { useEffect, useRef } from "react";
import type { PanelView } from "../usePanel";

/** Prozor preko panela: naplata, nov termin, zatvaranje vremena i potvrde. */
export function Window({ v }: { v: PanelView }) {
  const box = useRef<HTMLDivElement>(null);
  const close = useRef(v.closeModal);
  useEffect(() => { close.current = v.closeModal; });

  // Tastatura ulazi u prozor, Escape ga zatvara, a posle se vraća gde je bila.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    box.current?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close.current();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      before?.focus({ preventScroll: true });
    };
  }, []);

  if (!v.modal) return null;
  const { pay, ask, add } = v.modal;
  const title = pay ? "Naplata" : (ask ?? add)?.title ?? "";
  return (
    <div className="bs-fade bs-modal-wrap" style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: 24, boxSizing: "border-box", background: "rgba(10,10,9,.74)" }}>
      <div className="bs-modal bs-in bs-scroll" ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} style={{ width: "100%", maxWidth: 520, maxHeight: "100%", boxSizing: "border-box", overflowY: "auto", display: "flex", flexDirection: "column", gap: 18, padding: 26, borderRadius: 28, background: "#232320" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <h2 style={{ margin: 0, flex: 1, fontFamily: "var(--serif)", fontWeight: 700, fontSize: 24, lineHeight: 1.2 }}>{title}</h2>
          <button type="button" className="bs-b" aria-label="Zatvori" onClick={v.closeModal} style={{ width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", border: 0, borderRadius: 14, background: "#33322D", color: "#EFEDE2" }}>
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m2.500 2.500 9 9M11.500 2.500l-9 9" /></svg>
          </button>
        </div>
        {pay && (
          <>
            <p style={{ margin: 0, color: "#C9C6B6" }}>{pay.who}</p>
            {pay.lines.map((l, i) => (
              <div key={i} className="bs-num" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 32, fontSize: 17 }}><span>{l.title}</span><span style={{ fontWeight: 600 }}>{l.price} rsd</span></div>
            ))}
            {pay.choices && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <span style={{ fontWeight: 600 }}>{pay.flexTitle}</span>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: 8 }}>
                  {pay.choices.map((k, i) => (
                    <button key={i} type="button" className="bs-b bs-num" aria-pressed={k.on} onClick={k.pick} style={{ height: 54, padding: 0, border: 0, borderRadius: 16, background: k.bg, color: k.ink, font: "700 17px var(--sans)" }}>{k.v}</button>
                  ))}
                </div>
              </div>
            )}
            <button type="button" className="bs-b bs-num" onClick={pay.save} style={{ minHeight: 58, border: 0, borderRadius: 18, background: "#DDAA4A", color: "#1B1505", font: "700 18px var(--sans)" }}>Naplaćeno {pay.total} rsd</button>
          </>
        )}
        {add && (
          <>
            {add.canPause && (
              <div style={{ display: "flex", padding: 4, borderRadius: 16, background: "#181816" }}>
                <button type="button" className="bs-b" aria-pressed={add.isBooking} onClick={add.toBooking} style={{ flex: 1, height: 46, border: 0, borderRadius: 12, background: add.bBg, color: "#EFEDE2", font: "600 16px var(--sans)" }}>Termin</button>
                <button type="button" className="bs-b" aria-pressed={add.isPause} onClick={add.toPause} style={{ flex: 1, height: 46, border: 0, borderRadius: 12, background: add.pBg, color: "#EFEDE2", font: "600 16px var(--sans)" }}>Zatvori vreme</button>
              </div>
            )}
            {add.isBooking && (
              <>
                <label style={{ display: "flex", flexDirection: "column", gap: 8, fontWeight: 600, fontSize: 15 }}>Mušterija <input className="bs-f" type="text" placeholder="Ime i prezime" value={add.person} onChange={add.setPerson} style={{ height: 54, width: "100%", boxSizing: "border-box", padding: "0 16px", border: "1.5px solid #45433B", borderRadius: 16, background: "#181816", color: "#EFEDE2", font: "500 17px var(--sans)" }} /></label>
                {add.hits.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {add.hits.map((k, i) => (
                      <button key={i} type="button" className="bs-b" onClick={k.pick} style={{ minHeight: 44, padding: "0 16px", border: "1.5px solid #45433B", borderRadius: 14, background: "transparent", color: "#EFEDE2", font: "600 15px var(--sans)" }}>{k.full}</button>
                    ))}
                  </div>
                )}
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <span style={{ fontWeight: 600, fontSize: 15 }}>Usluge</span>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {add.chips.map((k, i) => (
                      <button key={i} type="button" className="bs-b" aria-pressed={k.on} onClick={k.pick} style={{ minHeight: 46, padding: "0 16px", border: 0, borderRadius: 14, background: k.bg, color: k.ink, font: "600 15px var(--sans)" }}>{k.title}</button>
                    ))}
                  </div>
                </div>
              </>
            )}
            {add.isPause && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{ fontWeight: 600, fontSize: 15 }}>Koliko dugo</span>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 8 }}>
                  {add.lens.map((k, i) => (
                    <button key={i} type="button" className="bs-b bs-num" aria-pressed={k.on} onClick={k.pick} style={{ height: 50, padding: 0, border: 0, borderRadius: 14, background: k.bg, color: k.ink, font: "600 15px var(--sans)" }}>{k.v}</button>
                  ))}
                </div>
              </div>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>Kada</span>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: 6 }}>
                {add.days.map((k, i) => (
                  <button key={i} type="button" className="bs-b bs-num" aria-pressed={k.on} disabled={k.off} onClick={k.pick} style={{ height: 52, padding: 0, border: 0, borderRadius: 14, background: k.bg, color: k.ink, font: "600 14px/1.25 var(--sans)" }}>{k.wd}<br />{k.num}</button>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(76px, 1fr))", gap: 8, marginTop: 4 }}>
                {add.times.map((k, i) => (
                  <button key={i} type="button" className="bs-b bs-num" aria-pressed={k.on} onClick={k.pick} style={{ height: 48, padding: 0, border: 0, borderRadius: 14, background: k.bg, color: k.ink, font: "700 16px var(--serif)" }}>{k.v}</button>
                ))}
              </div>
              {add.noTimes && (
                <p style={{ margin: 0, color: "#C9C6B6", fontSize: 15 }}>Tog dana nema dovoljno slobodnog vremena.</p>
              )}
            </div>
            <button type="button" className="bs-b" disabled={add.bad} onClick={add.save} style={{ minHeight: 58, border: 0, borderRadius: 18, background: add.goBg, color: add.goInk, font: "700 17px var(--sans)" }}>{add.goLabel}</button>
          </>
        )}
        {ask && (
          <>
            <p style={{ margin: 0, color: "#C9C6B6", textWrap: "pretty" }}>{ask.text}</p>
            <button type="button" className="bs-b" onClick={v.closeModal} style={{ minHeight: 56, border: 0, borderRadius: 18, background: "#ECEADF", color: "#1C1C19", font: "700 17px var(--sans)" }}>{ask.keep}</button>
            <button type="button" className="bs-b" onClick={ask.save} style={{ minHeight: 52, border: "1.5px solid #A2564A", borderRadius: 18, background: "transparent", color: "#F39A8B", font: "700 16px var(--sans)" }}>{ask.yes}</button>
          </>
        )}
      </div>
    </div>
  );
}
