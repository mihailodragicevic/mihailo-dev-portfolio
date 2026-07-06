export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mihailodev.vercel.app";

export const CONTACT_EMAIL = "contact@mihailodev.com";

export const SOCIAL_LINKS = [
  {
    key: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/mihailo-dragicevic-85bbb93b7/",
  },
  {
    key: "upwork",
    label: "Upwork",
    url: "https://www.upwork.com/freelancers/~015541acdcc7756945",
  },
  {
    key: "github",
    label: "GitHub",
    url: "https://github.com/mihailodragicevic",
  },
  {
    key: "facebook",
    label: "Facebook",
    url: "https://www.facebook.com/mihailo.dragicevic.2025/",
  },
] as const;

export type SocialKey = (typeof SOCIAL_LINKS)[number]["key"];

export const WHATSAPP_PHONE_DISPLAY = "+381 65 415 26 80";
export const WHATSAPP_URL = "https://wa.me/381654152680";

export const PROJECTS = [
  {
    key: "apartman",
    url: "https://apartmandragicevic.com/",
    image: "/images/apartman-dragicevic.png",
    tags: ["Next.js", "TypeScript", "SEO", "Performance"],
    year: "2025",
  },
  {
    key: "borovic",
    url: "https://svecana-sala-borovic.vercel.app/",
    image: "/images/sala-borovic.png",
    tags: ["React", "CSS3", "Responsive", "Google Maps"],
    year: "2025",
  },
] as const;

export type TimelineEntry = {
  key: string;
  year: string;
  current?: boolean;
};

export const TIMELINE: readonly TimelineEntry[] = [
  { key: "firstSteps", year: "2023" },
  { key: "faculty", year: "2024" },
  { key: "firstClients", year: "2025" },
  { key: "today", year: "2026", current: true },
];

export const TESTIMONIALS = [
  { key: "apartman", rating: 5 },
  { key: "borovic", rating: 5 },
] as const;

export const SKILLS = [
  {
    key: "frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
  },
  {
    key: "backend",
    items: ["Prisma", "Resend"],
  },
  {
    key: "tooling",
    items: ["Git", "GitHub", "Vercel", "VS Code"],
  },
  {
    key: "performance",
    items: ["Lighthouse Optimization", "Core Web Vitals", "SEO"],
  },
] as const;
