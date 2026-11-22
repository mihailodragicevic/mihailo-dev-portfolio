"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import {
  gsap,
  ScrollTrigger,
  titleReveal,
  scrollTextReveal,
  revealUp,
  prefersReducedMotion,
} from "@/lib/animations";

const STATS = [
  { value: 1, suffix: "+", key: "experience" },
  { value: 2, suffix: "+", key: "projects" },
  { value: 95, suffix: "+", key: "lighthouse" },
] as const;

export default function About() {
  const t = useTranslations("about");
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Overlap reveal: pin the previous section (Hero) while this whole
      // section slides up from the bottom of the viewport and covers it.
      // Reverses automatically when scrolling back up.
      const prevSection =
        rootRef.current!.previousElementSibling as HTMLElement | null;
      if (prevSection) {
        ScrollTrigger.create({
          trigger: rootRef.current!,
          start: "top bottom", // About's top enters from the viewport bottom
          end: "top top", // About's top reaches the viewport top (fully covers)
          pin: prevSection,
          pinSpacing: false,
          anticipatePin: 1,
        });
      }

      revealUp("[data-about-label]", rootRef.current!);
      if (titleRef.current) titleReveal(titleRef.current);
      if (textRef.current) scrollTextReveal(textRef.current);

      // Horizontal line grows to full width under the heading
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.2,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Counters: count up from 0 when entering the viewport
      gsap.utils.toArray<HTMLElement>("[data-counter]").forEach((el) => {
        gsap.from(el, {
          textContent: 0,
          duration: 2,
          ease: "power2.out",
          snap: { textContent: 1 },
          scrollTrigger: { trigger: el, start: "top 80%" },
        });
      });

      revealUp("[data-about-stat]", rootRef.current!, { stagger: 0.15 });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={rootRef}
      className="relative z-10 overflow-hidden bg-base py-28 shadow-[0_-40px_60px_-20px_rgba(0,0,0,0.7)] md:py-40"
    >
      <span className="section-number -top-6 left-4 md:left-10" aria-hidden="true">
        01
      </span>

      <span
        aria-hidden="true"
        className="aura aura-violet aura-drift right-[-8rem] top-[12%] h-[34rem] w-[34rem] opacity-50"
      />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[1.2fr_1fr] md:gap-20">
        <div>
          <p data-about-label className="section-label mb-6">
            {t("label")}
          </p>
          <h2
            ref={titleRef}
            className="mb-4 font-display text-display-md leading-tight text-fg"
          >
            {t("title")}
          </h2>
          <span
            ref={lineRef}
            aria-hidden="true"
            className="mb-8 block h-px w-full origin-left bg-accent/40 will-change-transform"
          />
          <p
            ref={textRef}
            className="text-lg leading-relaxed text-muted md:text-xl"
          >
            {t("text")}
          </p>
        </div>

        {/* Right column: counter stats */}
        <div className="flex flex-col justify-center">
          <div className="relative space-y-10 border-l border-line pl-10">
            <div
              aria-hidden="true"
              className="absolute -left-px top-0 h-16 w-px bg-accent"
            />
            {STATS.map(({ value, suffix, key }) => (
              <div key={key} data-about-stat>
                <p className="font-display text-5xl text-fg md:text-6xl">
                  <span data-counter>{value}</span>
                  <span className="text-accent">{suffix}</span>
                </p>
                <p className="mt-2 text-sm uppercase tracking-widest text-muted">
                  {t(`stats.${key}`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
