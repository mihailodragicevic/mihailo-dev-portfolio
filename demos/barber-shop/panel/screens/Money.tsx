import type { PanelView } from "../usePanel";

/** Zarada po danima i po uslugama, kao grafikon ili tabela. */
export function Money({ v }: { v: PanelView }) {
  return (
    <div className="bs-side" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 16px" }}>
        <h1 className="bs-title" style={{ margin: 0, flex: "1 1 200px", fontFamily: "var(--serif)", fontWeight: 800, fontSize: 32, lineHeight: 1.15, letterSpacing: "-0.02em" }}>Zarada</h1>
        <div style={{ display: "flex", padding: 4, borderRadius: 16, background: "#1E1E1B" }}>
          {v.periods.map((p, i) => (
            <button key={i} type="button" className="bs-b" aria-pressed={p.on} onClick={p.pick} style={{ height: 44, padding: "0 16px", border: 0, borderRadius: 12, background: p.bg, color: "#EFEDE2", font: "600 16px var(--sans)" }}>{p.title}</button>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "16px 40px" }}>
        <div className="bs-wide">
          <div style={{ fontWeight: 700, fontSize: 52, lineHeight: 1.05, letterSpacing: "-0.03em" }}>{v.moneyTotal} <span style={{ fontSize: 24, letterSpacing: 0 }}>rsd</span></div>
          <div style={{ marginTop: 4, color: "#C9C6B6" }}>{v.moneyWhen}</div>
        </div>
        <div><div style={{ fontWeight: 700, fontSize: 24, lineHeight: 1.2 }}>{v.moneyCount}</div><div style={{ color: "#A8A698", fontSize: 14 }}>mušterija</div></div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 24, lineHeight: 1.2 }}>{v.moneyAvg} rsd</div>
          <div style={{ color: "#A8A698", fontSize: 14 }}>prosečno po mušteriji</div>
        </div>
      </div>
      <section style={{ display: "flex", flexDirection: "column", gap: 16, padding: 22, borderRadius: 28, background: "#1E1E1B" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Po danima</h2>
            <p role="status" className="bs-num" style={{ margin: "2px 0 0", color: "#C9C6B6", fontSize: 15 }}>{v.readout}</p>
          </div>
          <button type="button" className="bs-b" onClick={v.toggleTable} style={{ minHeight: 44, padding: "0 16px", border: "1.5px solid #45433B", borderRadius: 14, background: "transparent", color: "#EFEDE2", font: "600 15px var(--sans)" }}>{v.tableLabel}</button>
        </div>
        {!v.showTable && (
          <div style={{ display: "flex", gap: 10 }}>
            <div className="bs-num" style={{ position: "relative", flex: "none", width: 48, height: 220, color: "#A8A698", fontSize: 13, textAlign: "right" }}>
              {v.scale.map((x) => (
                <span key={x.y} style={{ position: "absolute", right: 0, top: x.y - 9 }}>{x.label}</span>
              ))}
            </div>
            <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ position: "relative", height: 220 }}>
                {v.scale.map((x) => (
                  <div key={x.y} style={{ position: "absolute", left: 0, right: 0, top: x.y, borderTop: x.y === 220 ? "1px solid #45433B" : "1px solid #2E2D28" }} />
                ))}
                <div style={{ position: "absolute", inset: 0, display: "flex" }}>
                  {v.bars.map((b, i) => (
                    <button key={i} type="button" className="bs-b" aria-label={b.aria} onMouseEnter={b.show} onFocus={b.show} onClick={b.show} style={{ flex: "1 1 0", minWidth: 0, height: 220, display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "0 1px", border: 0, borderRadius: 6, background: "transparent" }}>
                      <span className="bs-grow" style={{ display: "block", width: "100%", maxWidth: 24, height: `${b.h}px`, borderRadius: "4px 4px 0 0", background: b.color }} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="bs-num" style={{ display: "flex", color: "#A8A698", fontSize: 13 }}>
                {v.bars.map((b, i) => (
                  <span key={i} style={{ flex: "1 1 0", minWidth: 0, display: "flex", justifyContent: "center", whiteSpace: "nowrap" }}>{b.tick}</span>
                ))}
              </div>
            </div>
          </div>
        )}
        {v.showTable && (
          <div style={{ maxHeight: 320, overflow: "auto" }}>
            <table className="bs-t bs-num" style={{ width: "100%", fontSize: 15, textAlign: "left" }}>
              <thead>
                <tr>
                  <th scope="col" style={{ width: "46%", padding: "10px 8px 10px 0", color: "#C9C6B6", fontWeight: 600 }}>Dan</th>
                  <th scope="col" style={{ width: "24%", padding: "10px 8px", color: "#C9C6B6", fontWeight: 600, textAlign: "right" }}>Mušterija</th>
                  <th scope="col" style={{ width: "30%", padding: "10px 0 10px 8px", color: "#C9C6B6", fontWeight: 600, textAlign: "right" }}>Zarada, rsd</th>
                </tr>
              </thead>
              <tbody>
                {v.tableRows.map((r, i) => (
                  <tr key={i}>
                    <th scope="row" style={{ padding: "11px 8px 11px 0", fontWeight: 500 }}>{r.day}</th>
                    <td style={{ padding: "11px 8px", textAlign: "right" }}>{r.n}</td>
                    <td style={{ padding: "11px 0 11px 8px", textAlign: "right", fontWeight: 600 }}>{r.sum}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <section style={{ display: "flex", flexDirection: "column", gap: 14, padding: 22, borderRadius: 28, background: "#1E1E1B" }}>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Po usluzi</h2>
        {v.byService.map((v, i) => (
          <div key={i} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 16px" }}>
            <span style={{ flex: "0 0 200px", fontWeight: 600 }}>{v.title} <span className="bs-num" style={{ color: "#A8A698", fontWeight: 500 }}>{v.n}×</span></span>
            <span style={{ flex: "1 1 200px", display: "flex", alignItems: "center", gap: 10 }}>
              <span className="bs-growx" style={{ display: "block", width: `${v.w}%`, minWidth: 2, height: 16, borderRadius: "0 4px 4px 0", background: "#8C8A7E" }} />
              <span className="bs-num" style={{ whiteSpace: "nowrap", fontWeight: 600 }}>{v.sum}</span>
            </span>
          </div>
        ))}
      </section>
    </div>
  );
}
