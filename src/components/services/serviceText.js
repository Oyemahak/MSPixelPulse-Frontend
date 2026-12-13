import { publishedProjects } from "@/data/projects.js";

// Names that keep their capital when a service is mentioned mid-sentence.
const properFirstWords = new Set(["WordPress", "React", "Moodle", "UX/UI", "AODA", "Google"]);

export function inSentence(label = "") {
  const [first = ""] = label.split(" ");
  if (properFirstWords.has(first)) return label;
  return label.charAt(0).toLowerCase() + label.slice(1);
}

export function projectsBySlug(slugs = []) {
  return slugs
    .map((slug) => publishedProjects.find((project) => project.slug === slug))
    .filter(Boolean);
}

// Hero captures come from published projects, so every image carries that
// project's own alt text and honest label (live work, in-house work, demo).
export function heroShots(slugs = []) {
  return projectsBySlug(slugs)
    .slice(0, 2)
    .map((project) => ({
      src: project.thumb,
      alt: project.imageAlt,
      label: project.label,
      title: project.title,
      to: `/projects/${project.slug}`,
    }));
}

// The two main conversion pages (they ship in the same release as these
// service pages).
export const freeAuditPath = "/free-website-audit";

export function freeDemoPath(serviceSlug) {
  return serviceSlug
    ? `/free-website-demo?service=${encodeURIComponent(serviceSlug)}`
    : "/free-website-demo";
}
