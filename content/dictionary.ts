import type { Locale } from "./site";

const sr = {
  htmlLang: "sr-Latn",
  ogLocale: "sr_RS",
  meta: {
    title: "Mihailo Dragićević | Web dizajn, sajtovi i aplikacije",
    description:
      "Dizajniram i razvijam sajtove, web aplikacije i mobilne aplikacije. Radim iz Bogatića, direktno sa klijentima, uživo ili na daljinu.",
    ogAlt: "Mihailo Dragićević, web dizajner i developer",
  },
  role: "web dizajner i developer",
  skip: "Preskoči na sadržaj",
  nav: { label: "Glavna navigacija", projects: "Projekti", services: "Usluge", ai: "AI", about: "O meni", contact: "Kontakt", menu: "Meni", lang: "Jezik" },
  hero: {
    lead: "Dizajniram i razvijam sajtove, web aplikacije i mobilne aplikacije.",
    cta: "Pogledajte projekte",
    write: "Pišite mi",
    side: "Radim iz Bogatića, direktno sa klijentima, uživo ili na daljinu. Trenutno primam nove projekte.",
    photo: "Mihailo Dragićević, portret u crnoj košulji",
  },
  openSite: "Otvorite sajt",
  newTab: "otvara se u novoj kartici",
  gril: {
    customer: "Aplikacija za kupce: porudžbina i njen status",
    staff: "Panel za radnike: nova porudžbina i veliko dugme",
    owner: "Pregled za vlasnika: dnevni promet i prodaja po jelu",
    steps: [
      { title: "Kupac poruči", text: "Jelo, prilozi i jedan dodir, bez poziva." },
      { title: "Radnik prihvati", text: "Velika dugmad, jer se u kuhinji radi brzo i masnim rukama." },
      { title: "Kupac prati", text: "Vidi da se sprema i dobija obaveštenje kad je gotovo." },
      { title: "Vlasnik vidi promet", text: "Porudžbine, prihod i prodaja po jelu, sa svog telefona." },
    ],
    sample: "Ekrani pokazuju kako će sistem raditi, a brojke na njima su primer.",
  },
  services: {
    title: "Šta radim za vas",
    items: [
      { name: "Web dizajn", text: "Izgled, struktura i pokret. Sve vidite i probate pre nego što krene izrada." },
      { name: "Web sajtovi", text: "Brzi na svakom uređaju i spremni za Google. Sajtovi koje predam imaju 95+ na Lighthouse testu." },
      { name: "Web aplikacije", text: "Poručivanje, rezervacije, paneli za zaposlene i statistika, sa nalozima i bazom." },
      { name: "Mobilne aplikacije", text: "Aplikacija na telefonu vašeg kupca, povezana sa sistemom u kom vi radite." },
    ],
  },
  ai: {
    title: "AI koristim za",
    words: ["kod", "dizajn", "tekst", "analizu", "prevod", "testove"],
    lead: "Dobro poznajem AI alate i znam koji je pravi za koji posao. Zato do prve verzije stižem brzo, a vreme ulažem u detalje, dogovor sa vama i proveru.",
    search: "Sajtove pripremam i za AI pretragu, da vas asistenti pronađu i preporuče kad neko pita za ono što nudite.",
    briefLabel: "Zahtev za panel u grilu",
    brief: "„Radnik prihvata porudžbinu jednim dodirom. Dugme mora da bude ogromno, ruke su masne od posla.”",
    phasesLabel: "Faze izrade",
    phases: ["Zahtev", "Skica", "Gotov ekran"],
  },
  about: {
    title: "O meni",
    bio: "Radim samostalno i direktno sa klijentima. Ista osoba sluša vašu ideju, crta dizajn, pravi sajt i javlja se na telefon kad nešto zatreba. Uz posao sam na trećoj godini računarstva i informatike.",
    road: [
      { year: "2023", title: "Prvi koraci", text: "Sam počinjem da učim web razvoj." },
      { year: "2024", title: "Fakultet", text: "Upisujem Fakultet za računarstvo i informatiku." },
      { year: "2025", title: "Prvi klijenti", text: "Apartman Dragićević i Svečana sala Borović dobijaju sajtove." },
      { year: "2026", title: "Prva aplikacija", text: "Razvijam sajt i aplikaciju za Gril Aleksandar." },
    ],
  },
  contact: {
    title: ["Sledeća boja", "je vaša"],
    pick: "Povucite i izaberite boju svog projekta. Trenutno je",
    name: "Ime",
    email: "Email",
    message: "Šta vam treba?",
    send: "Pošaljite poruku",
    sending: "Šaljem…",
    promise: "Odgovaram u roku od 24 sata.",
    sent: "Hvala! Javljam se u roku od 24 sata.",
    errors: {
      name: "Upišite ime.",
      email: "Proverite email adresu.",
      message: "Napišite bar jednu rečenicu.",
      limit: "Poslali ste više poruka zaredom. Probajte za deset minuta.",
      send: "Poruka nije poslata. Pišite mi na contact@mihailodev.com ili na WhatsApp.",
    },
  },
  footer: { top: "Nazad na vrh" },
  colors: ["roze", "koralna", "narandžasta", "zlatna", "limeta", "zelena", "mint", "tirkizna", "plava", "lavanda", "ljubičasta", "roze"],
};

export type Dictionary = typeof sr;

const en: Dictionary = {
  htmlLang: "en",
  ogLocale: "en_US",
  meta: {
    title: "Mihailo Dragićević | Web Design, Websites and Apps",
    description:
      "I design and build websites, web apps and mobile apps. Based in Bogatić, Serbia, working directly with clients, in person or remotely.",
    ogAlt: "Mihailo Dragićević, web designer and developer",
  },
  role: "web designer and developer",
  skip: "Skip to content",
  nav: { label: "Main navigation", projects: "Projects", services: "Services", ai: "AI", about: "About", contact: "Contact", menu: "Menu", lang: "Language" },
  hero: {
    lead: "I design and build websites, web apps and mobile apps.",
    cta: "See the projects",
    write: "Write to me",
    side: "Based in Bogatić, Serbia. I work directly with clients, in person or remotely, and I am taking on new projects.",
    photo: "Mihailo Dragićević, portrait in a black shirt",
  },
  openSite: "Open the site",
  newTab: "opens in a new tab",
  gril: {
    customer: "Customer app: the order and its status",
    staff: "Staff panel: a new order and a large button",
    owner: "Owner overview: daily revenue and sales per dish",
    steps: [
      { title: "The customer orders", text: "A meal, sides and one tap, no phone call." },
      { title: "The staff accept", text: "Big buttons, because kitchen hands are greasy and in a hurry." },
      { title: "The customer follows", text: "They see it being made and get a notification when it is done." },
      { title: "The owner sees the day", text: "Orders, revenue and sales per dish, on their own phone." },
    ],
    sample: "The screens show how the system will work, and the figures on them are sample data.",
  },
  services: {
    title: "What I do for you",
    items: [
      { name: "Web design", text: "Look, structure and motion. You see it and try it before the build starts." },
      { name: "Websites", text: "Fast on every device and ready for Google. The sites I deliver score 95+ on Lighthouse." },
      { name: "Web apps", text: "Ordering, bookings, staff panels and statistics, with accounts and a database." },
      { name: "Mobile apps", text: "An app on your customer’s phone, connected to the system you work in." },
    ],
  },
  ai: {
    title: "I use AI for",
    words: ["code", "design", "copy", "research", "translation", "testing"],
    lead: "I know AI tools well and know which one suits which job. That gets me to a first version fast, so the time goes into details, talking with you and checking the work.",
    search: "I also prepare websites for AI search, so assistants can find and recommend you when someone asks for what you offer.",
    briefLabel: "The brief for the grill panel",
    brief: "“Staff accept an order with one tap. The button has to be huge, their hands are greasy from work.”",
    phasesLabel: "Stages",
    phases: ["Brief", "Wireframe", "Finished screen"],
  },
  about: {
    title: "About me",
    bio: "I work independently and directly with clients. The same person hears your idea, draws the design, builds the site and picks up the phone when you need something. Alongside work, I am in my third year of computing and informatics.",
    road: [
      { year: "2023", title: "First steps", text: "I start teaching myself web development." },
      { year: "2024", title: "University", text: "I enroll at the Faculty of Computing and Informatics." },
      { year: "2025", title: "First clients", text: "Apartman Dragićević and Svečana sala Borović get their websites." },
      { year: "2026", title: "First app", text: "I am building the website and app for Gril Aleksandar." },
    ],
  },
  contact: {
    title: ["The next color", "is yours"],
    pick: "Drag to pick the color of your project. Right now it is",
    name: "Name",
    email: "Email",
    message: "What do you need?",
    send: "Send message",
    sending: "Sending…",
    promise: "I reply within 24 hours.",
    sent: "Thank you! I will reply within 24 hours.",
    errors: {
      name: "Enter your name.",
      email: "Check the email address.",
      message: "Write at least one sentence.",
      limit: "You have sent several messages in a row. Try again in ten minutes.",
      send: "The message was not sent. Write to contact@mihailodev.com or on WhatsApp.",
    },
  },
  footer: { top: "Back to top" },
  colors: ["pink", "coral", "orange", "gold", "lime", "green", "mint", "turquoise", "blue", "lavender", "purple", "pink"],
};

export const dictionaries: Record<Locale, Dictionary> = { sr, en };
