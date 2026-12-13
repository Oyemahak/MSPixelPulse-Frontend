// Lightweight list of service slugs for code that loads with the first page.
//
// Home is bundled eagerly. Importing servicePages.js there would pull the full
// service catalogue (every section and FAQ) into the main chunk and slow the
// first render on phones. Keep this list in the same order as servicePages.js;
// serviceSlugs.test.js fails when the two drift apart.
export const serviceSlugs = [
  "web-development",
  "website-design",
  "wordpress-development",
  "react-development",
  "ui-ux-design",
  "small-business-websites",
  "website-redesign",
  "website-maintenance",
  "moodle-lms-development",
  "school-websites",
  "ecommerce-development",
  "website-seo",
  "education-technology",
  "client-portal-development",
  "business-automation",
  "website-accessibility",
  "google-ads-management",
  "social-media-management",
  "video-production",
  "digital-growth-bundles",
];

export const serviceCount = serviceSlugs.length;

const knownSlugs = new Set(serviceSlugs);

export function hasService(slug) {
  return knownSlugs.has(slug);
}

export function serviceUrl(slug) {
  return `/services/${slug}`;
}
