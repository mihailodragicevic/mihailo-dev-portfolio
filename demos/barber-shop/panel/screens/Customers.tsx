import type { PanelView } from "../usePanel";

/** Kartoteka: ko dolazi, šta uzima i beleška koju vidi samo frizer. */
export function Customers({ v }: { v: PanelView }) {
  return (
    <div className="bs-side" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div className={v.listCls} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 16px" }}>
        <h1 className="bs-title" style={{ margin: 0, flex: "1 1 200px", fontFamily: "var(--serif)", fontWeight: 800, fontSize: 32, lineHeight: 1.15, letterSpacing: "-0.02em" }}>Mušterije</h1>
        <input className="bs-f" type="search" aria-label="Traži po imenu ili broju" placeholder="Traži po imenu ili broju" value={v.q} onChange={v.setQ} style={{ flex: "0 1 340px", minWidth: 220, height: 52, boxSizing: "border-box", padding: "0 18px", border: "1.5px solid #45433B", borderRadius: 16, background: "#1E1E1B", color: "#EFEDE2", font: "500 16px var(--sans)" }} />
      </div>
      <div className="bs-stack" style={{ display: "flex", alignItems: "flex-start", gap: 24 }}>
        <div className={v.listCls} style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
          <div className="bs-only-desk" style={{ overflowX: "auto", borderRadius: 24, background: "#1E1E1B" }}>
            <table className="bs-t bs-num" style={{ width: "100%", minWidth: 620, textAlign: "left", fontSize: 15 }}>
              <thead>
                <tr>
                  <th scope="col" style={{ width: "34%", padding: "10px 12px 10px 22px", fontWeight: 600 }}>
                    <button type="button" className="bs-b" onClick={v.sortName} style={{ minHeight: 44, padding: 0, border: 0, background: "transparent", color: v.sName, font: "600 14px var(--sans)" }}>Ime</button>
                  </th>
                  <th scope="col" style={{ width: "15%", padding: "10px 12px", textAlign: "right", fontWeight: 600 }}>
                    <button type="button" className="bs-b" onClick={v.sortVisits} style={{ minHeight: 44, padding: 0, border: 0, background: "transparent", color: v.sVisits, font: "600 14px var(--sans)" }}>Dolazaka</button>
                  </th>
                  <th scope="col" style={{ width: "18%", padding: "10px 12px", fontWeight: 600 }}>
                    <button type="button" className="bs-b" onClick={v.sortLast} style={{ minHeight: 44, padding: 0, border: 0, background: "transparent", color: v.sLast, font: "600 14px var(--sans)" }}>Poslednji put</button>
                  </th>
                  <th scope="col" style={{ width: "33%", padding: "10px 22px 10px 12px", color: "#C9C6B6", fontSize: 14, fontWeight: 600 }}>Najčešće</th>
                </tr>
              </thead>
              <tbody>
                {v.customers.map((c, i) => (
                  <tr key={i}>
                    <th scope="row" style={{ padding: "4px 12px 4px 10px", fontWeight: 600, background: c.bg }}>
                      <button type="button" className="bs-b" aria-pressed={c.on} onClick={c.open} style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", minHeight: 60, padding: "0 12px", border: 0, borderRadius: 12, background: "transparent", color: "#EFEDE2", textAlign: "left", font: "600 16px/1.35 var(--sans)" }}><span>{c.full}</span><span style={{ color: c.subInk, fontSize: 14, fontWeight: 500 }}>{c.sub}</span></button>
                    </th>
                    <td style={{ padding: "4px 12px", textAlign: "right", background: c.bg }}>{c.visits}</td>
                    <td style={{ padding: "4px 12px", color: "#C9C6B6", background: c.bg }}>{c.last}</td>
                    <td style={{ padding: "4px 22px 4px 12px", color: "#C9C6B6", background: c.bg }}>{c.fav}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bs-only-phone" style={{ flexDirection: "column" }}>
            {v.customers.map((c, i) => (
              <button key={i} type="button" className="bs-b" onClick={c.open} style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 74, padding: 0, border: 0, borderBottom: "1px solid #2E2D28", background: "transparent", color: "#EFEDE2", textAlign: "left", font: "500 16px/1.35 var(--sans)" }}>
                <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}><span style={{ fontWeight: 700 }}>{c.full}</span><span style={{ color: c.subInk, fontSize: 14 }}>{c.phoneSub}</span></span>
                <span className="bs-num" style={{ color: "#C9C6B6", fontSize: 15 }}>{c.last}</span>
              </button>
            ))}
          </div>
          {v.noCust && (
            <p style={{ margin: "20px 0 0", color: "#C9C6B6" }}>Nema mušterije sa tim imenom ili brojem.</p>
          )}
        </div>
        <section className={v.detailCls} style={{ flex: "none", width: 360, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 18, padding: 22, borderRadius: 28, background: "#1E1E1B" }}>
          <button type="button" className="bs-b bs-only-phone" onClick={v.closeCust} style={{ alignSelf: "flex-start", alignItems: "center", minHeight: 44, padding: "0 16px", border: 0, borderRadius: 14, background: "#282723", color: "#EFEDE2", font: "600 15px var(--sans)" }}>Sve mušterije</button>
          <div>
            <h2 style={{ margin: 0, fontFamily: "var(--serif)", fontWeight: 800, fontSize: 26, lineHeight: 1.15 }}>{v.cust.full}</h2>
            <p className="bs-num" style={{ margin: "6px 0 0", color: "#C9C6B6" }}>{v.cust.phone}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 12 }}>
            <div><div style={{ fontWeight: 700, fontSize: 22, lineHeight: 1.2 }}>{v.cust.visits}</div><div style={{ color: "#A8A698", fontSize: 14 }}>dolazaka</div></div>
            <div><div style={{ fontWeight: 700, fontSize: 22, lineHeight: 1.2 }}>{v.cust.miss}</div><div style={{ color: "#A8A698", fontSize: 14 }}>nedolazaka</div></div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 22, lineHeight: 1.2 }}>{v.cust.last}</div>
              <div style={{ color: "#A8A698", fontSize: 14 }}>poslednji put</div>
            </div>
          </div>
          <label style={{ display: "flex", flexDirection: "column", gap: 8, fontWeight: 600, fontSize: 15 }}>Beleška, vidiš je samo ti <textarea className="bs-f" rows={3} placeholder="Broj mašinice, oblik, na šta da paziš" value={v.cust.note} onChange={v.setCustNote} style={{ boxSizing: "border-box", width: "100%", minHeight: 92, padding: "14px 16px", border: "1.5px solid #45433B", borderRadius: 16, background: "#141412", color: "#EFEDE2", font: "500 16px/1.4 var(--sans)", resize: "vertical" }} /></label>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <h3 style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 600 }}>Dolasci</h3>
            {v.cust.history.map((v, i) => (
              <div key={i} className="bs-num" style={{ display: "flex", gap: 12, padding: "9px 0", borderBottom: "1px solid #2E2D28", fontSize: 15 }}>
                <span style={{ width: 52, color: "#A8A698" }}>{v.date}</span>
                <span style={{ flex: 1, minWidth: 0 }}>{v.what}</span>
                <span style={{ whiteSpace: "nowrap", fontWeight: 600 }}>{v.price} rsd</span>
              </div>
            ))}
          </div>
          <button type="button" className="bs-b" role="switch" aria-checked={v.cust.can} onClick={v.toggleBlock} style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 52, padding: 0, border: 0, background: "transparent", color: "#EFEDE2", textAlign: "left", font: "600 16px/1.35 var(--sans)" }}>
            <span style={{ flex: 1, display: "flex", flexDirection: "column" }}><span>Zakazuje sam u aplikaciji</span><span style={{ color: "#A8A698", fontSize: 14, fontWeight: 500 }}>{v.cust.canWhy}</span></span>
            <span aria-hidden="true" style={{ width: 54, height: 32, flex: "none", boxSizing: "border-box", padding: 4, borderRadius: 99, background: v.cust.swBg, transition: "background-color .2s" }}>
              <span style={{ display: "block", width: 24, height: 24, borderRadius: 99, background: v.cust.swKnob, transform: `translateX(${v.cust.swX}px)`, transition: "transform .2s" }} />
            </span>
          </button>
          <button type="button" className="bs-b" onClick={v.bookCust} style={{ minHeight: 54, border: 0, borderRadius: 16, background: "#DDAA4A", color: "#1B1505", font: "700 17px var(--sans)" }}>Zakaži mu termin</button>
        </section>
      </div>
    </div>
  );
}
