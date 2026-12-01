import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { useMotion } from "../../lib/motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** animate the wrapper itself instead of its direct children */
  self?: boolean;
  stagger?: number;
  y?: number;
  delay?: number;
}

/** Fade/translate-in with stagger when the element scrolls into view. */
export const Reveal: React.FC<RevealProps> = ({ children, className, self, stagger = 0.12, y = 40, delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const motion = useMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!motion || !el) return;
    const ctx = gsap.context(() => {
      const targets = self ? el : Array.from(el.children);
      if (Array.isArray(targets) && !targets.length) return;
      gsap.fromTo(targets, { y, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        stagger,
        delay,
        scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" },
      });
    }, el);
    return () => ctx.revert();
  }, [motion, self, stagger, y, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
