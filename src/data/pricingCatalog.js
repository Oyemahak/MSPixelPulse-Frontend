// The /pricing page, grouped the way a visitor shops: seven categories of
// cards, each with a plain one-line description, a large price, what else it
// costs (setup fees, ad spend, minimum terms, taxes), a few short benefits,
// a "Get Started" link to the Contact page and the full details.
//
// Each card names its cover (`cover`): a real photo or screenshot, with the
// platform's logo where the card sells that platform, defined in
// src/data/pricingCovers.js.
//
// This file holds copy only. Every figure is read from the approved sources:
// - website plans, the estimate builder and its add-ons: src/data/plans.js
// - Google Ads, social media, Meta Ads and the bundles:
//   src/data/marketingPricing.js (directly or through growthPackages.js)
// Never type a price, a "was" price, a discount or a deadline here.
// src/lib/pricingCatalog.test.js checks every card against those sources and
// scans this file and the /pricing components for typed prices.
//
// Used by src/pages/Pricing.jsx, src/components/pricing/PricingCategories.jsx
// and the prerendered snapshot (scripts/seo-hardening.mjs).

import { planAddons, planBuilderServices, pricingPlans } from "./plans.js";
import {
  bundlePrices,
  formatCad,
  googleAdsHonestyNotes,
  marketingCurrency,
  marketingPriceCards,
  marketingTaxNote,
  marketingTerms,
  metaAdsAddOn,
  socialAddOns,
} from "./marketingPricing.js";
import { consultationBenefits, growthPackages, packageRules, writtenPlanContents } from "./growthPackages.js";
import { trustPointItems } from "./trustPoints.js";
import { serviceUrl } from "./serviceSlugs.js";
import { contactHrefFor } from "../lib/contactHref.js";

export const pricingHero = {
  eyebrow: `Prices in Canadian dollars (${marketingCurrency})`,
  title: "Big ideas. Simple pricing.",
  description:
    "Professional websites, powerful digital solutions and ongoing support — all designed around your business.",
};

// Button labels (owner brief, 15 Dec 2026).
export const pricingCtas = {
  getStarted: "Get Started",
  talkToUs: "Talk to Us",
  helpMeChoose: "Help Me Choose",
  details: "View Package Details",
};

// The "Help Me Choose" form at the end of the cards.
export const helpMeChoose = {
  id: "help-me-choose",
  title: "Not sure which fits?",
  body: "Leave your email or phone number and we will suggest the right option for your business and budget, in writing, before you commit to anything.",
  interest: "help-me-choose",
  interestLabel: "Help choosing a service",
  source: "pricing_page",
  leadSource: "pricing-page",
  leadType: "pricing_help",
  inquiryType: "Help Me Choose",
  benefits: consultationBenefits,
};

// Short, true statements already made elsewhere on the site.
export const pricingTrustStrip = [
  `All prices in Canadian dollars (${marketingCurrency})`,
  packageRules[1], // "A written scope and price before anything starts"
  packageRules[4], // "Your domain, website and accounts stay in your name"
  packageRules[2], // "Nothing is published and no campaign launches without your approval"
  trustPointItems.location.title, // "Canadian, online-first"
];

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

// The one short line of charges under each price. Full sentences (ad budgets,
// notice periods, what is not included) are in "View Package Details".
const charge = {
  tax: capitalize(marketingTaxNote), // "Plus applicable taxes"
  hosting: "Hosting & domain extra",
  // A non-breaking hyphen keeps "3-month" together when the line wraps.
  term: `${marketingTerms.minimumTermMonths}\u2011month minimum`,
  googleSpend: "Ad spend paid directly to Google",
  metaSpend: "Ad spend paid directly to Meta",
  setup: (amount) => `+ ${formatCad(amount)} setup`,
};
const quoteNote = "Your written quote confirms the final scope and price before work begins.";
const thirdPartyNote = "Hosting, domains, paid plugins, subscriptions and other third-party costs are separate unless written into your quote.";

const planByKey = (plans, key) => plans.find((plan) => plan.key === key);
const builderService = (id) => planBuilderServices.find((item) => item.id === id);

function priceFromPlan(plan) {
  return {
    amount: plan.price,
    display: formatCad(plan.price),
    from: /^from$/i.test(plan.pricePrefix || ""),
    unit: /hour/i.test(plan.priceSuffix || "") ? "per hour" : "one-time",
  };
}

function planCard(plans, key, copy) {
  const plan = planByKey(plans, key);
  return {
    id: `plan-${plan.key}`,
    name: plan.name,
    cover: copy.cover,
    tagline: copy.tagline,
    highlight: plan.featured ? plan.badge : "",
    price: priceFromPlan(plan),
    costs: [...copy.costs, charge.tax],
    benefits: copy.benefits,
    details: {
      lead: plan.summary,
      bestFor: plan.bestFor || "",
      features: plan.features || [],
      finePrint: [plan.pricingNote, plan.boundary || thirdPartyNote, quoteNote].filter(Boolean),
      more: copy.more || null,
    },
    cta: pricingCtas.getStarted,
  };
}

function marketingCard(slug, key, copy) {
  const card = marketingPriceCards(slug).find((item) => item.key === key);
  return {
    id: card.key,
    name: card.name,
    cover: copy.cover,
    tagline: copy.tagline,
    highlight: "",
    price: { amount: card.monthly, display: formatCad(card.monthly), from: false, unit: "per month" },
    costs: [charge.setup(card.setupAmount), ...(copy.spend ? [copy.spend] : []), charge.term, charge.tax],
    benefits: copy.benefits,
    details: {
      lead: "",
      bestFor: "",
      features: card.includes,
      finePrint: [card.adSpendNote, card.budgetLine ? `${card.budgetLine}.` : "", card.budgetNote, marketingTerms.summary].filter(Boolean),
    },
    cta: pricingCtas.getStarted,
  };
}

function packageCard(key, copy) {
  const pkg = growthPackages.find((item) => item.key === key);
  const pricing = pkg.pricing;
  const bundle = bundlePrices[key];
  const oneTimeOnly = !bundle.monthly;
  // Digital Launch has no monthly fee: its one-time fee is added to the
  // published price of the website you choose.
  const price = oneTimeOnly
    ? { amount: bundle.oneTime, display: formatCad(bundle.oneTime), from: false, prefix: "Your website's price +", unit: "one-time" }
    : { amount: bundle.monthly, display: formatCad(bundle.monthly), from: false, unit: "per month" };
  return {
    id: pkg.key,
    name: pkg.name,
    cover: copy.cover,
    tagline: copy.tagline,
    highlight: "",
    price,
    costs: oneTimeOnly
      ? [...copy.costs, charge.tax]
      : [charge.setup(bundle.oneTime), ...copy.costs, charge.googleSpend, charge.term, charge.tax],
    benefits: copy.benefits,
    details: {
      lead: pkg.audience,
      bestFor: "",
      features: pkg.includes.map((item) => `${item.title}: ${item.body}`),
      notIncluded: pkg.notIncluded,
      finePrint: [pricing.breakdown, pricing.savingNote, pricing.example, pricing.budgetLine ? `${pricing.budgetLine}.` : "", pricing.adSpendNote, ...pkg.limits].filter(Boolean),
    },
    cta: pricingCtas.getStarted,
  };
}

function customDevelopmentCard(id, copy) {
  const service = builderService("custom-development");
  return {
    id,
    name: copy.name,
    cover: copy.cover,
    tagline: copy.tagline,
    highlight: "",
    price: { amount: service.basePrice, display: formatCad(service.basePrice), from: true, unit: "one-time" },
    costs: ["Final price after a scope call", charge.tax],
    benefits: copy.benefits,
    details: {
      lead: service.description,
      bestFor: "",
      features: copy.features,
      finePrint: [`Custom development starts from ${formatCad(service.basePrice)} ${marketingCurrency}; the final price depends on roles, records, workflows and integrations.`, thirdPartyNote, quoteNote],
      more: { label: `More about ${copy.name.toLowerCase()}`, to: serviceUrl(id) },
    },
    cta: pricingCtas.getStarted,
  };
}

/**
 * The seven categories, in page order. `plans` lets the page pass the plans
 * merged with saved editorial content (mergePricingPlans); prices always come
 * from plans.js.
 */
export function buildPricingCategories({ plans = pricingPlans } = {}) {
  return [
    {
      id: "websites",
      title: "Websites",
      intro: "A custom website that tells people what you do and makes it easy to contact you. Pick the size that fits today; you can grow it later.",
      learnMore: { label: "More about website design", to: serviceUrl("website-design") },
      cards: [
        planCard(plans, "one-page", {
          cover: "site-one-page",
          tagline: "One clear page that explains what you do and how to reach you.",
          benefits: ["A custom design for your business", "Works on every phone", "A contact form for new inquiries", "Basic Google search setup"],
          costs: [charge.hosting],
        }),
        planCard(plans, "starter", {
          cover: "site-starter",
          tagline: "A professional website for a small service business.",
          benefits: ["Up to five pages", "A custom look for your brand", "Works on every phone", "A form for customer inquiries"],
          costs: [charge.hosting],
        }),
        planCard(plans, "growth", {
          cover: "site-growth",
          tagline: "More room for your services, locations and content.",
          benefits: ["Up to ten pages", "A page for each service", "Room to add more content later", "Two rounds of changes"],
          costs: [charge.hosting],
        }),
        planCard(plans, "redesign", {
          cover: "site-redesign",
          tagline: "Give your current website a fresh, modern look.",
          benefits: ["A cleaner, more modern design", "Easier to use on phones", "A clearer path to contact you"],
          costs: ["Final price after we review your site"],
          more: { label: "More about website redesign", to: serviceUrl("website-redesign") },
        }),
      ],
      extras: {
        title: "Optional extras for a website",
        items: planAddons.map((addon) => ({ key: addon.id, name: addon.label, price: formatCad(addon.price), unit: "one-time" })),
      },
    },
    {
      id: "online-stores",
      title: "Online Stores",
      intro: "Sell your products online with a store that is easy to browse and simple to check out on any phone.",
      learnMore: { label: "More about online stores", to: serviceUrl("ecommerce-development") },
      cards: [
        planCard(plans, "ecommerce", {
          cover: "store",
          tagline: "Sell online with a store that is easy to shop.",
          benefits: ["Easy product browsing", "Simple checkout on any phone", "Payments with the provider you choose", "A walkthrough so you can run your store"],
          costs: ["Hosting, payment fees & paid apps extra"],
        }),
      ],
    },
    {
      id: "website-support",
      title: "Website Updates & Support",
      intro: "We keep your website up to date and working well after launch. You only pay for the time you approve.",
      learnMore: { label: "More about website maintenance", to: serviceUrl("website-maintenance") },
      cards: [
        planCard(plans, "maintenance", {
          cover: "support",
          tagline: "We keep your website up to date and working well.",
          benefits: ["Text, photo and content changes", "Updates and health checks", "Speed fixes", "Pay only for the time you approve"],
          costs: ["Billed only for approved time"],
        }),
      ],
    },
    {
      id: "google-ads",
      title: "Google Ads",
      intro: "Your ads can appear on Google when local customers search for what you offer. Campaigns run in your own Google Ads account.",
      learnMore: { label: "More about Google Ads management", to: serviceUrl("google-ads-management") },
      marketing: true,
      cards: [
        marketingCard("google-ads-management", "google-ads-starter", {
          cover: "search-ads-1",
          tagline: "Reach customers who search Google for your service.",
          spend: charge.googleSpend,
          benefits: ["1 campaign in your own account", "Weekly checks", "Call and form tracking", "A monthly report"],
        }),
        marketingCard("google-ads-management", "google-ads-growth", {
          cover: "search-ads-3",
          tagline: "More campaigns for more services or areas.",
          spend: charge.googleSpend,
          benefits: ["Up to 3 campaigns", "Reviewed every week", "Call and form tracking", "A monthly report and call"],
        }),
        marketingCard("google-ads-management", "google-ads-advanced", {
          cover: "search-ads-5",
          tagline: "Weekly attention for larger ad budgets.",
          spend: charge.googleSpend,
          benefits: ["Up to 5 campaigns", "Improvements every week", "Detailed tracking", "A monthly report, call and mid-month update"],
        }),
      ],
      notes: { title: "Good to know about ad budgets", items: googleAdsHonestyNotes },
    },
    {
      id: "social-media",
      title: "Social Media",
      intro: "Stay active on the platforms your customers use, without doing it all yourself. Nothing is posted until you approve it.",
      learnMore: { label: "More about social media management", to: serviceUrl("social-media-management") },
      marketing: true,
      cards: [
        marketingCard("social-media-management", "social-essentials", {
          cover: "social-12",
          tagline: "Stay active on social media without doing it yourself.",
          benefits: ["2 platforms", "12 posts a month", "Posted only after you approve", "A monthly report"],
        }),
        marketingCard("social-media-management", "social-growth", {
          cover: "social-16",
          tagline: "More posts, short videos and replies to comments.",
          benefits: ["3 platforms", "16 posts a month, including 4 short videos", "Comment replies 3 days a week", "A monthly report and call"],
        }),
        marketingCard("social-media-management", "social-premium", {
          cover: "social-20",
          tagline: "Our fullest social media plan.",
          benefits: ["4 platforms", "20 posts a month, including 6 short videos", "Comment replies every business day", "A quarterly strategy review"],
        }),
        marketingCard("social-media-management", metaAdsAddOn.key, {
          cover: "social-sponsored",
          tagline: "Facebook and Instagram ads, managed for you.",
          spend: charge.metaSpend,
          benefits: ["Ads on Facebook and Instagram", "Run in your own ad account", "Weekly checks", "A monthly report"],
        }),
      ],
      extras: {
        title: "Social media extras",
        items: socialAddOns.map((addOn) => ({ key: addOn.key, name: addOn.name, price: formatCad(addOn.price), unit: addOn.unit })),
      },
    },
    {
      id: "growth-packages",
      title: "Business Growth Packages",
      intro: "Your website and marketing planned together under one written plan, so every part points customers to the same next step.",
      learnMore: { label: "Compare the packages in detail", to: serviceUrl("digital-growth-bundles") },
      marketing: true,
      cards: [
        packageCard("digital-launch", {
          cover: "package-launch",
          tagline: "Get online with a website, search setup and social profiles.",
          benefits: ["Your new website", "Google search setup", "Visitor stats from day one", "Matching social media profiles"],
          costs: ["Added to your website's price", "No monthly fee"],
        }),
        packageCard("business-growth", {
          cover: "package-growth",
          tagline: "A website plus Google Ads and social media, working together.",
          benefits: ["A new or refreshed website", "Google Ads Starter", "Social Essentials: 12 posts a month", "Call and form tracking"],
          costs: ["Website billed separately"],
        }),
        packageCard("complete-digital-partnership", {
          cover: "package-partnership",
          tagline: "Ongoing ads, social media and website care from one team.",
          benefits: ["Google Ads Growth", "Social Growth: 16 posts a month", "3 hours of website care a month", "One monthly report and call"],
          costs: [],
        }),
      ],
    },
    {
      id: "custom-solutions",
      title: "Custom Business Solutions",
      intro: "Client portals, online learning, business tools and video, built around how your business works.",
      learnMore: { label: "More about client portals", to: serviceUrl("client-portal-development") },
      cards: [
        customDevelopmentCard("client-portal-development", {
          cover: "portal",
          name: "Client Portal Development",
          tagline: "A private sign-in area for your clients, customers or students.",
          benefits: ["Documents, messages and invoices in one place", "A private sign-in for each client", "Built around how your business works"],
          features: ["Secure sign-in for clients, customers, parents or students", "Documents, project status, messages and invoices in one place", "Roles and permissions agreed in your scope", "Planned, built and launched with a written scope"],
        }),
        customDevelopmentCard("business-automation", {
          cover: "automation",
          name: "Business Process Automation",
          tagline: "Replace spreadsheets and repeated typing with one simple system.",
          benefits: ["Less retyping and fewer spreadsheets", "One system your whole team can see", "Fewer reminder emails"],
          features: ["Web apps and connected forms that replace spreadsheets, retyping and reminder emails", "One workflow your team can see", "Integrations agreed in your scope", "Planned, built and launched with a written scope"],
        }),
        planCard(plans, "moodle", {
          cover: "online-courses",
          tagline: "Online courses and learning portals for schools and trainers.",
          benefits: ["Online courses set up for you", "Accounts for students and teachers", "Ongoing support available"],
          costs: ["Final price depends on your setup"],
          more: { label: "More about Moodle and online learning", to: serviceUrl("moodle-lms-development") },
        }),
        {
          id: "video-production",
          name: "Video Production",
          cover: "video",
          tagline: "Short videos for your website and social media.",
          highlight: "",
          price: { amount: null, display: "Custom quote", from: false, unit: "Priced after a free consultation", custom: true },
          costs: [charge.tax],
          benefits: ["Promotional and walkthrough videos", "Cuts sized for social media", "Captions included"],
          details: {
            lead: "Video production has no published package. We quote it after a free consultation, once we know the length, number of cuts and voice-over you need.",
            bestFor: "",
            features: ["Promotional and website walkthrough videos", "Vertical and square cuts for social media", "Synthetic voice-over, or a voice artist quoted separately", "Motion graphics, captions and a transcript", "Remote production; on-location filming by custom quote only"],
            finePrint: [quoteNote],
            more: { label: "More about video production", to: serviceUrl("video-production") },
          },
          cta: pricingCtas.talkToUs,
        },
      ],
    },
  ];
}

export const pricingCategories = buildPricingCategories();

// Every card on the page, in order.
export function pricingCards(categories = pricingCategories) {
  return categories.flatMap((category) => category.cards.map((card) => ({ ...card, category: category.id })));
}

export function cardContactHref(card) {
  return contactHrefFor(card.id);
}

// The last line of the page, and of its prerendered snapshot: the logos on
// the cards are other companies' trademarks.
export const pricingTrademarkNote =
  "Google Ads, Meta, Facebook, Instagram and Moodle are trademarks of their respective owners. MSPixelPulse is an independent agency and is not affiliated with or endorsed by them.";

// Shown under the cards, before the FAQ.
export const pricingTerms = {
  title: "Clear scope before paid work begins",
  body: `All prices are in ${marketingCurrency} and exclude applicable tax unless stated otherwise. A written quote confirms deliverables, revisions, timeline, payment schedule, ownership, launch support, and exclusions. Third-party fees are separate unless specifically included. Maintenance is billed only for approved time.`,
  writtenPlanTitle: "Every written plan states",
  writtenPlan: writtenPlanContents,
};

// The estimate builder, shown after the cards.
export const estimateSection = {
  title: "Build Your Own Estimate",
  description: "Prefer to add things up yourself? Choose a service, page count and extras for a planning estimate, then send the summary with your inquiry.",
  open: "Open the estimate calculator",
};
