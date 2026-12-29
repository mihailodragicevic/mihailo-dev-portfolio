import { Tear } from "../../ui";
import type { ClientView } from "../useClient";

/** Moji termini: pomeranje, otkazivanje i ponavljanje ranijih. */
export function Bookings({ v }: { v: ClientView }) {
  return (
    <div className="bs-scroll bs-side" style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 26, padding: "28px 20px 116px" }}>
      <h1 style={{ margin: 0, fontFamily: "var(--serif)", fontWeight: 800, fontSize: 30, lineHeight: 1.15 }}>Moji termini</h1>
      {v.noBookings && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14, padding: "24px 22px", borderRadius: 24, background: "#1E1E1B" }}>
          <p style={{ margin: 0, fontWeight: 600, fontSize: 18 }}>Nemaš zakazan termin</p>
          <p style={{ margin: 0, color: "#C9C6B6" }}>Prvi slobodan je {v.nextLabel}.</p>
          <button type="button" className="bs-b" onClick={v.startBooking} style={{ minHeight: 54, border: 0, borderRadius: 16, background: "#DDAA4A", color: "#1B1505", font: "700 17px var(--sans)" }}>Zakaži termin</button>
        </div>
      )}
      {v.upcoming.map((b, i) => (
        <section key={b.id} className="bs-in" style={{ borderRadius: 24, background: "#ECEADF", color: "#1C1C19", overflow: "hidden" }}>
          <div style={{ padding: "20px 22px 14px" }}>
            <p style={{ margin: 0, fontWeight: 600, color: "#55534A" }}>{b.day}</p>
            <p className="bs-num" style={{ margin: "2px 0 0", fontFamily: "var(--serif)", fontWeight: 800, fontSize: 46, lineHeight: 1.1, letterSpacing: "-0.03em" }}>{b.time}</p>
            <p className="bs-num" style={{ margin: "6px 0 0", fontWeight: 600 }}>{b.what}</p>
            <p className="bs-num" style={{ margin: 0, color: "#55534A" }}>{b.meta}</p>
          </div>
          <Tear />
          {b.canChange && (
            <div style={{ display: "flex", gap: 10, padding: "12px 22px 22px" }}>
              <button type="button" className="bs-b" onClick={b.move} style={{ flex: 1, minHeight: 50, border: 0, borderRadius: 16, background: "#1C1C19", color: "#ECEADF", font: "700 16px var(--sans)" }}>Pomeri</button>
              <button type="button" className="bs-b" onClick={b.cancel} style={{ flex: 1, minHeight: 50, border: "1.5px solid #8B887A", borderRadius: 16, background: "transparent", color: "#1C1C19", font: "700 16px var(--sans)" }}>Otkaži</button>
            </div>
          )}
          {!b.canChange && (
            <p style={{ margin: 0, padding: "12px 22px 22px", color: "#55534A" }}>{v.lockedNote}</p>
          )}
        </section>
      ))}
      {v.past.length > 0 && (
        <section style={{ display: "flex", flexDirection: "column" }}>
          <h2 style={{ margin: "0 0 4px", fontFamily: "var(--serif)", fontWeight: 700, fontSize: 20 }}>Ranije</h2>
          {v.past.map((h, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 72, borderBottom: "1px solid #2E2D28" }}>
              <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontWeight: 600 }}>{h.what}</div><div className="bs-num" style={{ color: "#A8A698", fontSize: 14 }}>{h.date}, {h.price} rsd</div></div>
              <button type="button" className="bs-b" onClick={h.again} style={{ minHeight: 44, padding: "0 16px", border: "1.5px solid #45433B", borderRadius: 14, background: "transparent", color: "#EFEDE2", font: "600 15px var(--sans)" }}>Ponovi</button>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
