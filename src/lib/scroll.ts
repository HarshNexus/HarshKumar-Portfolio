import type Lenis from "lenis";

let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => {
  lenis = l;
};
export const getLenis = () => lenis;

export function scrollToTarget(target: string | HTMLElement | number, offset = -88) {
  if (lenis) {
    lenis.scrollTo(target as never, { offset: typeof target === "number" ? 0 : offset, duration: 1.4 });
    return;
  }
  if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
  else {
    const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
    el?.scrollIntoView({ behavior: "smooth" });
  }
}

export const scrollToId = (id: string) => scrollToTarget(`#${id}`);
