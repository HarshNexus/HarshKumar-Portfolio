import pinned from "./pinned-projects.json";
import { projects as manualProjects, Project } from "./portfolio";

interface Pinned {
  repo: string;
  title: string;
  description: string;
  github: string;
  demo: string;
  stars: number;
  techStack: string[];
  problem: string;
  solution: string;
  impact: string[];
  metrics: { label: string; value: string }[];
}

const repoName = (url?: string) =>
  (url ?? "").replace(/\.git$/, "").replace(/\/$/, "").split("/").pop()?.toLowerCase() ?? "";

/**
 * Order + selection come from GitHub pinned repos (pin order = priority).
 * A hand-written entry in portfolio.ts with the same repo name wins for the text
 * (problem/solution/metrics), otherwise README headings, otherwise a simple card.
 * If nothing has been synced yet, the hand-written projects are shown.
 */
export const liveProjects: Project[] = (() => {
  const list = pinned as Pinned[];
  if (!list.length) return manualProjects;
  return list.map((p): Project => {
    const manual = manualProjects.find((m) => repoName(m.github) === p.repo.toLowerCase());
    return {
      id: p.repo,
      title: manual?.title ?? p.title,
      description: manual?.description ?? p.description,
      problem: manual?.problem ?? p.problem,
      solution: manual?.solution ?? p.solution,
      impact: manual?.impact ?? p.impact,
      techStack: manual?.techStack ?? p.techStack,
      metrics: manual?.metrics ?? p.metrics,
      github: manual?.github ?? p.github,
      demo: manual?.demo ?? (p.demo || undefined),
      featured: Boolean((manual?.problem ?? p.problem) || (manual?.solution ?? p.solution)),
    };
  });
})();
