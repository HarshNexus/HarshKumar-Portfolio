import { useSyncExternalStore } from "react";

const KEY = "motion";
const listeners = new Set<() => void>();

function read(): boolean {
  try {
    const v = localStorage.getItem(KEY);
    if (v === "on") return true;
    if (v === "off") return false;
  } catch {
    /* storage unavailable */
  }
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

let state = typeof window === "undefined" ? true : read();
if (typeof window !== "undefined") document.documentElement.dataset.motion = state ? "on" : "off";

export function setMotion(v: boolean) {
  state = v;
  try {
    localStorage.setItem(KEY, v ? "on" : "off");
  } catch {
    /* ignore */
  }
  document.documentElement.dataset.motion = v ? "on" : "off";
  listeners.forEach((l) => l());
}

export function useMotion(): boolean {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
    () => true
  );
}

export const isCoarsePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
export const isMobile = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches;
