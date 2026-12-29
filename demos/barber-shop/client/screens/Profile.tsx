import { ErrorLine } from "../../ui";
import type { ClientView } from "../useClient";

/** Nalog, podsetnici i podaci mušterije. */
export function Profile({ v }: { v: ClientView }) {
  return (
    <div className="bs-scroll bs-side" style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 26, padding: "28px 20px 116px" }}>
      <div>
        <h1 style={{ margin: 0, fontFamily: "var(--serif)", fontWeight: 800, fontSize: 30, lineHeight: 1.15 }}>{v.userName}</h1>
        <p style={{ margin: "6px 0 0", color: "#C9C6B6" }}>{v.userVia}</p>
      </div>
      <section style={{ display: "flex", flexDirection: "column", gap: 12, padding: "20px 22px", borderRadius: 24, background: "#1E1E1B" }}>
        <label style={{ display: "flex", flexDirection: "column", gap: 8, fontWeight: 600, fontSize: 15 }}>Broj telefona <span style={{ display: "flex", gap: 8 }}>
            <input className="bs-f bs-num" type="tel" value={v.phone} onChange={v.setPhone} style={{ flex: 1, minWidth: 0, height: 52, boxSizing: "border-box", padding: "0 16px", border: "1.5px solid #45433B", borderRadius: 16, background: "#141412", color: "#EFEDE2", font: "500 17px var(--sans)" }} />
            <button type="button" className="bs-b" onClick={v.savePhone} style={{ height: 52, padding: "0 18px", border: 0, borderRadius: 16, background: "#3A3933", color: "#EFEDE2", font: "700 15px var(--sans)" }}>Sačuvaj</button>
          </span></label>
        <ErrorLine text={v.error} />
      </section>
      <section style={{ display: "flex", flexDirection: "column" }}>
        <h2 style={{ margin: "0 0 4px", fontFamily: "var(--serif)", fontWeight: 700, fontSize: 20 }}>Podsetnici</h2>
        {v.reminders.map((r, i) => (
          <button key={i} type="button" className="bs-b" role="switch" aria-checked={r.on} onClick={r.toggle} style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 68, padding: 0, border: 0, borderBottom: "1px solid #2E2D28", background: "transparent", color: "#EFEDE2", textAlign: "left", font: "500 16px var(--sans)" }}>
            <span style={{ flex: 1, display: "flex", flexDirection: "column" }}><span style={{ fontWeight: 600 }}>{r.title}</span><span style={{ color: "#A8A698", fontSize: 14 }}>{r.how}</span></span>
            <span aria-hidden="true" style={{ width: 54, height: 32, flex: "none", boxSizing: "border-box", padding: 4, borderRadius: 99, background: r.bg, transition: "background-color .2s" }}>
              <span style={{ display: "block", width: 24, height: 24, borderRadius: 99, background: r.knob, transform: `translateX(${r.x}px)`, transition: "transform .2s" }} />
            </span>
          </button>
        ))}
      </section>
      <section style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <button type="button" className="bs-b" onClick={v.exportData} style={{ minHeight: 52, border: "1.5px solid #45433B", borderRadius: 16, background: "transparent", color: "#EFEDE2", font: "600 16px var(--sans)" }}>Preuzmi moje podatke</button>
        <button type="button" className="bs-b" onClick={v.logout} style={{ minHeight: 52, border: "1.5px solid #45433B", borderRadius: 16, background: "transparent", color: "#EFEDE2", font: "600 16px var(--sans)" }}>Odjavi se</button>
        <button type="button" className="bs-b" onClick={v.askDelete} style={{ minHeight: 52, border: 0, borderRadius: 16, background: "transparent", color: "#F39A8B", font: "600 16px var(--sans)" }}>Obriši nalog</button>
      </section>
    </div>
  );
}
