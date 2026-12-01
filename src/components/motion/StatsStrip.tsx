import React, { useLayoutEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "../../lib/gsap";
import { useMotion } from "../../lib/motion";
import { personalInfo } from "../../data/portfolio";
import { useSolvedCount } from "../../lib/codolio";

export const StatsStrip: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  const motion = useMotion();
  const solved = useSolvedCount();
  const stats = [
    { value: 5, suffix: "", label: "APIs Built" },
    { value: 2, suffix: "", label: "Live Projects" },
    { value: solved, suffix: "+", label: "DSA Problems" },
  ];

  useLayoutEffect(() => {
    const el = root.current;
    if (!motion || !el) return;
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>("[data-count]").forEach((node) => {
        const end = Number(node.dataset.count);
        const suffix = node.dataset.suffix ?? "";
        const o = { v: 0 };
        node.textContent = `0${suffix}`;
        gsap.to(o, {
          v: end,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: () => (node.textContent = `${Math.round(o.v)}${suffix}`),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
    }, el);
    return () => ctx.revert();
  }, [motion, solved]);

  return (
    <section aria-label="Highlights" className="bg-slate-950 border-y border-white/10">
      <div ref={root} className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
        {stats.map((s) => (
          <div key={s.label} className="px-6 sm:px-8 py-10">
            <p data-count={s.value} data-suffix={s.suffix} className="font-serif text-5xl md:text-6xl text-white">
              {s.value}
              {s.suffix}
            </p>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-gray-400">{s.label}</p>
          </div>
        ))}
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group px-6 sm:px-8 py-10 flex flex-col justify-between hover:bg-white/[0.03] transition-colors col-span-2 md:col-span-1 border-t border-white/10 md:border-t-0"
        >
          <ArrowUpRight className="w-8 h-8 text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-gray-300">GitHub</p>
        </a>
      </div>
    </section>
  );
};
