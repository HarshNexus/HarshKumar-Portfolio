import React from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { ProjectDetail } from "./pages/ProjectDetail";
import { SmoothScroll } from "./components/motion/SmoothScroll";
import { ScrollProgress } from "./components/motion/ScrollProgress";
import { Cursor } from "./components/motion/Cursor";
import { MotionToggle } from "./components/motion/MotionToggle";
import { ScrollTrigger } from "./lib/gsap";
import { getLenis, scrollToId } from "./lib/scroll";

/** Scroll to top on route change (unless the URL has a #hash) and refresh ScrollTrigger. */
const RouteEffects: React.FC = () => {
  const { pathname, hash } = useLocation();

  React.useLayoutEffect(() => {
    if (!hash) {
      const l = getLenis();
      if (l) l.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    }
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);

  // in-page "#section" links should glide with Lenis instead of jumping
  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || a.getAttribute("href") === "#") return;
      const id = a.getAttribute("href")!.slice(1);
      if (!document.getElementById(id)) return;
      e.preventDefault();
      scrollToId(id);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
};

function App() {
  return (
    <div className="bg-slate-950 text-white">
      <SmoothScroll />
      <ScrollProgress />
      <Cursor />
      <MotionToggle />
      <RouteEffects />
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
