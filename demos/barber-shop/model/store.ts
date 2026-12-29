"use client";

import { useSyncExternalStore } from "react";
import { type Salon, salonToday, seed, VERSION } from "./salon.ts";

/**
 * Podaci demo salona stoje samo u pregledaču posetioca. Druga kartica istog
 * pregledača vidi promenu odmah, pa termin zakazan na sajtu stiže u panel.
 */
const KEY = "mihailodev-barber-shop";
const listeners = new Set<() => void>();
let current: Salon | null = null;

function load(): Salon {
  const base = salonToday();
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as Salon | null;
    if (saved?.v === VERSION && saved.base === base) return saved;
  } catch {
    // Privatni prozor bez skladišta: demo radi dok je kartica otvorena.
  }
  return seed(base);
}

function save(next: Salon) {
  current = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Vidi load().
  }
  listeners.forEach((listener) => listener());
}

const snapshot = () => (current ??= load());

function subscribe(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY && event.key !== null) return;
    current = load();
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export const updateSalon = (change: Partial<Salon> | ((s: Salon) => Partial<Salon>)) => {
  const s = snapshot();
  save({ ...s, ...(typeof change === "function" ? change(s) : change) });
};
export const resetSalon = () => save(seed(salonToday()));

/** Dok se strana učitava vraća null, jer datumi zavise od posetiočevog sata. */
export const useSalon = () => useSyncExternalStore<Salon | null>(subscribe, snapshot, () => null);
