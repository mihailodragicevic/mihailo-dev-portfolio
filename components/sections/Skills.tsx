"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import {
  gsap,
  ScrollTrigger,
  titleReveal,
  revealUp,
  prefersReducedMotion,
} from "@/lib/animations";
import { SKILLS } from "@/lib/data";
import WireSphere from "@/components/ui/WireSphere";

export default function Skills() {
  const t = useTranslations("skills");
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Overlap reveal: pin the previous section while this whole section
      // slides up from the bottom of the viewport and covers it. Reverses
      // automatically when scrolling back up.
      const prevSection =
        rootRef.current!.previousElementSibling as HTMLElement | null;
      if (prevSection) {
        ScrollTrigger.create({
          trigger: rootRef.current!,
          start: "top bottom",
          end: "top top",
          pin: prevSection,
          pinSpacing: false,
          anticipatePin: 1,
        });
      }

      revealUp("[data-skills-label]", rootRef.current!);
      if (titleRef.current) titleReveal(titleRef.current);

      gsap.utils.toArray<HTMLElement>("[data-skill-group]").forEach((group) => {
        const tags = group.querySelectorAll("[data-skill-tag]");

        gsap.from(tags, {
          y: 30,
          opacity: 0,
          scale: 0.8,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: group,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });

        // Every third tag gently floats forever (different tempos, 3–6s)
        tags.forEach((tag, i) => {
          if (i % 3 !== 0) return;
          gsap.to(tag, {
            y: -6,
            duration: 3 + Math.random() * 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: Math.random(),
          });
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={rootRef}
      className="relative z-10 overflow-hidden border-t border-line bg-base py-28 shadow-[0_-40px_60px_-20px_rgba(0,0,0,0.7)] md:py-40"
    >
      <span className="section-number -top-2 left-4 md:left-10" aria-hidden="true">
        05
      </span>

      {/* Subtle orbiting sphere behind the content */}
      <WireSphere
        points={140}
        className="absolute left-[-10rem] top-1/2 hidden h-[28rem] w-[28rem] -translate-y-1/2 opacity-30 lg:block"
      />

      <span
        aria-hidden="true"
        className="aura aura-violet aura-drift right-[-10rem] top-[-4rem] hidden h-[34rem] w-[34rem] opacity-50 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <p data-skills-label className="section-label mb-6">
          {t("label")}
        </p>
        <h2
          ref={titleRef}
          className="mb-16 font-display text-display-lg leading-tight text-fg"
        >
          {t("title")}
        </h2>

        <div className="space-y-12">
          {SKILLS.map(({ key, items }) => (
            <div
              key={key}
              data-skill-group
              className="grid gap-6 md:grid-cols-[14rem_1fr] md:gap-10"
            >
              <h3 className="font-display text-xl italic text-muted">
                {t(`categories.${key}`)}
              </h3>
              <ul className="flex flex-wrap gap-3">
                {items.map((skill) => (
                  <li key={skill} data-skill-tag className="will-change-transform">
                    <span
                      data-cursor-hover
                      className="block rounded-full border border-line bg-surface px-5 py-2.5 text-sm text-fg transition-all duration-200 hover:-translate-y-[3px] hover:border-accent hover:text-accent"
                    >
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
