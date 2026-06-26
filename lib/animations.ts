"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export { gsap, ScrollTrigger, useGSAP };

export const EASE_OUT = "power3.out";
export const EASE_IN_OUT = "expo.inOut";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Splits an element's text into per-character spans.
 * Returns the array of character spans (aria-safe: original text kept
 * as aria-label, spans hidden from the accessibility tree).
 */
export function splitChars(el: HTMLElement): HTMLElement[] {
  const text = el.textContent ?? "";
  el.textContent = "";
  el.setAttribute("aria-label", text);

  const chars: HTMLElement[] = [];
  for (const ch of text) {
    const span = document.createElement("span");
    span.textContent = ch === " " ? " " : ch;
    span.style.display = "inline-block";
    span.style.willChange = "transform, opacity";
    span.setAttribute("aria-hidden", "true");
    el.appendChild(span);
    chars.push(span);
  }
  return chars;
}

/**
 * Splits an element's text into per-word spans, each inside an
 * overflow-hidden wrapper so words can slide up into view.
 */
export function splitWords(el: HTMLElement): HTMLElement[] {
  const text = el.textContent ?? "";
  el.textContent = "";
  el.setAttribute("aria-label", text);

  const words: HTMLElement[] = [];
  text.split(/\s+/).forEach((word, i, arr) => {
    const wrap = document.createElement("span");
    wrap.style.display = "inline-block";
    wrap.style.overflow = "hidden";
    wrap.style.verticalAlign = "top";
    // Italic display glyphs overhang their advance width, so widen the
    // clip box horizontally (negative margin compensates) to avoid
    // cutting off trailing strokes while still clipping vertically.
    wrap.style.padding = "0 0.15em";
    wrap.style.margin = "0 -0.15em";
    wrap.setAttribute("aria-hidden", "true");

    const inner = document.createElement("span");
    inner.textContent = word;
    inner.style.display = "inline-block";
    inner.style.willChange = "transform";
    wrap.appendChild(inner);
    el.appendChild(wrap);

    if (i < arr.length - 1) el.appendChild(document.createTextNode(" "));
    words.push(inner);
  });
  return words;
}

/**
 * Spec section-reveal: y:60 → 0, opacity fade, power3.out, stagger 0.1,
 * replays in reverse when scrolling back above the section.
 */
export function revealUp(
  targets: gsap.TweenTarget,
  trigger: Element,
  vars: gsap.TweenVars = {}
): gsap.core.Tween | null {
  if (prefersReducedMotion()) return null;

  return gsap.from(targets, {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    stagger: 0.1,
    scrollTrigger: {
      trigger,
      start: "top 85%",
      end: "top 50%",
      toggleActions: "play none none reverse",
    },
    ...vars,
  });
}

/**
 * Section titles: split into words, each slides up from y:40 with
 * stagger 0.08 inside overflow-hidden wrappers.
 */
export function titleReveal(
  el: HTMLElement,
  trigger?: Element,
  stVars: ScrollTrigger.Vars = {}
): gsap.core.Tween | null {
  if (prefersReducedMotion()) return null;

  const words = splitWords(el);
  return gsap.from(words, {
    y: 40,
    duration: 0.9,
    ease: "power3.out",
    stagger: 0.08,
    scrollTrigger: {
      trigger: trigger ?? el,
      start: "top 85%",
      toggleActions: "play none none reverse",
      ...stVars,
    },
  });
}

/**
 * Paragraph copy: soft fade from y:20, slightly delayed so it follows
 * its section title.
 */
export function paragraphReveal(
  el: HTMLElement,
  trigger?: Element
): gsap.core.Tween | null {
  if (prefersReducedMotion()) return null;

  return gsap.from(el, {
    y: 20,
    opacity: 0,
    duration: 1,
    delay: 0.25,
    ease: "power3.out",
    scrollTrigger: {
      trigger: trigger ?? el,
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
  });
}

/**
 * Scroll-scrubbed reveal: splits a paragraph into words that emerge from
 * near-darkness into the visible text colour as the section scrolls through
 * the viewport. Because it is tied to scroll position (scrub), it plays in
 * reverse — words sink back into the dark — when scrolling back up.
 */
export function scrollTextReveal(
  el: HTMLElement,
  trigger?: Element
): ScrollTrigger | null {
  if (prefersReducedMotion()) return null;

  // Split into inline word spans (no overflow wrappers — we animate colour,
  // not vertical slide, so words must wrap naturally across lines).
  const text = el.textContent ?? "";
  el.textContent = "";
  el.setAttribute("aria-label", text);

  const words: HTMLElement[] = [];
  text.split(/\s+/).forEach((word, i, arr) => {
    const span = document.createElement("span");
    span.textContent = word;
    span.style.display = "inline-block";
    span.style.willChange = "opacity";
    span.setAttribute("aria-hidden", "true");
    el.appendChild(span);
    if (i < arr.length - 1) el.appendChild(document.createTextNode(" "));
    words.push(span);
  });

  const tween = gsap.fromTo(
    words,
    { opacity: 0.12 },
    {
      opacity: 1,
      ease: "none",
      stagger: 0.5,
      scrollTrigger: {
        trigger: trigger ?? el,
        start: "top 80%",
        end: "bottom 55%",
        scrub: true,
      },
    }
  );

  return tween.scrollTrigger ?? null;
}

/** Name of the window event the Loader fires when the intro finishes. */
export const LOADER_DONE_EVENT = "mihailodev:loaded";

/** sessionStorage key — the intro loader only plays once per session. */
export const LOADER_SEEN_KEY = "mihailodev:intro-seen";
