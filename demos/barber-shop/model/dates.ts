/** Datumi i padeži na srpskom, i vreme kao broj minuta od ponoći. */
export const DAN = ["Nedelja", "Ponedeljak", "Utorak", "Sreda", "Četvrtak", "Petak", "Subota"];
export const KR = ["Ned", "Pon", "Uto", "Sre", "Čet", "Pet", "Sub"];
/** U koji dan: „u sredu”. */
export const PAD = ["nedelju", "ponedeljak", "utorak", "sredu", "četvrtak", "petak", "subotu"];
export const MES = ["januar", "februar", "mart", "april", "maj", "jun", "jul", "avgust", "septembar", "oktobar", "novembar", "decembar"];
/** Kog meseca: „5. januara”. */
export const MESG = ["januara", "februara", "marta", "aprila", "maja", "juna", "jula", "avgusta", "septembra", "oktobra", "novembra", "decembra"];

export const hm = (t: number) => `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
export const mins = (value: string) => {
  const [h, m] = value.split(":").map(Number);
  return h * 60 + (m || 0);
};

export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const fromIso = (value: string) => {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

export const longDate = (d: Date) => `${DAN[d.getDay()]}, ${d.getDate()}. ${MES[d.getMonth()]}`;
export const shortDate = (d: Date) => `${d.getDate()}.${d.getMonth() + 1}.`;
export const cap = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** 1 termin, 2 termina, 5 termina: bira oblik reči uz broj. */
export const plural = (n: number, one: string, few: string, many: string) => {
  const last = n % 10;
  const two = n % 100;
  if (last === 1 && two !== 11) return one;
  return last > 1 && last < 5 && (two < 12 || two > 14) ? few : many;
};

export const range = (a: number, b: number) => (a === b ? String(a) : `${a}–${b}`);
export const big = (n: number) => (n >= 10000 ? String(n).replace(/\B(?=(\d{3})+$)/g, ".") : String(n));
