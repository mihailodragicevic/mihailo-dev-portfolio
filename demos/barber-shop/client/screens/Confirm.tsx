import { Tear } from "../../ui";
import type { ClientView } from "../useClient";

/** Treći korak: karta sa terminom i cenom. */
export function Confirm({ v }: { v: ClientView }) {
  return (
    <div className="bs-scroll bs-side" style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 20, padding: "10px 20px 24px" }}>
      <section style={{ borderRadius: 24, background: "#ECEADF", color: "#1C1C19", overflow: "hidden" }}>
        <div style={{ padding: "22px 22px 18px" }}>
          <p style={{ margin: 0, fontWeight: 600, color: "#55534A" }}>{v.pickedDay}</p>
          <p className="bs-num" style={{ margin: "2px 0 0", fontFamily: "var(--serif)", fontWeight: 800, fontSize: 52, lineHeight: 1.1, letterSpacing: "-0.03em" }}>{v.pickedTime}</p>
          <p className="bs-num" style={{ margin: "4px 0 0", color: "#55534A" }}>do {v.pickedEnd}</p>
        </div>
        <Tear />
        <div style={{ display: "flex", flexDirection: "column", gap: 10, padding: "14px 22px 22px" }}>
          {v.lines.map((l, i) => (
            <div key={i} className="bs-num" style={{ display: "flex", justifyContent: "space-between", gap: 12 }}><span>{l.title}</span><span style={{ whiteSpace: "nowrap" }}>{l.price} rsd</span></div>
          ))}
          <div className="bs-num" style={{ display: "flex", justifyContent: "space-between", gap: 12, paddingTop: 10, borderTop: "1.5px solid #C4C1B2", fontWeight: 700, fontSize: 18 }}><span>Ukupno</span><span style={{ whiteSpace: "nowrap" }}>{v.totalPrice} rsd</span></div>
          <p style={{ margin: 0, color: "#55534A", fontSize: 14 }}>Plaćaš u salonu.</p>
        </div>
      </section>
      <label style={{ display: "flex", flexDirection: "column", gap: 8, fontWeight: 600, fontSize: 15 }}>Poruka za frizera, ako treba <textarea className="bs-f" rows={2} maxLength={200} placeholder="Na primer: sa strane 0.5, gore samo malo" value={v.note} onChange={v.setNote} style={{ boxSizing: "border-box", width: "100%", minHeight: 76, padding: "14px 18px", border: "1.5px solid #45433B", borderRadius: 16, background: "#1E1E1B", color: "#EFEDE2", font: "500 16px var(--sans)", resize: "none" }} /></label>
      <p style={{ margin: 0, color: "#C9C6B6", fontSize: 15, textWrap: "pretty" }}>{v.cancelRule}</p>
    </div>
  );
}
