// Motion is always on.
if (typeof window !== "undefined") document.documentElement.dataset.motion = "on";

export const useMotion = () => true;

export const isCoarsePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
export const isMobile = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches;
