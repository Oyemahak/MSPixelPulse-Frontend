// Website and digital marketing packages (owner decision, 13 Dec 2026).
//
// One source for the bundles service page, the homepage growth section,
// /services, /pricing and the prerendered snapshots. Scoped to what one
// founder-led studio can deliver: written scope, approval before anything is
// published, ad budgets paid separately to the platform.
//
// Never add a price, a saving, "unlimited", a response time or a result
// promise here. Prices stay in the owner's proposal until approved.
// Keep this file free of heavy imports: the homepage loads it eagerly.

export const packageContactPath = "/contact?service=digital-growth-bundles";

export function packageContactHref(pkg) {
  return pkg ? `${packageContactPath}&package=${encodeURIComponent(pkg.key)}` : packageContactPath;
}

export const packageCtaLabel = "Discuss Your Business Goals";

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
      { title: "Website development", body: "A professional website, planned and built with the same process and standards as our published website plans." },
      { title: "Brand identity support", body: "Your logo, colours and fonts applied consistently across the website and your social media templates." },
      { title: "Foundational SEO", body: "Page titles, descriptions, headings, site structure and local business details set up properly at launch." },
      { title: "Analytics setup", body: "Google Analytics and Google Search Console set up in your name, so you can see visits and searches from day one." },
      { title: "Social media profile setup", body: "Profiles set up with branded images, bios and links on the platforms agreed in your plan." },
    ],
    notIncluded: [
      "Designing a new logo from scratch",
      "Monthly social media posting or Google Ads management",
      "Ad budgets, and photo or video shoots",
    ],
    limits: [
      "A one-time project: pages, platforms and timeline are fixed in your written proposal",
      "Ongoing marketing can be added later, on its own or as Business Growth",
    ],
    limitLine: "A one-time launch project. Ongoing marketing is added separately.",
  },
  {
    key: "business-growth",
    name: "Business Growth",
    audience: "For established businesses that want visibility, customers and more inquiries.",
    format: "Website work plus monthly marketing",
    highlights: [
      "Website improvements",
      "SEO for your services and area",
      "Google Ads management",
      "Social media marketing",
      "Conversion optimization",
    ],
    includes: [
      { title: "Website improvements", body: "Updates or a redesign, so the pages your ads and posts send people to explain your services clearly." },
      { title: "SEO", body: "On-page and local SEO for your services and service area, measured honestly with no ranking promises." },
      { title: "Google Ads management", body: "Search campaigns in your own Google Ads account, set up, monitored and optimized, with your ad budget paid directly to Google." },
      { title: "Social media marketing", body: "A monthly content calendar, branded posts and short videos, published after your approval. Paid social runs on Facebook and Instagram through Meta Ads only." },
      { title: "Conversion optimization", body: "Tracking for calls, forms and bookings, and page changes that make it easier for visitors to contact you." },
    ],
    notIncluded: [
      "Ad budgets, which you pay directly to Google or Meta",
      "Photo and video shoots, and influencer fees",
      "Paid social on platforms other than Facebook and Instagram",
      "Email marketing",
    ],
    limits: [
      "Campaigns, platforms and the number of posts and videos are fixed in your written plan",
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
      "Website maintenance",
      "Ongoing SEO",
      "Google Ads and social media",
      "Content creation",
      "Monthly performance reporting",
      "Client portal access and regular check-ins",
    ],
    includes: [
      { title: "Website maintenance", body: "Updates, fixes and small improvements that keep your website secure, current and working." },
      { title: "Ongoing SEO", body: "Regular checks and improvements to your pages and your local search presence." },
      { title: "Digital marketing", body: "Google Ads and social media managed together, under one plan that covers both." },
      { title: "Content creation", body: "Posts, short videos and website updates prepared for your approval." },
      { title: "Performance reporting", body: "One combined monthly report covering your website, ads and social media, in plain language." },
      { title: "Client portal access", body: "Project updates, messages, support requests and invoices in your MSPixelPulse client portal." },
      { title: "Regular communication", body: "Check-ins with the founder on a schedule agreed in your plan, so priorities stay clear month to month." },
    ],
    notIncluded: [
      "A new website or major redesign, quoted separately at our published prices",
      "Ad budgets, which you pay directly to Google or Meta",
      "Photo and video shoots",
      "Round-the-clock support",
    ],
    limits: [
      "A monthly scope agreed in writing; work beyond it is quoted before it starts",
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
  "Ad budgets are paid directly to Google or Meta, separate from our fee",
  "Your domain, website and accounts stay in your name",
];

export function getGrowthPackage(key) {
  return growthPackages.find((item) => item.key === key);
}

// /pricing: what a written plan for any marketing service or package states,
// and why the free consultation comes first.
export const writtenPlanContents = [
  "The scope: platforms, campaigns or pages, and what is not included",
  "The fee, and any one-time setup work",
  "The timeline, and how approvals work",
  "How and when you receive reports",
  "That ad budgets are paid directly to Google or Meta",
];

export const consultationBenefits = [
  "An honest view of whether the service suits your business and budget",
  "A written plan you can compare and question before you commit",
  "No obligation, and no ad spend until you approve a campaign",
];
