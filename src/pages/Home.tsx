import React from "react";
import { useLocation } from "react-router-dom";
import { Hero } from "../components/Hero";
import { StatsStrip } from "../components/motion/StatsStrip";
import { About } from "../components/About";
import { Marquee } from "../components/motion/Marquee";
import { Projects } from "../components/Projects";
import { Experience } from "../components/Experience";
import { Skills } from "../components/Skills";
import { Contact } from "../components/Contact";
import { personalInfo } from "../data/portfolio";
import { scrollToId } from "../lib/scroll";

// "Scalable Systems | Data-Driven Application Development & Problem Solving" -> two marquee items
const marqueeItems = personalInfo.subtitle.split("|").map((s) => s.trim());

export const Home: React.FC = () => {
  const { hash } = useLocation();

  // arriving from another page with /#projects etc.
  React.useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const t = window.setTimeout(() => scrollToId(id), 120);
    return () => window.clearTimeout(t);
  }, [hash]);

  return (
    <main>
      <Hero />
      <StatsStrip />
      <About />
      <Marquee items={marqueeItems} />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
    </main>
  );
};
