import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { useMotion } from "../../lib/motion";

/**
 * Vertical timeline whose line draws itself as you scroll.
 * Children marked data-timeline-item fade in when the line reaches them.
 */
export const Timeline: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const root = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const motion = useMotion();

  useLayoutEffect(() => {
    const el = root.current;
    if (!motion || !el || !fill.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        fill.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 65%", end: "bottom 65%", scrub: 0.4 },
        }
      );
      el.querySelectorAll("[data-timeline-item]").forEach((item) => {
        gsap.from(item, {
          opacity: 0,
          y: 50,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 70%", once: true },
        });
      });
    }, el);
    return () => ctx.revert();
  }, [motion]);

  return (
    <div ref={root} className="relative">
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 hidden md:block -translate-x-1/2" aria-hidden="true">
        <div ref={fill} className="w-full h-full bg-accent origin-top" />
      </div>
      {children}
    </div>
  );
};
