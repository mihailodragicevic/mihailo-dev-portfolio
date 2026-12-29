"use client";

import { range } from "./model/dates";
import { hoursList, SERVICES } from "./model/salon";
import { useSalon } from "./model/store";

/** Cenovnik i radno vreme prate ono što frizer promeni u panelu. */
export function Prices() {
  const svc = useSalon()?.svc ?? SERVICES;
  return (
    <ul className="bs-num">
      {svc.filter((x) => x.on).map((x) => (
        <li key={x.id}><span>{x.title}</span><span>{range(x.min, x.max)} rsd</span></li>
      ))}
    </ul>
  );
}

const USUAL = [{ days: "Ponedeljak–petak", time: "10:00 – 19:00" }, { days: "Subota", time: "09:00 – 17:00" }, { days: "Nedelja", time: null }];

export function Hours() {
  const salon = useSalon();
  return (
    <dl className="bs-num">
      {(salon ? hoursList(salon.hours) : USUAL).map((x) => (
        <div key={x.days} className={x.time ? undefined : "bs-shut"}><dt>{x.days}</dt><dd>{x.time ?? "Ne radi"}</dd></div>
      ))}
    </dl>
  );
}
