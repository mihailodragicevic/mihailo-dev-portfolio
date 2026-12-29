import { Back } from "../../ui";
import type { ClientView } from "../useClient";

/** Prijava. U demou Google i Facebook vode na izmišljen nalog. */
export function Login({ v }: { v: ClientView }) {
  return (
    <div className="bs-scroll bs-side" style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 22, padding: "18px 20px 24px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Back onClick={v.back} />
        {v.holding && (
          <p style={{ margin: 0, color: "#C9C6B6", fontSize: 15 }}>Čuvamo ti <strong className="bs-num" style={{ color: "#EFEDE2" }}>{v.holdLabel}</strong></p>
        )}
      </div>
      <img src="/barber-shop/znak.svg" alt="Barber shop" style={{ width: 96, height: 96, borderRadius: 24, marginTop: 12 }} />
      <div style={{ flex: 1, minHeight: 0 }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <h1 style={{ margin: 0, fontFamily: "var(--serif)", fontWeight: 800, fontSize: 32, lineHeight: 1.12, letterSpacing: "-0.02em" }}>Prijavi se i termin je tvoj</h1>
        <p style={{ margin: 0, color: "#C9C6B6", textWrap: "pretty" }}>Nalog praviš samo prvi put. Posle zakazuješ u tri dodira.</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <button type="button" className="bs-b" onClick={v.loginGoogle} style={{ display: "flex", alignItems: "center", gap: 14, minHeight: 58, padding: "0 18px", border: 0, borderRadius: 18, background: "#ECEADF", color: "#1C1C19", font: "700 16px var(--sans)" }}><span aria-hidden="true" style={{ width: 28, textAlign: "center", fontSize: 20 }}>G</span>Nastavi sa Google nalogom</button>
        <button type="button" className="bs-b" onClick={v.loginFacebook} style={{ display: "flex", alignItems: "center", gap: 14, minHeight: 58, padding: "0 18px", border: 0, borderRadius: 18, background: "#2B4A8B", color: "#FFFFFF", font: "700 16px var(--sans)" }}><span aria-hidden="true" style={{ width: 28, textAlign: "center", fontSize: 20 }}>f</span>Nastavi preko Facebooka</button>
        <button type="button" className="bs-b" onClick={v.loginEmail} style={{ display: "flex", alignItems: "center", gap: 14, minHeight: 58, padding: "0 18px", border: "1.5px solid #45433B", borderRadius: 18, background: "transparent", color: "#EFEDE2", font: "700 16px var(--sans)" }}><svg aria-hidden="true" width="28" height="22" viewBox="0 0 28 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><rect x="4" y="3" width="20" height="16" rx="3" /><path d="m5 5 9 7 9-7" /></svg>Nastavi sa email adresom</button>
      </div>
      <p style={{ margin: 0, color: "#A8A698", fontSize: 14, textWrap: "pretty" }}>Ovo je demo. Google i Facebook dugme ne otvaraju tvoj nalog, nego ulaziš kao Marko Petrović, izmišljena mušterija.</p>
    </div>
  );
}
