import { dictionaries } from "@/content/dictionary";
import { projects } from "@/content/projects";
import { site, type Locale } from "@/content/site";

/** Strukturirani podaci: ko je Mihailo, šta radi i šta je napravio. */
export function jsonLd(locale: Locale) {
  const t = dictionaries[locale];
  const page = `${site.url}/${locale}`;
  const person = `${site.url}/#mihailo`;
  const website = `${site.url}/#sajt`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": person,
        name: site.person,
        alternateName: site.brand,
        url: site.url,
        image: `${site.url}/img/mihailo-1231.webp`,
        jobTitle: t.role,
        description: t.meta.description,
        email: `mailto:${site.email}`,
        telephone: site.phoneE164,
        address: { "@type": "PostalAddress", addressLocality: site.town, postalCode: "15350", addressCountry: "RS" },
        knowsLanguage: ["sr", "en"],
        knowsAbout: [...t.services.items.map((item) => item.name), "AI", "SEO"],
        sameAs: site.social.map((profile) => profile.url),
        makesOffer: t.services.items.map((item) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: item.name,
            description: item.text,
            provider: { "@id": person },
            areaServed: [{ "@type": "Country", name: locale === "sr" ? "Srbija" : "Serbia" }, { "@type": "Place", name: locale === "sr" ? "Na daljinu" : "Remote" }],
          },
        })),
      },
      {
        "@type": "WebSite",
        "@id": website,
        url: site.url,
        name: site.brand,
        inLanguage: ["sr-Latn", "en"],
        publisher: { "@id": person },
      },
      {
        "@type": "ProfilePage",
        "@id": `${page}#strana`,
        url: page,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: t.htmlLang,
        isPartOf: { "@id": website },
        mainEntity: { "@id": person },
        hasPart: projects.filter((project) => project.status === "live").map((project) => ({
          "@type": "WebSite",
          name: project.name,
          url: project.url,
          description: project.lead[locale],
          creator: { "@id": person },
          dateCreated: String(project.year),
        })),
      },
    ],
  };
}
