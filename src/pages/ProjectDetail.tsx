import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { liveProjects } from "../data/liveProjects";
import { Reveal } from "../components/motion/Reveal";
import { useTransitionNavigate } from "../components/motion/PageTransition";

export const ProjectDetail: React.FC = () => {
  const { id } = useParams();
  const go = useTransitionNavigate();
  const index = liveProjects.findIndex((p) => p.id === id);
  const project = liveProjects[index];

  React.useEffect(() => {
    document.title = project ? `${project.title} - Harsh Kumar` : "Harsh Kumar - Software Engineer | Full-Stack Developer";
    return () => {
      document.title = "Harsh Kumar - Software Engineer | Full-Stack Developer";
    };
  }, [project]);

  const back = (
    <a
      href="/#projects"
      onClick={(e) => {
        e.preventDefault();
        go("/#projects");
      }}
      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-gray-400 hover:text-accent transition-colors"
    >
      <ArrowLeft className="w-4 h-4" />
      Back to projects
    </a>
  );

  if (!project) {
    return (
      <main className="min-h-screen pt-36 px-4 sm:px-6 lg:px-8 bg-slate-950">
        <div className="max-w-5xl mx-auto space-y-6">
          {back}
          <p className="text-gray-400">Project not found.</p>
          <Link to="/" className="text-accent underline">
            Home
          </Link>
        </div>
      </main>
    );
  }

  const num = String(index + 1).padStart(2, "0");

  return (
    <main className="min-h-screen pt-36 pb-24 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <article className="max-w-5xl mx-auto">
        {back}

        <header className="mt-10 mb-14 pb-10 border-b border-white/10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-6">{num} / Project</p>
          <h1
            style={{ viewTransitionName: "project-title" } as React.CSSProperties}
            className="font-serif text-6xl md:text-8xl text-white capitalize leading-[0.98]"
          >
            {project.title}
          </h1>
          {project.description && <p className="mt-6 text-lg text-gray-400 max-w-2xl">{project.description}</p>}
        </header>

        <Reveal className="space-y-14" stagger={0.15}>
          {(project.problem || project.solution) && (
            <div className="grid md:grid-cols-2 gap-10">
              {project.problem && (
                <div>
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-gray-500 mb-3" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                    Problem
                  </h2>
                  <p className="text-gray-300 leading-relaxed">{project.problem}</p>
                </div>
              )}
              {project.solution && (
                <div>
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-gray-500 mb-3" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                    Solution
                  </h2>
                  <p className="text-gray-300 leading-relaxed">{project.solution}</p>
                </div>
              )}
            </div>
          )}

          {project.metrics.length > 0 && (
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-gray-500 mb-4" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                Key Metrics
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10 border-y border-white/10">
                {project.metrics.map((m, i) => (
                  <div key={i} className="px-5 py-6">
                    <p className="font-serif text-4xl text-white">{m.value}</p>
                    <p className="mt-1 text-xs text-gray-500">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.impact.length > 0 && (
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-gray-500 mb-4" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                Impact
              </h2>
              <ul className="space-y-2">
                {project.impact.map((item, i) => (
                  <li key={i} className="text-gray-300 flex gap-3">
                    <span className="text-accent">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-gray-500 mb-4" style={{ fontFamily: "JetBrains Mono, monospace" }}>
              Tech Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((t) => (
                <span key={t} className="px-3 py-1 text-gray-300 rounded-full text-sm border border-white/15">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white hover:border-accent hover:text-accent transition-colors"
              >
                <Github className="w-4 h-4" /> Code
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-black font-semibold hover:bg-white transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> Live Demo
              </a>
            )}
          </div>
        </Reveal>
      </article>
    </main>
  );
};
