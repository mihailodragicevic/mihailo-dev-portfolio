"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { gsap, titleReveal, prefersReducedMotion } from "@/lib/animations";
import { PROJECTS } from "@/lib/data";

function ProjectCard({
  project,
  className = "",
}: {
  project: (typeof PROJECTS)[number];
  className?: string;
}) {
  const t = useTranslations("projects");
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D tilt: ±12° toward the cursor, elastic settle on leave
  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const card = cardRef.current!;

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, {
        rotateX: -y * 12,
        rotateY: x * 12,
        transformPerspective: 800,
        duration: 0.4,
        ease: "power2.out",
      });
    };
    const onLeave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: "elastic.out(1, 0.5)",
      });
    };

    card.addEventListener("mousemove", onMove, { passive: true });
    card.addEventListener("mouseleave", onLeave);
    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      data-project-card
      className={`project-card card-premium group relative rounded-xl will-change-transform ${className}`}
    >
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t(`items.${project.key}.name`)}
          className="block hover:!transform-none"
        >
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={project.image}
              alt={t(`items.${project.key}.alt`)}
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.08]"
            />
            {/* Overlay slides up from the bottom on hover */}
            <div className="absolute inset-x-0 bottom-0 translate-y-full bg-base/90 p-6 backdrop-blur-sm transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
              <p className="text-sm leading-relaxed text-fg/90">
                {t(`items.${project.key}.description`)}
              </p>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-accent">
                {t("visit")} <span aria-hidden="true">→</span>
              </span>
            </div>
          </div>

          <div className="flex items-start justify-between gap-4 p-6">
            <div>
              <h3 className="font-display text-2xl text-fg">
                {t(`items.${project.key}.name`)}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-line px-3 py-1 text-xs text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
            <span className="font-display text-sm italic text-muted">
              {project.year}
            </span>
          </div>
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const t = useTranslations("projects");
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Pinned horizontal scroll through the track — runs on every screen
    // size whenever the user hasn't asked to reduce motion.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const track = trackRef.current;
      const pin = pinRef.current;
      if (!track || !pin) return;

      // Entrance reveals are created BEFORE the pin and fire exactly
      // once — reversible reveals around a pinned trigger can recompute
      // after the pin spacer is inserted and snap back to opacity 0,
      // which blacked out the whole pinned section.
      if (titleRef.current) {
        titleReveal(titleRef.current, pin, {
          start: "top 85%",
          once: true,
        });
      }
      gsap.from(pin.querySelectorAll("[data-project-card]"), {
        y: 80,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: pin,
          start: "top 80%",
          once: true,
        },
      });

      const dist = () => Math.max(track.scrollWidth - window.innerWidth, 0);

      gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => "+=" + dist(),
          scrub: 1,
          pin: true,
          // Reparent the pinned element to <body> while pinned so the
          // pin survives even if some ancestor gains a transform.
          pinReparent: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={rootRef}
      className="relative border-t border-line"
    >
      {/* ── Pinned horizontal scroll (all screen sizes when motion is OK) ── */}
      <div ref={pinRef} className="hidden motion-safe:block">
        <div className="flex h-screen items-center overflow-hidden">
          <div
            ref={trackRef}
            className="projects-track flex items-center gap-[10vw] pl-[8vw] pr-[12vw] will-change-transform sm:gap-[8vw] lg:gap-[6vw] lg:pr-[10vw]"
          >
            <div className="relative w-[78vw] shrink-0 sm:w-[55vw] lg:w-[26vw]">
              <span className="section-number -top-24 left-0" aria-hidden="true">
                03
              </span>
              <p className="section-label mb-6">{t("label")}</p>
              <h2
                ref={titleRef}
                className="font-display text-display-lg leading-tight text-fg"
              >
                {t("title")}
              </h2>
            </div>

            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.key}
                project={project}
                className="w-[82vw] shrink-0 sm:w-[60vw] lg:w-[46vw]"
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Reduced-motion fallback: simple vertical layout ── */}
      <div className="relative hidden px-6 py-28 motion-reduce:block">
        <span className="section-number -top-2 left-4" aria-hidden="true">
          03
        </span>
        <div className="mx-auto max-w-2xl">
          <p className="section-label mb-6">{t("label")}</p>
          <h2 className="mb-14 font-display text-display-lg leading-tight text-fg">
            {t("title")}
          </h2>
          <div className="space-y-12">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.key} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
