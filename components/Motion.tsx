"use client";

import { useEffect } from "react";

/**
 * Pokret cele stranice: boja odeljka, razmicanje imena, dubina ekrana,
 * širenje usluga i popunjavanje rečenice o meni. Bez skripte ili uz
 * „smanji pokret” sve stoji u završnom stanju.
 */
export function Motion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".pg");
    if (!root) return;
    const all = (selector: string) => [...root.querySelectorAll<HTMLElement>(selector)];
    const one = (selector: string) => root.querySelector<HTMLElement>(selector);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const theme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

    const sections = all("[data-bg]");
    const layers = all("[data-speed]");
    const tilts = all("[data-tilt]");
    const rows = all("[data-row]");
    const bio = one("[data-bio]");
    const first = one("[data-hero-a]");
    const last = one("[data-hero-b]");
    const photo = one(".hero-img");

    let frame = 0;
    let drifting = 0;
    let scrolled = 0;
    let x = 0;
    let targetX = 0;
    let current: HTMLElement | null = null;

    const hero = () => {
      const width = root.offsetWidth;
      const spread = scrolled * width * (width <= 640 ? 0.3 : 0.16);
      if (first) first.style.transform = `translate3d(${(-spread - x * 22).toFixed(1)}px,0,0)`;
      if (last) last.style.transform = `translate3d(${(spread - x * 22).toFixed(1)}px,0,0)`;
      if (photo) photo.style.transform = `translate3d(${(x * 16).toFixed(1)}px,${(scrolled * 60).toFixed(1)}px,0)`;
    };

    const paint = () => {
      frame = 0;
      const height = window.innerHeight;
      const moving = !still.matches;

      // Prvo se sve izmeri, pa se tek onda menja, da pregledač ne računa raspored više puta.
      const top = -root.getBoundingClientRect().top;
      const section = sections.filter((el) => el.getBoundingClientRect().top <= height * 0.56).pop() ?? sections[0];
      const layerBoxes = layers.map((el) => el.parentElement!.getBoundingClientRect());
      const tiltBoxes = tilts.map((el) => el.parentElement!.getBoundingClientRect());
      const rowBoxes = rows.map((el) => el.getBoundingClientRect());
      const bioBox = bio?.getBoundingClientRect();

      if (section && section !== current) {
        current = section;
        const bg = section.dataset.bg!;
        root.style.setProperty("--bg", bg);
        root.style.setProperty("--fg", section.dataset.fg!);
        const hue = root.style.getPropertyValue("--hue") || "165";
        theme?.setAttribute("content", bg.replace("var(--hue)", hue));
      }

      const progress = moving ? Math.min(Math.max(top / 700, 0), 1.2) : 0;
      if (progress !== scrolled) {
        scrolled = progress;
        hero();
      }

      // Na telefonu je pomak manji, da ekrani ne pređu preko teksta.
      const depth = root.offsetWidth <= 640 ? height * 0.2 : height;
      layers.forEach((el, i) => {
        const box = layerBoxes[i];
        if (box.bottom < -height || box.top > height * 2) return;
        const offset = Math.max(-1, Math.min(1, (box.top + box.height / 2 - height / 2) / height));
        el.style.transform = moving ? `translate3d(0,${(-offset * Number(el.dataset.speed) * depth).toFixed(1)}px,0)` : "";
      });

      tilts.forEach((el, i) => {
        const t = Math.max(0, Math.min(1, (height - tiltBoxes[i].top) / (height * 0.85)));
        const ease = 1 - Math.pow(1 - t, 3);
        el.style.transform = moving
          ? `translateY(${((1 - ease) * 60).toFixed(1)}px) rotateX(${((1 - ease) * 34).toFixed(2)}deg) scale(${(0.82 + ease * 0.18).toFixed(4)})`
          : "";
      });

      let nearest = -1;
      let distance = Infinity;
      rowBoxes.forEach((box, i) => {
        const d = Math.abs(box.top + box.height / 2 - height / 2);
        if (d < distance) [distance, nearest] = [d, i];
      });
      rows.forEach((el, i) => el.classList.toggle("on", i === nearest));

      if (bio && bioBox) {
        const p = moving ? Math.max(0, Math.min(1, (height * 0.86 - bioBox.top) / (bioBox.height + height * 0.28))) : 1;
        bio.style.setProperty("--p", `${(p * 100).toFixed(1)}%`);
      }
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const drift = () => {
      x += (targetX - x) * 0.08;
      hero();
      drifting = Math.abs(targetX - x) > 0.002 ? requestAnimationFrame(drift) : 0;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || still.matches || window.scrollY > window.innerHeight) return;
      targetX = event.clientX / window.innerWidth - 0.5;
      if (!drifting) drifting = requestAnimationFrame(drift);
    };

    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          reveal.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    all(".wd, .up").forEach((el) => reveal.observe(el));

    paint();
    root.dataset.flow = "1";
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    window.addEventListener("pointermove", move, { passive: true });
    still.addEventListener("change", request);

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(drifting);
      reveal.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      window.removeEventListener("pointermove", move);
      still.removeEventListener("change", request);
      delete root.dataset.flow;
    };
  }, []);

  return null;
}
