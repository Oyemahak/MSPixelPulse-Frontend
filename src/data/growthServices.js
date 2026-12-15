import { serviceUrl as servicePath } from "./serviceSlugs.js";

// Homepage "More than websites" section. One honest line per service, each
// linking to its permanent service page. Shared with the prerendered homepage
// snapshot (scripts/seo-hardening.mjs) so both say the same thing.
// Prices for Google Ads, social media and bundles live only in marketingPricing.js.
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
    body: "Campaign setup, management and optimization in your own account, with your ad budget paid directly to Google.",
    to: servicePath("google-ads-management"),
  },
  {
    key: "social",
    icon: "social",
    title: "Social media",
    body: "Organic content on the platforms your customers use, and Meta Ads on Facebook and Instagram, published only after you approve.",
    to: servicePath("social-media-management"),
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

// The eighth card in the grid: a consultation for visitors who are not sure
// which service they need.
export const growthConsultCard = {
  title: "Not sure where to start?",
  body: "Tell us about your business and we will suggest the right mix, in writing, before anything starts.",
  ctaLabel: "Help Me Choose",
  to: "/contact?interest=help-me-choose",
};

export const growthPackagesIntro = {
  title: "Website and marketing packages",
  body: "Three ways to combine the work, each scoped in writing to what one founder-led studio can deliver well.",
  to: servicePath("digital-growth-bundles"),
  linkLabel: "Compare the packages in detail",
};

export const growthPricingNote =
  "Google Ads, social media and the packages have published prices in CAD, plus applicable taxes, on the pricing page. Ad budgets are paid directly to Google or Meta and are never part of our fee.";
