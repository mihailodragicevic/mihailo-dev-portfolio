import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { dictionaries } from "@/content/dictionary";
import { isLocale, locales, site } from "@/content/site";
import "../globals.css";

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const viewport: Viewport = { themeColor: "#E3E5E6", width: "device-width", initialScale: 1 };

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];
  const image = { url: `/og/${locale}.jpg`, width: 1200, height: 630, alt: t.meta.ogAlt };
  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    authors: [{ name: site.person, url: site.url }],
    creator: site.person,
    alternates: {
      canonical: `/${locale}`,
      languages: { sr: "/sr", en: "/en", "x-default": "/" },
    },
    openGraph: {
      type: "profile",
      url: `/${locale}`,
      siteName: site.brand,
      title: t.meta.title,
      description: t.meta.description,
      locale: t.ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => dictionaries[l].ogLocale),
      images: [image],
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description, images: [image] },
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon-48.png", sizes: "48x48", type: "image/png" }],
      apple: "/apple-touch-icon.png",
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    formatDetection: { telephone: false },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={dictionaries[locale].htmlLang}>
      <head>
        <link rel="preload" href="/fonts/mona-sans.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
