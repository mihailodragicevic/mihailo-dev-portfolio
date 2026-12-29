import { Back, ErrorLine } from "../../ui";
import type { ClientView } from "../useClient";

/** Ime, broj i saglasnost, samo pri prvoj prijavi. */
export function Details({ v }: { v: ClientView }) {
  return (
    <form className="bs-scroll bs-side" onSubmit={v.submitPhone} style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 20, padding: "18px 20px 24px" }}>
      <Back onClick={v.back} />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <h1 style={{ margin: 0, fontFamily: "var(--serif)", fontWeight: 800, fontSize: 28, lineHeight: 1.15 }}>Još samo tvoj broj</h1>
        <p style={{ margin: 0, color: "#C9C6B6", textWrap: "pretty" }}>Zovemo te samo ako mora da se pomeri termin.</p>
      </div>
      <label style={{ display: "flex", flexDirection: "column", gap: 8, fontWeight: 600, fontSize: 15 }}>Ime i prezime <input className="bs-f" type="text" autoComplete="name" value={v.fullName} onChange={v.setName} style={{ height: 56, boxSizing: "border-box", width: "100%", padding: "0 18px", border: "1.5px solid #45433B", borderRadius: 16, background: "#1E1E1B", color: "#EFEDE2", font: "500 17px var(--sans)" }} /></label>
      <label style={{ display: "flex", flexDirection: "column", gap: 8, fontWeight: 600, fontSize: 15 }}>Broj telefona <input className="bs-f bs-num" type="tel" autoComplete="tel" placeholder="06x xxx xxxx" value={v.phone} onChange={v.setPhone} style={{ height: 56, boxSizing: "border-box", width: "100%", padding: "0 18px", border: "1.5px solid #45433B", borderRadius: 16, background: "#1E1E1B", color: "#EFEDE2", font: "500 17px var(--sans)" }} /></label>
      <label className="bs-b" style={{ display: "flex", alignItems: "flex-start", gap: 12, minHeight: 44, fontSize: 15, color: "#C9C6B6" }}>
        <input className="bs-time" type="checkbox" checked={v.consent} onChange={v.setConsent} style={{ width: 24, height: 24, flex: "none", margin: 0, accentColor: "#DDAA4A" }} />
        <span>Slažem se da salon čuva moje ime, email i broj radi zakazivanja. Nalog mogu da obrišem kad hoću.</span>
      </label>
      <ErrorLine text={v.error} />
      <button type="submit" className="bs-b" style={{ minHeight: 56, border: 0, borderRadius: 18, background: "#DDAA4A", color: "#1B1505", font: "700 17px var(--sans)" }}>Napravi nalog</button>
    </form>
  );
}
