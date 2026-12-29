import { Pole } from "../../ui";
import type { ClientView } from "../useClient";

/** Potvrda. Kugla sa kvačicom pada na berberski stub. */
export function Done({ v }: { v: ClientView }) {
  return (
    <div className="bs-scroll" style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", gap: 24, padding: "44px 20px 24px", textAlign: "center" }}>
      <div aria-hidden="true" style={{ width: 96, height: 300, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div className="bs-drop" style={{ width: 78, height: 78, marginBottom: -5, flex: "none", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 99, background: "#DDAA4A" }}>
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="#1B1505" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"><path d="m10 23 8.500 8.500L34 14" /></svg>
        </div>
        <Pole size="tall" />
      </div>
      <div className="bs-in" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <h1 className="bs-num" style={{ margin: 0, fontFamily: "var(--serif)", fontWeight: 800, fontSize: 34, lineHeight: 1.12, letterSpacing: "-0.02em" }}>Vidimo se<br />{v.doneWhen}</h1>
        <p style={{ margin: 0, color: "#C9C6B6", fontSize: 17 }}>{v.doneWhat}</p>
        <p style={{ margin: 0, color: "#A8A698", fontSize: 15 }}>{v.doneRemind}</p>
      </div>
      <div style={{ alignSelf: "stretch", display: "flex", flexDirection: "column", gap: 8 }}>
        <button type="button" className="bs-b" onClick={v.goBookings} style={{ minHeight: 56, border: 0, borderRadius: 18, background: "#DDAA4A", color: "#1B1505", font: "700 17px var(--sans)" }}>Moji termini</button>
        <button type="button" className="bs-b" onClick={v.addCalendar} style={{ minHeight: 52, border: "1.5px solid #45433B", borderRadius: 18, background: "transparent", color: "#EFEDE2", font: "600 16px var(--sans)" }}>Dodaj u kalendar</button>
      </div>
    </div>
  );
}
