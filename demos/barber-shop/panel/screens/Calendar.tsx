import { STRIPES } from "../../ui";
import type { PanelView } from "../usePanel";

/** Kalendar: dan sa trenutnom mušterijom i cela nedelja. */
export function Calendar({ v }: { v: PanelView }) {
  return (
    <div className="bs-side" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 16px" }}>
        <h1 className="bs-title" style={{ margin: 0, flex: "1 1 260px", fontFamily: "var(--serif)", fontWeight: 800, fontSize: 32, lineHeight: 1.15, letterSpacing: "-0.02em" }}><span className="bs-only-desk">{v.calTitle}</span><span className="bs-only-phone">{v.calShort}</span></h1>
        <div style={{ display: "flex", gap: 6 }}>
          <button type="button" className="bs-b" aria-label="Prethodni" disabled={v.prevOff} onClick={v.prev} style={{ opacity: v.prevDim, width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", border: 0, borderRadius: 16, background: "#282723", color: "#EFEDE2" }}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.5 4 6.5 10l6 6" /></svg>
          </button>
          <button type="button" className="bs-b" onClick={v.today} style={{ height: 48, padding: "0 16px", border: 0, borderRadius: 16, background: "#282723", color: "#EFEDE2", font: "600 16px var(--sans)" }}>Danas</button>
          <button type="button" className="bs-b" aria-label="Sledeći" disabled={v.nextOff} onClick={v.nextDay} style={{ opacity: v.nextDim, width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", border: 0, borderRadius: 16, background: "#282723", color: "#EFEDE2" }}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4 6 6-6 6" /></svg>
          </button>
        </div>
        <div style={{ display: "flex", padding: 4, borderRadius: 16, background: "#1E1E1B" }}>
          <button type="button" className="bs-b" aria-pressed={v.isDay} onClick={v.toDay} style={{ height: 44, padding: "0 16px", border: 0, borderRadius: 12, background: v.dayBg, color: "#EFEDE2", font: "600 16px var(--sans)" }}>Dan</button>
          <button type="button" className="bs-b" aria-pressed={v.isWeek} onClick={v.toWeek} style={{ height: 44, padding: "0 16px", border: 0, borderRadius: 12, background: v.weekBg, color: "#EFEDE2", font: "600 16px var(--sans)" }}>Nedelja</button>
        </div>
        <button type="button" className="bs-b bs-wide" onClick={v.openAdd} style={{ flex: "0 1 auto", height: 52, padding: "0 22px", border: 0, borderRadius: 16, background: "#DDAA4A", color: "#1B1505", font: "700 16px var(--sans)" }}>Dodaj termin</button>
      </div>
      {v.isDay && (
        <div className="bs-stack" style={{ display: "flex", alignItems: "flex-start", gap: 24 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            {v.closed && (
              <div className="bs-in" style={{ padding: "48px 28px", borderRadius: 28, background: "#1E1E1B" }}>
                <p style={{ margin: 0, fontFamily: "var(--serif)", fontWeight: 700, fontSize: 24 }}>Ne radiš</p>
                <p style={{ margin: "6px 0 0", color: "#C9C6B6" }}>{v.closedWhy}</p>
              </div>
            )}
            {v.open && (
              <div style={{ position: "relative", height: `${v.dayH}px`, marginTop: 8 }}>
                {v.hourLines.map((h, i) => (
                  <div key={i} style={{ position: "absolute", left: 0, right: 0, top: `${h.y}px`, borderTop: "1px solid #2E2D28" }}>
                    <span className="bs-num" style={{ position: "absolute", left: 0, top: -11, paddingRight: 8, background: "#141412", color: "#A8A698", fontSize: 14 }}>{h.label}</span>
                  </div>
                ))}
                {v.gaps.map((g, i) => (
                  <button key={i} type="button" className="bs-b bs-num" onClick={g.add} style={{ position: "absolute", left: 60, right: 0, top: `${g.y}px`, height: `${g.h}px`, display: "flex", alignItems: "center", gap: 10, padding: "0 16px", border: "1.5px dashed #45433B", borderRadius: 14, background: "#141412", color: "#A8A698", textAlign: "left", font: "500 14px var(--sans)" }}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M7 2v10M2 7h10" /></svg>Slobodno {g.label}</button>
                ))}
                {v.blocks.map((b) => (
                  <button key={b.id} type="button" className="bs-b" aria-pressed={b.on} onClick={b.pick} style={{ position: "absolute", left: 60, right: 0, top: `${b.y}px`, height: `${b.h}px`, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 14, padding: "0 16px", border: `2px solid ${b.line}`, borderRadius: 14, background: b.bg, color: b.ink, textAlign: "left", overflow: "hidden", font: "500 15px/1.3 var(--sans)" }}>
                    <span className="bs-num" style={{ flex: "none", width: 44, fontWeight: 700 }}>{b.time}</span>
                    <span style={{ flex: 1, minWidth: 0, display: "flex", flexWrap: "wrap", gap: "0 10px", alignItems: "baseline" }}><span style={{ fontWeight: 700, whiteSpace: "nowrap" }}>{b.title}</span><span style={{ color: b.soft, whiteSpace: "nowrap" }}>{b.what}</span></span>
                    <span className="bs-num" style={{ flex: "none", fontSize: 14, fontWeight: 600, color: b.soft }}>{b.tag}</span>
                  </button>
                ))}
                {v.showNow && (
                  <div style={{ position: "absolute", left: 0, right: 0, top: `${v.nowY}px`, display: "flex", alignItems: "center", pointerEvents: "none" }}>
                    <span className="bs-num" style={{ padding: "2px 7px", marginLeft: -7, borderRadius: 8, background: "#ECEADF", color: "#1C1C19", fontSize: 14, fontWeight: 700 }}>{v.nowLabel}</span>
                    <span className="bs-now" style={{ flex: 1, height: 2, background: "#B8352D" }} />
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="bs-first" style={{ flex: "none", width: 360, display: "flex", flexDirection: "column", gap: 16 }}>
            {v.focus && (
              <section className="bs-in" style={{ boxSizing: "border-box", width: "100%", display: "flex", flexDirection: "column", gap: 14, padding: 22, borderRadius: 28, background: "#1E1E1B" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, color: "#C9C6B6", fontSize: 15, fontWeight: 600 }}><span>{v.focus.state}</span><span className="bs-num">{v.focus.span}</span></div>
                <div>
                  <h2 style={{ margin: 0, fontFamily: "var(--serif)", fontWeight: 800, fontSize: 26, lineHeight: 1.15 }}>{v.focus.title}</h2>
                  <p className="bs-num" style={{ margin: "6px 0 0", color: "#C9C6B6" }}>{v.focus.what}</p>
                </div>
                {v.focus.running && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <div style={{ height: 14, borderRadius: 99, background: "#33322D", overflow: "hidden" }}>
                      <div style={{ position: "relative", width: `${v.focus.pct}%`, height: "100%", borderRadius: 99, overflow: "hidden" }}>
                        <div className="bs-pole-x" style={{ position: "absolute", top: 0, bottom: 0, left: -57, right: 0, background: STRIPES }} />
                      </div>
                    </div>
                    <span className="bs-num" style={{ color: "#A8A698", fontSize: 14 }}>Još {v.focus.left} min</span>
                  </div>
                )}
                {v.focus.note && (
                  <p style={{ margin: 0, padding: "12px 16px", borderRadius: 16, background: "#282723", fontSize: 15 }}><span style={{ display: "block", color: "#A8A698", fontSize: 14 }}>Tvoja beleška</span>{v.focus.note}</p>
                )}
                {v.focus.msg && (
                  <p style={{ margin: 0, padding: "12px 16px", borderRadius: 16, background: "#282723", fontSize: 15 }}><span style={{ display: "block", color: "#A8A698", fontSize: 14 }}>Poruka uz termin</span>{v.focus.msg}</p>
                )}
                {v.focus.contact && (
                  <p className="bs-num" style={{ margin: 0, color: "#C9C6B6", fontSize: 15 }}>{v.focus.contact}</p>
                )}
                {v.focus.running && (
                  <button type="button" className="bs-b" onClick={v.focus.pay} style={{ minHeight: 54, border: 0, borderRadius: 16, background: "#DDAA4A", color: "#1B1505", font: "700 17px var(--sans)" }}>Završi i naplati</button>
                )}
                {v.focus.waiting && (
                  <>
                    {v.focus.canBegin && <button type="button" className="bs-b" onClick={v.focus.begin} style={{ minHeight: 54, border: 0, borderRadius: 16, background: "#DDAA4A", color: "#1B1505", font: "700 17px var(--sans)" }}>Stigao je, počni</button>}
                    <div style={{ display: "flex", gap: 8 }}>
                      <button type="button" className="bs-b" onClick={v.focus.move} style={{ flex: 1, minHeight: 48, padding: 0, border: "1.5px solid #45433B", borderRadius: 16, background: "transparent", color: "#EFEDE2", font: "600 15px var(--sans)" }}>Pomeri</button>
                      <button type="button" className="bs-b" onClick={v.focus.miss} style={{ flex: 1, minHeight: 48, padding: 0, border: "1.5px solid #45433B", borderRadius: 16, background: "transparent", color: "#EFEDE2", font: "600 15px var(--sans)" }}>Nije došao</button>
                      <button type="button" className="bs-b" onClick={v.focus.drop} style={{ flex: 1, minHeight: 48, padding: 0, border: "1.5px solid #45433B", borderRadius: 16, background: "transparent", color: "#F39A8B", font: "600 15px var(--sans)" }}>Otkaži</button>
                    </div>
                  </>
                )}
                {v.focus.undo && (
                  <button type="button" className="bs-b" onClick={v.focus.undo} style={{ minHeight: 48, border: "1.5px solid #45433B", borderRadius: 16, background: "transparent", color: "#EFEDE2", font: "600 15px var(--sans)" }}>{v.focus.undoLabel}</button>
                )}
              </section>
            )}
            <section style={{ boxSizing: "border-box", width: "100%", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "18px 12px", padding: 22, borderRadius: 28, background: "#1E1E1B" }}>
              {v.dayStats.map((d, i) => (
                <div key={i}><div style={{ fontWeight: 700, fontSize: 22, lineHeight: 1.2 }}>{d.value}</div><div style={{ color: "#A8A698", fontSize: 14 }}>{d.label}</div></div>
              ))}
            </section>
          </div>
        </div>
      )}
      {v.isWeek && (
        <div className="bs-scroll bs-in" style={{ overflowX: "auto" }}>
          <div style={{ minWidth: 860, display: "grid", gridTemplateColumns: "48px repeat(6, minmax(0, 1fr))", gap: "0 8px" }}>
            <span />
            {v.week.map((w, i) => (
              <button key={i} type="button" className="bs-b" onClick={w.open} style={{ minHeight: 72, marginBottom: 14, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: 0, borderRadius: 18, background: w.bg, color: w.ink, font: "500 14px var(--sans)" }}>
                <span>{w.wd}</span>
                <span className="bs-num" style={{ fontFamily: "var(--serif)", fontWeight: 700, fontSize: 20, lineHeight: 1.2 }}>{w.num}</span>
              </button>
            ))}
            <div style={{ position: "relative", height: 740 }}>
              {v.weekHours.map((h, i) => (
                <span key={i} className="bs-num" style={{ position: "absolute", left: 0, top: `${h.y}px`, color: "#A8A698", fontSize: 14 }}>{h.label}</span>
              ))}
            </div>
            {v.week.map((w, i) => (
              <div key={i} style={{ position: "relative", height: 740, borderRadius: 18, background: "#1A1A17" }}>
                {w.off && (
                  <p style={{ margin: 0, padding: "20px 12px", textAlign: "center", color: "#A8A698", fontSize: 14 }}>{w.why}</p>
                )}
                {w.items.map((b) => (
                  <button key={b.id} type="button" className="bs-b" aria-label={b.aria} onClick={b.pick} style={{ position: "absolute", left: 4, right: 4, top: `${b.y}px`, height: `${b.h}px`, boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 10px", border: 0, borderRadius: 9, background: b.bg, color: b.ink, overflow: "hidden", textAlign: "left", font: "600 13px/1.2 var(--sans)" }}><span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{b.title}</span></button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
