import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { t } from "@/content/dictionary";
import { site } from "@/content/site";
import "./globals.css";

export const viewport: Viewport = { themeColor: "#E3E5E6", width: "device-width", initialScale: 1 };

const image = { url: "/og.jpg", width: 1200, height: 630, alt: t.meta.ogAlt };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: t.meta.title,
  description: t.meta.description,
  authors: [{ name: site.person, url: site.url }],
  creator: site.person,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.brand,
    title: t.meta.title,
    description: t.meta.description,
    locale: "en_US",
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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/mona-sans.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
