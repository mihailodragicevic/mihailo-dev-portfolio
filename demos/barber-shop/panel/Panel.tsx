"use client";

import { PLACE, type Salon } from "../model/salon";
import { useSalon } from "../model/store";
import { Loading } from "../ui";
import { Calendar } from "./screens/Calendar";
import { Customers } from "./screens/Customers";
import { Hours } from "./screens/Hours";
import { Login } from "./screens/Login";
import { Money } from "./screens/Money";
import { Prices } from "./screens/Prices";
import { Window } from "./screens/Window";
import { usePanel } from "./usePanel";

const VIEWS = { kalendar: Calendar, musterije: Customers, zarada: Money, usluge: Prices, vreme: Hours } as const;

function Inside({ salon }: { salon: Salon }) {
  const v = usePanel(salon);
  const View = VIEWS[v.view];
  return (
    <div className="bs-panel">
      {v.isIn ? (
        <div className="bs-shell" style={{ display: "flex", height: "100%" }}>
          <aside className="bs-side-menu" style={{ flex: "none", width: 248, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 28, padding: "24px 16px", background: "#1A1A17" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "0 8px" }}>
              <img src="/barber-shop/znak.svg" alt="" style={{ width: 52, height: 52, borderRadius: 14, flex: "none" }} />
              <div>
                <div style={{ fontFamily: "var(--serif)", fontWeight: 700, fontSize: 17, lineHeight: 1.25 }}>{PLACE.name}</div>
                <div style={{ color: "#A8A698", fontSize: 14 }}>Panel za frizera</div>
              </div>
            </div>
            <nav aria-label="Meni panela" style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {v.menu.map((m) => (
                <button key={m.title} type="button" className="bs-b" aria-current={m.cur} onClick={m.go} style={{ display: "flex", alignItems: "center", gap: 14, minHeight: 50, padding: "0 16px", border: 0, borderRadius: 16, background: m.bg, color: m.ink, textAlign: "left", font: "600 16px var(--sans)" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={m.icon} /></svg>{m.title}</button>
              ))}
            </nav>
            <div style={{ flex: 1 }} />
            <button type="button" className="bs-b" onClick={v.logout} style={{ minHeight: 48, padding: "0 16px", border: 0, borderRadius: 16, background: "transparent", color: "#C9C6B6", textAlign: "left", font: "600 16px var(--sans)" }}>Odjavi se</button>
          </aside>
          <main className="bs-main bs-scroll" style={{ flex: 1, minWidth: 0, minHeight: 0, boxSizing: "border-box", overflowY: "auto", padding: "28px 32px 40px" }}>
                <View v={v} />
              </main>
          <div className="bs-only-phone" style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "26px 10px 14px", background: "linear-gradient(rgba(20,20,18,0), #141412 46%)", pointerEvents: "none" }}>
            <nav aria-label="Meni panela na telefonu" style={{ flex: 1, pointerEvents: "auto", display: "flex", gap: 2, padding: 6, borderRadius: 26, background: "#282723", boxShadow: "0 12px 30px rgba(0,0,0,.45)" }}>
              {v.menu.map((m) => (
                <button key={m.title} type="button" className="bs-b" aria-current={m.cur} onClick={m.go} style={{ flex: "1 1 0", minWidth: 0, minHeight: 58, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, padding: 0, border: 0, borderRadius: 20, background: m.pbg, color: m.ink, font: "600 13px var(--sans)" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={m.icon} /></svg>{m.short}</button>
              ))}
            </nav>
          </div>
        </div>
      ) : (
        <Login v={v} />
      )}
      {v.modal && <Window v={v} />}
      {v.toast && (
        <div style={{ position: "absolute", left: 20, right: 20, top: 18, display: "flex", justifyContent: "center", pointerEvents: "none" }}>
          <div role="status" className="bs-in" style={{ maxWidth: 480, padding: "16px 20px", borderRadius: 18, background: "#ECEADF", color: "#1C1C19", fontWeight: 600, boxShadow: "0 12px 30px rgba(0,0,0,.45)" }}>{v.toast}</div>
        </div>
      )}
    </div>
  );
}

/** Panel za frizera. Isti ekran radi na računaru i na telefonu. */
export function Panel() {
  const salon = useSalon();
  return salon ? <Inside key={salon.base} salon={salon} /> : <Loading className="bs-panel" />;
}
