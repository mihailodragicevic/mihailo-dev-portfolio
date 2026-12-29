import { Back, ErrorLine } from "../../ui";
import type { ClientView } from "../useClient";

/** Prijava kodom iz emaila. */
export function Email({ v }: { v: ClientView }) {
  return (
    <form className="bs-scroll bs-side" onSubmit={v.submitEmail} style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 20, padding: "18px 20px 24px" }}>
      <Back onClick={v.back} />
      {v.askEmail && (
        <>
          <h1 style={{ margin: 0, fontFamily: "var(--serif)", fontWeight: 800, fontSize: 28, lineHeight: 1.15 }}>Koja je tvoja email adresa?</h1>
          <p style={{ margin: 0, color: "#C9C6B6" }}>Prijavljuješ se kodom od 6 cifara. Lozinka ti ne treba.</p>
          <label style={{ display: "flex", flexDirection: "column", gap: 8, fontWeight: 600, fontSize: 15 }}>Email <input className="bs-f" type="email" autoComplete="email" placeholder="ime@primer.rs" value={v.email} onChange={v.setEmail} style={{ height: 56, boxSizing: "border-box", width: "100%", padding: "0 18px", border: "1.5px solid #45433B", borderRadius: 16, background: "#1E1E1B", color: "#EFEDE2", font: "500 17px var(--sans)" }} /></label>
        </>
      )}
      {v.askCode && (
        <>
          <h1 style={{ margin: 0, fontFamily: "var(--serif)", fontWeight: 800, fontSize: 28, lineHeight: 1.15 }}>Unesi kod</h1>
          <p style={{ margin: 0, color: "#C9C6B6" }}>U pravoj aplikaciji stiže na {v.email}. Demo ne šalje email, pa je kod već upisan.</p>
          <label style={{ display: "flex", flexDirection: "column", gap: 8, fontWeight: 600, fontSize: 15 }}>Kod iz emaila <input className="bs-f bs-num" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="000000" value={v.code} onChange={v.setCode} style={{ height: 68, boxSizing: "border-box", width: "100%", padding: "0 18px", border: "1.5px solid #45433B", borderRadius: 16, background: "#1E1E1B", color: "#EFEDE2", font: "700 28px var(--serif)", letterSpacing: ".3em" }} /></label>
        </>
      )}
      <ErrorLine text={v.error} />
      <button type="submit" className="bs-b" style={{ minHeight: 56, border: 0, borderRadius: 18, background: "#DDAA4A", color: "#1B1505", font: "700 17px var(--sans)" }}>{v.emailBtn}</button>
    </form>
  );
}
