import React, { useLayoutEffect, useRef, useState } from "react";
import { Code2, Plus } from "lucide-react";
import { skills } from "../data/portfolio";
import { gsap, ScrollTrigger } from "../lib/gsap";
import { useMotion } from "../lib/motion";
import { scrollToTarget } from "../lib/scroll";

const groups: { title: string; icon: React.ReactNode; items: string[] }[] = [
  { title: "Languages", icon: <Code2 className="w-5 h-5" />, items: skills.languages },
  { title: "Backend & APIs", icon: <span>⚙️</span>, items: skills.backend },
  { title: "Frontend", icon: <span>🎨</span>, items: skills.frontend },
  { title: "Database", icon: <span>🗄️</span>, items: skills.database },
  { title: "Tools", icon: <span>🛠️</span>, items: skills.tools },
  { title: "Core Concepts", icon: <span>💡</span>, items: skills.core },
];

/**
 * Left: sticky (pinned) step list whose active step follows the scroll position.
 * Right: accordion, one item open at a time with a smooth height animation.
 */
export const Disciplines: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  const bodies = useRef<(HTMLDivElement | null)[]>([]);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [open, setOpen] = useState(0);
  const [active, setActive] = useState(0);
  const motion = useMotion();

  // smooth height animation, others collapse
  useLayoutEffect(() => {
    bodies.current.forEach((el, i) => {
      if (!el) return;
      gsap.to(el, {
        height: i === open ? "auto" : 0,
        duration: motion ? 0.55 : 0,
        ease: "power3.inOut",
        onComplete: () => ScrollTrigger.refresh(),
      });
    });
  }, [open, motion]);

  // active step follows the scroll
  useLayoutEffect(() => {
    if (!motion || !root.current) return;
    const ctx = gsap.context(() => {
      itemsRef.current.forEach((el, i) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
    }, root);
    return () => ctx.revert();
  }, [motion]);

  const select = (i: number) => {
    setOpen(i);
    setActive(i);
  };

  return (
    <div ref={root} className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] gap-10 lg:gap-20 mb-24">
      {/* Pinned step list */}
      <div className="hidden lg:block">
        <ol className="sticky top-32 space-y-1" aria-label="Skill categories">
          {groups.map((g, i) => (
            <li key={g.title}>
              <button
                type="button"
                onClick={() => {
                  select(i);
                  const el = itemsRef.current[i];
                  if (el) scrollToTarget(el, -140);
                }}
                aria-current={active === i ? "step" : undefined}
                className={`w-full flex items-baseline gap-4 py-3 text-left border-b border-white/10 transition-colors ${
                  active === i ? "text-white" : "text-gray-600 hover:text-gray-300"
                }`}
              >
                <span className={`font-mono text-xs tracking-[0.2em] ${active === i ? "text-accent" : ""}`}>0{i + 1}</span>
                <span className="font-serif text-3xl">{g.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* Accordion */}
      <div>
        {groups.map((g, i) => (
          <div key={g.title} ref={(el) => (itemsRef.current[i] = el)} className="border-b border-white/10">
            <button
              type="button"
              id={`disc-h-${i}`}
              aria-expanded={open === i}
              aria-controls={`disc-b-${i}`}
              onClick={() => select(i)}
              className="w-full flex items-center justify-between gap-4 py-6 text-left group"
            >
              <span className="flex items-center gap-4">
                <span className="font-mono text-xs text-accent tracking-[0.2em] lg:hidden">0{i + 1}</span>
                <span className="text-accent">{g.icon}</span>
                <span className="font-serif text-2xl md:text-3xl text-white">{g.title}</span>
              </span>
              <Plus className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${open === i ? "rotate-45 text-accent" : ""}`} />
            </button>
            <div
              id={`disc-b-${i}`}
              role="region"
              aria-labelledby={`disc-h-${i}`}
              aria-hidden={open !== i}
              ref={(el) => (bodies.current[i] = el)}
              style={{ height: i === 0 ? "auto" : 0, overflow: "hidden" }}
            >
              <ul className="pb-6 pl-0 sm:pl-12 grid sm:grid-cols-2 gap-x-6 gap-y-2">
                {g.items.map((item) => (
                  <li key={item} className="text-gray-300 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
