export const locales = ["sr", "en"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

export const site = {
  url: "https://mihailodev.com",
  brand: "MihailoDev",
  person: "Mihailo Dragićević",
  email: "contact@mihailodev.com",
  phone: "+381 65 415 26 80",
  phoneE164: "+381654152680",
  whatsapp: "https://wa.me/381654152680",
  town: "Bogatić",
  social: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/mihailo-dragicevic-85bbb93b7/" },
    { name: "Upwork", url: "https://www.upwork.com/freelancers/~015541acdcc7756945" },
    { name: "GitHub", url: "https://github.com/mihailodragicevic" },
    { name: "Facebook", url: "https://www.facebook.com/mihailo.dragicevic.2025/" },
  ],
} as const;
