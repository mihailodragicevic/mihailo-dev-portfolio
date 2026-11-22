"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import {
  gsap,
  titleReveal,
  revealUp,
  prefersReducedMotion,
} from "@/lib/animations";
import { TIMELINE } from "@/lib/data";

export default function Timeline() {
  const t = useTranslations("timeline");
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      revealUp("[data-timeline-label]", rootRef.current!);
      if (titleRef.current) titleReveal(titleRef.current);

      // Vertical spine draws itself as the section scrolls into view
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current!,
              start: "top 65%",
              end: "bottom 75%",
              scrub: 0.6,
            },
          }
        );
      }

      // Each milestone slides in from the spine
      revealUp("[data-timeline-item]", rootRef.current!, {
        x: 36,
        y: 0,
        stagger: 0.18,
        scrollTrigger: {
          trigger: rootRef.current!,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="timeline"
      ref={rootRef}
      className="relative overflow-hidden border-t border-line py-28 md:py-40"
    >
      <span
        className="section-number -top-6 left-4 md:left-10"
        aria-hidden="true"
      >
        02
      </span>

      <span
        aria-hidden="true"
        className="aura aura-blue aura-drift left-[-10rem] top-[18%] h-[32rem] w-[32rem] opacity-40"
      />

      <div className="relative mx-auto max-w-4xl px-6">
        <p data-timeline-label className="section-label mb-6">
          {t("label")}
        </p>
        <h2
          ref={titleRef}
          className="mb-16 font-display text-display-lg leading-tight text-fg"
        >
          {t("title")}
        </h2>

        <ol className="relative ml-1 space-y-12 md:space-y-16">
          {/* The spine */}
          <span
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-0 top-1 block h-[calc(100%-0.25rem)] w-px origin-top bg-gradient-to-b from-accent/80 via-accent2/50 to-accent/0 will-change-transform"
          />

          {TIMELINE.map((item) => (
            <li
              key={item.key}
              data-timeline-item
              className="relative pl-10 will-change-transform md:pl-12"
            >
              {/* Node */}
              <span
                aria-hidden="true"
                className={`absolute -left-[5px] top-1.5 h-[11px] w-[11px] rounded-full border-2 border-base ${
                  item.current
                    ? "timeline-dot-active bg-accent"
                    : "bg-accent/70"
                }`}
              />

              <p className="flex items-center gap-3 font-display text-sm italic text-accent">
                {item.year}
                {item.current && (
                  <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-[0.65rem] not-italic uppercase tracking-widest text-accent">
                    {t("now")}
                  </span>
                )}
              </p>
              <h3 className="mt-2 font-display text-2xl text-fg md:text-3xl">
                {t(`items.${item.key}.title`)}
              </h3>
              <p className="mt-3 max-w-xl leading-relaxed text-muted">
                {t(`items.${item.key}.description`)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
