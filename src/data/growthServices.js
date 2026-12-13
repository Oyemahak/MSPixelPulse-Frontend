import { serviceUrl as servicePath } from "./serviceSlugs.js";

// Homepage "More than websites" section. One honest line per service, each
// linking to its permanent service page. Shared with the prerendered homepage
// snapshot (scripts/seo-hardening.mjs) so both say the same thing.
// Google Ads, social media and bundles have no approved price: never add one here.
export const growthServices = [
  {
    key: "web",
    icon: "development",
    title: "Web design and development",
    body: "Responsive, fast websites built around what your customers need to find and do.",
    to: servicePath("web-development"),
  },
  {
    key: "brand",
    icon: "brand",
    title: "Brand identity and digital experiences",
    body: "Visual direction, typography and a consistent design system that carry your brand across every page.",
    to: servicePath("website-design"),
  },
  {
    key: "seo",
    icon: "seo",
    title: "SEO",
    body: "Technical and local search foundations, measured honestly, with no ranking promises.",
    to: servicePath("website-seo"),
  },
  {
    key: "ads",
    icon: "ads",
    title: "Google Ads",
    body: "Search campaigns in your own account, with your ad budget paid directly to Google.",
    to: servicePath("google-ads-management"),
    badge: "New",
  },
  {
    key: "social",
    icon: "social",
    title: "Social media",
    body: "Monthly calendars, branded posts and short videos, published only after you approve them.",
    to: servicePath("social-media-management"),
    badge: "New",
  },
  {
    key: "maintenance",
    icon: "support",
    title: "Maintenance",
    body: "Updates, fixes and small improvements after launch, billed only for approved time.",
    to: servicePath("website-maintenance"),
  },
  {
    key: "custom",
    icon: "custom",
    title: "Custom solutions",
    body: "Client portals, web apps and automation built around how your business works.",
    to: servicePath("client-portal-development"),
  },
];

export const growthBundle = {
  title: "Plan it all together",
  body: "Website and marketing bundles combine what you need in one written proposal, with one point of contact.",
  to: servicePath("digital-growth-bundles"),
  linkLabel: "See bundles",
};

export const growthPricingNote =
  "Google Ads, social media and bundles are priced on request after a free consultation. Ad budgets are paid directly to Google or Meta and are never part of our fee.";
