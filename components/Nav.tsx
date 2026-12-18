"use client";

import { useEffect, useState } from "react";
import { site, type Locale } from "@/content/site";
import type { Dictionary } from "@/content/dictionary";

export function Nav({ locale, t }: { locale: Locale; t: Dictionary["nav"] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    ["projekti", t.projects],
    ["usluge", t.services],
    ["ai", t.ai],
    ["o-meni", t.about],
    ["kontakt", t.contact],
  ];

  return (
    <header className="nav" data-menu={open ? "1" : "0"}>
      <a className="nav-logo" href="#top">{site.brand}</a>
      <nav id="meni" className="nav-links" aria-label={t.label}>
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <div className="lang" role="group" aria-label={t.lang}>
        <a href="/sr" hrefLang="sr" lang="sr-Latn" aria-current={locale === "sr" ? "page" : undefined}>SR<span className="sro"> Srpski</span></a>
        <a href="/en" hrefLang="en" lang="en" aria-current={locale === "en" ? "page" : undefined}>EN<span className="sro"> English</span></a>
      </div>
      <button type="button" className="menu-btn" aria-expanded={open} aria-controls="meni" aria-label={t.menu} onClick={() => setOpen(!open)}>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d={open ? "M4 4l14 14M18 4 4 18" : "M2 7h18M2 15h18"} />
        </svg>
      </button>
    </header>
  );
}
