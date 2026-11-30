import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { useMotion } from "../../lib/motion";

interface Props {
  text: string; // "\n" separates lines
  as?: "h1" | "h2" | "h3";
  className?: string;
  trigger?: "scroll" | "load";
  delay?: number;
  accent?: boolean; // italic + accent colour on the last word
}

/** Heading split into masked words that slide up. The text itself is never altered. */
export const SplitHeading: React.FC<Props> = ({ text, as = "h2", className = "", trigger = "scroll", delay = 0, accent = true }) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const motion = useMotion();
  const lines = text.split("\n").map((l) => l.split(" "));
  const Tag = as as React.ElementType;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!motion || !el) return;
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll("[data-word]"), {
        yPercent: 115,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.07,
        delay,
        scrollTrigger: trigger === "scroll" ? { trigger: el, start: "top 88%", once: true } : undefined,
      });
    }, el);
    return () => ctx.revert();
  }, [motion, text, trigger, delay]);

  return (
    <Tag ref={ref} aria-label={text.replace(/\n/g, " ")} className={className}>
      {lines.map((words, li) => (
        <span key={li} className="block" aria-hidden="true">
          {words.map((w, wi) => {
            const isAccent = accent && li === lines.length - 1 && wi === words.length - 1;
            return (
              <span key={wi} className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] pr-[0.08em] mr-[0.18em]">
                <span data-word className={`inline-block ${isAccent ? "italic text-accent" : ""}`}>
                  {w}
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
};
