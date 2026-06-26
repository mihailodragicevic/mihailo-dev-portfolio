"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { gsap, prefersReducedMotion } from "@/lib/animations";

export default function Footer() {
  const t = useTranslations("footer");
  const footerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const year = new Date().getFullYear();

  // Parallax reveal: inner content moves slower than the scroll while
  // the footer enters the viewport.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerRef.current,
        { y: 80 },
        {
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.6,
          },
        }
      );
    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="overflow-hidden border-t border-line bg-base"
    >
      <div
        ref={innerRef}
        className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-12 text-sm text-muted will-change-transform md:flex-row"
      >
        <p>
          © {year} Mihailo<span className="text-accent">Dev</span> -{" "}
          {t("rights")}
        </p>
        <a
          href="#top"
          className="transition-colors duration-300 hover:text-accent"
        >
          {t("backToTop")} ↑
        </a>
      </div>
    </footer>
  );
}
