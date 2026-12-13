import { freeDemoIndustries } from "../../data/freeDemo.js";

const industryMatchers = [
  [/restaurant|hospitality|caf[eé]/i, "Restaurant or café"],
  [/beauty|salon|spa|wellness|hair/i, "Salon, spa or wellness"],
  [/education|school/i, "School or education"],
  [/wedding|event|photograph/i, "Wedding or events"],
  [/real estate/i, "Real estate"],
  [/home services|construction/i, "Construction or home services"],
  [/immigration|legal|professional/i, "Professional services"],
  [/dental|health|home care/i, "Health or dental clinic"],
  [/flower|gift|retail|e-?commerce/i, "Retail or e-commerce"],
];

// The free-demo page only accepts plain ASCII query values.
const safeQueryValue = /^[\w\s&/,.:'-]+$/;

// The free-demo form preselects one of its own industry options; anything else
// arrives as "Other" with the original industry kept in the notes.
export function freeDemoIndustryFor(project = {}) {
  const industry = String(project.industry || "");
  const match = industryMatchers.find(([pattern]) => pattern.test(industry));
  const option = match && freeDemoIndustries.includes(match[1]) ? match[1] : "";
  return option && safeQueryValue.test(option) ? option : industry;
}

export function similarProjectPath(project = {}) {
  const params = new URLSearchParams();
  const industry = freeDemoIndustryFor(project);
  if (industry) params.set("industry", industry);
  if (project.slug) params.set("ref", project.slug);
  const query = params.toString();
  return `/free-website-demo${query ? `?${query}` : ""}`;
}
