import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import "@/demos/barber-shop/barber.css";

export const viewport: Viewport = { themeColor: "#141412", width: "device-width", initialScale: 1 };

/** Demo salona. Nije za pretragu, da izmišljen salon ne iskoči pored pravog sajta. */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Barber shop, demo aplikacije za zakazivanje", template: "%s | Barber shop demo" },
  description: "Demo aplikacije za zakazivanje u berbernici: strana salona, aplikacija za mušterije i panel za frizera.",
  authors: [{ name: site.person, url: site.url }],
  icons: { icon: "/barber-shop/znak.svg", apple: "/barber-shop/znak-180.png" },
  robots: { index: false, follow: true },
  formatDetection: { telephone: false },
};

export default function BarberLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="sr-Latn">
      <head>
        <link rel="preload" href="/fonts/hepta-slab.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/figtree.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
