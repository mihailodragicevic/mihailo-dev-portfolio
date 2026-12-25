/** Svi tekstovi sajta. Sajt je samo na engleskom. */
export const t = {
  meta: {
    title: "Mihailo Dragićević | Web Design, Websites and Apps",
    description:
      "I design and build websites, web apps and mobile apps. Based in Bogatić, Serbia, working directly with clients, in person or remotely.",
    ogAlt: "Mihailo Dragićević, web designer and developer",
  },
  role: "web designer and developer",
  skip: "Skip to content",
  nav: { label: "Main navigation", projects: "Projects", services: "Services", about: "About", contact: "Contact", menu: "Menu" },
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
    screens: {
      menu: "Customer app: the menu with best sellers and points",
      status: "Customer app: the order is sent and will be ready in about 10 minutes",
      fresh: "Staff panel: a new order with a large Accept button",
      prep: "Staff panel: an order being prepared and the Ready button",
      points: "Customer app: points toward a free item",
    },
    steps: [
      { title: "The customer orders", text: "A meal, sides of their choice and one tap, no phone call." },
      { title: "The staff accept", text: "Big buttons, because the kitchen works fast." },
      { title: "The customer follows", text: "They see at once that the order arrived and when it will be ready." },
      { title: "The customer collects points", text: "Every order picked up is a point, and 20 points get a free item." },
    ],
    sample: "Real screens from the test version of the app. The app itself is in Serbian.",
  },
  services: {
    title: "What I do for you",
    items: [
      { name: "Web design", text: "Look, structure and motion. You see it and try it before the build starts." },
      { name: "Websites", text: "Fast on every device and ready for Google. The sites I have delivered score over 90 on Google PageSpeed." },
      { name: "Web apps", text: "Ordering, bookings, staff panels and statistics, with accounts and a database." },
      { name: "Mobile apps", text: "An app on your customer’s phone, connected to the system you work in." },
    ],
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

export type Dictionary = typeof t;
