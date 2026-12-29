import assert from "node:assert/strict";
import { test } from "node:test";
import { dateOf, dayOf, firstFree, freeSlots, hoursOf, lengthOf, salonToday, seed, sumOf } from "../demos/barber-shop/model/salon.ts";
import { hm, plural } from "../demos/barber-shop/model/dates.ts";

const s = seed("2027-01-04"); // ponedeljak

test("nedelja i praznik nisu današnji dan u salonu", () => {
  assert.equal(salonToday(new Date(2026, 11, 29, 23, 50)), "2026-12-29");
  assert.equal(salonToday(new Date(2027, 0, 1)), "2027-01-04");
  assert.equal(salonToday(new Date(2027, 0, 10)), "2027-01-11");
});

test("neradni dani nemaju slobodnih termina", () => {
  assert.equal(hoursOf(s, 3).why, "Božić");
  assert.equal(hoursOf(s, 6).why, "Nedelja je neradna");
  assert.deepEqual(freeSlots(s, 3, 30), []);
});

test("slobodan termin se nikad ne preklapa sa zakazanim, pauzom ni krajem radnog vremena", () => {
  for (const base of ["2026-12-29", "2027-01-04", "2027-01-08", "2027-01-09"]) {
    const salon = seed(base);
    for (let day = 0; day < 14; day++) {
      const h = hoursOf(salon, day);
      for (const dur of [20, 45, 65, 105]) {
        for (const t of freeSlots(salon, day, dur)) {
          assert.ok(t >= h.from && t + dur <= h.to, `${base} dan ${day} ${hm(t)}`);
          for (const x of dayOf(salon, day)) assert.ok(t + dur <= x.t || t >= x.t + lengthOf(salon, x), `${base} dan ${day} ${hm(t)} i ${hm(x.t)}`);
        }
      }
    }
  }
});

test("u početnim podacima se termini ne preklapaju i u stolici je jedan čovek", () => {
  for (let i = 0; i < 28; i++) {
    const salon = seed(salonToday(new Date(2027, 0, 4 + i)));
    assert.equal(salon.appts.filter((x) => x.st === "now").length, 1, salon.base);
    for (let day = -6; day < 14; day++) {
      const list = dayOf(salon, day);
      list.forEach((x, k) => k && assert.ok(x.t >= list[k - 1].t + lengthOf(salon, list[k - 1]), `${salon.base} dan ${day}`));
      if (list.length) assert.notEqual(dateOf(salon, day).getDay(), 0);
    }
  }
});

test("otkazan i propušten termin oslobađa vreme", () => {
  const slot = s.appts.find((x) => x.day === 1);
  const without = { ...s, appts: s.appts.filter((x) => x.id !== slot.id) };
  const missed = { ...s, appts: s.appts.map((x) => (x.id === slot.id ? { ...x, st: "miss" } : x)) };
  assert.ok(!freeSlots(s, 1, 30).includes(slot.t));
  assert.ok(freeSlots(without, 1, 30).includes(slot.t));
  assert.ok(freeSlots(missed, 1, 30).includes(slot.t));
});

test("mušterija danas može tek od 12:35, a frizer upisuje i ranije", () => {
  const first = firstFree(s, 45);
  assert.equal(first.day, 0);
  assert.ok(first.t >= 755);
});

test("zbir usluga i oblik reči uz broj", () => {
  const sum = sumOf(s.svc, ["fade", "brada"]);
  assert.deepEqual([sum.dur, sum.min, sum.max, sum.what], [65, 1200, 1400, "Fade + brada"]);
  assert.equal(plural(21, "termin", "termina", "termina"), "termin");
  assert.equal(plural(12, "slobodan", "slobodna", "slobodnih"), "slobodnih");
  assert.equal(plural(3, "slobodan", "slobodna", "slobodnih"), "slobodna");
});
