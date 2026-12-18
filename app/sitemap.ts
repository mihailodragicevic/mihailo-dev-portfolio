import type { MetadataRoute } from "next";
import { locales, site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { sr: `${site.url}/sr`, en: `${site.url}/en`, "x-default": site.url };
  return locales.map((locale) => ({
    url: `${site.url}/${locale}`,
    lastModified: new Date(),
    images: [`${site.url}/img/mihailo-1231.webp`],
    alternates: { languages },
  }));
}
