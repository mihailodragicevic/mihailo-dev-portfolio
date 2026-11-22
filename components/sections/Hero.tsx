"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import {
  gsap,
  prefersReducedMotion,
  LOADER_DONE_EVENT,
} from "@/lib/animations";

export default function Hero() {
  const t = useTranslations("hero");
  const rootRef = useRef<HTMLElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

  const fullName = `${t("firstName")} ${t("lastName")}`;
  // One half of the seamless loop: name repeated enough to fill any viewport.
  const half = Array.from({ length: 4 }, (_, i) => i);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let played = false;
    let fallbackId = 0;
    let onLoaderDone: (() => void) | null = null;

    const ctx = gsap.context(() => {
      // NOTE: we intentionally do NOT pre-hide the content with gsap.set().
      // The entrance uses gsap.from(), which only hides the elements for the
      // duration of the tween. If play() never runs (a dropped loader signal,
      // a hydration race on mobile, etc.) the hero stays fully visible instead
      // of being stuck invisible until a manual refresh.
      const play = () => {
        if (played) return;
        played = true;
        window.clearTimeout(fallbackId);
        gsap.from("[data-hero-fade]", {
          opacity: 0,
          y: 24,
          duration: 1,
          ease: "power3.out",
          stagger: 0.18,
        });
      };
      onLoaderDone = play;

      // Always register the listener first so the loader signal can't be
      // missed, regardless of hydration / effect ordering on mobile.
      window.addEventListener(LOADER_DONE_EVENT, play, { once: true });

      // Loader already finished (client nav, prerender or bfcache restore)?
      // Reveal right away.
      if (!document.body.classList.contains("is-loading")) play();

      // Safety net: never let the hero stay hidden if the loader signal is
      // dropped for any reason — this is what made mobile first-loads show
      // only the background until a manual refresh.
      fallbackId = window.setTimeout(play, 3500);

      if (arrowRef.current) {
        gsap.to(arrowRef.current, {
          y: 8,
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, rootRef);

    return () => {
      if (onLoaderDone) {
        window.removeEventListener(LOADER_DONE_EVENT, onLoaderDone);
      }
      window.clearTimeout(fallbackId);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-screen flex-col overflow-hidden bg-base"
    >
      {/* Layer 0: background portrait */}
      <div aria-hidden="true" className="absolute inset-0">
        <img
          src="/images/mihailo-hero.webp"
          alt=""
          className="absolute -top-[7%] left-1/2 h-[170%] w-auto max-w-none -translate-x-1/2 select-none grayscale"
          draggable={false}
        />
        {/* Darkening so the white type stays legible over any photo */}
        <div className="absolute inset-0 bg-gradient-to-b from-base/75 via-base/35 to-base/85" />
        <div className="absolute inset-0 bg-base/30" />
      </div>

      {/* Layer 0.5: ambient colour auras — adds depth to the flat black */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <span className="aura aura-blue aura-drift left-[-12%] top-[4%] h-[48rem] w-[48rem] opacity-70" />
        <span className="aura aura-violet aura-drift bottom-[-14%] right-[-14%] h-[42rem] w-[42rem] opacity-60" />
      </div>

      {/* Layer 1: noise + vignette */}
      <div
        aria-hidden="true"
        className="bg-noise pointer-events-none absolute inset-0 opacity-[0.05]"
      />
      <div
        aria-hidden="true"
        className="vignette pointer-events-none absolute inset-0"
      />

      {/* Hidden but real heading for SEO / screen readers */}
      <h1 className="sr-only">
        {fullName} — {t("greeting")}
      </h1>

      {/* Layer 2: looping name across the middle */}
      <div className="relative z-10 flex flex-1 items-center">
        <div
          data-hero-fade
          aria-hidden="true"
          className="w-full overflow-hidden"
        >
          <div className="hero-marquee font-sans font-bold uppercase leading-none tracking-tight text-fg [font-size:clamp(3.5rem,16vw,15rem)]">
            {[0, 1].map((set) => (
              <span key={set} className="flex shrink-0 items-center">
                {half.map((i) => (
                  <span key={i} className="flex items-center">
                    <span>{fullName}</span>
                    <span className="mx-[0.18em] text-accent">&middot;</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Layer 3: bottom meta — location left, role right */}
      <div className="relative z-10 flex items-end justify-between gap-6 px-6 pb-10 md:px-10">
        <p
          data-hero-fade
          className="max-w-[10rem] text-[0.65rem] uppercase leading-relaxed tracking-widest2 text-muted sm:max-w-none"
        >
          {t("location")}
        </p>

        <div data-hero-fade className="text-right">
          <p className="text-gradient font-display text-xl leading-tight md:text-3xl">
            {t("greeting")}
          </p>
          <p className="mt-1 text-xs uppercase tracking-widest2 text-accent">
            {t("subtitle")}
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        data-hero-fade
        aria-label={t("scroll")}
        className="absolute bottom-10 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors duration-300 hover:text-accent md:flex"
      >
        <span className="text-[0.6rem] uppercase tracking-widest2">
          {t("scroll")}
        </span>
        <span ref={arrowRef} className="text-accent" aria-hidden="true">
          ↓
        </span>
      </a>
    </section>
  );
}
