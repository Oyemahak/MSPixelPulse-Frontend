// Honest portfolio classification. Every published project belongs to exactly
// one of these six categories, so counts never blend MSPixelPulse client work
// with the founder's own freelance work, the founder's employment, internal projects,
// concepts or fictional demos.
export const PORTFOLIO_CATEGORIES = [
  {
    id: "client",
    label: "Client project",
    plural: "Client work",
    description: "Websites and platforms MSPixelPulse built for real businesses and organizations.",
  },
  {
    id: "freelance",
    label: "Founder freelance project",
    plural: "Founder freelance work",
    description:
      "Built by founder Mahak Patel as personal freelance work, before or alongside MSPixelPulse. Real businesses, but not contracted through the agency.",
  },
  {
    id: "employment",
    label: "Founder's in-house work",
    plural: "Founder's in-house work",
    description:
      "Work by founder Mahak Patel in an in-house role at an employer. Not an MSPixelPulse client engagement.",
  },
  {
    id: "internal",
    label: "MSPixelPulse project",
    plural: "Internal projects",
    description: "MSPixelPulse's own business projects.",
  },
  {
    id: "demo",
    label: "Demo website",
    plural: "Demo websites",
    description:
      "Working demonstration websites for fictional businesses, built by MSPixelPulse to show what a site in that industry can do.",
  },
  {
    id: "concept",
    label: "Concept project",
    plural: "Concept projects",
    description: "Concepts for fictional organizations that explore an idea for a sector. Not client work.",
  },
];

export const CATEGORY_IDS = PORTFOLIO_CATEGORIES.map((category) => category.id);

const categoryById = new Map(PORTFOLIO_CATEGORIES.map((category) => [category.id, category]));

export function categoryInfo(id) {
  return categoryById.get(id) || categoryById.get("demo");
}

// Explicit `category` wins. Older or API-only records without one fall back to
// their legacy classification: employer work, the founder's freelance work,
// live/technical work as client work, "concept" as concept, and everything
// else as a demo (never as client).
export function projectCategory(project = {}) {
  if (CATEGORY_IDS.includes(project.category)) return project.category;
  if (project.relationship === "founder-in-house") return "employment";
  if (project.relationship === "founder-freelance") return "freelance";
  if (project.classification === "live" || project.classification === "technical") return "client";
  if (project.classification === "concept") return "concept";
  return "demo";
}

export function portfolioStats(projects = []) {
  const stats = { total: 0, client: 0, freelance: 0, internal: 0, employment: 0, concept: 0, demo: 0 };
  for (const project of Array.isArray(projects) ? projects : []) {
    stats.total += 1;
    stats[projectCategory(project)] += 1;
  }
  return stats;
}

// "Live client websites": MSPixelPulse client work that currently has a public
// website link. The founder's freelance and employment work never counts here.
export function isLiveClientWebsite(project = {}) {
  return projectCategory(project) === "client" && Boolean(project.live);
}
