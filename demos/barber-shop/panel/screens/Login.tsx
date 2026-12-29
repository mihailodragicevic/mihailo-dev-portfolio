import type { PanelView } from "../usePanel";

const field = { height: 54, boxSizing: "border-box", width: "100%", padding: "0 18px", border: "1.5px solid #45433B", borderRadius: 16, background: "#1E1E1B", color: "#EFEDE2", font: "500 17px var(--sans)" } as const;
const line = <span style={{ flex: 1, height: 1, background: "#33322D" }} />;

/** Prijava na nov uređaj. Demo nalog je već upisan i ne može da se menja, da niko ovde ne ostavi pravu lozinku. */
export function Login({ v }: { v: PanelView }) {
  return (
    <div className="bs-scroll" style={{ height: "100%", boxSizing: "border-box", overflowY: "auto", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px 20px" }}>
      <form className="bs-in" onSubmit={v.submitLogin} style={{ width: "100%", maxWidth: 400, display: "flex", flexDirection: "column", gap: 16 }}>
        <img src="/barber-shop/znak.svg" alt="Barber shop" style={{ width: 76, height: 76, borderRadius: 20 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 6 }}>
          <h1 style={{ margin: 0, fontFamily: "var(--serif)", fontWeight: 800, fontSize: 32, lineHeight: 1.15 }}>Prijavi se</h1>
          <p style={{ margin: 0, color: "#C9C6B6" }}>Ostaješ prijavljen na ovom uređaju.</p>
        </div>
        <button type="button" className="bs-b" onClick={v.enter} style={{ minHeight: 60, border: 0, borderRadius: 18, background: "#DDAA4A", color: "#1B1505", font: "700 17px var(--sans)" }}>Nastavi sa Google nalogom</button>
        <div style={{ display: "flex", alignItems: "center", gap: 14, color: "#A8A698", fontSize: 14 }}>{line}ili{line}</div>
        <input className="bs-f" type="text" aria-label="Email" value="frizer@primer.rs" readOnly style={field} />
        <input className="bs-f" type="text" aria-label="Lozinka" value="••••••••" readOnly autoComplete="off" style={field} />
        <button type="submit" className="bs-b" style={{ minHeight: 56, border: 0, borderRadius: 18, background: "#ECEADF", color: "#1C1C19", font: "700 17px var(--sans)" }}>Prijavi se</button>
        <p style={{ margin: 0, color: "#A8A698", fontSize: 14 }}>Ovo je demo. Nalog je već upisan, a Google dugme te samo pušta u panel.</p>
      </form>
    </div>
  );
}
