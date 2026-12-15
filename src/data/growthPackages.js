// Website and digital marketing packages (owner decision, 13 Dec 2026).
//
// One source for the bundles service page, the homepage growth section,
// /services, /pricing and the prerendered snapshots. Scoped to what one
// founder-led studio can deliver: written scope, approval before anything is
// published, ad budgets paid separately to the platform.
//
// Prices are published (owner approval, 13 Dec 2026) but never typed here:
// each package's `pricing` comes from src/data/marketingPricing.js, the single
// source for every marketing figure. Never add "unlimited", a response time
// beyond the published limits or a result promise.
// Keep this file free of heavy imports: the homepage loads it eagerly.

import { bundleCard } from "./marketingPricing.js";

// Contact links carry the package as ?interest=<key>; the Contact page shows
// it as "You're asking about: <package>" and sends it with the inquiry.
export const packageContactPath = "/contact?interest=digital-growth-bundles";

export function packageContactHref(pkg) {
  return pkg ? `/contact?interest=${encodeURIComponent(pkg.key)}` : packageContactPath;
}

// Service-level call to action (owner decision, 13 Dec 2026).
export const packageCtaLabel = "Discuss Your Business Goals";
// The button on each package card, where the visitor has already chosen.
export const packageCardCtaLabel = "Get Started";

export const growthPackages = [
  {
    key: "digital-launch",
    name: "Digital Launch",
    audience: "For businesses establishing a professional online presence.",
    format: "One-time launch project",
    oneTime: true,
    highlights: [
      "Website development",
      "Brand identity support",
      "Foundational SEO",
      "Analytics setup",
      "Social media profile setup",
    ],
    includes: [
      { title: "Website development", body: "Any of our published website plans, at its published price, planned and built with the same process and standards." },
      { title: "Brand identity support", body: "A social media template kit in your website's colours and fonts, so your profiles match your site. Logo design is not included." },
      { title: "Foundational SEO", body: "Expanded local SEO setup: page titles, descriptions, local business details and structured content set up properly at launch." },
      { title: "Analytics setup", body: "Consent-aware Google Analytics and Google Search Console set up in your name, so you can see visits and searches from day one." },
      { title: "Social media profile setup", body: "Up to 2 profiles set up with branded images, bios and links that match your website." },
    ],
    notIncluded: [
      "Designing a new logo from scratch",
      "Monthly social media posting or Google Ads management",
      "Ad budgets, and photo or video shoots",
    ],
    limits: [
      "A one-time project: pages, platforms and timeline are fixed in your written proposal",
      "Ongoing marketing can be added later at the published prices, on its own or as Business Growth",
    ],
    limitLine: "A one-time launch project. Ongoing marketing is added separately.",
  },
  {
    key: "business-growth",
    name: "Business Growth",
    audience: "For established businesses that want visibility, customers and more inquiries.",
    format: "Website work plus monthly marketing",
    highlights: [
      "A new or redesigned website",
      "Copywriting and expanded local SEO",
      "Google Ads Starter",
      "Social Essentials",
      "Conversion tracking",
    ],
    includes: [
      { title: "Website or redesign", body: "A new or redesigned website at its published price, so the pages your ads and posts send people to explain your services clearly." },
      { title: "Copywriting and local SEO", body: "Copywriting support and expanded local SEO setup, at their published add-on prices, for your services and service area. No ranking promises." },
      { title: "Google Ads Starter", body: "One Search campaign in your own Google Ads account, set up, checked weekly and optimized monthly, with your ad budget paid directly to Google." },
      { title: "Social Essentials", body: "12 branded posts a month on 2 platforms, with captions and scheduling after your approval. Short videos and Meta Ads are add-ons." },
      { title: "Conversion tracking", body: "Tracking for form submissions and calls, set up with the Google Ads campaign, so the monthly report shows what visitors did." },
    ],
    notIncluded: [
      "Ad budgets, which you pay directly to Google or Meta",
      "Photo and video shoots, and influencer fees",
      "Meta Ads management, available as an add-on",
      "Email marketing",
    ],
    limits: [
      "Campaigns, platforms and the number of posts are fixed in your written plan",
      "Minimum term of three months, then month to month",
      "Results depend on your market, budget and offer, so leads, sales and rankings are never guaranteed",
    ],
    limitLine: "Volumes are fixed in your written plan. Leads and rankings are never guaranteed.",
  },
  {
    key: "complete-digital-partnership",
    name: "Complete Digital Partnership",
    audience: "For businesses that want a reliable long-term digital partner.",
    format: "Ongoing monthly partnership",
    highlights: [
      "Google Ads Growth",
      "Social Growth",
      "3 hours of website maintenance a month",
      "One combined report and a monthly call",
      "Client portal access and a quarterly local SEO check",
    ],
    includes: [
      { title: "Google Ads Growth", body: "Up to 3 Search campaigns in your own Google Ads account, reviewed weekly, with your ad budget paid directly to Google." },
      { title: "Social Growth", body: "16 posts a month on 3 platforms, including 4 short videos, published after your approval, with community management on Monday, Wednesday and Friday." },
      { title: "Website maintenance", body: "3 hours a month of updates, fixes and content changes at the published $25 an hour." },
      { title: "Performance reporting", body: "One combined monthly report covering your website, ads and social media, in plain language, and a 45-minute call." },
      { title: "Local SEO check", body: "A quarterly check of your local search presence, included in the report." },
      { title: "Client portal access", body: "Project updates, messages, support requests and invoices in your MSPixelPulse client portal." },
    ],
    notIncluded: [
      "A new website or major redesign, quoted separately at our published prices",
      "Ad budgets, which you pay directly to Google or Meta",
      "Photo and video shoots",
      "Round-the-clock support",
    ],
    limits: [
      "A monthly scope agreed in writing; work beyond it is quoted before it starts",
      "Minimum term of three months, then month to month",
      "Communication and changes happen during business hours",
    ],
    limitLine: "A monthly scope agreed in writing, handled during business hours.",
  },
];

// The ground rules every package shares.
export const packageRules = [
  "One founder-led studio: you work directly with the person who plans and does the work",
  "A written scope and price before anything starts",
  "Nothing is published and no campaign launches without your approval",
  "Published prices in CAD, plus applicable taxes; ad budgets are paid directly to Google or Meta and are never part of our fee",
  "Your domain, website and accounts stay in your name",
];

// Each package with its published price card (from marketingPricing.js).
for (const pkg of growthPackages) pkg.pricing = bundleCard(pkg.key);

export function getGrowthPackage(key) {
  return growthPackages.find((item) => item.key === key);
}

// /pricing: what a written plan for any marketing service or package states,
// and why the free consultation comes first.
export const writtenPlanContents = [
  "The scope: platforms, campaigns or pages, and what is not included",
  "The published fee for your package, and any one-time setup fee",
  "The timeline, and how approvals work",
  "How and when you receive reports",
  "That ad budgets are paid directly to Google or Meta",
];

export const consultationBenefits = [
  "An honest view of whether the service suits your business and budget",
  "A recommendation on which package and ad budget fit, in writing, before you commit",
  "No obligation, and no ad spend until you approve a campaign",
];
