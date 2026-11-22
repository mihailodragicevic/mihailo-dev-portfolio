"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import {
  gsap,
  titleReveal,
  revealUp,
  prefersReducedMotion,
} from "@/lib/animations";
import { TESTIMONIALS } from "@/lib/data";

function Stars({ count, label }: { count: number; label: string }) {
  return (
    <div className="flex gap-1" role="img" aria-label={label}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={`h-[18px] w-[18px] ${
            i < count ? "text-accent" : "text-line"
          }`}
        >
          <path d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.46L12 17.82 6.2 20.86l1.11-6.46-4.7-4.58 6.49-.94L12 2.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const t = useTranslations("testimonials");
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      revealUp("[data-testi-label]", rootRef.current!);
      if (titleRef.current) titleReveal(titleRef.current);

      // Scroll-scrubbed 3D fly-in: each card swoops in from its own side,
      // un-rotating and scaling up as it converges toward the centre. Tied
      // to the scroll position so it tracks the user's finger/wheel.
      const cards = gsap.utils.toArray<HTMLElement>("[data-testi-card]");
      cards.forEach((card, i) => {
        const fromLeft = i % 2 === 0;
        gsap.fromTo(
          card,
          {
            xPercent: fromLeft ? -85 : 85,
            rotateY: fromLeft ? 32 : -32,
            rotateZ: fromLeft ? -5 : 5,
            scale: 0.82,
            autoAlpha: 0,
          },
          {
            xPercent: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: 1,
            autoAlpha: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: gridRef.current!,
              start: "top 88%",
              end: "top 42%",
              scrub: 1,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="testimonials"
      ref={rootRef}
      className="relative overflow-hidden border-t border-line py-28 md:py-40"
    >
      <span
        className="section-number -top-2 right-4 md:right-10"
        aria-hidden="true"
      >
        04
      </span>

      <span
        aria-hidden="true"
        className="aura aura-blue aura-drift left-[-10%] top-[-6%] h-[40rem] w-[40rem] opacity-45"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <p data-testi-label className="section-label mb-6">
          {t("label")}
        </p>
        <h2
          ref={titleRef}
          className="mb-16 max-w-2xl font-display text-display-lg leading-tight text-fg"
        >
          {t("title")}
        </h2>

        <div
          ref={gridRef}
          className="grid gap-6 [perspective:1400px] md:grid-cols-2 md:gap-8"
        >
          {TESTIMONIALS.map((item) => (
            // Outer wrapper carries the 3D scroll animation …
            <div
              key={item.key}
              data-testi-card
              className="will-change-transform [transform-style:preserve-3d]"
            >
              {/* … inner figure keeps its own hover lift */}
              <figure className="testi-card card-premium relative flex h-full flex-col rounded-3xl border border-line bg-surface/50 p-8 backdrop-blur-sm md:p-10">
                {/* Decorative quote glyph */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-7 top-3 select-none font-display text-8xl leading-none text-accent/10"
                >
                  &rdquo;
                </span>

                <Stars
                  count={item.rating}
                  label={t("ratingLabel", { count: item.rating })}
                />

                <blockquote className="relative mt-6 flex-1 text-lg leading-relaxed text-fg/90">
                  {t(`items.${item.key}.quote`)}
                </blockquote>

                <figcaption className="mt-8 flex items-center gap-4 border-t border-line pt-6">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-display text-lg italic text-accent"
                  >
                    {t(`items.${item.key}.initials`)}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-medium text-fg">
                      {t(`items.${item.key}.author`)}
                    </span>
                    <span className="block truncate text-sm text-muted">
                      {t(`items.${item.key}.role`)}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
