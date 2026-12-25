import type { Locale } from "./site";

type Text = Record<Locale, string>;
type Shot = { name: string; widths: number[]; width: number; height: number; alt: Text };

/**
 * Novi projekat se dodaje ovde. Slike idu u public/img kao
 * `ime-širina.avif` i `ime-širina.webp`.
 *
 * layout: "split"  = tekst levo, ekrani desno (kao Apartman)
 *         "wide"   = jedan veliki ekran, tekst ispod (kao Sala)
 *         "gril"   = poseban prikaz toka porudžbine
 * home:   da li projekat ide na početnu. Drži najviše tri do četiri.
 */
export type Project = {
  id: string;
  name: string;
  /** Prelom naslova u dva reda, samo ako je potreban. */
  nameLines?: string[];
  year: number;
  home: boolean;
  bg: string;
  fg: string;
  layout: "split" | "wide" | "gril";
  kind: Text;
  status: "live" | "building";
  url?: string;
  lead: Text;
  note?: Text;
  quote?: { text: Text; by: string; role: Text };
  desktop?: Shot;
  second?: Shot;
  phone?: Shot;
  /** Dodatni linkovi, na primer test verzija aplikacije. */
  links?: { label: Text; url: string }[];
};

export const projects: Project[] = [
  {
    id: "apartman",
    name: "Apartman Dragićević",
    year: 2025,
    home: true,
    bg: "#EC8037",
    fg: "#3B2A1E",
    layout: "split",
    kind: { sr: "Sajt za smeštaj, na mreži", en: "Accommodation website, live" },
    status: "live",
    url: "https://apartmandragicevic.com/",
    lead: {
      sr: "Sajt za naš porodični apartman u centru Bogatića. Gost vidi prostor, cene i odgovore na česta pitanja, pa rezerviše direktno kod vlasnika.",
      en: "A website for our family apartment in the center of Bogatić. Guests see the rooms, prices and answers to common questions, then book directly with the owner.",
    },
    note: {
      sr: "Gost izabere noći, odmah vidi cenu, a termin mu se čuva 12 sati. Na srpskom i engleskom, pripremljeno za Google i AI asistente.",
      en: "Guests pick their nights, see the price at once, and the dates are held for 12 hours. In Serbian and English, prepared for Google and AI assistants.",
    },
    quote: {
      text: {
        sr: "„Mihailo je napravio sajt za naš apartman koji izgleda profesionalno i učitava se munjevito. Broj direktnih rezervacija nam je primetno porastao.”",
        en: "“Mihailo built a website for our apartment that looks professional and loads lightning-fast. Our direct bookings have noticeably increased.”",
      },
      by: "Mirjana Dragićević",
      role: { sr: "vlasnica", en: "owner" },
    },
    desktop: {
      name: "apartman-naslovna", widths: [720, 1373], width: 1373, height: 860,
      alt: { sr: "Početna strana sajta Apartman Dragićević", en: "Home page of the Apartman Dragićević website" },
    },
    second: {
      name: "apartman-rezervacija", widths: [480, 800, 1373], width: 1373, height: 840,
      alt: { sr: "Rezervacija na sajtu Apartman Dragićević: izbor noći u kalendaru i ukupna cena", en: "Booking on the Apartman Dragićević website: picking nights in the calendar and the total price" },
    },
    phone: {
      name: "apartman-telefon", widths: [300, 600], width: 600, height: 1230,
      alt: { sr: "Sajt Apartman Dragićević na telefonu: izbor boje svetla u kupatilu", en: "Apartman Dragićević website on a phone: picking the bathroom light colour" },
    },
  },
  {
    id: "sala",
    name: "Svečana sala Borović",
    year: 2025,
    home: true,
    bg: "#43124F",
    fg: "#FBE8FF",
    layout: "wide",
    kind: { sr: "Sajt za salu, na mreži", en: "Event hall website, live" },
    status: "live",
    url: "https://salaborovic.rs/",
    lead: {
      sr: "Sajt za svadbe i proslave do 450 gostiju. Galerija je podeljena po prilikama, pa mladenci brzo nađu ono što ih zanima.",
      en: "A website for weddings and celebrations of up to 450 guests. The gallery is sorted by occasion, so couples quickly find what they came for.",
    },
    quote: {
      text: {
        sr: "„Razumeo je tačno šta nam treba i isporučio moderan sajt koji nam donosi nove upite za rezervacije sale. Sve je odrađeno u dogovorenom roku i bez ijednog problema.”",
        en: "“He understood exactly what we needed and delivered a modern website that brings us new inquiries for hall bookings. Everything was done on schedule and without a single issue.”",
      },
      by: "Miloš Borović",
      role: { sr: "vlasnik", en: "owner" },
    },
    desktop: {
      name: "sala-desk", widths: [720, 1380], width: 1380, height: 868,
      alt: { sr: "Početna strana sajta Svečana sala Borović", en: "Home page of the Svečana sala Borović website" },
    },
    phone: {
      name: "sala-phone", widths: [300, 484], width: 484, height: 992,
      alt: { sr: "Sajt Svečana sala Borović na telefonu", en: "Svečana sala Borović website on a phone" },
    },
  },
  {
    id: "gril",
    name: "Gril Aleksandar",
    nameLines: ["Gril", "Aleksandar"],
    year: 2026,
    home: true,
    bg: "#BC1420",
    fg: "#FFF1DC",
    layout: "gril",
    kind: { sr: "Sajt i aplikacija, u izradi", en: "Website and app, in progress" },
    status: "building",
    lead: {
      sr: "U špicu telefon u grilu ne prestaje da zvoni. Zato pravim sistem u kom kupac poruči sam, a kuhinja vidi porudžbinu istog trenutka.",
      en: "At rush hour the phone at the grill never stops ringing. So I am building a system where customers order on their own and the kitchen sees it at once.",
    },
    note: {
      sr: "Aplikacija radi u test verziji, a sajt je u izradi",
      en: "The app runs as a test version, and the website is in progress",
    },
    // Test adrese. Kad se kupi domen, ovde se menja samo url.
    links: [
      { label: { sr: "Isprobajte aplikaciju", en: "Try the app" }, url: "https://grill-aleksandar.mihailodragicevic99.workers.dev/" },
      { label: { sr: "Panel za radnike", en: "Staff panel" }, url: "https://grill-aleksandar.mihailodragicevic99.workers.dev/radnik" },
    ],
  },
];

export const homeProjects = projects.filter((project) => project.home);
