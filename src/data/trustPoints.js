// Short, verifiable reasons to work with MSPixelPulse, shown by
// <TrustPoints />. Every item restates something the site already commits to
// elsewhere (source in the comment). Never add certifications, ratings, review
// counts, awards, partner logos, guarantees or statistics here.
export const trustPointItems = {
  // freeDemo.js ("A personalized home-page concept for your business"); Contact.jsx.
  personalized: {
    icon: "sparkles",
    title: "Personalized design",
    body: "Designed around your business and customers, not a reused template.",
  },
  // servicePages.js: "Mobile-first layouts", "Navigation, buttons, forms, and text sized for a phone first".
  mobileFirst: {
    icon: "smartphone",
    title: "Mobile-first development",
    body: "Navigation, buttons and forms planned for phones first, then larger screens.",
  },
  // Pricing.jsx: "A written quote confirms deliverables, revisions, timeline, payment schedule, ownership…";
  // Home process step 2: "Nothing is built until you approve it."
  writtenScope: {
    icon: "file",
    title: "Written scope",
    body: "Pages, features, timeline and price confirmed in writing before work starts.",
  },
  // PortalExperience.jsx / src/portals/client: project status, updates, files and messages in one place.
  clientPortal: {
    icon: "messages",
    title: "Transparent communication",
    body: "A private client portal for requirements, progress updates and messages.",
  },
  // Unity & Hope owner portal (real); plans.js includes no dashboard, and the
  // service FAQ says self-editing is "agreed at the start", so it is optional.
  optionalCms: {
    icon: "dashboard",
    title: "Optional content management",
    body: "A dashboard to update your own content, when it is agreed in your scope.",
  },
  // plans.js maintenance plan: $25 CAD per hour, approved time only.
  support: {
    icon: "lifebuoy",
    title: "Ongoing support",
    body: "Updates and fixes after launch at $25 CAD per hour, for approved time only.",
  },
  // servicePages.js: crawlable pages, unique titles, sitemap; "Rankings cannot be guaranteed".
  searchFriendly: {
    icon: "search",
    title: "Search-friendly development",
    body: "Crawlable pages, unique titles and a sitemap. No ranking promises.",
  },
  // servicePages.js "Accessible, mobile-first pages"; faqs.js accessibility and performance reviews.
  accessible: {
    icon: "accessibility",
    title: "Accessible, lightweight design",
    body: "Readable contrast, keyboard-friendly forms and lightweight pages.",
  },
  // Backend: hashed passwords, private file access, token-bound portal sessions;
  // legalPages.js "secure sessions". Worded as care taken, not as a guarantee.
  security: {
    icon: "shield",
    title: "Security-conscious builds",
    body: "Protected portal sign-in, private file access and careful handling of form data.",
  },
  // site.js positioning (owner decision, 13 Dec 2026): online-first, no
  // customer-facing office. Never name a city as the business location here.
  location: {
    icon: "map",
    title: "Canadian, online-first",
    body: "Serving Toronto, Brampton, Mississauga, the GTA and clients across Canada remotely.",
  },
  // freeDemo.js FAQ: "no payment, no card and no obligation to continue".
  freeDemo: {
    icon: "check",
    title: "No-obligation free demo",
    body: "No payment, no card and no commitment to continue.",
  },
};

// 4–6 items per placement.
export const trustPointPlacements = {
  home: ["personalized", "mobileFirst", "writtenScope", "clientPortal", "support", "location"],
  freeDemo: ["freeDemo", "personalized", "mobileFirst", "writtenScope", "location"],
  contact: ["writtenScope", "clientPortal", "security", "support", "location"],
  pricing: ["writtenScope", "support", "optionalCms", "searchFriendly", "accessible"],
};
