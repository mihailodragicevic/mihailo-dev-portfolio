import type { ClientView } from "../useClient";

/** Drugi korak: dan, pa samo termini u koje staje sve izabrano. */
export function Time({ v }: { v: ClientView }) {
  return (
    <div className="bs-scroll bs-side" style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 22, padding: "10px 0 24px" }}>
      <section aria-label="Izbor dana" style={{ flex: "none", display: "flex", flexDirection: "column", gap: 10, padding: "0 20px" }}>
        <p className="bs-num" style={{ margin: 0, color: "#C9C6B6", fontSize: 15, fontWeight: 600 }}>{v.rangeLabel}</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: 6 }}>
          {v.dayHead.map((w, i) => (
            <span key={i} aria-hidden="true" style={{ textAlign: "center", color: "#A8A698", fontSize: 13 }}>{w}</span>
          ))}
          {v.days.map((d, i) => (
            <button key={i} type="button" className="bs-b" aria-label={d.aria} aria-pressed={d.on} disabled={d.off} onClick={d.pick} style={{ height: 66, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 0, border: 0, borderRadius: 16, background: d.bg, color: d.ink, font: "500 12px/1.3 var(--sans)" }}>
              <span className="bs-num" style={{ fontFamily: "var(--serif)", fontWeight: 700, fontSize: 19, lineHeight: 1.25 }}>{d.num}</span>
              {d.note && (
                <span style={{ whiteSpace: "nowrap", color: d.sub }}>{d.note}</span>
              )}
            </button>
          ))}
        </div>
      </section>
      <div style={{ padding: "0 20px", display: "flex", flexDirection: "column", gap: 22 }}>
        <div>
          <h2 style={{ margin: 0, fontFamily: "var(--serif)", fontWeight: 700, fontSize: 20 }}>{v.dayTitle}</h2>
          <p className="bs-num" style={{ margin: "2px 0 0", color: "#A8A698", fontSize: 15 }}>{v.dayFree}</p>
        </div>
        {v.slotGroups.map((g, i) => (
          <section key={i} className="bs-in" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "#C9C6B6" }}>{g.title}</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 8 }}>
              {g.slots.map((t, j) => (
                <button key={j} type="button" className="bs-b bs-num" aria-pressed={t.on} onClick={t.pick} style={{ height: 52, padding: 0, border: 0, borderRadius: 16, background: t.bg, color: t.ink, font: "700 16px var(--serif)" }}>{t.label}</button>
              ))}
            </div>
          </section>
        ))}
        <p style={{ margin: 0, color: "#A8A698", fontSize: 14 }}>Vidiš samo termine u koje staje sve što si izabrao, ukupno {v.totalDur} min.</p>
      </div>
    </div>
  );
}
