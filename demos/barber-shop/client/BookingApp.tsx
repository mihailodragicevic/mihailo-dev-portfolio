"use client";

import { useEffect, useRef } from "react";
import { PLACE, type Salon } from "../model/salon";
import { useSalon } from "../model/store";
import { Back, Loading, STRIPES } from "../ui";
import { Bookings } from "./screens/Bookings";
import { Confirm } from "./screens/Confirm";
import { Details } from "./screens/Details";
import { Done } from "./screens/Done";
import { Email } from "./screens/Email";
import { Home } from "./screens/Home";
import { Login } from "./screens/Login";
import { Profile } from "./screens/Profile";
import { Services } from "./screens/Services";
import { Time } from "./screens/Time";
import { type Screen, useClient } from "./useClient";

const SCREENS = {
  pocetna: Home, usluge: Services, termin: Time, prijava: Login, email: Email,
  telefon: Details, potvrda: Confirm, uspeh: Done, termini: Bookings, profil: Profile,
} as const;

function App({ salon, start }: { salon: Salon; start: Screen }) {
  const v = useClient(salon, start);
  const View = SCREENS[v.screen];
  const root = useRef<HTMLDivElement>(null);
  const seen = useRef<Screen>(v.screen);

  // Posle prelaska na nov ekran čitač i tastatura kreću od njegovog naslova.
  useEffect(() => {
    if (seen.current === v.screen) return;
    seen.current = v.screen;
    const title = root.current?.querySelector<HTMLElement>("h1");
    title?.setAttribute("tabindex", "-1");
    title?.focus({ preventScroll: true });
  }, [v.screen]);

  return (
    <div ref={root} className="bs-app" role="region" aria-label={`${PLACE.name}, zakazivanje`}>
      {v.inFlow && (
        <div style={{ flex: "none", display: "flex", flexDirection: "column", gap: 14, padding: "18px 20px 14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Back onClick={v.back} />
            <h1 style={{ margin: 0, flex: 1, fontFamily: "var(--serif)", fontWeight: 700, fontSize: 20, lineHeight: 1.25 }}>{v.flowTitle}</h1>
            <span className="bs-num" style={{ color: "#A8A698", fontSize: 14, whiteSpace: "nowrap" }}>{v.flowStep}</span>
          </div>
          <div role="progressbar" aria-label="Napredak zakazivanja" aria-valuemin={0} aria-valuemax={100} aria-valuenow={v.flowPct} style={{ height: 12, borderRadius: 99, background: "#282723", overflow: "hidden" }}>
            <div style={{ position: "relative", width: `${v.flowPct}%`, height: "100%", borderRadius: 99, overflow: "hidden", transition: "width .5s cubic-bezier(.2,.8,.2,1)" }}>
              <div className="bs-pole-x" style={{ position: "absolute", top: 0, bottom: 0, left: -57, right: 0, background: STRIPES }} />
            </div>
          </div>
        </div>
      )}
      <View key={v.screen} v={v} />
      {v.hasBar && (
        <div style={{ flex: "none", display: "flex", alignItems: "center", gap: 14, padding: "14px 20px 22px", borderTop: "1px solid #2E2D28", background: "#1A1A17" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="bs-num" style={{ fontFamily: "var(--serif)", fontWeight: 700, fontSize: 18, whiteSpace: "nowrap" }}>{v.barPrice}</div>
            <div className="bs-num" style={{ color: "#B5B2A3", fontSize: 14 }}>{v.barInfo}</div>
          </div>
          <button type="button" className="bs-b" disabled={v.barOff} onClick={v.barGo} style={{ flex: "none", minWidth: 150, minHeight: 56, padding: "0 22px", border: 0, borderRadius: 18, background: v.barBg, color: v.barInk, font: "700 17px var(--sans)" }}>{v.barLabel}</button>
        </div>
      )}
      {v.hasNav && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "26px 12px 14px", background: "linear-gradient(rgba(20,20,18,0), #141412 46%)", pointerEvents: "none" }}>
          <nav aria-label="Glavni meni" style={{ pointerEvents: "auto", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 4, padding: 6, borderRadius: 26, background: "#282723", boxShadow: "0 12px 30px rgba(0,0,0,.45)" }}>
            <button type="button" className="bs-b" onClick={v.goHome} style={{ minHeight: 58, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, border: 0, borderRadius: 20, background: v.nav.a.bg, color: v.nav.a.ink, font: "600 13px var(--sans)" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round"><path d="M3.5 9.5 11 3.5l7.5 6v8a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z" /></svg>Početna</button>
            <button type="button" className="bs-b" onClick={v.startBooking} style={{ minHeight: 58, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, border: 0, borderRadius: 20, background: "transparent", color: "#C9C6B6", font: "600 13px var(--sans)" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><circle cx="5.5" cy="16" r="2.6" /><circle cx="16.5" cy="16" r="2.6" /><path d="M7 13.8 14.5 3M15 13.8 7.5 3" /></svg>Zakaži</button>
            <button type="button" className="bs-b" onClick={v.goBookings} style={{ minHeight: 58, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, border: 0, borderRadius: 20, background: v.nav.c.bg, color: v.nav.c.ink, font: "600 13px var(--sans)" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="4.5" width="15" height="14" rx="3" /><path d="M3.5 9h15M7.5 2.8v3M14.5 2.8v3" /></svg>Termini</button>
            <button type="button" className="bs-b" onClick={v.goProfile} style={{ minHeight: 58, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3, border: 0, borderRadius: 20, background: v.nav.d.bg, color: v.nav.d.ink, font: "600 13px var(--sans)" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><circle cx="11" cy="7.5" r="3.7" /><path d="M4 18.5c.8-3.6 3.6-5.2 7-5.2s6.200 1.600 7 5.200" /></svg>Profil</button>
          </nav>
        </div>
      )}
      {v.sheet && (
        <div className="bs-fade" style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", background: "rgba(10,10,9,.72)" }}>
          <div className="bs-sheet" role="dialog" aria-modal="true" aria-label={v.sheet.title} style={{ display: "flex", flexDirection: "column", gap: 10, padding: "28px 20px 24px", borderRadius: "28px 28px 0 0", background: "#282723" }}>
            <h2 style={{ margin: 0, fontFamily: "var(--serif)", fontWeight: 700, fontSize: 24, lineHeight: 1.2 }}>{v.sheet.title}</h2>
            <p style={{ margin: "0 0 12px", color: "#C9C6B6", textWrap: "pretty" }}>{v.sheet.text}</p>
            <button type="button" className="bs-b" onClick={v.closeSheet} style={{ minHeight: 56, border: 0, borderRadius: 18, background: "#ECEADF", color: "#1C1C19", font: "700 17px var(--sans)" }}>{v.sheet.keep}</button>
            <button type="button" className="bs-b" onClick={v.sheet.run} style={{ minHeight: 52, border: "1.5px solid #A2564A", borderRadius: 18, background: "transparent", color: "#F39A8B", font: "700 16px var(--sans)" }}>{v.sheet.yes}</button>
          </div>
        </div>
      )}
      {v.toast && (
        <div role="status" className="bs-in" style={{ position: "absolute", left: 20, right: 20, top: 18, padding: "16px 18px", borderRadius: 18, background: "#ECEADF", color: "#1C1C19", fontWeight: 600, boxShadow: "0 12px 30px rgba(0,0,0,.45)" }}>{v.toast}</div>
      )}
      {v.busy && (
        <div role="status" className="bs-fade" style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, background: "rgba(20,20,18,.9)", fontWeight: 600 }}><span className="bs-spin" aria-hidden="true" style={{ width: 40, height: 40, boxSizing: "border-box", borderRadius: 99, border: "4px solid #45433B", borderTopColor: "#DDAA4A" }} />{v.busy}</div>
      )}
    </div>
  );
}

/** Aplikacija za mušterije. Stoji u kartici na sajtu salona i preko celog ekrana na telefonu. */
export function BookingApp({ start }: { start: Screen }) {
  const salon = useSalon();
  return salon ? <App key={salon.base} salon={salon} start={start} /> : <Loading className="bs-app" />;
}
