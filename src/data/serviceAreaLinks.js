// Links from service pages to the location hub(s). Kept in a tiny module so
// service pages can show them without loading the whole location catalogue.
// Only services a local business would hire for link to a city hub; there is
// one hub on purpose (see locationPages.js), and no city page per service.
export const serviceAreaLinks = [
  {
    to: "/web-design-brampton",
    label: "Web design for Brampton businesses",
    services: [
      "website-design",
      "web-development",
      "small-business-websites",
      "website-redesign",
      "wordpress-development",
      "ecommerce-development",
      "website-seo",
      "website-maintenance",
    ],
    // Published projects tied to the city (each labelled honestly on the hub).
    projects: ["aimze-salon", "canstem-education", "lumina-dental-studio"],
  },
];

// Links from a project page to the hub of the city it is tied to.
export function serviceAreaLinksForProject(projectSlug) {
  return serviceAreaLinks
    .filter((link) => link.projects?.includes(projectSlug))
    .map(({ to, label }) => ({ to, label }));
}

export function serviceAreaLinksFor(serviceSlug) {
  return serviceAreaLinks
    .filter((link) => link.services.includes(serviceSlug))
    .map(({ to, label }) => ({ to, label }));
}
