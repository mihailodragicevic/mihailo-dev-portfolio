type Shot = { name: string; widths: number[]; width: number; height: number; alt: string };

/**
 * Novi projekat se dodaje ovde. Slike idu u public/img kao
 * `ime-širina.avif` i `ime-širina.webp`.
 *
 * layout: "split"  = tekst levo, ekrani desno (kao Apartman)
 *         "wide"   = jedan veliki ekran, tekst ispod (kao Sala)
 *         "gril"   = poseban prikaz toka porudžbine, pa sajt ispod njega
 *         "app"    = aplikacija: dva telefona i veliki ekran, uz probu uživo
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
  layout: "split" | "wide" | "gril" | "app";
  kind: string;
  /** "concept" je projekat sa izmišljenim klijentom i uvek tako piše. */
  status: "live" | "building" | "concept";
  url?: string;
  lead: string;
  note?: string;
  quote?: { text: string; by: string; role: string };
  desktop?: Shot;
  second?: Shot;
  phone?: Shot;
  /** Dodatni linkovi, na primer test verzija aplikacije. */
  links?: { label: string; url: string }[];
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
    kind: "Accommodation website, live",
    status: "live",
    url: "https://apartmandragicevic.com/",
    lead: "A website for our family apartment in the center of Bogatić. Guests see the rooms, prices and answers to common questions, then book directly with the owner.",
    note: "Guests pick their nights, see the price at once, and the dates are held for 12 hours. The site is in Serbian and English and built to be found on Google.",
    quote: {
      text: "“Mihailo built a website for our apartment that looks professional and loads lightning-fast. Our direct bookings have noticeably increased.”",
      by: "Mirjana Dragićević",
      role: "owner",
    },
    desktop: {
      name: "apartman-naslovna", widths: [720, 1373], width: 1373, height: 860,
      alt: "Home page of the Apartman Dragićević website",
    },
    second: {
      name: "apartman-rezervacija", widths: [480, 800, 1373], width: 1373, height: 840,
      alt: "Booking on the Apartman Dragićević website: picking nights in the calendar and the total price",
    },
    phone: {
      name: "apartman-telefon", widths: [300, 600], width: 600, height: 1230,
      alt: "Apartman Dragićević website on a phone: picking the bathroom light color",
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
    kind: "Event hall website, live",
    status: "live",
    url: "https://salaborovic.rs/",
    lead: "A website for weddings and celebrations of up to 450 guests. The gallery is sorted by occasion, so couples quickly find what they came for.",
    quote: {
      text: "“He understood exactly what we needed and delivered a modern website that brings us new inquiries for hall bookings. Everything was done on schedule and without a single issue.”",
      by: "Miloš Borović",
      role: "owner",
    },
    desktop: {
      name: "sala-desk", widths: [720, 1380, 2760], width: 1380, height: 868,
      alt: "Home page of the Svečana sala Borović website",
    },
    phone: {
      name: "sala-phone", widths: [300, 484, 968], width: 484, height: 992,
      alt: "Svečana sala Borović website on a phone",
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
    kind: "Website and ordering app, test version",
    status: "building",
    lead: "At rush hour the phone at the grill never stops ringing. So I am building a system where customers order on their own and the kitchen sees it at once.",
    note: "The app and the website are both online as a test version",
    // Test adrese. Kad se kupi domen, ovde se menja samo url.
    url: "https://grill-aleksandar-sajt.mihailodragicevic99.workers.dev/",
    links: [
      { label: "Try the app", url: "https://grill-aleksandar.mihailodragicevic99.workers.dev/" },
      { label: "Staff panel", url: "https://grill-aleksandar.mihailodragicevic99.workers.dev/radnik" },
    ],
    desktop: {
      name: "gril-sajt", widths: [720, 1440, 2880], width: 1440, height: 900,
      alt: "Home page of the Gril Aleksandar website, with an example order in front of a burger",
    },
    phone: {
      name: "gril-sajt-telefon", widths: [300, 600], width: 600, height: 1298,
      alt: "Gril Aleksandar website on a phone",
    },
  },
  {
    id: "barber",
    name: "Barber shop",
    year: 2026,
    home: true,
    bg: "#DDAA4A",
    fg: "#1B1505",
    layout: "app",
    kind: "Booking app, a concept you can try",
    status: "concept",
    url: "/barber-shop",
    lead: "A booking app for a men’s barber shop. Customers pick a service and a free time without a phone call, and the barber sees it in the calendar at once.",
    note: "The salon is invented, but the app works from start to finish. Book a haircut, open the staff panel in another tab and find it there. The panel also keeps customer notes, earnings, prices and working hours.",
    links: [
      { label: "Book a haircut", url: "/barber-shop" },
      { label: "Open the staff panel", url: "/barber-shop/panel" },
    ],
    desktop: {
      name: "barber-panel", widths: [720, 1440, 2880], width: 1440, height: 900,
      alt: "Staff panel: the day in the calendar, with the new booking for 15:45 selected",
    },
    phone: {
      name: "barber-termin", widths: [300, 600], width: 600, height: 1298,
      alt: "Customer app: picking a day and a free time",
    },
    second: {
      name: "barber-potvrda", widths: [300, 600], width: 600, height: 1298,
      alt: "Customer app: the booking is confirmed for tomorrow at 15:45",
    },
  },
];

export const homeProjects = projects.filter((project) => project.home);
