import React, { useState } from "react";
import { personalInfo } from "../data/portfolio";
import { Mail, Send, AlertCircle, Github, Linkedin, Download, ArrowUpRight } from "lucide-react";
import { SplitHeading } from "./motion/SplitHeading";
import { Reveal } from "./motion/Reveal";
import { Magnetic } from "./motion/Magnetic";

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  // Set VITE_FORMSPREE_ID (from formspree.io/forms) in .env and Vercel env vars
  const formspreeId = import.meta.env.VITE_FORMSPREE_ID as string | undefined;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!formspreeId) {
      setError(`Form is not configured yet. Please email me at ${personalInfo.email}.`);
      return;
    }
    setSending(true);
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formState),
      });
      if (!res.ok) throw new Error("Request failed");
      setSubmitted(true);
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    } catch {
      setError(`Could not send your message. Please email me at ${personalInfo.email}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-14 md:mb-20">
          <Reveal self className="flex items-center gap-4 mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent">05 / Contact</span>
            <span className="h-px flex-1 bg-white/10" />
          </Reveal>
          <SplitHeading text="Let's Connect" className="font-serif text-[clamp(3.5rem,11vw,9rem)] text-white leading-[0.95]" />
          <Reveal self delay={0.25} className="mt-6">
            <p className="text-lg text-gray-400">
              Have a project in mind? Let's build something amazing together.
            </p>
          </Reveal>
        </header>

        {/* Contact Container */}
        <div className="grid md:grid-cols-2 gap-12 [&>*]:min-w-0">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>
              <p className="text-gray-400 mb-8">
                I'm always interested in hearing about new projects and opportunities to build scalable systems. Whether you have a question or just want to say hi, feel free to reach out!
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-4">
              {/* Email */}
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-start gap-4 p-4 bg-slate-800/50 border border-slate-700 rounded-lg hover:border-blue-500/50 transition-all group"
              >
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 transition-colors">
                  <Mail className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Email</p>
                  <p className="text-white font-semibold break-words">{personalInfo.email}</p>
                </div>
                <ArrowUpRight className="ml-auto w-5 h-5 text-gray-600 transition-all duration-300 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              {/* LinkedIn */}
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 bg-slate-800/50 border border-slate-700 rounded-lg hover:border-blue-500/50 transition-all group"
              >
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 transition-colors">
                  <Linkedin className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">LinkedIn</p>
                  <p className="text-white font-semibold break-words">linkedin.com/in/harshnexus</p>
                </div>
                <ArrowUpRight className="ml-auto w-5 h-5 text-gray-600 transition-all duration-300 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              {/* GitHub */}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 bg-slate-800/50 border border-slate-700 rounded-lg hover:border-blue-500/50 transition-all group"
              >
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 transition-colors">
                  <Github className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">GitHub</p>
                  <p className="text-white font-semibold break-words">github.com/HarshNexus</p>
                </div>
                <ArrowUpRight className="ml-auto w-5 h-5 text-gray-600 transition-all duration-300 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              {/* Codolio */}
              <a
                href={personalInfo.codolio}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 bg-slate-800/50 border border-slate-700 rounded-lg hover:border-purple-500/50 transition-all group"
              >
                <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-purple-500/20 transition-colors">
                  <span className="text-lg font-bold text-purple-400">CD</span>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Codolio</p>
                  <p className="text-white font-semibold break-words">codolio.com/profile/Harsh_Nexus</p>
                </div>
                <ArrowUpRight className="ml-auto w-5 h-5 text-gray-600 transition-all duration-300 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </div>

            {/* Resume Download */}
            <Magnetic className="pt-4">
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all gap-2 group"
              >
                <Download className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Download Resume
              </a>
            </Magnetic>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Success Message */}
              {submitted && (
                <div className="p-4 bg-green-500/10 border border-green-500/50 rounded-lg flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-green-300 font-semibold">Message Sent!</p>
                    <p className="text-green-400 text-sm">I'll get back to you soon.</p>
                  </div>
                </div>
              )}

              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-300 text-sm">
                  {error}
                </div>
              )}

              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Recruiter / client name"
                />
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Where I can reach you"
                />
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <Magnetic>
              <button
                type="submit"
                disabled={sending}
                className="disabled:opacity-60 w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all flex items-center justify-center gap-2 group"
              >
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                {sending ? "Sending..." : "Send Message"}
              </button>
              </Magnetic>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
