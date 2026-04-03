import React from "react";
import { experience } from "../data/portfolio";
import { Briefcase, Calendar, Award } from "lucide-react";

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Professional Experience
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Building scalable systems and driving technical excellence across projects
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500/0 via-blue-500/50 to-blue-500/0 hidden md:block transform -translate-x-1/2"></div>

          {/* Experience Items */}
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <div key={exp.id} className="relative">
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 top-6 w-8 h-8 bg-slate-950 border-4 border-blue-500 rounded-full flex items-center justify-center transform -translate-x-1/2 hidden md:flex">
                  <Briefcase className="w-4 h-4 text-blue-400" />
                </div>

                {/* Content */}
                <div className={`ml-16 md:ml-0 ${index % 2 === 0 ? "md:mr-auto md:pr-12 md:w-5/12" : "md:ml-auto md:pl-12 md:w-5/12"}`}>
                  <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-xl p-6 hover:border-blue-500/50 transition-all">
                    {/* Header */}
                    <div className="space-y-2 mb-4">
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      <p className="text-blue-400 font-semibold">{exp.company}</p>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">{exp.period}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 mb-4">{exp.description}</p>

                    {/* Achievements */}
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                        <Award className="w-4 h-4 text-yellow-400" />
                        Key Achievements
                      </h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx} className="text-gray-400 text-sm flex gap-2">
                            <span className="text-blue-400 font-bold">→</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Used */}
                    <div className="pt-4 border-t border-slate-700">
                      <p className="text-xs text-gray-500 mb-2 font-semibold">TECH USED</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.techUsed.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-blue-500/10 text-blue-300 rounded text-xs border border-blue-500/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
