import React from "react";
import { SectionHeader } from "./motion/SectionHeader";
import { Reveal } from "./motion/Reveal";
import { personalInfo, education } from "../data/portfolio";
import { useSolvedCount } from "../lib/codolio";

export const About: React.FC = () => {
  const solved = useSolvedCount();
  return (
    <section id="about" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <SectionHeader
          index="01"
          label="About"
          title="About Me"
          subtitle="A software engineer passionate about building scalable systems, solving complex problems, and creating measurable impact through technology."
        />

        {/* Content Grid */}
        <Reveal className="grid md:grid-cols-2 gap-12 items-stretch mb-16">
          {/* Left - Story */}
          <div className="space-y-6">
            <h3 className="text-2xl leading-none font-bold text-white">Engineering Excellence</h3>
            <p className="text-gray-300 leading-relaxed">
              I'm a software engineer specializing in full-stack development with a deep focus on backend architecture and performance optimization. With experience in building systems handling thousands of concurrent users, I bring a strong foundation in system design, database optimization, and scalable architectures.
            </p>
            <p className="text-gray-300 leading-relaxed">
              My approach combines technical depth with practical problem-solving. Whether it's architecting APIs, optimizing databases, or designing microservices, I focus on building solutions that are not just functional, but performant and maintainable.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Beyond coding, I'm committed to continuous learning—having solved {solved}+ DSA problems, published research on microservices, and contributed to innovative projects that earned patent recognition.
            </p>

            {/* Key Points */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              {[
                { label: "Backend Expertise", value: "Strong" },
                { label: "Performance Focus", value: "35% +" },
                { label: "System Design", value: "Proficient" },
                { label: "Problem Solving", value: `${solved}+` },
              ].map((item, idx) => (
                <div key={idx} className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                  <p className="text-gray-400 text-sm">{item.label}</p>
                  <p className="text-white font-semibold">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Education & Details */}
          <div className="flex flex-col gap-6">
            {/* Education Box */}
            <div className="flex-1 flex flex-col justify-center bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 p-10 rounded-xl">
              <h4 className="text-xl font-bold text-white mb-4">Education</h4>
              <div className="space-y-2">
                <p className="text-gray-300 font-semibold">{education.degree}</p>
                <p className="text-gray-400">{education.institution}</p>
                <div className="pt-4 flex gap-4">
                  <div>
                    <p className="text-gray-500 text-sm">CGPA</p>
                    <p className="text-xl font-bold text-blue-400">{education.cgpa}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Graduation</p>
                    <p className="text-xl font-bold text-purple-400">{education.graduationYear}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
                <p className="text-gray-500 text-sm mb-2">Location</p>
                <p className="text-white font-semibold">{personalInfo.location}</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
                <p className="text-gray-500 text-sm mb-2">Email</p>
                <p className="text-blue-400 font-semibold text-sm break-all">{personalInfo.email}</p>
              </div>
            </div>

            {/* Quick Tags */}
            <div className="space-y-3">
              <p className="text-gray-400 text-sm font-semibold">Quick Facts</p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Full-Stack Developer",
                  "Backend Specialist",
                  "DSA Enthusiast",
                  "System Designer",
                  "Patent Holder",
                  "Problem Solver",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-blue-500/10 text-blue-300 rounded-full text-sm border border-blue-500/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
