import React from "react";
import { skills, achievements } from "../data/portfolio";
import { Award, BookOpen, Zap, Users, Code2 } from "lucide-react";

const iconMap: { [key: string]: React.ReactNode } = {
  Award: <Award className="w-6 h-6" />,
  BookOpen: <BookOpen className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Skills & Expertise
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Full-stack capabilities with specialization in backend systems and performance optimization
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {/* Languages */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-blue-500/50 transition-all">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Code2 className="w-5 h-5 text-blue-400" />
              Languages
            </h3>
            <div className="space-y-2">
              {skills.languages.map((lang) => (
                <p key={lang} className="text-gray-300">{lang}</p>
              ))}
            </div>
          </div>

          {/* Backend */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-purple-500/50 transition-all">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-5 h-5 text-purple-400">⚙️</span>
              Backend & APIs
            </h3>
            <div className="space-y-2">
              {skills.backend.map((tech) => (
                <p key={tech} className="text-gray-300">{tech}</p>
              ))}
            </div>
          </div>

          {/* Frontend */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-pink-500/50 transition-all">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-5 h-5 text-pink-400">🎨</span>
              Frontend
            </h3>
            <div className="space-y-2">
              {skills.frontend.map((tech) => (
                <p key={tech} className="text-gray-300">{tech}</p>
              ))}
            </div>
          </div>

          {/* Database */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-green-500/50 transition-all">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-5 h-5 text-green-400">🗄️</span>
              Database
            </h3>
            <div className="space-y-2">
              {skills.database.map((tech) => (
                <p key={tech} className="text-gray-300">{tech}</p>
              ))}
            </div>
          </div>

          {/* Core Concepts */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-orange-500/50 transition-all md:col-span-2 lg:col-span-1">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-5 h-5 text-orange-400">💡</span>
              Core Concepts
            </h3>
            <div className="space-y-2">
              {skills.core.map((concept) => (
                <p key={concept} className="text-gray-300">{concept}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Achievements Section */}
        <div className="border-t border-slate-700 pt-16">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Achievements & Recognition
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-xl p-6 hover:border-blue-500/50 transition-all group"
              >
                <div className="flex gap-4">
                  {/* Icon */}
                  <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400 flex-shrink-0 group-hover:bg-blue-500/20 transition-colors">
                    {iconMap[achievement.icon] || <Award className="w-6 h-6" />}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-white mb-2">
                      {achievement.title}
                    </h4>
                    <p className="text-gray-400 text-sm mb-3">
                      {achievement.description}
                    </p>
                    <span className="inline-block px-3 py-1 bg-slate-900/50 text-blue-300 rounded text-xs border border-slate-600">
                      {achievement.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Proficiency Matrix */}
        <div className="mt-16 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-white mb-8">Proficiency Overview</h3>
          
          <div className="space-y-6">
            {[
              { label: "Backend Development", level: 95 },
              { label: "System Design & Architecture", level: 90 },
              { label: "Database Optimization", level: 85 },
              { label: "Full-Stack Development", level: 85 },
              { label: "Problem Solving (DSA)", level: 88 },
            ].map((skill) => (
              <div key={skill.label}>
                <div className="flex justify-between items-center mb-2">
                  <p className="text-gray-300 font-semibold">{skill.label}</p>
                  <p className="text-blue-400 font-bold">{skill.level}%</p>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000"
                    style={{
                      width: `${skill.level}%`,
                      animation: "fadeIn 1s ease-out",
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
