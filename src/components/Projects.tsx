import React from "react";
import { personalInfo } from "../data/portfolio";
import { liveProjects as projects } from "../data/liveProjects";
import { Github, ExternalLink, Code2 } from "lucide-react";

export const Projects: React.FC = () => {
  const hasDetails = (p: (typeof projects)[number]) => Boolean(p.problem || p.solution);
  const detailed = projects.filter(hasDetails);
  const compact = projects.filter((p) => !hasDetails(p));
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Scalable systems and data-driven solutions built with modern technologies
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {detailed.map((project) => (
            <div
              key={project.id}
              className="group bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20"
            >
              {/* Project Header */}
              <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-b border-slate-700 p-6 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-400 mt-1">{project.description}</p>
                  </div>
                  {project.featured && (
                    <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded text-xs font-semibold whitespace-nowrap">
                      Featured
                    </span>
                  )}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-5">
                {/* Problem & Solution */}
                {(project.problem || project.solution) && (
                <div className="space-y-4 border-b border-slate-700 pb-4">
                  {project.problem && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-300 mb-2">Problem</h4>
                    <p className="text-sm text-gray-400">{project.problem}</p>
                  </div>
                  )}
                  {project.solution && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-300 mb-2">Solution</h4>
                    <p className="text-sm text-gray-400">{project.solution}</p>
                  </div>
                  )}
                </div>
                )}

                {/* Metrics */}
                {project.metrics.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-300 mb-3">Key Metrics</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {project.metrics.map((metric, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-900/50 p-3 rounded-lg border border-slate-700"
                      >
                        <p className="text-xs text-gray-500">{metric.label}</p>
                        <p className="text-lg font-bold text-blue-400">{metric.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
                )}

                {/* Impact */}
                {project.impact.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">Impact</h4>
                  <ul className="space-y-1">
                    {project.impact.map((item, idx) => (
                      <li key={idx} className="text-sm text-gray-400 flex gap-2">
                        <span className="text-blue-400">✓</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                )}

                {/* Tech Stack */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-slate-900/50 text-gray-300 rounded text-xs border border-slate-600 hover:border-blue-400/50 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="border-t border-slate-700 pt-4 flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-900/80 text-gray-300 rounded-lg hover:bg-slate-800 hover:text-white transition-all border border-slate-700 hover:border-gray-500"
                    >
                      <Github className="w-4 h-4" />
                      <span className="text-sm">Code</span>
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600/20 text-blue-300 rounded-lg hover:bg-blue-600/30 transition-all border border-blue-500/30 hover:border-blue-400"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="text-sm">Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Compact cards: pinned repos without a written case study */}
        {compact.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 items-start">
            {compact.map((project) => (
              <div
                key={project.id}
                className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 space-y-3 hover:border-blue-500/50 transition-all"
              >
                <h3 className="text-lg font-bold text-white capitalize">{project.title}</h3>
                <p className="text-sm text-gray-400">
                  {project.description || "More details on GitHub."}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-slate-900/50 text-gray-300 rounded text-xs border border-slate-600">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 pt-1">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-900/80 text-gray-300 rounded-lg hover:text-white border border-slate-700 hover:border-gray-500 transition-all">
                      <Github className="w-4 h-4" /><span className="text-sm">Code</span>
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600/20 text-blue-300 rounded-lg hover:bg-blue-600/30 border border-blue-500/30 transition-all">
                      <ExternalLink className="w-4 h-4" /><span className="text-sm">Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* View All Projects CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-400 mb-4">Want to see more projects?</p>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all"
          >
            <Code2 className="w-5 h-5" />
            Explore GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
};
