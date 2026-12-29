import { addDays, DAN, fromIso, iso, mins } from "./dates.ts";

/**
 * Jedan salon: usluge, radno vreme, termini i mušterije. Isti podaci stoje
 * iza strane za mušterije i iza panela za frizera.
 * Dani su redni brojevi: 0 je danas, 1 sutra, -1 juče.
 */
export type Service = { id: string; title: string; dur: number; min: number; max: number; on: boolean; cut?: boolean };
export type Status = "wait" | "now" | "done" | "miss" | "pause";
export type Appt = {
  id: string; day: number; t: number; who: string; ids: string[]; st: Status; msg: string;
  src: "aplikaciji" | "telefonom"; paid?: number;
  /** Trajanje zatvorenog vremena, kad nema usluga. */
  len?: number;
  /** Email naloga koji je zakazao kroz aplikaciju. */
  acc?: string;
};
/** `ago` je pre koliko dana je bio poslednji put, -1 ako još nije dolazio. `fav` su usluge koje najčešće uzima. */
export type Customer = { full: string; phone: string; visits: number; ago: number; fav: string[]; note: string; miss: number; blocked?: boolean };
export type WorkDay = { day: string; on: boolean; from: string; to: string };
export type Account = { name: string; email: string; via: "Google" | "Facebook" | "email"; phone: string; r1: boolean; r2: boolean };
export type Salon = {
  v: number; base: string;
  svc: Service[]; appts: Appt[]; customers: Customer[];
  hours: WorkDay[]; pf: string; pt: string;
  /** Dani u kojima je pauza otvorena za mušterije. */
  noPause: number[];
  off: [date: string, why: string][];
  r1: number; r2: number; r3: number; r4: number;
  account: Account | null;
};

export const VERSION = 1;
/** Izmišljen salon, izmišljena adresa i broj. */
export const PLACE = { name: "Barber shop", kind: "Muški frizerski salon", address: "Ulica Marka Markovića 11, Beograd", phone: "065 000 0000" };
/** Sat u salonu stoji na 12:05, da u stolici uvek neko sedi. */
export const NOW = 725;

const SVC: Service[] = [
  { id: "fade", title: "Fade", dur: 45, min: 1000, max: 1000, on: true, cut: true },
  { id: "klasicno", title: "Klasično šišanje", dur: 30, min: 700, max: 700, on: true, cut: true },
  { id: "duzina", title: "Šišanje na jednu dužinu", dur: 20, min: 500, max: 500, on: true, cut: true },
  { id: "brada", title: "Brada", dur: 20, min: 200, max: 400, on: true },
  { id: "obrve", title: "Obrve", dur: 10, min: 300, max: 300, on: true },
  { id: "pranje", title: "Pranje kose", dur: 10, min: 200, max: 200, on: true },
];
export const SERVICES: readonly Service[] = SVC;

const CUSTOMERS: Customer[] = (
  [
    ["Aleksa Đurić", "064 000 1207", 4, 44, "fade", "", 2],
    ["Dragan Nikolić", "064 000 1206", 17, 25, "klasicno", "Razdeljak levo, zulufe kratko.", 0],
    ["Goran Savić", "064 000 1203", 22, 0, "klasicno", "", 0],
    ["Ivan Tomić", "064 000 1209", 2, 31, "fade brada", "", 0],
    ["Luka Marić", "064 000 1204", 6, 26, "fade", "Visok fade, gore samo osveži.", 0],
    ["Marko Petrović", "064 000 0000", 3, 23, "fade brada", "Sa strane 0.5, brada na 6 mm.", 0],
    ["Miloš Pavlović", "064 000 1210", 5, 9, "fade", "", 0],
    ["Nikola Jovanović", "064 000 1201", 14, 23, "fade brada", "Strane 0.5, gore makazama. Brada oštra linija.", 0],
    ["Petar Kostić", "064 000 1205", 11, 28, "duzina", "Trojka svuda.", 1],
    ["Stefan Ilić", "064 000 1202", 9, 0, "fade", "Fade od kože.", 0],
    ["Vuk Stanković", "064 000 1208", 8, 20, "fade obrve", "Nizak fade.", 0],
  ] as const
).map(([full, phone, visits, ago, fav, note, miss]) => ({ full, phone, visits, ago, fav: fav.split(" "), note, miss, blocked: miss >= 2 }));

type Slot = [t: number, who: string, ids: string, src?: "telefonom", msg?: string];

const TODAY: (Slot | [...Slot, Status])[] = [
  [600, "Stefan Ilić", "fade"], [645, "Goran Savić", "klasicno", "telefonom"],
  [675, "Nikola Jovanović", "fade brada", undefined, "Isto kao prošli put."],
  [780, "Luka Marić", "fade"], [840, "Petar Kostić", "duzina", "telefonom"], [900, "Dragan Nikolić", "klasicno", "telefonom"],
  [975, "Aleksa Đurić", "fade"], [1020, "Vuk Stanković", "fade obrve", undefined, "Može i malo da se skrati gore."],
];
const WEEKDAYS: Slot[][] = [
  [[630, "Miloš Pavlović", "fade"], [720, "Goran Savić", "klasicno"], [870, "Stefan Ilić", "fade"], [990, "Dragan Nikolić", "klasicno", "telefonom"], [1035, "Ivan Tomić", "fade brada", undefined, "Sa strane 0.5, gore samo malo."]],
  [[600, "Luka Marić", "fade"], [660, "Petar Kostić", "klasicno"], [780, "Nikola Jovanović", "fade brada"], [900, "Vuk Stanković", "fade"], [1050, "Miloš Pavlović", "fade"]],
  [[600, "Stefan Ilić", "fade"], [645, "Goran Savić", "klasicno"], [675, "Ivan Tomić", "fade brada"], [780, "Luka Marić", "fade"], [825, "Miloš Pavlović", "fade"], [870, "Dragan Nikolić", "klasicno"], [900, "Nikola Jovanović", "fade brada"], [975, "Vuk Stanković", "fade"], [1020, "Petar Kostić", "klasicno"], [1050, "Aleksa Đurić", "fade"], [1095, "Stefan Ilić", "fade"]],
  [[615, "Miloš Pavlović", "fade"], [690, "Luka Marić", "fade"], [795, "Petar Kostić", "duzina"], [930, "Nikola Jovanović", "fade brada"], [1020, "Vuk Stanković", "fade"]],
  [[630, "Stefan Ilić", "fade"], [720, "Goran Savić", "klasicno"], [870, "Luka Marić", "fade"], [990, "Dragan Nikolić", "klasicno", "telefonom"]],
  [[600, "Vuk Stanković", "fade"], [660, "Goran Savić", "klasicno"], [780, "Ivan Tomić", "fade brada"], [900, "Miloš Pavlović", "fade"], [1050, "Stefan Ilić", "fade"]],
];
const SATURDAY: Slot[] = [[540, "Stefan Ilić", "fade"], [585, "Goran Savić", "klasicno"], [630, "Ivan Tomić", "fade brada"], [795, "Miloš Pavlović", "fade"]];

const HOLIDAYS: [string, string][] = [["01-01", "Nova godina"], ["01-02", "Nova godina"], ["01-07", "Božić"], ["02-15", "Sretenje"], ["02-16", "Sretenje"], ["05-01", "Praznik rada"], ["05-02", "Praznik rada"], ["11-11", "Dan primirja"]];

export const holidays = (year: number) =>
  [year - 1, year, year + 1].flatMap((y) => HOLIDAYS.map(([d, why]): [string, string] => [`${y}-${d}`, why]));

/** Današnji dan u salonu. Nedeljom i praznikom demo pokazuje prvi sledeći radni dan. */
export function salonToday(now = new Date()) {
  const off = holidays(now.getFullYear()).map(([d]) => d);
  let day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  while (day.getDay() === 0 || off.includes(iso(day))) day = addDays(day, 1);
  return iso(day);
}

export const dateOf = (s: Pick<Salon, "base">, day: number) => addDays(fromIso(s.base), day);
/** Redni broj ponedeljka u sedmici u kojoj je dati dan. */
export const mondayOf = (s: Pick<Salon, "base">, day: number) => day - ((dateOf(s, day).getDay() + 6) % 7);

type Hours = { from: number; to: number; why?: undefined } | { from?: undefined; to?: undefined; why: string };

export function hoursOf(s: Pick<Salon, "base" | "off" | "hours">, day: number): Hours {
  const d = dateOf(s, day);
  const off = s.off.find(([date]) => date === iso(d));
  if (off) return { why: off[1] || "Neradan dan" };
  const h = s.hours[(d.getDay() + 6) % 7];
  return h.on ? { from: mins(h.from), to: mins(h.to) } : { why: `${DAN[d.getDay()]} je neradna` };
}

export type Sum = { list: Service[]; dur: number; min: number; max: number; what: string };

export function sumOf(svc: readonly Service[], ids: string[]): Sum {
  const list = ids.map((id) => svc.find((x) => x.id === id)).filter((x): x is Service => !!x);
  const add = (key: "dur" | "min" | "max") => list.reduce((n, x) => n + x[key], 0);
  return { list, dur: add("dur"), min: add("min"), max: add("max"), what: list.map((x, i) => (i ? x.title.toLowerCase() : x.title)).join(" + ") };
}

export const lengthOf = (s: Pick<Salon, "svc">, x: Appt) => x.len ?? sumOf(s.svc, x.ids).dur;

/** Šta se stvarno naplati: brada je od 200 do 400, pa se u starim terminima računa sredina. */
export const paidFor = (svc: readonly Service[], ids: string[]) => sumOf(svc, ids).list.reduce((n, x) => n + (x.min + x.max) / 2, 0);

/** Poslednji dolasci mušterije. Nedeljom salon ne radi, pa se taj dan pomera na subotu. */
export function historyOf(s: Salon, c: Customer) {
  return Array.from({ length: c.ago < 0 ? 0 : Math.min(3, c.visits) }, (_, i) => {
    const d = dateOf(s, -(c.ago + i * (21 + (c.visits % 3) * 7)));
    const ids = i % 2 ? c.fav.slice(0, 1) : c.fav;
    return { date: d.getDay() === 0 ? addDays(d, -1) : d, ids, what: sumOf(s.svc, ids).what, price: paidFor(s.svc, ids) };
  });
}

/** Radno vreme za prikaz: uzastopni dani sa istim vremenom idu u jedan red. */
export function hoursList(hours: WorkDay[]) {
  const rows: { from: string; last: string; time: string | null }[] = [];
  for (const h of hours) {
    const time = h.on ? `${h.from} – ${h.to}` : null;
    const prev = rows.at(-1);
    if (prev && prev.time === time) prev.last = h.day;
    else rows.push({ from: h.day, last: h.day, time });
  }
  return rows.map((x) => ({ days: x.from === x.last ? x.from : `${x.from}–${x.last.toLowerCase()}`, time: x.time }));
}

/** Svi termini jednog dana po redu, zajedno sa svakodnevnom pauzom. */
export function dayOf(s: Salon, day: number): Appt[] {
  const list = s.appts.filter((x) => x.day === day);
  const h = hoursOf(s, day);
  const from = mins(s.pf);
  const to = mins(s.pt);
  if (h.to && from >= h.from && to <= h.to && !s.noPause.includes(day)) {
    list.push({ id: `pauza-${day}`, day, t: from, len: to - from, who: "Pauza", ids: [], st: "pause", msg: "", src: "aplikaciji" });
  }
  return list.sort((a, b) => a.t - b.t);
}

/** Vremena, na svakih 15 minuta, u koja staje posao dužine `dur`. */
export function freeSlots(s: Salon, day: number, dur: number, opts: { skip?: string | null; lead?: number } = {}) {
  const h = hoursOf(s, day);
  if (!h.to || !dur || day < 0) return [];
  const busy = dayOf(s, day).filter((x) => x.id !== opts.skip && x.st !== "miss").map((x) => [x.t, x.t + lengthOf(s, x)]);
  const out: number[] = [];
  for (let t = h.from; t + dur <= h.to; t += 15) {
    if (day === 0 && t < NOW + (opts.lead ?? 0)) continue;
    if (busy.every(([a, b]) => t + dur <= a || t >= b)) out.push(t);
  }
  return out;
}

/** Prvi slobodan termin u narednim danima. */
export function firstFree(s: Salon, dur: number, lead = 30) {
  for (let day = 0; day < s.r2; day++) {
    const [t] = freeSlots(s, day, dur, { lead });
    if (t !== undefined) return { day, t };
  }
  return null;
}

export function seed(base: string): Salon {
  const hours = [1, 1, 1, 1, 1].map((_, i) => ({ day: DAN[i + 1], on: true, from: "10:00", to: "19:00" }));
  const s: Salon = {
    v: VERSION, base,
    svc: SVC.map((x) => ({ ...x })), appts: [], customers: CUSTOMERS.map((x) => ({ ...x })),
    hours: [...hours, { day: "Subota", on: true, from: "09:00", to: "17:00" }, { day: "Nedelja", on: false, from: "09:00", to: "14:00" }],
    pf: "12:30", pt: "13:00", noPause: [], off: holidays(fromIso(base).getFullYear()),
    r1: 2, r2: 14, r3: 2, r4: 2, account: null,
  };
  let turn = 0;
  for (let day = mondayOf(s, 0); day < 14; day++) {
    const h = hoursOf(s, day);
    if (!h.to) continue;
    const plan = day === 0 ? TODAY : dateOf(s, day).getDay() === 6 ? SATURDAY : WEEKDAYS[turn++ % WEEKDAYS.length];
    for (const [t, who, ids, src, msg] of plan as Slot[]) {
      const list = ids.split(" ");
      const end = t + sumOf(s.svc, list).dur;
      if (end > h.to) continue;
      const st: Status = day < 0 || (day === 0 && end <= NOW) ? "done" : day === 0 && t <= NOW ? "now" : "wait";
      const paid = st === "done" ? paidFor(s.svc, list) : undefined;
      s.appts.push({ id: `${day}-${t}`, day, t, who, ids: list, st, msg: msg ?? "", src: src ?? "aplikaciji", ...(paid ? { paid } : {}) });
    }
  }
  return s;
}
