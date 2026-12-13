// Published prices for Google Ads management, social media management and the
// website-and-marketing bundles (owner approval, 13 Dec 2026: "Publish the
// recommended package prices in CAD, ensuring that advertising expenditure is
// clearly separated from management fees").
//
// This file is the ONLY place these numbers are typed. Service pages, the
// bundle cards, /pricing, the contact form, the prerendered snapshots, the
// JSON-LD offers and scripts/validate-seo-release.mjs all read them from here.
// src/lib/marketingPricing.test.js pins every value to the approved proposal
// (SEO-Growth-2026-12/23-digital-marketing-packages-proposal.md, §1).
//
// Rules:
// - CAD, before applicable taxes (the site-wide wording on /pricing).
// - Ad spend is never part of our fee: it is paid by the client directly to
//   Google or Meta. Every price card carries `adSpendNote` saying so.
// - Website prices are NOT here: bundles add these fees to the approved prices
//   in src/data/plans.js, which stay unchanged.
// - No "unlimited", no 24/7, no response promise beyond the limits below.
// Keep this file free of imports: the homepage loads it with the bundle cards.

export const marketingCurrency = "CAD";
export const marketingTaxNote = "plus applicable taxes";

const cad = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });

/** "$1,100" (CAD is stated once per card or price line, not after every figure). */
export function formatCad(amount) {
  return cad.format(amount);
}

/** "$1,000–$2,500" */
export function formatCadRange(min, max) {
  return `${formatCad(min)}–${formatCad(max)}`;
}

// Terms shared by every monthly package (proposal §1, row 17).
export const marketingTerms = {
  minimumTermMonths: 3,
  noticeDays: 30,
  summary:
    "Minimum term of three months, then month to month with 30 days' notice. The setup fee is due on signing and the monthly fee is billed in advance.",
};

export const adSpendNotes = {
  google: "Ad spend is paid by you directly to Google and is not included in our fee.",
  meta: "Ad spend is paid by you directly to Meta and is not included in our fee.",
  organic: "Organic posting needs no ad spend. If you add Meta Ads, the ad budget is paid by you directly to Meta and is not included in our fee.",
  bundleGoogle: "Ad spend is paid by you directly to Google (or Meta, if you add Meta Ads) and is not included in the bundle price.",
  none: "No ad spend is involved. If you later choose to advertise, the ad budget is paid by you directly to Google or Meta and is not included in our fee.",
};

/* ── Google Ads management (proposal §3) ─────────────────────────────── */

export const googleAdsRules = {
  // Lowest monthly Google ad budget accepted, paid by the client to Google.
  minimumAdBudget: 750,
  // Advice for competitive Toronto categories.
  competitiveAdBudget: 1500,
  // Above this monthly ad spend, management is a custom quote.
  customQuoteAbove: 10000,
};

export const googleAdsTiers = [
  {
    key: "google-ads-starter",
    name: "Google Ads Starter",
    shortName: "Starter",
    monthly: 450,
    setup: 450,
    adBudget: { min: 1000, max: 2500 },
    budgetNote: "Our fee covers ad spend up to $2,500 a month.",
    includes: [
      "1 Search campaign, up to 5 ad groups",
      "Keyword research at setup (up to about 50 keywords) and a negative keyword list",
      "A weekly search-term check and a monthly optimization pass",
      "2 responsive search ads per ad group, with 1 new test a month",
      "Conversion tracking for up to 2 actions, such as form submissions and calls",
      "A written review of your main landing page at setup",
      "A monthly report, and a 30-minute call every quarter",
    ],
  },
  {
    key: "google-ads-growth",
    name: "Google Ads Growth",
    shortName: "Growth",
    monthly: 750,
    setup: 700,
    adBudget: { min: 2500, max: 6000 },
    includes: [
      "Up to 3 Search campaigns, by service or area",
      "Up to about 150 keywords, with a competitor review at setup",
      "Call assets and call reporting",
      "A weekly review, with optimization every two weeks",
      "2 new ad variations a month",
      "Conversion tracking for up to 4 actions, adding calls from ads and bookings",
      "Landing page notes for each campaign at setup, then every quarter",
      "A monthly report and a 30-minute call",
    ],
  },
  {
    key: "google-ads-advanced",
    name: "Google Ads Advanced",
    shortName: "Advanced",
    monthly: 1100,
    setup: 950,
    adBudget: { min: 6000, max: 10000 },
    includes: [
      "Up to 5 campaigns: Search, plus 1 remarketing or Local Services Ads campaign where your business is eligible",
      "Up to about 300 keywords, with a quarterly competitor review",
      "Weekly optimization",
      "4 new ad variations a month, and a review of your ad assets",
      "Conversion tracking for up to 6 actions, plus enhanced conversions where your site supports them",
      "Landing page notes every month",
      "A monthly report, a 45-minute call and a short mid-month update",
    ],
  },
];

/* ── Social media management (proposal §4) ───────────────────────────── */

export const socialSetupFee = 400;

// Community management inside the packages: set business-day check-ins in
// Eastern time, never 24/7. Matches the community management section on
// /services/social-media-management.
export const socialTiers = [
  {
    key: "social-essentials",
    name: "Social Essentials",
    shortName: "Essentials",
    monthly: 600,
    setup: socialSetupFee,
    community: "none",
    includes: [
      "2 platforms, chosen from Facebook, Instagram and LinkedIn",
      "12 branded posts a month (graphics and carousels)",
      "Short videos available as an add-on",
      "1 revision round per post",
      "Captions, hashtags, a monthly content calendar and scheduling after your approval",
      "Community management not included: one check a week, with comments and messages flagged for you to answer",
      "A monthly report",
    ],
  },
  {
    key: "social-growth",
    name: "Social Growth",
    shortName: "Growth",
    monthly: 1200,
    setup: socialSetupFee,
    community: "mwf",
    includes: [
      "3 platforms: adds one of TikTok, YouTube Shorts or Google Business Profile posts where eligible",
      "16 posts a month, including 4 short videos",
      "2 revision rounds per post",
      "Captions, hashtags, a monthly content calendar and scheduling after your approval",
      "Community management on Monday, Wednesday and Friday, up to 20 minutes per check; routine replies within 2 business days",
      "A monthly report and a 30-minute call",
    ],
  },
  {
    key: "social-premium",
    name: "Social Premium",
    shortName: "Premium",
    monthly: 1700,
    setup: socialSetupFee,
    community: "daily",
    includes: [
      "4 platforms",
      "20 posts a month, including 6 short videos",
      "2 revision rounds per post, with priority turnaround",
      "Captions, hashtags, a monthly content calendar, scheduling after your approval and a quarterly strategy review",
      "Community management every business day, up to 20 minutes per check; routine replies within 1 business day",
      "A monthly report and a 30-minute call",
    ],
  },
];

export const metaAdsAddOn = {
  key: "meta-ads-add-on",
  name: "Paid social (Meta Ads) add-on",
  shortName: "Meta Ads add-on",
  monthly: 450,
  setup: 350,
  recommendedAdBudgetFrom: 750,
  spendCoveredUpTo: 3000,
  budgetNote: "Our fee covers ad spend up to $3,000 a month; above that, it is quoted.",
  includes: [
    "1 to 2 Facebook and Instagram campaigns in your own Meta ad account",
    "Pixel and events check, audiences and the first campaign at setup",
    "A weekly check, and ad variations made from your approved social graphics",
    "A monthly report",
  ],
};

export const socialAddOns = [
  { key: "extra-platform", name: "Extra platform", price: 150, unit: "per platform a month" },
  { key: "extra-short-video", name: "Extra short video", price: 100, unit: "each" },
  { key: "extra-graphic-post", name: "Extra graphic post", price: 40, unit: "each" },
  { key: "profile-setup", name: "Profile setup on its own, with no monthly package", price: 400, unit: "one-time" },
];

/* ── Website and marketing bundles (proposal §5) ─────────────────────── */

// Approved website prices these bundles build on (read from plans.js by the
// pages; repeated here only as the amounts the worked examples use, and
// checked against plans.js by marketingPricing.test.js).
export const bundleWebsiteReferences = {
  starterWebsite: 2000,
  growthWebsite: 3000,
  copywriting: 450,
  localSeo: 300,
  analytics: 150,
  maintenanceHourly: 25,
};

export const bundlePrices = {
  "digital-launch": {
    oneTime: 650,
    oneTimeSeparately: 850,
    monthly: null,
    priceLine: "Your website at its published price, plus $650 one-time",
    breakdown: "Analytics setup ($150), expanded local SEO ($300) and social profile setup with a branded template kit ($200 in the bundle, $400 on its own).",
    savingNote: "$650 instead of $850 bought separately: the saving is on the social profile setup only.",
    example: "Example: with the Starter Business Website (from $2,000), from $2,650 in total.",
    adSpendKind: "none",
  },
  "business-growth": {
    oneTime: 425,
    oneTimeSeparately: 850,
    monthly: 950,
    monthlySeparately: 1050,
    adBudget: { min: 1000, max: 2500 },
    priceLine: "$950 a month, plus $425 one-time setup",
    breakdown: "Google Ads Starter and Social Essentials together. Your website or redesign, copywriting ($450) and expanded local SEO ($300) are charged at their published prices.",
    savingNote: "Setup $425 instead of $850, and $950 a month instead of $1,050 bought separately.",
    example: "Example: Growth Website (from $3,000) + copywriting $450 + local SEO $300 + bundle setup $425 = from $4,175 one-time, then $950 a month.",
    adSpendKind: "bundleGoogle",
  },
  "complete-digital-partnership": {
    oneTime: 550,
    oneTimeSeparately: 1100,
    monthly: 1825,
    monthlySeparately: 2025,
    adBudget: { min: 2500, max: 6000 },
    priceLine: "$1,825 a month, plus $550 one-time setup",
    breakdown: "Google Ads Growth, Social Growth and 3 hours of website maintenance a month at the published $25 an hour. A new website, if you need one, is quoted at our published prices.",
    savingNote: "Setup $550 instead of $1,100, and $1,825 a month instead of $2,025 bought separately. The maintenance hours are not discounted.",
    example: "",
    adSpendKind: "bundleGoogle",
  },
};

/* ── Price cards (one shape for every page) ──────────────────────────── */

function monthlyLine(amount) {
  return `${formatCad(amount)} / month`;
}

function tierCard(tier, adSpendNote, budgetLine) {
  return {
    key: tier.key,
    name: tier.name,
    shortName: tier.shortName,
    price: monthlyLine(tier.monthly),
    setup: `${formatCad(tier.setup)} one-time setup`,
    monthly: tier.monthly,
    setupAmount: tier.setup,
    budgetLine,
    budgetNote: tier.budgetNote || "",
    adSpendNote,
    includes: tier.includes,
  };
}

/** Price cards for a service page, /pricing and the snapshot. Empty for services priced on request. */
export function marketingPriceCards(slug) {
  if (slug === "google-ads-management") {
    return googleAdsTiers.map((tier) =>
      tierCard(
        tier,
        adSpendNotes.google,
        `Recommended ad budget: ${formatCadRange(tier.adBudget.min, tier.adBudget.max)} a month, paid to Google`,
      ),
    );
  }
  if (slug === "social-media-management") {
    return [
      ...socialTiers.map((tier) => tierCard(tier, adSpendNotes.organic, "")),
      tierCard(
        metaAdsAddOn,
        adSpendNotes.meta,
        `Recommended ad budget: from ${formatCad(metaAdsAddOn.recommendedAdBudgetFrom)} a month, paid to Meta`,
      ),
    ];
  }
  if (slug === "digital-growth-bundles") {
    return Object.entries(bundlePrices).map(([key, bundle]) => bundleCard(key, bundle));
  }
  return [];
}

export function bundleCard(key, bundle = bundlePrices[key]) {
  if (!bundle) return null;
  return {
    key,
    price: bundle.monthly ? monthlyLine(bundle.monthly) : `Website price + ${formatCad(bundle.oneTime)}`,
    setup: bundle.monthly ? `${formatCad(bundle.oneTime)} one-time setup` : "One-time, no monthly fee",
    priceLine: bundle.priceLine,
    breakdown: bundle.breakdown,
    savingNote: bundle.savingNote,
    example: bundle.example,
    budgetLine: bundle.adBudget
      ? `Recommended Google ad budget: ${formatCadRange(bundle.adBudget.min, bundle.adBudget.max)} a month, paid to Google`
      : "",
    adSpendNote: adSpendNotes[bundle.adSpendKind],
  };
}

/** Lowest package fee for a service: "From $450 / month" (add-ons are not packages). */
export function marketingFromLine(slug) {
  const monthly = marketingPriceCards(slug)
    .filter((card) => card.key !== metaAdsAddOn.key)
    .map((card) => bundlePrices[card.key]?.monthly ?? card.monthly)
    .filter(Boolean);
  return monthly.length ? `From ${formatCad(Math.min(...monthly))} / month` : "";
}

// Shared notes for the Google Ads page (proposal §3 and §7).
export const googleAdsHonestyNotes = [
  `We accept Google ad budgets from ${formatCad(googleAdsRules.minimumAdBudget)} a month and usually advise ${formatCad(googleAdsRules.competitiveAdBudget)} or more for competitive Toronto categories. Above ${formatCad(googleAdsRules.customQuoteAbove)} a month in ad spend, management is a custom quote.`,
  "At low budgets our flat fee is a large share of the total: $450 is 30% of a $1,500 monthly ad budget, and 18% of $2,500. We will tell you if a budget is too small to be useful.",
  "Our management fee is stated in writing before you start and on every invoice, and reports show Google's exact charges separately from our fee, as Google's third-party policy requires.",
];

/** Every amount published from this file, for the release validator. */
export function marketingPublishedAmounts() {
  const amounts = new Set();
  const add = (value) => {
    if (typeof value === "number") amounts.add(value);
  };
  const walk = (value) => {
    if (typeof value === "number") add(value);
    else if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === "object") Object.values(value).forEach(walk);
    else if (typeof value === "string") {
      for (const match of value.matchAll(/\$\s?(\d[\d,]*)/g)) add(Number(match[1].replaceAll(",", "")));
    }
  };
  walk([googleAdsRules, googleAdsTiers, socialTiers, metaAdsAddOn, socialAddOns, bundleWebsiteReferences, bundlePrices, googleAdsHonestyNotes]);
  return amounts;
}
