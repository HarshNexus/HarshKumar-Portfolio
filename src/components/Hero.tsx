import React, { Suspense } from "react";
import { personalInfo } from "../data/portfolio";
import { Github, Linkedin, Mail, ArrowRight, Download } from "lucide-react";
import { SplitHeading } from "./motion/SplitHeading";
import { Magnetic } from "./motion/Magnetic";
import { useMotion } from "../lib/motion";
import { useSolvedCount } from "../lib/codolio";

const ParticleHero = React.lazy(() => import("./motion/ParticleHero"));

export const Hero: React.FC = () => {
  const motion = useMotion();
  const solved = useSolvedCount();
  const alt = "Harsh Kumar - Software Engineer";
  const photo = (
    <img
      src={personalInfo.photo}
      alt={alt}
      className="w-full h-full object-cover opacity-70"
      onError={(e) => {
        (e.target as HTMLImageElement).style.display = "none";
      }}
    />
  );

  return (
    <section id="home" className="relative min-h-screen pt-36 pb-24 px-4 sm:px-6 lg:px-8 bg-slate-950 flex items-center overflow-hidden">
      {/* Photo as a dotted particle cloud (static photo when motion is off / WebGL unavailable) */}
      <div
        className="absolute inset-y-0 right-0 w-full md:w-[58%] opacity-40 md:opacity-100"
        style={{ WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 35%)", maskImage: "linear-gradient(to right, transparent 0%, #000 35%)" }}
      >
        {motion ? (
          <Suspense fallback={photo}>
            <ParticleHero src={personalInfo.photo} alt={alt} />
          </Suspense>
        ) : (
          photo
        )}
      </div>

      {/* Corner label (the name already sits in the navbar) */}
      <p className="absolute top-[5.4rem] right-4 sm:right-6 lg:right-8 font-mono text-[11px] uppercase tracking-[0.22em] text-gray-500 hidden sm:block">
        {personalInfo.location}
      </p>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="space-y-8 max-w-3xl">
          {/* Headline */}
          <div className="space-y-6">
            <SplitHeading
              as="h2"
              trigger="load"
              accent={false}
              text={personalInfo.name}
              className="text-[clamp(1.75rem,3.6vw,3rem)] leading-none text-white"
            />
            <div className="inline-block">
              <span className="px-4 py-2 border border-white/15 text-gray-300 rounded-full font-mono text-xs uppercase tracking-[0.12em]">
                ✨ Software Engineer & Full stack developer
              </span>
            </div>
            <SplitHeading
              as="h1"
              trigger="load"
              delay={0.2}
              text={"Build Scalable Systems\nThat Matter"}
              className="text-[clamp(3.2rem,9.5vw,8.5rem)] leading-[0.95] text-white"
            />
            <p className="text-lg text-gray-400 leading-relaxed max-w-lg">
              Specialized in architecting high-performance backends, optimizing databases, and creating data-driven solutions. 2 shipped projects. Patent holder. {solved}+ DSA problems.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 pt-2">
            <Magnetic>
              <a
                href="#projects"
                className="px-8 py-4 bg-accent text-black rounded-full font-semibold hover:bg-white transition-colors duration-300 inline-flex items-center justify-center gap-2 group"
              >
                View My Work
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Magnetic>
            <a
              href={personalInfo.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white font-semibold underline underline-offset-8 decoration-white/30 hover:decoration-accent transition-colors"
            >
              <Download className="w-5 h-5" />
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 pt-4">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors hover:scale-110 transform" title="GitHub" aria-label="GitHub">
              <Github className="w-6 h-6" />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors hover:scale-110 transform" title="LinkedIn" aria-label="LinkedIn">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href={personalInfo.codolio} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors hover:scale-110 transform text-sm font-bold" title="Codolio Profile" aria-label="Codolio Profile">
              CD
            </a>
            <a href={`mailto:${personalInfo.email}`} className="text-gray-400 hover:text-accent transition-colors hover:scale-110 transform" title="Email" aria-label="Email">
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-gray-500 hover:text-white"
      >
        Scroll to discover
        <span className="block w-px h-10 bg-gradient-to-b from-accent to-transparent" aria-hidden="true" />
      </a>
    </section>
  );
};
