"use client";

import { type ChangeEvent, type FormEvent, useEffect, useRef, useState } from "react";
import { addDays, big, cap, DAN, hm, iso, KR, longDate, MES, MESG, mins, plural, range, shortDate } from "../model/dates";
import { type Appt, type Customer, dateOf, dayOf, freeSlots, historyOf, hoursOf, lengthOf, mondayOf, NOW, type Salon, type Service, sumOf, type WorkDay } from "../model/salon";
import { updateSalon } from "../model/store";

type View = "kalendar" | "musterije" | "zarada" | "usluge" | "vreme";
type Modal =
  | { kind: "pay"; id: string; price: number }
  | { kind: "ask"; id: string }
  | { kind: "out" }
  | { kind: "add" | "pause" | "move"; id?: string; person: string; ids: string[]; day: number; t: number | null; len: number };
type State = {
  auth: "in" | "login"; view: View; mode: "dan" | "nedelja"; day: number; sel: string | null; modal: Modal | null; toast: string;
  q: string; sort: "last" | "name" | "visits"; cust: string; custOpen: boolean;
  period: "dana" | "ovaj" | "prosli"; hover: number | null; table: boolean;
  /** Cenovnik koji se upravo menja. Mušterije ga vide tek kad se sačuva. */
  draft: Service[] | null;
  /** Mesec u kalendaru neradnih dana, 0 je tekući. */
  month: number;
};

const GOLD = "#DDAA4A";
const INK = "#1B1505";
const TITLES: Record<View, [title: string, short: string]> = { kalendar: ["Kalendar", "Kalendar"], musterije: ["Mušterije", "Mušterije"], zarada: ["Zarada", "Zarada"], usluge: ["Usluge i cene", "Usluge"], vreme: ["Radno vreme", "Vreme"] };
const ICON: Record<View, string> = {
  kalendar: "M6 4.5h10a2.5 2.5 0 0 1 2.5 2.5v9a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 16V7A2.5 2.5 0 0 1 6 4.5zM3.5 9h15M7.5 2.8v3M14.5 2.8v3",
  musterije: "M8 10.5a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM2.5 18c.5-3.2 2.8-4.8 5.5-4.8s5 1.6 5.5 4.8M14 4.4a3.2 3.2 0 0 1 0 5.9M16 13.5c2 .6 3.2 2.1 3.5 4.5",
  zarada: "M4 18.5V11M9 18.5V4M14 18.5V8M19 18.5v-6",
  usluge: "M8.1 16a2.6 2.6 0 1 1-5.2 0 2.6 2.6 0 0 1 5.2 0zM19.1 16a2.6 2.6 0 1 1-5.2 0 2.6 2.6 0 0 1 5.2 0zM7 13.8 14.5 3M15 13.8 7.5 3",
  vreme: "M18.5 11a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0zM11 6.8V11l2.8 2",
};
const LOOK: Record<Appt["st"], [bg: string, ink: string, soft: string]> = {
  done: ["#1E1E1B", "#B5B2A3", "#A8A698"], now: ["#ECEADF", "#1C1C19", "#55534A"], wait: ["#33322D", "#EFEDE2", "#C9C6B6"],
  pause: ["#1A1A17", "#A8A698", "#A8A698"], miss: ["#1E1E1B", "#F39A8B", "#D9A79E"],
};
const TAG: Record<Appt["st"], string> = { done: "Naplaćeno", now: "U stolici", miss: "Nije došao, slobodno", wait: "", pause: "" };
/** Koliko piksela je jedan minut u danu i u nedelji. */
const DAY_PX = 1.6;
const WEEK_PX = 1.23;

const sw = (on: boolean) => ({ swBg: on ? GOLD : "#45433B", swKnob: on ? INK : "#ECEADF", swX: on ? 22 : 0 });
const chip = (on: boolean) => ({ on, bg: on ? GOLD : "#33322D", ink: on ? INK : "#EFEDE2" });
const firstName = (name: string) => name.split(" ")[0];

/** Zarada za dane pre ove sedmice je primer, uvek isti za isti datum. */
function sampleDay(s: Salon, d: Date) {
  const w = d.getDay();
  const n = d.getDate();
  const m = d.getMonth();
  if (w === 0 || s.off.some(([date]) => date === iso(d))) return null;
  const k = (n * 7 + m * 3 + w * 5) % 6;
  const busy = w >= 5 ? 2 : 0;
  return { fade: 4 + (k % 3) + busy, klasicno: 2 + ((n + k) % 3), duzina: (n * 2 + k) % 3, brada: 1 + ((n + m) % 4), obrve: (n + k) % 2, pranje: (n * 3 + w) % 2 };
}
const SAMPLE_PRICE: Record<string, number> = { fade: 1000, klasicno: 700, duzina: 500, brada: 300, obrve: 300, pranje: 200 };

export function usePanel(salon: Salon, start: View = "kalendar") {
  const [s, setState] = useState<State>({
    auth: "in", view: start, mode: "dan", day: 0, sel: null, modal: null, toast: "", q: "", sort: "last", cust: "Nikola Jovanović", custOpen: false,
    period: "ovaj", hover: null, table: false, draft: null, month: 0,
  });
  const set = (change: Partial<State>) => setState((old) => ({ ...old, ...change }));
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const say = (toast: string) => {
    clearTimeout(timer.current);
    set({ toast });
    timer.current = setTimeout(() => set({ toast: "" }), 3200);
  };

  // Termin zakazan na sajtu javlja se čim stigne, i kad je panel u drugoj kartici.
  const seen = useRef(new Set(salon.appts.map((x) => x.id)));
  useEffect(() => {
    const fresh = salon.appts.filter((x) => !seen.current.has(x.id));
    salon.appts.forEach((x) => seen.current.add(x.id));
    const web = fresh.find((x) => x.acc);
    if (web) say(`Novi termin iz aplikacije: ${web.who}, ${shortDate(dateOf(salon, web.day))} u ${hm(web.t)}.`);
  });

  const date = (i: number) => dateOf(salon, i);
  const patch = (id: string, change: Partial<Appt>) => updateSalon((x) => ({ appts: x.appts.map((y) => (y.id === id ? { ...y, ...change } : y)) }));
  const patchCustomer = (full: string, change: Partial<Customer>) => updateSalon((x) => ({ customers: x.customers.map((c) => (c.full === full ? { ...c, ...change } : c)) }));
  const maxDay = salon.r2 - 1;
  const minDay = mondayOf(salon, 0);
  const openDays = Array.from({ length: salon.r2 }, (_, i) => !!hoursOf(salon, i).to);
  const main = salon.svc.find((x) => x.on)?.id;
  const newModal = (change: Partial<Extract<Modal, { kind: "add" | "pause" | "move" }>>): Modal => ({ kind: "add", person: "", ids: main ? [main] : [], day: 0, t: null, len: 30, ...change });

  const menu = (Object.keys(TITLES) as View[]).map((k) => {
    const on = s.view === k;
    return { title: TITLES[k][0], short: TITLES[k][1], icon: ICON[k], cur: on ? ("page" as const) : undefined, bg: on ? "#33322D" : "transparent", pbg: on ? "#45433B" : "transparent", ink: on ? "#FFFFFF" : "#C9C6B6", go: () => set({ view: k, custOpen: false }) };
  });

  /* kalendar, dan */
  const H = hoursOf(salon, s.day);
  const open = !!H.to;
  const from = H.from ?? 0;
  const mine = dayOf(salon, s.day);
  const cur = mine.find((x) => x.st === "now");
  const nxt = mine.find((x) => x.st === "wait");
  const f = mine.find((x) => x.id === s.sel) ?? (s.day === 0 ? cur ?? nxt : nxt ?? mine.find((x) => x.st !== "pause"));
  const blocks = open ? mine.map((x) => {
    const [bg, ink, soft] = LOOK[x.st];
    const on = f?.id === x.id;
    return { id: x.id, y: (x.t - from) * DAY_PX + 1, h: lengthOf(salon, x) * DAY_PX - 2, time: hm(x.t), title: x.who, what: x.st === "pause" ? "" : sumOf(salon.svc, x.ids).what, tag: TAG[x.st], on, bg, ink, soft, line: on ? GOLD : bg, pick: () => set({ sel: x.id }) };
  }) : [];
  const gaps: { y: number; h: number; label: string; add: () => void }[] = [];
  if (H.to && s.day >= 0) {
    let at = Math.max(from, s.day === 0 ? NOW : 0);
    for (const x of [...mine, null]) {
      const until = x ? x.t : H.to;
      if (until - at >= 20) {
        const begin = at;
        gaps.push({ y: (at - from) * DAY_PX + 1, h: (until - at) * DAY_PX - 5, label: `${hm(at)}–${hm(until)}`, add: () => set({ modal: newModal({ day: s.day, t: Math.ceil(begin / 15) * 15 }) }) });
      }
      if (x) at = Math.max(at, x.t + lengthOf(salon, x));
    }
  }

  const missed = (c: Customer) => {
    const miss = c.miss + 1;
    const stop = miss >= salon.r4;
    patchCustomer(c.full, { miss, blocked: c.blocked || stop });
    return stop;
  };
  const fs = f && sumOf(salon.svc, f.ids);
  const fEnd = f ? f.t + lengthOf(salon, f) : 0;
  const who = f && salon.customers.find((c) => c.full === f.who);
  const focus = f && fs ? {
    state: { done: "Naplaćeno", now: "U stolici", wait: s.day === 0 && nxt?.id === f.id ? "Sledeći" : "Zakazano", pause: "Pauza", miss: "Nije došao" }[f.st],
    span: `${hm(f.t)}–${hm(fEnd)}`, title: f.who,
    what: f.st === "pause" ? "Ovo vreme mušterije ne vide" : `${fs.what}, ${f.st === "done" ? f.paid : range(fs.min, fs.max)} rsd`,
    running: f.st === "now", waiting: f.st === "wait", canBegin: f.st === "wait" && f.day === 0,
    left: Math.max(0, fEnd - Math.max(NOW, f.t)), pct: Math.min(100, Math.max(8, Math.round(((NOW - f.t) / Math.max(1, fEnd - f.t)) * 100))),
    note: who?.note ?? "", msg: f.msg, contact: who ? `${who.phone}, zakazano ${f.src === "aplikaciji" ? "u aplikaciji" : "telefonom"}` : "",
    pay: () => {
      const flex = fs.list.find((x) => x.min !== x.max);
      set({ modal: { kind: "pay", id: f.id, price: flex ? (flex.min + flex.max) / 2 : 0 } });
    },
    begin: () => {
      if (cur) return say(`Prvo naplati: ${cur.who} je još u stolici.`);
      patch(f.id, { st: "now" });
      set({ sel: f.id });
    },
    miss: () => {
      patch(f.id, { st: "miss" });
      const stop = who ? missed(who) : false;
      set({ sel: f.id });
      say(stop ? "Upisan je nedolazak. Od sada zakazuje samo preko tebe." : "Upisan je nedolazak. Vreme je ponovo slobodno.");
    },
    move: () => set({ modal: newModal({ kind: "move", id: f.id, person: f.who, ids: f.ids, day: Math.max(0, f.day) }) }),
    drop: () => set({ modal: { kind: "ask", id: f.id } }),
    undo: f.st === "miss" ? () => {
      patch(f.id, { st: "wait" });
      if (who) patchCustomer(who.full, { miss: Math.max(0, who.miss - 1), blocked: who.miss - 1 >= salon.r4 });
    } : f.st === "pause" && s.day >= 0 ? () => {
      updateSalon((x) => (f.id.startsWith("pauza-") ? { noPause: [...x.noPause, f.day] } : { appts: x.appts.filter((y) => y.id !== f.id) }));
      set({ sel: null });
    } : null,
    undoLabel: f.st === "miss" ? "Ipak je došao" : "Otvori ovo vreme",
  } : null;

  const real = mine.filter((x) => x.st !== "pause");
  const paid = real.reduce((n, x) => n + (x.paid ?? 0), 0);
  const expected = real.filter((x) => x.st === "wait" || x.st === "now").reduce((n, x) => n + sumOf(salon.svc, x.ids).min, 0);
  const dayStats = [
    { value: String(real.length), label: plural(real.length, "termin", "termina", "termina") },
    { value: String(gaps.length), label: plural(gaps.length, "rupa u danu", "rupe u danu", "rupa u danu") },
    { value: `${big(paid)} rsd`, label: "naplaćeno" },
    { value: expected ? `od ${big(expected)} rsd` : "0 rsd", label: "još očekuješ" },
  ];

  /* kalendar, nedelja */
  const wk = mondayOf(salon, s.day);
  const week = [0, 1, 2, 3, 4, 5].map((k) => {
    const i = wk + k;
    const h = hoursOf(salon, i);
    return {
      wd: DAN[date(i).getDay()], num: `${date(i).getDate()}. ${MES[date(i).getMonth()].slice(0, 3)}`, bg: i === 0 ? "#ECEADF" : "#1E1E1B", ink: i === 0 ? "#1C1C19" : "#EFEDE2", off: !h.to, why: h.why ?? "",
      open: () => set({ mode: "dan", day: Math.min(maxDay, i), sel: null }),
      items: h.to ? dayOf(salon, i).map((x) => ({
        id: x.id, y: (x.t - 540) * WEEK_PX + 1, h: lengthOf(salon, x) * WEEK_PX - 2, title: `${hm(x.t)} ${x.st === "pause" ? "Pauza" : firstName(x.who)}`, aria: `${hm(x.t)}, ${x.who}`,
        bg: x.st === "wait" ? "#3A3933" : x.st === "done" || x.st === "miss" ? "#26251F" : LOOK[x.st][0], ink: LOOK[x.st][1], pick: () => set({ mode: "dan", day: i, sel: x.id }),
      })) : [],
    };
  });

  /* mušterije */
  const q = s.q.trim().toLowerCase();
  const digits = q.replace(/\s/g, "");
  const last = (c: Customer) => (c.ago < 0 ? "još nije" : shortDate(date(-c.ago)));
  const favorite = (c: Customer) => sumOf(salon.svc, c.fav).what;
  const customers = salon.customers
    .filter((c) => !q || c.full.toLowerCase().includes(q) || (/\d/.test(q) && c.phone.replace(/\s/g, "").includes(digits)))
    .sort((a, b) => (s.sort === "name" ? a.full.localeCompare(b.full, "sr") : s.sort === "visits" ? b.visits - a.visits : a.ago - b.ago))
    .map((c) => ({
      full: c.full, visits: c.visits, last: last(c), fav: favorite(c), on: c.full === s.cust, bg: c.full === s.cust ? "#2A2925" : "#1E1E1B",
      sub: c.blocked ? "Zakazuje samo preko tebe" : c.phone, subInk: c.blocked ? "#F39A8B" : "#A8A698", phoneSub: c.blocked ? "Zakazuje samo preko tebe" : favorite(c) || "Nova mušterija",
      open: () => set({ cust: c.full, custOpen: true }),
    }));
  const cc = salon.customers.find((c) => c.full === s.cust) ?? salon.customers[0];
  const can = !cc.blocked;
  const cust = {
    full: cc.full, phone: cc.phone, visits: cc.visits, miss: cc.miss, last: last(cc), note: cc.note,
    history: historyOf(salon, cc).map((h) => ({ date: shortDate(h.date), what: h.what, price: h.price })),
    can, canWhy: can ? "Vidi slobodne termine" : cc.miss >= salon.r4 ? `Isključeno posle ${cc.miss} ${plural(cc.miss, "nedolaska", "nedolaska", "nedolazaka")}` : "Isključeno ručno", ...sw(can),
  };
  const sortInk = (k: State["sort"]) => (s.sort === k ? "#EFEDE2" : "#A8A698");

  /* zarada */
  const today = date(0);
  const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const prevMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
  const [first, days] = s.period === "dana" ? [addDays(today, -6), 7] as const : s.period === "ovaj" ? [thisMonth, today.getDate()] as const : [prevMonth, new Date(today.getFullYear(), today.getMonth(), 0).getDate()] as const;
  const offset = Math.round((first.getTime() - today.getTime()) / 86400000);
  const rows = Array.from({ length: days }, (_, i) => {
    const d = addDays(first, i);
    const day = offset + i;
    const count: Record<string, number> = {};
    const earned: Record<string, number> = {};
    let n = 0;
    const sample = day < minDay ? sampleDay(salon, d) : null;
    if (sample) {
      n = sample.fade + sample.klasicno + sample.duzina;
      for (const [id, k] of Object.entries(sample)) { count[id] = k; earned[id] = k * SAMPLE_PRICE[id]; }
    } else if (day >= minDay) {
      const done = salon.appts.filter((x) => x.day === day && x.st === "done");
      n = done.length;
      for (const x of done) {
        // Sve što nije fiksna cena pripada usluzi sa rasponom, na primer bradi.
        const list = sumOf(salon.svc, x.ids).list;
        let rest = x.paid ?? 0;
        const flex = list.find((y) => y.min !== y.max) ?? list[0];
        for (const y of list) {
          count[y.id] = (count[y.id] ?? 0) + 1;
          if (y !== flex) { earned[y.id] = (earned[y.id] ?? 0) + y.min; rest -= y.min; }
        }
        if (flex) earned[flex.id] = (earned[flex.id] ?? 0) + rest;
      }
    }
    return { d, count, earned, n, sum: Object.values(earned).reduce((a, b) => a + b, 0), off: !hoursOf(salon, day).to };
  });
  const total = rows.reduce((n, r) => n + r.sum, 0);
  const people = rows.reduce((n, r) => n + r.n, 0);
  const best = rows.reduce((m, r, i) => (r.sum > rows[m].sum ? i : m), 0);
  const hi = s.hover === null ? best : Math.min(s.hover, rows.length - 1);
  const describe = (r: (typeof rows)[number]) => `${longDate(r.d)}: ${r.off ? "ne radi" : `${big(r.sum)} rsd, mušterija: ${r.n}`}`;
  const peak = Math.max(10000, Math.ceil(Math.max(...rows.map((r) => r.sum)) / 5000) * 5000);
  const byId = salon.svc.map((x) => ({ title: x.title, n: rows.reduce((m, r) => m + (r.count[x.id] ?? 0), 0), v: rows.reduce((m, r) => m + (r.earned[x.id] ?? 0), 0) })).filter((x) => x.n);
  const top = Math.max(1, ...byId.map((x) => x.v));
  const until = (d: Date) => `${d.getDate()}. ${MESG[d.getMonth()]}`;

  /* usluge */
  const list = s.draft ?? salon.svc;
  const clean = !s.draft;
  const setSvc = (id: string, change: Partial<Service>) => set({ draft: list.map((x) => (x.id === id ? { ...x, ...change } : x)) });
  const num = (e: ChangeEvent<HTMLInputElement>) => Number(e.target.value.replace(/\D/g, "").slice(0, 5));
  const services = list.map((x) => ({
    ...x, dim: x.on ? 1 : 0.6, ...sw(x.on), swLabel: x.on ? "Sakrij uslugu iz aplikacije" : "Prikaži uslugu u aplikaciji",
    setTitle: (e: ChangeEvent<HTMLInputElement>) => setSvc(x.id, { title: e.target.value }), less: () => setSvc(x.id, { dur: Math.max(5, x.dur - 5) }), more: () => setSvc(x.id, { dur: Math.min(180, x.dur + 5) }),
    setMin: (e: ChangeEvent<HTMLInputElement>) => setSvc(x.id, { min: num(e) }), setMax: (e: ChangeEvent<HTMLInputElement>) => setSvc(x.id, { max: num(e) }), toggle: () => setSvc(x.id, { on: !x.on }),
  }));

  /* radno vreme */
  const shift = (value: string, d: number, lo: number, hi2: number) => {
    const n = mins(value) + d;
    return n < lo || n > hi2 ? value : hm(n);
  };
  const setH = (i: number, change: Partial<WorkDay>) => updateSalon((x) => ({ hours: x.hours.map((h, k) => (k === i ? { ...h, ...change } : h)) }));
  const hours = salon.hours.map((h, i) => ({
    ...h, offDay: !h.on, ...sw(h.on), fromL: `${h.day} od`, toL: `${h.day} do`, toggle: () => setH(i, { on: !h.on }),
    fromLess: () => setH(i, { from: shift(h.from, -30, 360, mins(h.to) - 60) }), fromMore: () => setH(i, { from: shift(h.from, 30, 360, mins(h.to) - 60) }),
    toLess: () => setH(i, { to: shift(h.to, -30, mins(h.from) + 60, 1320) }), toMore: () => setH(i, { to: shift(h.to, 30, mins(h.from) + 60, 1320) }),
  }));
  const rule = (k: "r1" | "r2" | "r3" | "r4", title: string, fmt: (v: number) => string, lo: number, hi2: number, step: number) => ({
    title, value: fmt(salon[k]), minus: `Manje: ${title}`, plus: `Više: ${title}`,
    less: () => updateSalon({ [k]: Math.max(lo, salon[k] - step) }), more: () => updateSalon({ [k]: Math.min(hi2, salon[k] + step) }),
  });
  const cm = new Date(today.getFullYear(), today.getMonth() + s.month, 1);

  /* prozori */
  const close = () => set({ modal: null });
  const m = s.modal;
  const pay = () => {
    if (m?.kind !== "pay") return null;
    const x = salon.appts.find((y) => y.id === m.id);
    if (!x) return null;
    const sm = sumOf(salon.svc, x.ids);
    const flex = sm.list.find((y) => y.min !== y.max);
    const fixed = sm.list.filter((y) => y !== flex);
    const totalPay = fixed.reduce((n, y) => n + y.min, 0) + (flex ? m.price : 0);
    const step = flex ? (flex.max - flex.min) / 4 : 0;
    return {
      who: `${x.who}, ${hm(x.t)}`, lines: fixed.map((y) => ({ title: y.title, price: y.min })), flexTitle: flex ? `Koliko za ${flex.id === "brada" ? "bradu" : flex.title.toLowerCase()}?` : "",
      choices: flex ? [0, 1, 2, 3, 4].map((k) => Math.round(flex.min + k * step)).map((v) => ({ v, ...chip(m.price === v), pick: () => set({ modal: { ...m, price: v } }) })) : null,
      total: totalPay,
      save: () => {
        updateSalon((y) => ({
          appts: y.appts.map((z) => (z.id === x.id ? { ...z, st: "done", paid: totalPay } : z)),
          customers: y.customers.map((c) => (c.full === x.who ? { ...c, visits: c.visits + 1, ago: 0, fav: c.fav.length ? c.fav : x.ids } : c)),
        }));
        set({ modal: null, sel: null });
        say(`Naplaćeno ${totalPay} rsd. ${firstName(x.who)} je završen.`);
      },
    };
  };
  const ask = () => {
    if (m?.kind === "out") return { title: "Da te odjavimo?", text: "Posle odjave moraš ponovo da se prijaviš na ovom uređaju.", keep: "Ostani prijavljen", yes: "Odjavi me", save: () => set({ auth: "login", modal: null }) };
    if (m?.kind !== "ask") return null;
    const x = salon.appts.find((y) => y.id === m.id);
    if (!x) return null;
    return {
      title: "Da otkažemo termin?", keep: "Zadrži termin", yes: "Otkaži termin",
      text: `${x.who}, ${longDate(date(x.day)).toLowerCase()} u ${hm(x.t)}. Mušterija odmah dobija obaveštenje, a vreme se oslobađa.`,
      save: () => { updateSalon((y) => ({ appts: y.appts.filter((z) => z.id !== x.id) })); set({ modal: null, sel: null }); say("Termin je otkazan, obaveštenje je poslato."); },
    };
  };
  const add = () => {
    if (!m || (m.kind !== "add" && m.kind !== "pause" && m.kind !== "move")) return null;
    const pause = m.kind === "pause";
    const move = m.kind === "move";
    const upd = (change: Partial<typeof m>) => set({ modal: { ...m, ...change } as Modal });
    const dur = pause ? m.len : sumOf(salon.svc, m.ids).dur;
    const times = freeSlots(salon, m.day, dur, { skip: m.id });
    const okT = m.t !== null && times.includes(m.t);
    const bad = !okT || (!pause && (!m.ids.length || m.person.trim().length < 2));
    const pq = m.person.trim().toLowerCase();
    const hits = !pause && !move && pq.length > 1 ? salon.customers.filter((c) => c.full.toLowerCase().includes(pq) && c.full !== m.person).slice(0, 3).map((c) => ({ full: c.full, pick: () => upd({ person: c.full }) })) : [];
    const isCut = (id: string) => !!salon.svc.find((x) => x.id === id)?.cut;
    return {
      title: move ? "Pomeri termin" : pause ? "Zatvori vreme" : "Novi termin", canPause: !move, isPause: pause, isBooking: !pause && !move,
      bBg: pause ? "transparent" : "#3A3933", pBg: pause ? "#3A3933" : "transparent", toBooking: () => upd({ kind: "add" }), toPause: () => upd({ kind: "pause" }),
      person: m.person, setPerson: (e: ChangeEvent<HTMLInputElement>) => upd({ person: e.target.value }), hits,
      chips: salon.svc.filter((x) => x.on).map((x) => ({ title: x.title, ...chip(m.ids.includes(x.id)), pick: () => upd({ ids: m.ids.includes(x.id) ? m.ids.filter((y) => y !== x.id) : [...m.ids.filter((y) => !(x.cut && isCut(y))), x.id] }) })),
      lens: [15, 30, 60, 120].map((v) => ({ v: v < 60 ? `${v} min` : `${v / 60} h`, ...chip(m.len === v), pick: () => upd({ len: v }) })),
      days: openDays.slice(0, 14).map((isOpen, i) => ({ wd: i ? KR[date(i).getDay()] : "Danas", num: date(i).getDate(), off: !isOpen, ...chip(m.day === i), ...(isOpen ? {} : { bg: "#1C1C1A", ink: "#8F8D80" }), pick: () => upd({ day: i, t: null }) })),
      times: times.map((v) => ({ v: hm(v), ...chip(m.t === v), pick: () => upd({ t: v }) })), noTimes: !times.length, bad, goBg: bad ? "#33322D" : GOLD, goInk: bad ? "#A8A698" : INK,
      goLabel: move ? (okT ? `Pomeri na ${hm(m.t!)}` : "Izaberi novo vreme") : pause ? "Zatvori vreme" : okT ? `Upiši u ${hm(m.t!)}` : "Izaberi vreme",
      save: () => {
        if (bad || m.t === null) return;
        const old = salon.appts.find((x) => x.id === m.id);
        const id = old?.id ?? `panel-${Date.now()}`;
        const base: Appt = { id, day: m.day, t: m.t, who: pause ? "Pauza" : m.person.trim(), ids: pause ? [] : m.ids, st: pause ? "pause" : "wait", msg: "", src: "telefonom", ...(pause ? { len: m.len } : {}) };
        const next = old && move ? { ...old, day: m.day, t: m.t, st: "wait" as const } : base;
        updateSalon((x) => ({ appts: [...x.appts.filter((y) => y.id !== id), next] }));
        set({ modal: null, view: "kalendar", mode: "dan", day: m.day, sel: id });
        say(move ? "Termin je pomeren, obaveštenje je poslato." : pause ? "Vreme je zatvoreno." : "Termin je upisan.");
      },
    };
  };
  const modal = m ? { pay: pay(), ask: ask(), add: add() } : null;

  const prevOff = s.mode === "dan" ? s.day <= minDay : wk <= minDay;
  const nextOff = s.mode === "dan" ? s.day >= maxDay : wk + 7 > maxDay;
  return {
    isIn: s.auth === "in", enter: () => { set({ auth: "in", view: "kalendar" }); say("Ostaješ prijavljen na ovom uređaju."); },
    submitLogin: (e: FormEvent) => { e.preventDefault(); set({ auth: "in", view: "kalendar" }); say("Ostaješ prijavljen na ovom uređaju."); },
    logout: () => set({ modal: { kind: "out" } }), menu, view: s.view,

    isDay: s.mode === "dan", isWeek: s.mode === "nedelja", dayBg: s.mode === "dan" ? "#3A3933" : "transparent", weekBg: s.mode === "nedelja" ? "#3A3933" : "transparent",
    toDay: () => set({ mode: "dan" }), toWeek: () => set({ mode: "nedelja" }),
    calTitle: s.mode === "dan" ? longDate(date(s.day)) : `${until(date(wk))} do ${until(date(wk + 5))}`,
    calShort: s.mode === "dan" ? `${KR[date(s.day).getDay()]}, ${date(s.day).getDate()}. ${MES[date(s.day).getMonth()]}` : `${shortDate(date(wk))} do ${shortDate(date(wk + 5))}`,
    prevOff, prevDim: prevOff ? 0.45 : 1, nextOff, nextDim: nextOff ? 0.45 : 1,
    prev: () => set({ day: Math.max(minDay, s.mode === "dan" ? s.day - 1 : wk - 7), sel: null }), nextDay: () => set({ day: Math.min(maxDay, s.mode === "dan" ? s.day + 1 : wk + 7), sel: null }), today: () => set({ day: 0, sel: null }),
    openAdd: () => set({ modal: newModal({ day: s.day >= 0 && open ? s.day : 0 }) }),
    open, closed: !open, closedWhy: H.why ?? "", dayH: H.to ? (H.to - from) * DAY_PX : 0,
    hourLines: H.to ? Array.from({ length: Math.floor((H.to - from) / 60) + 1 }, (_, i) => ({ y: i * 60 * DAY_PX, label: hm(from + i * 60) })) : [],
    blocks, gaps, showNow: open && s.day === 0, nowY: (NOW - from) * DAY_PX - 13, nowLabel: hm(NOW), focus, dayStats,
    week, weekHours: Array.from({ length: 10 }, (_, i) => ({ y: i * 60 * WEEK_PX, label: hm(540 + i * 60) })),

    q: s.q, setQ: (e: ChangeEvent<HTMLInputElement>) => set({ q: e.target.value }), customers, noCust: !customers.length, cust,
    sortName: () => set({ sort: "name" }), sortVisits: () => set({ sort: "visits" }), sortLast: () => set({ sort: "last" }), sName: sortInk("name"), sVisits: sortInk("visits"), sLast: sortInk("last"), sort: s.sort,
    listCls: s.custOpen ? "bs-only-desk" : "", detailCls: s.custOpen ? "bs-in" : "bs-only-desk", closeCust: () => set({ custOpen: false }),
    setCustNote: (e: ChangeEvent<HTMLTextAreaElement>) => patchCustomer(cc.full, { note: e.target.value }), toggleBlock: () => patchCustomer(cc.full, { blocked: can }),
    bookCust: () => set({ modal: newModal({ person: cc.full, ids: cc.fav.length ? cc.fav : main ? [main] : [] }) }),

    periods: ([["dana", "7 dana"], ["ovaj", cap(MES[thisMonth.getMonth()])], ["prosli", cap(MES[prevMonth.getMonth()])]] as const).map(([k, title]) => ({ title, on: s.period === k, bg: s.period === k ? "#3A3933" : "transparent", pick: () => set({ period: k, hover: null }) })),
    moneyTotal: big(total), moneyWhen: s.period === "prosli" ? `ceo ${MES[prevMonth.getMonth()]}` : days === 1 ? "danas" : `od ${first.getMonth() === today.getMonth() ? `${first.getDate()}.` : until(first)} do ${until(today)}`,
    moneyCount: String(people), moneyAvg: big(Math.round(total / Math.max(1, people))),
    readout: s.hover === null ? `Najbolji dan: ${describe(rows[hi]).replace(/^./, (x) => x.toLowerCase())}` : describe(rows[hi]),
    scale: [1, 2 / 3, 1 / 3, 0].map((k) => ({ label: big(Math.round((peak * k) / 100) * 100), y: (1 - k) * 220 })),
    bars: rows.map((r, i) => ({ h: r.sum ? Math.max(3, Math.round((r.sum / peak) * 220)) : 0, color: i === hi ? GOLD : "#8C8A7E", aria: describe(r), tick: rows.length <= 7 ? KR[r.d.getDay()] : r.d.getDate() === 1 || r.d.getDate() % 5 === 0 ? `${r.d.getDate()}.` : "", show: () => set({ hover: i }) })),
    showTable: s.table, tableLabel: s.table ? "Prikaži grafikon" : "Prikaži tabelu", toggleTable: () => set({ table: !s.table }),
    tableRows: rows.filter((r) => !r.off).reverse().map((r) => ({ day: longDate(r.d), n: r.n, sum: big(r.sum) })),
    byService: byId.map((x) => ({ title: x.title, n: x.n, sum: `${big(x.v)} rsd`, w: Math.round((x.v / top) * 72) })),

    services, clean, saveBg: clean ? "#33322D" : GOLD, saveInk: clean ? "#A8A698" : INK,
    addService: () => set({ draft: [...list, { id: `n${Date.now()}`, title: "Nova usluga", dur: 30, min: 0, max: 0, on: false }] }),
    saveServices: () => {
      if (!s.draft) return;
      updateSalon({ svc: s.draft.map((x) => ({ ...x, title: x.title.trim() || "Bez naziva", max: Math.max(x.min, x.max) })) });
      set({ draft: null });
      say("Cenovnik je sačuvan i vidi se u aplikaciji.");
    },

    hours, pauseFrom: salon.pf, pauseTo: salon.pt,
    pfLess: () => updateSalon({ pf: shift(salon.pf, -15, 360, mins(salon.pt) - 15) }), pfMore: () => updateSalon({ pf: shift(salon.pf, 15, 360, mins(salon.pt) - 15) }),
    ptLess: () => updateSalon({ pt: shift(salon.pt, -15, mins(salon.pf) + 15, 1320) }), ptMore: () => updateSalon({ pt: shift(salon.pt, 15, mins(salon.pf) + 15, 1320) }),
    calPrev: () => set({ month: Math.max(0, s.month - 1) }), calNext: () => set({ month: Math.min(11, s.month + 1) }), calMonth: `${cap(MES[cm.getMonth()])} ${cm.getFullYear()}.`, calHead: ["Pon", "Uto", "Sre", "Čet", "Pet", "Sub", "Ned"],
    calBlank: (cm.getDay() + 6) % 7,
    calDays: Array.from({ length: new Date(cm.getFullYear(), cm.getMonth() + 1, 0).getDate() }, (_, i) => {
      const d = new Date(cm.getFullYear(), cm.getMonth(), i + 1);
      const k = iso(d);
      const on = salon.off.some(([x]) => x === k);
      const dead = k < salon.base || !salon.hours[(d.getDay() + 6) % 7].on;
      return {
        n: i + 1, on, dead, aria: longDate(d) + (on ? ", ne radiš" : ""), bg: on ? GOLD : dead ? "transparent" : "#282723", ink: on ? INK : dead ? "#8F8D80" : "#EFEDE2",
        flip: () => updateSalon((x) => ({ off: on ? x.off.filter(([y]) => y !== k) : [...x.off, [k, ""] as [string, string]].sort(([a], [b]) => (a < b ? -1 : 1)) })),
      };
    }),
    offDays: salon.off.filter(([x]) => x.slice(0, 7) === iso(cm).slice(0, 7)).map(([x, why]) => ({ label: longDate(new Date(`${x}T12:00`)) + (why ? `, ${why}` : "") })),
    rules: [
      rule("r1", "Otkazivanje najkasnije pre termina", (v) => `${v} h`, 1, 48, 1), rule("r2", "Koliko unapred se zakazuje", (v) => `${v} dana`, 7, 56, 7),
      rule("r3", "Najviše termina po mušteriji", String, 1, 5, 1), rule("r4", "Nedolazaka do isključenja", String, 1, 5, 1),
    ],

    modal, closeModal: close, toast: s.toast,
  };
}

export type PanelView = ReturnType<typeof usePanel>;
