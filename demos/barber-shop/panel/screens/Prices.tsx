import type { PanelView } from "../usePanel";

/** Cenovnik. Mušterije vide promenu tek posle čuvanja. */
export function Prices({ v }: { v: PanelView }) {
  return (
    <div className="bs-side" style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 1000 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 16px" }}>
        <h1 className="bs-title bs-wide" style={{ margin: 0, flex: "1 1 200px", fontFamily: "var(--serif)", fontWeight: 800, fontSize: 32, lineHeight: 1.15, letterSpacing: "-0.02em" }}>Usluge i cene</h1>
        <button type="button" className="bs-b bs-half" onClick={v.addService} style={{ height: 52, padding: "0 20px", border: "1.5px solid #45433B", borderRadius: 16, background: "transparent", color: "#EFEDE2", font: "600 16px var(--sans)" }}>Dodaj uslugu</button>
        <button type="button" className="bs-b bs-half" disabled={v.clean} onClick={v.saveServices} style={{ height: 52, padding: "0 22px", border: 0, borderRadius: 16, background: v.saveBg, color: v.saveInk, font: "700 16px var(--sans)" }}>Sačuvaj</button>
      </div>
      {v.services.map((v, i) => (
        <div key={i} className="bs-svc" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "14px 18px", padding: "18px 22px", borderRadius: 24, background: "#1E1E1B", opacity: v.dim }}>
          <label className="bs-svc-n" style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: 6, color: "#A8A698", fontSize: 14 }}>Naziv<input className="bs-f" type="text" value={v.title} onChange={v.setTitle} style={{ height: 48, width: "100%", boxSizing: "border-box", padding: "0 14px", border: "1.5px solid #3A3933", borderRadius: 14, background: "#141412", color: "#EFEDE2", font: "600 16px var(--sans)" }} /></label>
          <div className="bs-svc-d" style={{ display: "flex", flexDirection: "column", gap: 6, color: "#A8A698", fontSize: 14 }}>
            <span>Trajanje</span>
            <div style={{ display: "flex", alignItems: "center", borderRadius: 14, background: "#282723" }}>
              <button type="button" className="bs-b" aria-label="Kraće" onClick={v.less} style={{ width: 46, height: 48, border: 0, borderRadius: 14, background: "transparent", color: "#EFEDE2", font: "600 20px var(--sans)" }}>−</button>
              <span className="bs-num" style={{ width: 58, textAlign: "center", color: "#EFEDE2", fontSize: 16, fontWeight: 600 }}>{v.dur} min</span>
              <button type="button" className="bs-b" aria-label="Duže" onClick={v.more} style={{ width: 46, height: 48, border: 0, borderRadius: 14, background: "transparent", color: "#EFEDE2", font: "600 20px var(--sans)" }}>+</button>
            </div>
          </div>
          <div className="bs-svc-p" style={{ display: "flex", gap: 8 }}>
            <label style={{ display: "flex", flexDirection: "column", gap: 6, color: "#A8A698", fontSize: 14 }}>Cena od<input className="bs-f bs-num" type="text" inputMode="numeric" value={v.min} onChange={v.setMin} style={{ height: 48, width: 92, boxSizing: "border-box", padding: "0 14px", border: "1.5px solid #3A3933", borderRadius: 14, background: "#141412", color: "#EFEDE2", font: "600 16px var(--sans)" }} /></label>
            <label style={{ display: "flex", flexDirection: "column", gap: 6, color: "#A8A698", fontSize: 14 }}>do, rsd<input className="bs-f bs-num" type="text" inputMode="numeric" value={v.max} onChange={v.setMax} style={{ height: 48, width: 92, boxSizing: "border-box", padding: "0 14px", border: "1.5px solid #3A3933", borderRadius: 14, background: "#141412", color: "#EFEDE2", font: "600 16px var(--sans)" }} /></label>
          </div>
          <button type="button" className="bs-b bs-svc-t" role="switch" aria-checked={v.on} aria-label={v.swLabel} onClick={v.toggle} style={{ height: 48, display: "flex", alignItems: "center", padding: 0, border: 0, background: "transparent" }}>
            <span aria-hidden="true" style={{ width: 54, height: 32, boxSizing: "border-box", padding: 4, borderRadius: 99, background: v.swBg, transition: "background-color .2s" }}>
              <span style={{ display: "block", width: 24, height: 24, borderRadius: 99, background: v.swKnob, transform: `translateX(${v.swX}px)`, transition: "transform .2s" }} />
            </span>
          </button>
        </div>
      ))}
      <p style={{ margin: 0, color: "#A8A698", fontSize: 15 }}>Kad usluga ima cenu od i do, mušterija vidi raspon, a tačan iznos upisuješ pri naplati.</p>
    </div>
  );
}
