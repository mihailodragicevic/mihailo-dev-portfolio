"use client";

import { type ChangeEvent, type FormEvent, useEffect, useRef, useState } from "react";
import { cap, DAN, hm, iso, KR, longDate, MES, MESG, PAD, plural, range } from "../model/dates";
import { download } from "../model/download";
import { type Account, type Appt, dateOf, firstFree, freeSlots, historyOf, hoursList, hoursOf, NOW, PLACE, type Salon, type Service, sumOf } from "../model/salon";
import { updateSalon } from "../model/store";

export type Screen = "pocetna" | "usluge" | "termin" | "prijava" | "email" | "telefon" | "potvrda" | "uspeh" | "termini" | "profil";
type Sheet = { title: string; text: string; keep: string; yes: string; run: () => void };
type State = {
  screen: Screen; cut: string | null; extras: string[]; day: number | null; slot: number | null;
  pending: Pick<Account, "name" | "email" | "via"> | null;
  /** Gde se ide posle prijave. */
  next: Screen;
  last: Appt | null; moving: string | null;
  email: string; code: string; emailStep: "email" | "code"; phone: string; fullName: string; consent: boolean;
  note: string; error: string; toast: string; busy: string; sheet: Sheet | null;
};

const GOLD = "#DDAA4A";
const INK = "#1B1505";
/** Prijava preko Google i Facebook naloga je u demou izmišljena mušterija. */
const GUEST = { name: "Marko Petrović", email: "marko@primer.rs", phone: "064 000 0000" };
const DEMO_CODE = "481203";
const LEAD = 30;

const phoneOk = (value: string) => /^(\+?381|0)6\d{7,8}$/.test(value.replace(/[\s/-]/g, ""));
const mailOk = (value: string) => /^\S+@\S+\.\S{2,}$/.test(value);

export function useClient(salon: Salon, start: Screen) {
  const [s, setState] = useState<State>(() => ({
    screen: start, cut: null, extras: [], day: null, slot: null, pending: null, next: "pocetna", last: null, moving: null,
    email: "", code: "", emailStep: "email", phone: salon.account?.phone ?? "", fullName: "", consent: false, note: "", error: "", toast: "", busy: "", sheet: null,
  }));
  const set = (change: Partial<State>) => setState((old) => ({ ...old, ...change }));
  const timers = useRef<{ toast?: ReturnType<typeof setTimeout>; busy?: ReturnType<typeof setTimeout> }>({});
  useEffect(() => {
    const t = timers.current;
    return () => { clearTimeout(t.toast); clearTimeout(t.busy); };
  }, []);

  const say = (toast: string) => {
    clearTimeout(timers.current.toast);
    set({ toast });
    timers.current.toast = setTimeout(() => set({ toast: "" }), 2800);
  };
  const go = (screen: Screen, change: Partial<State> = {}) => () => set({ screen, error: "", ...change });

  const user = salon.account;
  const date = (i: number) => dateOf(salon, i);
  const active = salon.svc.filter((x) => x.on);
  const cutList = active.filter((x) => x.cut);
  const extraList = active.filter((x) => !x.cut);
  const main = cutList[0] ?? active[0];
  const isCut = (id: string) => cutList.some((x) => x.id === id);
  const idsOf = (cut: string | null, extras: string[]) => [...(cut ? [cut] : []), ...extraList.filter((x) => extras.includes(x.id)).map((x) => x.id)];
  const calc = (ids: string[]) => {
    const sum = sumOf(salon.svc, ids);
    return { ...sum, price: range(sum.min, sum.max) };
  };

  const dayWord = (i: number) => (i === 0 ? "danas" : i === 1 ? "sutra" : longDate(date(i)).toLowerCase());
  const dayFull = (i: number) => (i < 2 ? `${cap(dayWord(i))}, ${date(i).getDate()}. ${MES[date(i).getMonth()]}` : longDate(date(i)));
  const dayTiny = (i: number) => (i < 2 ? cap(dayWord(i)) : `${KR[date(i).getDay()]}, ${date(i).getDate()}.${date(i).getMonth() + 1}.`);
  const when = (i: number, t: number) =>
    `${i < 2 ? dayWord(i) : `u ${PAD[date(i).getDay()]}, ${date(i).getDate()}. ${MESG[date(i).getMonth()]}`} u ${hm(t)}`;

  const free = (i: number, dur: number) => freeSlots(salon, i, dur, { skip: s.moving, lead: LEAD });
  const first = (dur: number) => firstFree(salon, dur, LEAD);

  const ids = idsOf(s.cut, s.extras);
  const sum = calc(ids);
  const has = ids.length > 0;
  const day = s.day ?? first(sum.dur || main?.dur || 45)?.day ?? 0;
  const isTime = s.screen === "termin";
  const next = main ? first(main.dur) : null;

  const bookings = user
    ? salon.appts.filter((x) => x.acc === user.email && x.st === "wait").sort((a, b) => a.day - b.day || a.t - b.t)
    : [];
  const mine = bookings[0];
  const mineSum = mine && calc(mine.ids);

  const fresh: Partial<State> = { day: null, slot: null, moving: null, note: "" };
  const needUser = (screen: Screen) => (user ? go(screen) : go("prijava", { next: screen }));
  const startBooking = go("usluge", { cut: null, extras: [], ...fresh });

  const row = (x: Service, on: boolean, pick: () => void) => ({
    title: x.title, dur: x.dur, price: range(x.min, x.max), on, pick,
    line: on ? GOLD : "#1E1E1B", bg: on ? "#2C2618" : "#1E1E1B", dot: on ? GOLD : "#6B695D", fill: on ? GOLD : "transparent", tick: on ? INK : "transparent",
  });

  const days = Array.from({ length: isTime ? salon.r2 : 0 }, (_, i) => {
    const open = !!hoursOf(salon, i).to;
    const n = open ? free(i, sum.dur).length : 0;
    const off = !n;
    const on = day === i && !off;
    return {
      num: date(i).getDate(), note: !open ? "Ne radi" : !n ? "Puno" : i === 0 ? "Danas" : "", off, on,
      aria: longDate(date(i)) + (!open ? ", ne radi" : n ? `, slobodnih termina: ${n}` : ", popunjeno"),
      bg: on ? GOLD : off ? "#191917" : "#282723", ink: on ? INK : off ? "#8F8D80" : "#EFEDE2", sub: on ? INK : off ? "#8F8D80" : "#B5B2A3",
      pick: () => set({ day: i, slot: null }),
    };
  });
  const slots = isTime ? free(day, sum.dur) : [];
  const slotGroups = ([["Pre podne", 0, 720], ["Popodne", 720, 1020], ["Uveče", 1020, 1440]] as const)
    .map(([title, a, b]) => ({
      title,
      slots: slots.filter((t) => t >= a && t < b).map((t) => ({
        label: hm(t), on: s.slot === t, bg: s.slot === t ? GOLD : "#282723", ink: s.slot === t ? INK : "#EFEDE2", pick: () => set({ slot: t, day }),
      })),
    }))
    .filter((group) => group.slots.length);

  const confirm = () => {
    if (!user || s.slot === null) return;
    if (salon.customers.some((c) => c.full === user.name && c.blocked)) return say(`Za ovaj nalog termine upisuje frizer. Pozovi salon: ${PLACE.phone}`);
    if (!s.moving && bookings.length >= salon.r3) return say(`Već imaš zakazano, najviše ${salon.r3}. Prvo iskoristi ili otkaži jedan.`);
    // Neko je mogao da uzme isto vreme dok je mušterija birala.
    if (!free(day, sum.dur).includes(s.slot)) {
      set({ screen: "termin", slot: null });
      return say("Ovaj termin je upravo zauzet. Izaberi drugi.");
    }
    const old = salon.appts.find((x) => x.id === s.moving);
    const appt: Appt = {
      id: old?.id ?? `web-${Date.now()}`, day, t: s.slot, who: user.name, ids, st: "wait",
      msg: s.note.trim() || old?.msg || "", src: "aplikaciji", acc: user.email,
    };
    updateSalon((x) => ({ appts: [...x.appts.filter((y) => y.id !== appt.id), appt] }));
    set({ last: appt, moving: null, note: "", screen: "uspeh" });
  };

  const bars: Partial<Record<Screen, { label: string; off: boolean; go: () => void }>> = {
    usluge: { label: "Izaberi termin", off: !has, go: go("termin", { day: null, slot: null }) },
    termin: { label: "Dalje", off: s.slot === null, go: user ? go("potvrda") : go("prijava", { next: "potvrda" }) },
    potvrda: { label: s.moving ? "Pomeri termin" : "Potvrdi termin", off: false, go: confirm },
  };
  const bar = bars[s.screen];
  const backs: Partial<Record<Screen, Screen>> = {
    usluge: "pocetna", termin: s.moving ? "termini" : "usluge", prijava: s.next === "potvrda" ? "termin" : "pocetna",
    email: s.emailStep === "code" ? "email" : "prijava", telefon: "prijava", potvrda: "termin",
  };
  const backTo = backs[s.screen] ?? "pocetna";
  const flows: Partial<Record<Screen, [title: string, step: string, pct: number]>> = {
    usluge: ["Šta radimo danas?", "1 od 3", 33], termin: [s.moving ? "Izaberi novi termin" : "Kad ti odgovara?", "2 od 3", 66], potvrda: ["Da li je sve tačno?", "3 od 3", 100],
  };
  const flow = flows[s.screen];

  const social = (via: "Google" | "Facebook") => () => {
    set({ busy: `Povezujemo ${via} nalog` });
    timers.current.busy = setTimeout(
      () => set({ busy: "", pending: { name: GUEST.name, email: GUEST.email, via }, fullName: GUEST.name, phone: GUEST.phone, screen: "telefon", error: "" }),
      900,
    );
  };
  const submitEmail = (event: FormEvent) => {
    event.preventDefault();
    if (s.emailStep === "email") {
      return mailOk(s.email) ? set({ emailStep: "code", code: DEMO_CODE, error: "" }) : set({ error: "Proveri email adresu, izgleda da nešto nedostaje." });
    }
    if (s.code !== DEMO_CODE) return set({ error: `Kod nije tačan. U demo verziji je ${DEMO_CODE}.` });
    set({ pending: { name: "", email: s.email, via: "email" }, fullName: "", phone: "", screen: "telefon", emailStep: "email", error: "" });
  };
  const submitPhone = (event: FormEvent) => {
    event.preventDefault();
    const name = s.fullName.trim();
    if (name.length < 3) return set({ error: "Upiši ime i prezime." });
    if (!phoneOk(s.phone)) return set({ error: "Upiši broj mobilnog, na primer 064 000 0000." });
    if (!s.consent) return set({ error: "Potrebna je saglasnost da bismo sačuvali termin." });
    if (!s.pending) return set({ screen: "prijava", error: "" });
    const account: Account = { ...s.pending, name, phone: s.phone.trim(), r1: true, r2: true };
    updateSalon((x) => ({
      account,
      customers: x.customers.some((c) => c.full === name)
        ? x.customers.map((c) => (c.full === name ? { ...c, phone: account.phone } : c))
        : [...x.customers, { full: name, phone: account.phone, visits: 0, ago: -1, fav: [], note: "", miss: 0 }],
    }));
    set({ screen: s.next === "potvrda" ? "potvrda" : s.next, error: "" });
  };

  const patchAccount = (change: Partial<Account>) => user && updateSalon({ account: { ...user, ...change } });
  const leave: Partial<State> = { phone: "", fullName: "", consent: false, pending: null, last: null, screen: "pocetna" };
  const lastSum = s.last && calc(s.last.ids);
  const known = user && user.via !== "email" ? salon.customers.find((c) => c.full === user.name) : undefined;
  const navOn = (screen: Screen) => ({ bg: s.screen === screen ? "#45433B" : "transparent", ink: s.screen === screen ? "#FFFFFF" : "#C9C6B6" });
  const today = hoursOf(salon, 0);

  return {
    screen: s.screen, inFlow: !!flow, flowTitle: flow?.[0], flowStep: flow?.[1], flowPct: flow?.[2] ?? 0,
    back: () => set({ screen: backTo, emailStep: "email", error: "", ...(backTo === "termini" ? { moving: null } : {}) }),

    accountLabel: user ? user.name.split(" ")[0] : "Prijavi se",
    heroLabel: mine ? "Tvoj termin" : "Sledeći slobodan termin",
    heroDay: mine ? dayTiny(mine.day) : next ? dayTiny(next.day) : "Sve je",
    heroTime: mine ? hm(mine.t) : next ? hm(next.t) : "puno",
    heroInfo: mineSum ? `${mineSum.what}, ${mineSum.dur} min` : main ? `${main.title}, ${main.dur} min, ${range(main.min, main.max)} rsd` : "",
    heroMainLabel: mine ? "Pogledaj termin" : "Uzmi ovaj termin",
    heroAltLabel: mine ? "Zakaži još jedan" : "Izaberi drugi",
    heroMain: mine ? go("termini") : () => {
      if (!next || !main) return startBooking();
      set({ cut: main.cut ? main.id : null, extras: main.cut ? [] : [main.id], day: next.day, slot: next.t, moving: null, error: "", screen: user ? "potvrda" : "prijava", next: "potvrda" });
    },
    startBooking,
    priceList: [...cutList, ...extraList].map((x) => ({ title: x.title, dur: x.dur, price: range(x.min, x.max), book: go("usluge", { ...fresh, cut: x.cut ? x.id : null, extras: x.cut ? [] : [x.id] }) })),
    openLabel: today.to ? `Otvoreno do ${hm(today.to)}` : "Danas ne radi",
    hoursRows: hoursList(salon.hours),

    cuts: cutList.map((x) => row(x, s.cut === x.id, () => set({ cut: s.cut === x.id ? null : x.id, slot: null }))),
    extrasList: extraList.map((x) => row(x, s.extras.includes(x.id), () => set({ extras: s.extras.includes(x.id) ? s.extras.filter((y) => y !== x.id) : [...s.extras, x.id], slot: null }))),
    hasBeard: sum.min !== sum.max,

    days, dayHead: Array.from({ length: 7 }, (_, i) => KR[date(i).getDay()]),
    rangeLabel: `Od ${date(0).getDate()}. ${MESG[date(0).getMonth()]} do ${date(salon.r2 - 1).getDate()}. ${MESG[date(salon.r2 - 1).getMonth()]}`,
    dayTitle: day === 0 ? "Danas" : dayFull(day), dayFree: `${slots.length} ${plural(slots.length, "slobodan termin", "slobodna termina", "slobodnih termina")}`,
    slotGroups, totalDur: sum.dur,

    holding: s.next === "potvrda" && s.slot !== null, holdLabel: s.slot === null ? "" : when(day, s.slot),
    loginGoogle: social("Google"), loginFacebook: social("Facebook"), loginEmail: go("email", { emailStep: "email" }),
    askEmail: s.emailStep === "email", askCode: s.emailStep === "code", email: s.email, code: s.code,
    setEmail: (e: ChangeEvent<HTMLInputElement>) => set({ email: e.target.value, error: "" }),
    setCode: (e: ChangeEvent<HTMLInputElement>) => set({ code: e.target.value.replace(/\D/g, "").slice(0, 6), error: "" }),
    emailBtn: s.emailStep === "email" ? "Dalje" : "Potvrdi kod", submitEmail,
    fullName: s.fullName, phone: s.phone, consent: s.consent, error: s.error,
    setName: (e: ChangeEvent<HTMLInputElement>) => set({ fullName: e.target.value, error: "" }),
    setPhone: (e: ChangeEvent<HTMLInputElement>) => set({ phone: e.target.value.replace(/[^\d+\s/-]/g, "").slice(0, 17), error: "" }),
    setConsent: (e: ChangeEvent<HTMLInputElement>) => set({ consent: e.target.checked, error: "" }),
    submitPhone,

    pickedDay: dayFull(day), pickedTime: hm(s.slot ?? 0), pickedEnd: hm((s.slot ?? 0) + sum.dur),
    lines: sum.list.map((x) => ({ title: x.title, price: range(x.min, x.max) })), totalPrice: sum.price,
    note: s.note, setNote: (e: ChangeEvent<HTMLTextAreaElement>) => set({ note: e.target.value }),
    cancelRule: `Termin možeš da pomeriš ili otkažeš u aplikaciji do ${salon.r1} ${plural(salon.r1, "sat", "sata", "sati")} pre početka.`,

    doneWhen: s.last ? when(s.last.day, s.last.t) : "",
    doneRemind: s.last?.day === 0 ? "Podsetićemo te 2 sata pre termina." : "Podsetićemo te dan ranije i 2 sata pre termina.",
    doneWhat: lastSum ? `${lastSum.what}, ${lastSum.price} rsd` : "",
    addCalendar: () => {
      if (!s.last || !lastSum) return;
      const stamp = (t: number) => `${iso(date(s.last!.day)).replaceAll("-", "")}T${hm(t).replace(":", "")}00`;
      download("termin.ics", "text/calendar", [
        "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MihailoDev//Barber shop demo//SR", "BEGIN:VEVENT", `UID:${s.last.id}@mihailodev.com`,
        `DTSTAMP:${stamp(s.last.t)}`, `DTSTART:${stamp(s.last.t)}`, `DTEND:${stamp(s.last.t + lastSum.dur)}`,
        `SUMMARY:${PLACE.name}: ${lastSum.what} (demo)`, "END:VEVENT", "END:VCALENDAR", "",
      ].join("\r\n"));
      say("Termin je preuzet za tvoj kalendar.");
    },

    noBookings: !bookings.length, nextLabel: next ? when(next.day, next.t) : "tek kasnije",
    upcoming: bookings.map((b) => {
      const c = calc(b.ids);
      const can = b.day * 1440 + b.t - NOW >= salon.r1 * 60;
      const cut = b.ids.find(isCut) ?? null;
      return {
        id: b.id, day: dayFull(b.day), time: hm(b.t), what: c.what, meta: `${c.dur} min, ${c.price} rsd`, canChange: can,
        move: go("termin", { cut, extras: b.ids.filter((id) => id !== cut), day: b.day, slot: null, moving: b.id }),
        cancel: () => set({
          sheet: {
            title: "Da otkažemo termin?", text: `Termin ${when(b.day, b.t)} se oslobađa i neko drugi može odmah da ga uzme.`, keep: "Zadrži termin", yes: "Otkaži termin",
            run: () => { updateSalon((x) => ({ appts: x.appts.filter((y) => y.id !== b.id) })); set({ sheet: null }); say("Termin je otkazan."); },
          },
        }),
      };
    }),
    lockedNote: `Do termina je manje od ${salon.r1} ${plural(salon.r1, "sata", "sata", "sati")}. Za izmenu pozovi salon: ${PLACE.phone}`,
    past: known ? historyOf(salon, known).map((h) => {
      const cut = h.ids.find(isCut) ?? null;
      return { date: `${h.date.getDate()}. ${MES[h.date.getMonth()]}`, price: h.price, what: h.what, again: go("termin", { ...fresh, cut, extras: h.ids.filter((id) => id !== cut) }) };
    }) : [],

    userName: user?.name ?? "", userVia: !user ? "" : user.via === "email" ? user.email : `Prijavljen preko ${user.via === "Google" ? "Google naloga" : "Facebooka"}`,
    savePhone: () => {
      if (!phoneOk(s.phone)) return set({ error: "Upiši broj mobilnog, na primer 064 000 0000." });
      patchAccount({ phone: s.phone.trim() });
      set({ error: "" });
      say("Broj je sačuvan.");
    },
    reminders: ([["r1", "Dan ranije", "Email"], ["r2", "2 sata pre termina", "Obaveštenje na telefonu"]] as const).map(([key, title, how]) => {
      const on = !!user?.[key];
      return { title, how, on, bg: on ? GOLD : "#45433B", knob: on ? INK : "#ECEADF", x: on ? 22 : 0, toggle: () => patchAccount({ [key]: !on }) };
    }),
    exportData: () => {
      download("moji-podaci.json", "application/json", JSON.stringify({ nalog: user, termini: bookings.map((b) => ({ dan: iso(date(b.day)), vreme: hm(b.t), usluge: calc(b.ids).what, poruka: b.msg })) }, null, 2));
      say("Tvoji podaci su preuzeti.");
    },
    logout: () => { updateSalon({ account: null }); set(leave); },
    askDelete: () => set({
      sheet: {
        title: "Obrisati nalog?", text: "Brišemo ime, email, broj i istoriju. Zakazani termini se otkazuju. Ovo ne može da se vrati.", keep: "Zadrži nalog", yes: "Obriši nalog",
        run: () => {
          updateSalon((x) => ({ account: null, appts: x.appts.filter((y) => !user || y.acc !== user.email), customers: x.customers.filter((c) => c.full !== user?.name) }));
          set({ ...leave, sheet: null });
          say("Nalog je obrisan.");
        },
      },
    }),

    hasBar: !!bar, barOff: bar?.off ?? true, barGo: bar?.go, barLabel: bar?.label,
    barBg: bar && !bar.off ? GOLD : "#33322D", barInk: bar && !bar.off ? INK : "#A8A698",
    barPrice: has ? `${sum.price} rsd` : "Izaberi uslugu",
    barInfo: !has ? "Možeš i više njih" : s.slot !== null && s.screen !== "usluge" ? `${day < 2 ? cap(dayWord(day)) : DAN[date(day).getDay()]} ${hm(s.slot)}, ${sum.dur} min` : `${sum.dur} min`,
    hasNav: ["pocetna", "termini", "profil"].includes(s.screen), goHome: go("pocetna"), goBookings: needUser("termini"), goProfile: needUser("profil"),
    nav: { a: navOn("pocetna"), c: navOn("termini"), d: navOn("profil") },
    sheet: s.sheet, closeSheet: () => set({ sheet: null }), toast: s.toast, busy: s.busy,
  };
}

export type ClientView = ReturnType<typeof useClient>;
