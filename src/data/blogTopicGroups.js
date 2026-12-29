// Reader-first topic groups shown at the top of /blog and in its static
// snapshot. Each group names the decision-maker it serves, the guide that
// leads it, and the service page that owns the commercial intent.
export const blogTopicGroups = [
  {
    id: "schools",
    label: "For schools",
    heading: "Schools and training organizations",
    description:
      "Website budgets, Moodle planning, enrolment, and accessibility for private schools, tutoring centres, and training providers.",
    featured: "private-school-website-cost-canada",
    slugs: [
      "starting-private-school-ontario-website-lms-checklist",
      "moodle-4-5-to-5-3-upgrade-plan-small-schools",
      "moodle-lms-setup-private-schools",
      "moodle-customization-vs-custom-learning-platform",
      "online-enrolment-systems-private-schools",
      "school-website-accessibility-performance-ontario",
      "custom-moodle-lms-development-canada",
    ],
    services: [
      { label: "School websites", to: "/services/school-websites" },
      { label: "Moodle LMS development", to: "/services/moodle-lms-development" },
    ],
  },
  {
    id: "small-business",
    label: "For small businesses",
    heading: "Small-business owners",
    description:
      "What a website costs, what each budget buys, why inquiries stall, and what ongoing care should include.",
    featured: "why-business-website-not-generating-leads",
    slugs: [
      "brampton-small-business-website-report-2027",
      "why-website-not-showing-up-on-google",
      "small-business-website-cost-canada",
      "fix-or-rebuild-ai-built-website",
      "affordable-website-design-brampton-budget-guide",
      "website-maintenance-small-businesses",
      "brampton-web-design-conversion-checklist",
      "free-website-demo-before-you-pay",
    ],
    services: [
      { label: "Small-business websites", to: "/services/small-business-websites" },
      { label: "Website maintenance", to: "/services/website-maintenance" },
      { label: "Web design in Brampton", to: "/web-design-brampton" },
    ],
  },
  {
    id: "custom-systems",
    label: "Custom systems",
    heading: "Portals and business systems",
    description:
      "When a client portal or a small web application is worth building, and when an off-the-shelf tool is enough.",
    featured: "when-business-needs-custom-client-portal",
    slugs: [
      "replace-spreadsheets-with-web-application",
      "website-form-crm-lead-routing",
      "online-booking-flow-local-service-business",
      "wordpress-vs-react-business-website",
    ],
    services: [
      { label: "Web development", to: "/services/web-development" },
      { label: "React development", to: "/services/react-development" },
      { label: "WordPress development", to: "/services/wordpress-development" },
    ],
  },
];

// Business-owner topics lead the category filter; search and marketing
// topics follow.
export const blogPillarOrder = [
  "Education & LMS",
  "Custom Systems",
  "Planning",
  "Design & UX",
  "Platforms & Growth",
  "Performance & Care",
  "Content & Brand",
  "Local SEO",
  "AI & Search",
];

export function resolveTopicGroups(posts) {
  const bySlug = new Map(posts.map((post) => [post.slug, post]));
  return blogTopicGroups
    .map((group) => ({
      ...group,
      featuredPost: bySlug.get(group.featured),
      posts: group.slugs.map((slug) => bySlug.get(slug)).filter(Boolean),
    }))
    .filter((group) => group.featuredPost);
}
