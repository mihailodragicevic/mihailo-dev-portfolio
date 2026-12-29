import type { ClientView } from "../useClient";

/** Prvi korak: jedno šišanje i dodaci uz njega. */
export function Services({ v }: { v: ClientView }) {
  return (
    <div className="bs-scroll bs-side" style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 24, padding: "10px 20px 24px" }}>
      <section style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: "#C9C6B6" }}>Šišanje, izaberi jedno</h2>
        {v.cuts.map((c, i) => (
          <button key={i} type="button" className="bs-b" aria-pressed={c.on} onClick={c.pick} style={{ display: "flex", alignItems: "center", gap: 14, minHeight: 78, padding: "12px 18px", border: `2px solid ${c.line}`, borderRadius: 20, background: c.bg, color: "#EFEDE2", textAlign: "left", font: "500 16px var(--sans)" }}>
            <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontFamily: "var(--serif)", fontWeight: 700, fontSize: 17, lineHeight: 1.3 }}>{c.title}</span>
              <span style={{ color: "#B5B2A3", fontSize: 14 }}>{c.dur} min</span>
            </span>
            <span className="bs-num" style={{ fontWeight: 700, whiteSpace: "nowrap" }}>{c.price} rsd</span>
            <span aria-hidden="true" style={{ width: 26, height: 26, flex: "none", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", border: `2px solid ${c.dot}`, borderRadius: 99, background: c.fill }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke={c.tick} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m3 7.4 2.8 2.8L11 4.6" /></svg>
            </span>
          </button>
        ))}
      </section>
      <section style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: "#C9C6B6" }}>Uz šišanje ili posebno</h2>
        {v.extrasList.map((c, i) => (
          <button key={i} type="button" className="bs-b" aria-pressed={c.on} onClick={c.pick} style={{ display: "flex", alignItems: "center", gap: 14, minHeight: 66, padding: "10px 18px", border: `2px solid ${c.line}`, borderRadius: 20, background: c.bg, color: "#EFEDE2", textAlign: "left", font: "500 16px var(--sans)" }}>
            <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 1 }}><span style={{ fontWeight: 700 }}>{c.title}</span><span style={{ color: "#B5B2A3", fontSize: 14 }}>{c.dur} min</span></span>
            <span className="bs-num" style={{ fontWeight: 700, whiteSpace: "nowrap" }}>{c.price} rsd</span>
            <span aria-hidden="true" style={{ width: 26, height: 26, flex: "none", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", border: `2px solid ${c.dot}`, borderRadius: 9, background: c.fill }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke={c.tick} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m3 7.4 2.8 2.8L11 4.6" /></svg>
            </span>
          </button>
        ))}
        {v.hasBeard && (
          <p className="bs-in" style={{ margin: 0, color: "#B5B2A3", fontSize: 14 }}>Cena brade zavisi od dužine i oblika. Tačnu cenu saznaješ pre početka.</p>
        )}
      </section>
    </div>
  );
}
