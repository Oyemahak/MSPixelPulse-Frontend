// Shared by the React article page and the static SEO snapshot so both show
// the same related guides, service and case study for a post.
import { publishedProjects } from "../../data/projects.js";
import { projectCategory } from "../../lib/portfolioStats.js";
import {
  isConsultationService,
  servicePages,
  servicePath,
  servicePathForEditorialTopic,
  servicePathForLabel,
} from "../../data/servicePages.js";

export function relatedPostsFor(post, posts, limit = 3) {
  const chosen = [];
  for (const slug of post.related || []) {
    const match = posts.find((item) => item.slug === slug);
    if (match && match.slug !== post.slug && !chosen.includes(match)) chosen.push(match);
  }
  const samePillar = posts
    .filter((item) => item.slug !== post.slug && item.pillar === post.pillar && !chosen.includes(item))
    .sort((a, b) => (a.popularRank || 99) - (b.popularRank || 99));
  return [...chosen, ...samePillar].slice(0, limit);
}

export function relatedServiceFor(post) {
  const path = post.relatedService?.to || servicePathForEditorialTopic(post);
  const service = servicePages.find((item) => servicePath(item.slug) === path);
  return {
    path,
    name: post.relatedService?.label || service?.name || "MSPixelPulse services",
    summary:
      post.relatedService?.body ||
      service?.summary ||
      "Compare the website, platform, and support services MSPixelPulse provides.",
  };
}

// A case study is shown only when it is honestly connected to the post.
// Consultation services (Google Ads, social media, bundles) have no client
// work to show yet, so posts that point at them get no case study rather than
// an unrelated website project.
export function relatedProjectFor(post, servicePathValue) {
  const service = servicePages.find((item) => servicePath(item.slug) === servicePathValue);
  if (isConsultationService(service)) return null;
  if (post.relatedProject) {
    const chosen = publishedProjects.find((project) => project.slug === post.relatedProject);
    if (chosen) return chosen;
  }
  return (
    publishedProjects.find((project) =>
      project.services?.some((service) => servicePathForLabel(service) === servicePathValue),
    ) || publishedProjects.find((project) => project.classification === "live")
  );
}

// How an article names its related project. Demos and concepts are fictional
// businesses, so they are never called a case study.
export function relatedProjectLink(project) {
  const category = projectCategory(project);
  if (category === "demo") {
    return { kind: "demo", button: "See the demo", aria: `See the demo: ${project.title}`, anchor: `See the ${project.title} demo` };
  }
  if (category === "concept") {
    return { kind: "concept", button: "See the concept demo", aria: `See the concept demo: ${project.title}`, anchor: `See the ${project.title} concept demo` };
  }
  return { kind: "case-study", button: "Case Study", aria: `Case study: ${project.title}`, anchor: `Review the ${project.title} case study` };
}
