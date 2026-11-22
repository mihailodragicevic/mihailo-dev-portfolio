"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "./LanguageSwitcher";

const LINKS = [
  { key: "about", href: "#about" },
  { key: "projects", href: "#projects" },
  { key: "skills", href: "#skills" },
  { key: "contact", href: "#contact" },
] as const;

export default function Navbar() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  // Glassmorphism after 80px of scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll progress line along the navbar's bottom edge: scales from
  // 0 (page top) to full width (page bottom), driven directly by scroll.
  useEffect(() => {
    const el = progressRef.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      el.style.transform = `scaleX(${p})`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Highlight the nav link of the section currently in view
  useEffect(() => {
    const sections = LINKS.map(({ key }) =>
      document.getElementById(key)
    ).filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-[400ms] ease-out ${
        scrolled || open
          ? "border-b border-white/[0.06] bg-base/70 backdrop-blur-[20px]"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:h-20">
        <a
          href="#top"
          className="font-display text-lg italic tracking-wide text-fg"
          aria-label="MihailoDev"
        >
          Mihailo<span className="text-gradient">Dev</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-8">
            {LINKS.map(({ key, href }) => (
              <li key={key}>
                <a
                  href={href}
                  className={`nav-link text-sm transition-colors duration-300 hover:text-fg ${
                    active === key ? "is-active text-fg" : "text-muted"
                  }`}
                >
                  {t(key)}
                </a>
              </li>
            ))}
          </ul>
          <span className="h-4 w-px bg-line" aria-hidden="true" />
          <LanguageSwitcher />
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-5 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? t("menuClose") : t("menuOpen")}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5"
          >
            <span
              className={`h-px w-6 bg-fg transition-transform duration-300 ${
                open ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-6 bg-fg transition-transform duration-300 ${
                open ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Scroll progress line along the bottom edge */}
      <span
        ref={progressRef}
        aria-hidden="true"
        className="absolute bottom-0 left-0 block h-[2px] w-full origin-left scale-x-0 bg-accent will-change-transform"
      />

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-[max-height] duration-500 ease-out md:hidden ${
          open ? "max-h-72" : "max-h-0"
        }`}
      >
        <ul className="space-y-1 px-6 pb-6 pt-2">
          {LINKS.map(({ key, href }) => (
            <li key={key}>
              <a
                href={href}
                onClick={() => setOpen(false)}
                className="block py-2 font-display text-2xl italic text-fg"
              >
                {t(key)}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
