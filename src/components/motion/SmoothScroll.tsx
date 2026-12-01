import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "../../lib/gsap";
import { useMotion } from "../../lib/motion";
import { setLenis } from "../../lib/scroll";

/** Lenis smooth scroll, driven by the GSAP ticker so ScrollTrigger stays in sync. */
export const SmoothScroll: React.FC = () => {
  const motion = useMotion();

  useEffect(() => {
    if (!motion) return;
    const lenis = new Lenis({ lerp: 0.2, wheelMultiplier: 1 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // layout shifts after fonts load / accordion collapse leave Reveal triggers stale (sections stay invisible)
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    const t = setTimeout(() => ScrollTrigger.refresh(), 1000);
    return () => {
      clearTimeout(t);
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, [motion]);

  return null;
};
