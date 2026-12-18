import type { NextConfig } from "next";

// Sajt se gradi kao čist HTML u folder `out`. Kontakt formu i početno
// prepoznavanje jezika rade Cloudflare Functions iz foldera `functions`.
const config: NextConfig = {
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
};

export default config;
