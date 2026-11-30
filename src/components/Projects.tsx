import React, { useRef, useState } from "react";
import { personalInfo } from "../data/portfolio";
import { liveProjects as projects } from "../data/liveProjects";
import { Code2, ArrowUpRight } from "lucide-react";
import { SectionHeader } from "./motion/SectionHeader";
import { Reveal } from "./motion/Reveal";
import { Magnetic } from "./motion/Magnetic";
import { useTransitionNavigate } from "./motion/PageTransition";
import { gsap } from "../lib/gsap";
import { isCoarsePointer, useMotion } from "../lib/motion";

export const Projects: React.FC = () => {
  const go = useTransitionNavigate();
  const motion = useMotion();
  const list = useRef<HTMLUListElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const hovered = hover !== null ? projects[hover] : null;

  const move = (e: React.PointerEvent) => {
    if (!motion || isCoarsePointer() || !list.current || !preview.current) return;
    const r = list.current.getBoundingClientRect();
    gsap.to(preview.current, { x: e.clientX - r.left + 28, y: e.clientY - r.top - 40, duration: 0.45, ease: "power3.out", overwrite: "auto" });
  };

  return (
    <section id="projects" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          index="02"
          label="Projects"
          title="Featured Projects"
          subtitle="Scalable systems and data-driven solutions built with modern technologies"
        />

        {/* Numbered rows */}
        <ul ref={list} onPointerMove={move} onPointerLeave={() => setHover(null)} className="relative border-t border-white/10">
          {projects.map((project, i) => {
            const status = project.demo ? "Live" : "Source";
            return (
              <li key={project.id} className="border-b border-white/10">
                <a
                  href={`/projects/${project.id}`}
                  data-cursor="View"
                  onPointerEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                    e.preventDefault();
                    const title = e.currentTarget.querySelector<HTMLElement>("[data-project-title]");
                    go(`/projects/${project.id}`, { origin: { x: e.clientX, y: e.clientY }, titleEl: title });
                  }}
                  className="group grid grid-cols-[auto_1fr_auto] md:grid-cols-[5rem_1fr_16rem_auto] items-center gap-x-4 md:gap-x-8 gap-y-2 py-8 md:py-10"
                >
                  <span className="font-mono text-xs tracking-[0.2em] text-gray-500 group-hover:text-accent transition-colors">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="min-w-0 transition-transform duration-500 ease-out group-hover:translate-x-3">
                    <span className="flex flex-wrap items-center gap-3">
                      <span data-project-title className="font-serif text-4xl md:text-6xl text-white capitalize leading-none">
                        {project.title}
                      </span>
                      {project.featured && (
                        <span className="px-2 py-1 border border-accent/40 text-accent rounded-full font-mono text-[10px] uppercase tracking-[0.15em]">
                          Featured
                        </span>
                      )}
                    </span>
                    {project.description && <span className="block mt-3 text-sm text-gray-400 max-w-xl">{project.description}</span>}
                  </span>

                  <span className="hidden md:flex flex-wrap gap-2 justify-end">
                    {project.techStack.slice(0, 3).map((t) => (
                      <span key={t} className="px-2 py-1 text-gray-400 rounded-full text-xs border border-white/10">
                        {t}
                      </span>
                    ))}
                  </span>

                  <span className="flex items-center gap-3 justify-self-end">
                    <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">{status}</span>
                    <ArrowUpRight className="w-7 h-7 text-gray-500 transition-all duration-300 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </a>
              </li>
            );
          })}

          {/* Cursor-following preview (desktop, motion on) */}
          {motion && !isCoarsePointer() && (
            <div
              ref={preview}
              aria-hidden="true"
              className={`pointer-events-none absolute top-0 left-0 z-20 w-72 rounded-2xl border border-white/15 bg-black/80 backdrop-blur p-4 transition-opacity duration-300 ${
                hovered ? "opacity-100" : "opacity-0"
              }`}
            >
              {hovered && (
                <>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent mb-3">{hovered.metrics.length ? "Key Metrics" : "Tech Stack"}</p>
                  {hovered.metrics.length ? (
                    <div className="grid grid-cols-2 gap-2">
                      {hovered.metrics.slice(0, 4).map((m) => (
                        <div key={m.label} className="rounded-lg border border-white/10 p-2">
                          <p className="text-[10px] text-gray-500">{m.label}</p>
                          <p className="font-serif text-xl text-white">{m.value}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {hovered.techStack.slice(0, 6).map((t) => (
                        <span key={t} className="px-2 py-1 text-gray-300 rounded-full text-xs border border-white/10">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </ul>

        {/* View All Projects CTA */}
        <Reveal className="text-center mt-20">
          <p className="text-gray-400 mb-4">Want to see more projects?</p>
          <Magnetic className="inline-block">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-black rounded-full font-semibold hover:bg-white transition-colors"
            >
              <Code2 className="w-5 h-5" />
              Explore GitHub Profile
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
};
