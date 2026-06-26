"use client";

import { useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";
import { prefersReducedMotion } from "@/lib/animations";

/**
 * Hero particle field — slim tsParticles bundle, loaded client-side only
 * (this component is dynamically imported with ssr: false).
 */
export default function ParticlesBackground() {
  const options = useMemo<ISourceOptions>(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 60,
      detectRetina: true,
      particles: {
        number: { value: 80, density: { enable: true } },
        color: { value: "#4F8EF7" },
        opacity: { value: { min: 0.15, max: 0.35 } },
        size: { value: { min: 1, max: 3 } },
        move: {
          enable: true,
          speed: 0.3,
          direction: "none",
          random: true,
          straight: false,
          outModes: { default: "out" },
        },
        links: {
          enable: true,
          distance: 120,
          color: "#4F8EF7",
          opacity: 0.08,
          width: 0.8,
        },
      },
      interactivity: {
        events: { resize: { enable: true } },
      },
    }),
    []
  );

  if (prefersReducedMotion()) return null;

  return (
    <ParticlesProvider init={loadSlim}>
      <Particles
        id="hero-particles"
        options={options}
        className="pointer-events-none absolute inset-0 [&>canvas]:!h-full [&>canvas]:!w-full"
      />
    </ParticlesProvider>
  );
}
