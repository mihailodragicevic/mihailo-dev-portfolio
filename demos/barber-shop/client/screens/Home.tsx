import { PLACE } from "../../model/salon";
import { Pole } from "../../ui";
import type { ClientView } from "../useClient";

/** Početna: prvi slobodan termin, cenovnik i podaci o salonu. */
export function Home({ v }: { v: ClientView }) {
  return (
    <div className="bs-scroll" style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 28, padding: "20px 20px 116px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <img src="/barber-shop/znak.svg" alt="Barber shop, logo" style={{ width: 52, height: 52, borderRadius: 14, objectFit: "cover", flex: "none" }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "var(--serif)", fontWeight: 700, fontSize: 17, lineHeight: 1.25 }}>Barber shop</div>
          <div style={{ color: "#A8A698", fontSize: 14 }}>Muški frizerski salon</div>
        </div>
        <button type="button" className="bs-b" onClick={v.goProfile} style={{ minHeight: 44, padding: "0 16px", border: "1px solid #45433B", borderRadius: 14, background: "transparent", color: "#EFEDE2", font: "600 15px var(--sans)" }}>{v.accountLabel}</button>
      </div>
      <section className="bs-in" style={{ position: "relative", display: "flex", gap: 12, padding: "24px 20px 20px 22px", borderRadius: 28, background: "#1E1E1B" }}>
        <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
          <p style={{ margin: 0, color: "#C9C6B6", fontSize: 15 }}>{v.heroLabel}</p>
          <h1 className="bs-num" style={{ margin: "6px 0 0", fontFamily: "var(--serif)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.02, fontSize: 34 }}>{v.heroDay}<br /><span style={{ fontSize: 62 }}>{v.heroTime}</span></h1>
          <p style={{ margin: "10px 0 20px", color: "#A8A698", fontSize: 15 }}>{v.heroInfo}</p>
          <button type="button" className="bs-b" onClick={v.heroMain} style={{ minHeight: 54, border: 0, borderRadius: 16, background: "#DDAA4A", color: "#1B1505", font: "700 17px var(--sans)" }}>{v.heroMainLabel}</button>
          <button type="button" className="bs-b" onClick={v.startBooking} style={{ minHeight: 48, marginTop: 6, border: 0, borderRadius: 16, background: "transparent", color: "#EFEDE2", font: "600 16px var(--sans)" }}>{v.heroAltLabel}</button>
        </div>
        <Pole className="bs-hero-pole" />
      </section>
      <section style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <h2 style={{ margin: "0 0 6px", fontFamily: "var(--serif)", fontWeight: 700, fontSize: 22 }}>Cenovnik</h2>
        {v.priceList.map((p, i) => (
          <button key={i} type="button" className="bs-b" onClick={p.book} style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 60, padding: "8px 0", border: 0, borderBottom: "1px solid #2E2D28", background: "transparent", color: "#EFEDE2", textAlign: "left", font: "500 16px var(--sans)" }}>
            <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 1 }}><span style={{ fontWeight: 600 }}>{p.title}</span><span style={{ color: "#A8A698", fontSize: 14 }}>{p.dur} min</span></span>
            <span className="bs-num" style={{ fontWeight: 700, whiteSpace: "nowrap" }}>{p.price} rsd</span>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="#A8A698" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4 6 6-6 6" /></svg>
          </button>
        ))}
      </section>
      <section style={{ display: "flex", flexDirection: "column", gap: 14, padding: 22, borderRadius: 24, background: "#1E1E1B" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
          <h2 style={{ margin: 0, fontFamily: "var(--serif)", fontWeight: 700, fontSize: 20 }}>Radno vreme</h2>
          <span style={{ color: "#C9C6B6", fontSize: 14 }}>{v.openLabel}</span>
        </div>
        {v.hoursRows.map((h, i) => (
          <div key={h.days} className="bs-num" style={{ display: "flex", justifyContent: "space-between", fontWeight: i ? 400 : 700, color: !h.time ? "#A8A698" : i ? "#C9C6B6" : undefined }}><span>{h.days}</span><span>{h.time ?? "Ne radi"}</span></div>
        ))}
      </section>
      <section style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <h2 style={{ margin: "0 0 6px", fontFamily: "var(--serif)", fontWeight: 700, fontSize: 20 }}>Gde smo</h2>
        <p style={{ margin: 0, color: "#C9C6B6" }}>{PLACE.address}</p>
        <p style={{ margin: 0, color: "#C9C6B6" }}>{PLACE.phone}</p>
      </section>
    </div>
  );
}
