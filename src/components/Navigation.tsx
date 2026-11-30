import React from "react";
import { useLocation } from "react-router-dom";
import { personalInfo } from "../data/portfolio";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { scrollToId } from "../lib/scroll";
import { useTransitionNavigate } from "./motion/PageTransition";

const items = ["Home", "About", "Projects", "Experience", "Skills", "Contact"];

export const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [active, setActive] = React.useState("home");
  const { pathname } = useLocation();
  const go = useTransitionNavigate();
  const onHome = pathname === "/";

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // highlight the section currently in the middle of the viewport
  React.useEffect(() => {
    if (!onHome) {
      setActive("");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    items.forEach((i) => {
      const el = document.getElementById(i.toLowerCase());
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [onHome]);

  const onNav = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    if (onHome) {
      scrollToId(id);
      history.replaceState(null, "", `#${id}`);
    } else {
      go(`/#${id}`);
    }
  };

  const linkCls = (id: string) =>
    `px-3 py-2 rounded-full transition-colors text-sm font-medium ${
      active === id ? "text-white bg-white/10" : "text-gray-400 hover:text-white"
    }`;

  return (
    <nav className="fixed top-4 inset-x-0 z-50 px-4 pointer-events-none" aria-label="Main">
      <div
        className={`pointer-events-auto mx-auto max-w-5xl rounded-full border backdrop-blur-xl transition-colors duration-300 ${
          scrolled ? "bg-black/60 border-white/15" : "bg-black/30 border-white/10"
        }`}
      >
        <div className="flex justify-between items-center h-14 pl-4 pr-2">
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {items.map((item) => (
              <a
                key={item}
                href={`/#${item.toLowerCase()}`}
                onClick={(e) => onNav(e, item.toLowerCase())}
                aria-current={active === item.toLowerCase() ? "true" : undefined}
                className={linkCls(item.toLowerCase())}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Social Icons + Resume (Desktop) */}
          <div className="hidden md:flex items-center space-x-1">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white p-2 rounded-full transition-colors" title="GitHub" aria-label="GitHub">
              <Github className="w-4 h-4" />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white p-2 rounded-full transition-colors" title="LinkedIn" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="text-gray-400 hover:text-white p-2 rounded-full transition-colors" title="Email" aria-label="Email">
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group ml-1 px-4 py-2 bg-accent text-black rounded-full hover:bg-white transition-colors flex items-center gap-1.5 text-sm font-semibold"
            >
              Resume
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden ml-auto text-white p-2 mr-1" aria-label="Toggle menu" aria-expanded={isOpen}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="pointer-events-auto md:hidden mx-auto max-w-5xl mt-2 rounded-3xl border border-white/10 bg-black/80 backdrop-blur-xl">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {items.map((item) => (
              <a
                key={item}
                href={`/#${item.toLowerCase()}`}
                className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                onClick={(e) => onNav(e, item.toLowerCase())}
              >
                {item}
              </a>
            ))}

            <div className="px-3 py-3 space-y-2 border-t border-white/10">
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 bg-accent text-black rounded-full text-center font-semibold flex items-center justify-center gap-2"
              >
                Download Resume
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="px-3 py-3 border-t border-white/10">
              <p className="text-xs text-gray-500 mb-3">Connect</p>
              <div className="flex justify-center gap-3">
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white p-2 rounded-lg transition-all" title="GitHub" aria-label="GitHub">
                  <Github className="w-5 h-5" />
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white p-2 rounded-lg transition-all" title="LinkedIn" aria-label="LinkedIn">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href={`mailto:${personalInfo.email}`} className="text-gray-400 hover:text-white p-2 rounded-lg transition-all" title="Email" aria-label="Email">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
