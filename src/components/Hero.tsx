import React from "react";
import { personalInfo } from "../data/portfolio";
import { Github, Linkedin, Mail, ArrowRight, Download } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            {/* Headline */}
            <div className="space-y-4">
              <div className="inline-block">
                <span className="px-4 py-2 bg-blue-500/10 text-blue-400 rounded-full text-sm font-semibold border border-blue-500/30">
                  ✨ Software Engineer & Full stack developer
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                Build Scalable Systems<br/>
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  That Matter
                </span>
              </h1>
              <p className="text-lg text-gray-400 leading-relaxed max-w-lg">
                Specialized in architecting high-performance backends, optimizing databases, and creating data-driven solutions. 2 shipped projects. Patent holder. 150+ DSA problems.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#projects"
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                View My Work
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border-2 border-green-500/50 text-white rounded-lg font-semibold hover:bg-green-500/10 hover:border-green-400 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download Resume
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-6 pt-6">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors hover:scale-110 transform"
                title="GitHub"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors hover:scale-110 transform"
                title="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href={personalInfo.codolio}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-purple-400 transition-colors hover:scale-110 transform text-sm font-bold"
                title="Codolio Profile"
              >
                CD
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-gray-400 hover:text-red-400 transition-colors hover:scale-110 transform"
                title="Email"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-800">
              <div className="space-y-1">
                <p className="text-2xl font-bold text-blue-400">15+</p>
                <p className="text-sm text-gray-400">APIs Built</p>
              </div>
              <div className="space-y-0">
                <p className="text-2xl font-bold text-purple-400">2</p>
                <p className="text-sm text-gray-400">Live Projects</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-pink-400">150+</p>
                <p className="text-sm text-gray-400">DSA Problems</p>
              </div>
            </div>
          </div>

          {/* Right Side - Professional Photo */}
          <div className="hidden md:flex items-center justify-center">
            <div className="relative w-full max-w-sm">
              {/* Background gradient blur */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/30 to-purple-600/30 rounded-3xl blur-3xl -z-10 scale-110"></div>
              
              {/* Profile Image Container */}
              <div className="relative">
                <div className="relative w-full aspect-square rounded-3xl overflow-hidden border-2 border-blue-500/30 hover:border-blue-400/60 transition-all duration-300 shadow-2xl hover:shadow-blue-500/50 group">
                  <img
                    src={personalInfo.photo}
                    alt="Harsh Kumar - Software Engineer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      // Fallback to a gradient if image not found
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
                
                {/* Accent circle */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-2xl opacity-30 -z-10"></div>
                <div className="absolute -top-4 -left-4 w-32 h-32 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full blur-3xl opacity-20 -z-10"></div>
              </div>

              {/* Badge */}
              <div className="text-center mt-6">
                {/* <p className="text-sm text-gray-400">Open to opportunities</p> */}
                {/* <p className="text-xs text-green-400 font-semibold flex items-center justify-center gap-1 mt-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  Available for fulltime
                </p> */}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
};
