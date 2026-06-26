import type { ReactNode } from "react";

// Root layout only delegates — the real <html> lives in app/[locale]/layout.tsx
// so the lang attribute matches the active locale.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
