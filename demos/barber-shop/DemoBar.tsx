"use client";

import { fromIso } from "./model/dates";
import { NOW } from "./model/salon";
import { resetSalon, useSalon } from "./model/store";

/** Glas portfolija iznad demoa, zato je na engleskom kao i ostatak sajta. */
export function DemoBar({ to, label, short }: { to: string; label: string; short: string }) {
  const salon = useSalon();
  const day = salon ? fromIso(salon.base).toLocaleDateString("en-GB", { weekday: "long" }) : null;
  const time = `${Math.floor(NOW / 60)}:${String(NOW % 60).padStart(2, "0")}`;
  return (
    <aside className="bs-demo" lang="en" aria-label="About this demo">
      <p><b>Demo<span className="bs-demo-long"> by MihailoDev.</span></b> {day && <span className="bs-demo-more">In this salon it is {day}, {time}. What you enter stays in your browser.</span>}</p>
      <div>
        <a href={to}><span className="bs-demo-long">{label}</span><span className="bs-demo-short">{short}</span></a>
        <button type="button" onClick={() => { resetSalon(); window.location.reload(); }}>Start over</button>
        <a href="/#barber"><span className="bs-demo-long">Back to portfolio</span><span className="bs-demo-short">Portfolio</span></a>
      </div>
    </aside>
  );
}
