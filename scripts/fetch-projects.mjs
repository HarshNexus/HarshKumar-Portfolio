// Reads the GitHub profile's pinned repos (in pin order) and writes src/data/pinned-projects.json.
// Optional README headings give a richer card:  ## Problem / ## Solution / ## Impact (bullets) / ## Metrics (- Label: value)
// Usage: GITHUB_TOKEN=... node scripts/fetch-projects.mjs
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const LOGIN = "HarshNexus";
const EXCLUDE = ["harshkumar-portfolio"]; // the portfolio repo itself is not a "project"
const out = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "data", "pinned-projects.json");

const token = process.env.GITHUB_TOKEN;
if (!token) {
  console.log("No GITHUB_TOKEN; leaving existing pinned-projects.json untouched.");
  process.exit(0);
}

const query = `query($login:String!){ user(login:$login){ pinnedItems(first:6, types:REPOSITORY){ nodes{ ... on Repository{
  name description url homepageUrl stargazerCount isPrivate owner{login}
  primaryLanguage{name}
  languages(first:6, orderBy:{field:SIZE, direction:DESC}){nodes{name}}
  repositoryTopics(first:8){nodes{topic{name}}}
  object(expression:"HEAD:README.md"){... on Blob{text}}
}}}}}`;

const res = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "User-Agent": "portfolio-sync" },
  body: JSON.stringify({ query, variables: { login: LOGIN } }),
});
const json = await res.json();
const nodes = json?.data?.user?.pinnedItems?.nodes;
if (!res.ok || !Array.isArray(nodes)) {
  console.error("GitHub query failed:", res.status, JSON.stringify(json.errors ?? json).slice(0, 300));
  process.exit(1); // fail the Action; the site keeps its last good data
}

function section(md, name) {
  const m = md.match(new RegExp(`^#{1,3}\\s*${name}\\s*$([\\s\\S]*?)(?=^#{1,3}\\s|\\s*$(?![\\s\\S]))`, "im"));
  return m ? m[1].trim() : "";
}

const projects = nodes
  .filter((n) => n && !n.isPrivate && !EXCLUDE.includes(n.name.toLowerCase()))
  .map((n) => {
    const md = n.object?.text ?? "";
    const list = (t) => t.split("\n").filter((l) => /^\s*[-*]\s+/.test(l)).map((l) => l.replace(/^\s*[-*]\s+/, "").trim());
    const metrics = list(section(md, "Metrics"))
      .map((l) => l.split(/:\s*/))
      .filter((p) => p.length >= 2)
      .map(([label, ...v]) => ({ label, value: v.join(": ") }));
    const stack = [
      ...new Set([...(n.languages?.nodes ?? []).map((l) => l.name), ...(n.repositoryTopics?.nodes ?? []).map((t) => t.topic.name)]),
    ].slice(0, 8);
    return {
      repo: n.name,
      owner: n.owner.login,
      title: n.name.replace(/[-_]+/g, " "),
      description: n.description ?? "",
      github: n.url,
      demo: n.homepageUrl || "",
      stars: n.stargazerCount,
      techStack: stack,
      problem: section(md, "Problem"),
      solution: section(md, "Solution"),
      impact: list(section(md, "Impact")),
      metrics,
    };
  });

const next = JSON.stringify(projects, null, 2) + "\n";
const prev = existsSync(out) ? readFileSync(out, "utf8") : "";
if (next !== prev) {
  writeFileSync(out, next);
  console.log(`Updated ${projects.length} pinned projects.`);
} else console.log("No change.");
