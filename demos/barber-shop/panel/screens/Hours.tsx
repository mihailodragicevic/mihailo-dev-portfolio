import type { PanelView } from "../usePanel";

/** Radno vreme, pauza, neradni dani i pravila zakazivanja. */
export function Hours({ v }: { v: PanelView }) {
  return (
    <div className="bs-side" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 16px", minHeight: 52 }}>
        <h1 className="bs-title" style={{ margin: 0, flex: "1 1 200px", fontFamily: "var(--serif)", fontWeight: 800, fontSize: 32, lineHeight: 1.15, letterSpacing: "-0.02em" }}>Radno vreme</h1>
        <span style={{ color: "#A8A698", fontSize: 15 }}>Izmene se čuvaju same</span>
      </div>
      <div className="bs-stack" style={{ display: "flex", alignItems: "flex-start", gap: 24 }}>
        <section style={{ flex: 1, minWidth: 0, boxSizing: "border-box", display: "flex", flexDirection: "column", padding: "10px 22px", borderRadius: 28, background: "#1E1E1B" }}>
          {v.hours.map((h, i) => (
            <div key={i} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 14px", minHeight: 76, padding: "8px 0", boxSizing: "border-box", borderBottom: "1px solid #2E2D28" }}>
              <button type="button" className="bs-b" role="switch" aria-checked={h.on} onClick={h.toggle} style={{ flex: "1 1 170px", minHeight: 48, display: "flex", alignItems: "center", gap: 14, padding: 0, border: 0, background: "transparent", color: "#EFEDE2", textAlign: "left", font: "600 16px var(--sans)" }}><span aria-hidden="true" style={{ width: 54, height: 32, flex: "none", boxSizing: "border-box", padding: 4, borderRadius: 99, background: h.swBg, transition: "background-color .2s" }}>
                  <span style={{ display: "block", width: 24, height: 24, borderRadius: 99, background: h.swKnob, transform: `translateX(${h.swX}px)`, transition: "transform .2s" }} />
                </span>{h.day}</button>
              {h.on && (
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", borderRadius: 14, background: "#282723" }}>
                    <button type="button" className="bs-b" aria-label={`${h.fromL}: ranije`} onClick={h.fromLess} style={{ width: 44, height: 48, padding: 0, border: 0, borderRadius: 14, background: "transparent", color: "#EFEDE2", font: "600 20px var(--sans)" }}>−</button>
                    <span className="bs-num" style={{ width: 46, textAlign: "center", fontWeight: 600 }}>{h.from}</span>
                    <button type="button" className="bs-b" aria-label={`${h.fromL}: kasnije`} onClick={h.fromMore} style={{ width: 44, height: 48, padding: 0, border: 0, borderRadius: 14, background: "transparent", color: "#EFEDE2", font: "600 20px var(--sans)" }}>+</button>
                  </div>
                  <span>do</span>
                  <div style={{ display: "flex", alignItems: "center", borderRadius: 14, background: "#282723" }}>
                    <button type="button" className="bs-b" aria-label={`${h.toL}: ranije`} onClick={h.toLess} style={{ width: 44, height: 48, padding: 0, border: 0, borderRadius: 14, background: "transparent", color: "#EFEDE2", font: "600 20px var(--sans)" }}>−</button>
                    <span className="bs-num" style={{ width: 46, textAlign: "center", fontWeight: 600 }}>{h.to}</span>
                    <button type="button" className="bs-b" aria-label={`${h.toL}: kasnije`} onClick={h.toMore} style={{ width: 44, height: 48, padding: 0, border: 0, borderRadius: 14, background: "transparent", color: "#EFEDE2", font: "600 20px var(--sans)" }}>+</button>
                  </div>
                </div>
              )}
              {h.offDay && (
                <span style={{ color: "#A8A698" }}>Ne radi</span>
              )}
            </div>
          ))}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 14px", minHeight: 76 }}>
            <span style={{ flex: "1 1 170px", fontWeight: 600 }}>Pauza svakog dana</span>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ display: "flex", alignItems: "center", borderRadius: 14, background: "#282723" }}>
                <button type="button" className="bs-b" aria-label="Pauza od: ranije" onClick={v.pfLess} style={{ width: 44, height: 48, padding: 0, border: 0, borderRadius: 14, background: "transparent", color: "#EFEDE2", font: "600 20px var(--sans)" }}>−</button>
                <span className="bs-num" style={{ width: 46, textAlign: "center", fontWeight: 600 }}>{v.pauseFrom}</span>
                <button type="button" className="bs-b" aria-label="Pauza od: kasnije" onClick={v.pfMore} style={{ width: 44, height: 48, padding: 0, border: 0, borderRadius: 14, background: "transparent", color: "#EFEDE2", font: "600 20px var(--sans)" }}>+</button>
              </div>
              <span>do</span>
              <div style={{ display: "flex", alignItems: "center", borderRadius: 14, background: "#282723" }}>
                <button type="button" className="bs-b" aria-label="Pauza do: ranije" onClick={v.ptLess} style={{ width: 44, height: 48, padding: 0, border: 0, borderRadius: 14, background: "transparent", color: "#EFEDE2", font: "600 20px var(--sans)" }}>−</button>
                <span className="bs-num" style={{ width: 46, textAlign: "center", fontWeight: 600 }}>{v.pauseTo}</span>
                <button type="button" className="bs-b" aria-label="Pauza do: kasnije" onClick={v.ptMore} style={{ width: 44, height: 48, padding: 0, border: 0, borderRadius: 14, background: "transparent", color: "#EFEDE2", font: "600 20px var(--sans)" }}>+</button>
              </div>
            </div>
          </div>
        </section>
        <div style={{ flex: "none", width: 400, display: "flex", flexDirection: "column", gap: 16 }}>
          <section style={{ boxSizing: "border-box", width: "100%", display: "flex", flexDirection: "column", gap: 10, padding: 22, borderRadius: 28, background: "#1E1E1B" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ flex: 1 }}>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Neradni dani</h2>
                <span style={{ color: "#A8A698", fontSize: 14 }}>Dodirni dan da ga zatvoriš</span>
              </div>
              <button type="button" className="bs-b" aria-label="Prethodni mesec" onClick={v.calPrev} style={{ width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", border: 0, borderRadius: 14, background: "#282723", color: "#EFEDE2" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.5 4 6.5 10l6 6" /></svg>
              </button>
              <button type="button" className="bs-b" aria-label="Sledeći mesec" onClick={v.calNext} style={{ width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", border: 0, borderRadius: 14, background: "#282723", color: "#EFEDE2" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4 6 6-6 6" /></svg>
              </button>
            </div>
            <div className="bs-num" style={{ fontWeight: 600 }}>{v.calMonth}</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: 4 }}>
              {v.calHead.map((w, i) => (
                <span key={i} style={{ textAlign: "center", color: "#A8A698", fontSize: 13 }}>{w}</span>
              ))}
              {Array.from({ length: v.calBlank }, (_, i) => <span key={`prazno-${i}`} />)}
              {v.calDays.map((o, i) => (
                <button key={i} type="button" className="bs-b bs-num" aria-label={o.aria} aria-pressed={o.on} disabled={o.dead} onClick={o.flip} style={{ height: 44, padding: 0, border: 0, borderRadius: 12, background: o.bg, color: o.ink, font: "600 15px var(--sans)" }}>{o.n}</button>
              ))}
            </div>
            {v.offDays.map((o, i) => (
              <div key={i} className="bs-num" style={{ fontSize: 15, color: "#C9C6B6" }}>{o.label}</div>
            ))}
          </section>
          <section style={{ boxSizing: "border-box", width: "100%", display: "flex", flexDirection: "column", gap: 10, padding: 22, borderRadius: 28, background: "#1E1E1B" }}>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Pravila zakazivanja</h2>
            {v.rules.map((r, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 56 }}>
                <span style={{ flex: 1, fontSize: 15 }}>{r.title}</span>
                <div style={{ flex: "none", display: "flex", alignItems: "center", borderRadius: 14, background: "#282723" }}>
                  <button type="button" className="bs-b" aria-label={r.minus} onClick={r.less} style={{ width: 44, height: 46, border: 0, borderRadius: 14, background: "transparent", color: "#EFEDE2", font: "600 20px var(--sans)" }}>−</button>
                  <span className="bs-num" style={{ width: 62, textAlign: "center", fontWeight: 600, fontSize: 15 }}>{r.value}</span>
                  <button type="button" className="bs-b" aria-label={r.plus} onClick={r.more} style={{ width: 44, height: 46, border: 0, borderRadius: 14, background: "transparent", color: "#EFEDE2", font: "600 20px var(--sans)" }}>+</button>
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>
      <button type="button" className="bs-b bs-only-phone" onClick={v.logout} style={{ alignItems: "center", justifyContent: "center", minHeight: 52, border: "1.5px solid #45433B", borderRadius: 16, background: "transparent", color: "#EFEDE2", font: "600 16px var(--sans)" }}>Odjavi se</button>
    </div>
  );
}
