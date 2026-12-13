// Published marketing prices (owner approval, 13 Dec 2026). The approved
// values are pinned here, every page reads them from src/data/marketingPricing.js,
// and every price card says that ad spend is paid to the platform, not to us.
import test from "node:test";
import assert from "node:assert/strict";
import {
  bundlePrices,
  bundleWebsiteReferences,
  formatCad,
  googleAdsRules,
  googleAdsTiers,
  marketingCurrency,
  marketingFromLine,
  marketingPriceCards,
  marketingPublishedAmounts,
  marketingTerms,
  metaAdsAddOn,
  socialAddOns,
  socialTiers,
} from "../data/marketingPricing.js";
import { growthPackages } from "../data/growthPackages.js";
import { planAddons, pricingPlans } from "../data/plans.js";
import { getServicePage, servicePages } from "../data/servicePages.js";
import { serviceSeoEntries } from "../data/discoverabilitySeo.js";

const pick = (items, fields) => items.map((item) => Object.fromEntries(fields.map((field) => [field, item[field]])));

test("Google Ads prices match the approved proposal", () => {
  assert.deepEqual(pick(googleAdsTiers, ["shortName", "monthly", "setup"]), [
    { shortName: "Starter", monthly: 450, setup: 450 },
    { shortName: "Growth", monthly: 750, setup: 700 },
    { shortName: "Advanced", monthly: 1100, setup: 950 },
  ]);
  assert.deepEqual(googleAdsTiers.map((tier) => tier.adBudget), [
    { min: 1000, max: 2500 },
    { min: 2500, max: 6000 },
    { min: 6000, max: 10000 },
  ]);
  assert.equal(googleAdsRules.minimumAdBudget, 750);
  assert.equal(googleAdsRules.customQuoteAbove, 10000);
  assert.equal(marketingTerms.minimumTermMonths, 3);
});

test("social media prices match the approved proposal", () => {
  assert.deepEqual(pick(socialTiers, ["shortName", "monthly", "setup"]), [
    { shortName: "Essentials", monthly: 600, setup: 400 },
    { shortName: "Growth", monthly: 1200, setup: 400 },
    { shortName: "Premium", monthly: 1700, setup: 400 },
  ]);
  assert.deepEqual(pick([metaAdsAddOn], ["monthly", "setup", "spendCoveredUpTo"]), [{ monthly: 450, setup: 350, spendCoveredUpTo: 3000 }]);
  assert.deepEqual(socialAddOns.map((addOn) => [addOn.key, addOn.price]), [
    ["extra-platform", 150],
    ["extra-short-video", 100],
    ["extra-graphic-post", 40],
    ["profile-setup", 400],
  ]);
});

test("bundle prices match the approved proposal and build on unchanged website prices", () => {
  assert.deepEqual(
    Object.fromEntries(Object.entries(bundlePrices).map(([key, bundle]) => [key, [bundle.oneTime, bundle.monthly]])),
    {
      "digital-launch": [650, null],
      "business-growth": [425, 950],
      "complete-digital-partnership": [550, 1825],
    },
  );
  // The worked examples use the approved website prices, which stay in plans.js.
  const plan = (key) => pricingPlans.find((item) => item.key === key).price;
  const addon = (id) => planAddons.find((item) => item.id === id).price;
  assert.equal(bundleWebsiteReferences.starterWebsite, plan("starter"));
  assert.equal(bundleWebsiteReferences.growthWebsite, plan("growth"));
  assert.equal(bundleWebsiteReferences.maintenanceHourly, plan("maintenance"));
  assert.equal(bundleWebsiteReferences.copywriting, addon("copy-support"));
  assert.equal(bundleWebsiteReferences.localSeo, addon("local-seo"));
  assert.equal(bundleWebsiteReferences.analytics, addon("analytics"));
  // The arithmetic in the examples is right.
  assert.equal(bundleWebsiteReferences.analytics + bundleWebsiteReferences.localSeo + 200, bundlePrices["digital-launch"].oneTime);
  assert.match(bundlePrices["digital-launch"].example, new RegExp(formatCad(plan("starter") + 650).replace("$", "\\$")));
  const growthOneTime = plan("growth") + addon("copy-support") + addon("local-seo") + bundlePrices["business-growth"].oneTime;
  assert.match(bundlePrices["business-growth"].example, new RegExp(formatCad(growthOneTime).replace("$", "\\$")));
  // Complete Digital Partnership: Ads Growth + Social Growth, about 10% lower, plus 3 maintenance hours at $25.
  const adsGrowth = googleAdsTiers[1].monthly;
  const socialGrowth = socialTiers[1].monthly;
  assert.equal(bundlePrices["complete-digital-partnership"].monthlySeparately, adsGrowth + socialGrowth + 3 * plan("maintenance"));
  assert.equal(bundlePrices["business-growth"].monthlySeparately, googleAdsTiers[0].monthly + socialTiers[0].monthly);
});

test("every price card says ad spend is paid to the platform and not included", () => {
  const cards = [
    ...marketingPriceCards("google-ads-management"),
    ...marketingPriceCards("social-media-management"),
    ...growthPackages.map((pkg) => pkg.pricing),
  ];
  assert.equal(cards.length, 3 + 4 + 3);
  for (const card of cards) {
    assert.ok(card, "every package has a price card");
    assert.match(card.adSpendNote, /paid by you directly to (Google|Meta)/, `${card.key} names who the ad budget is paid to`);
    assert.match(card.adSpendNote, /not included in (our fee|the bundle price)/, `${card.key} says ad spend is not included`);
  }
  assert.deepEqual(marketingPriceCards("video-production"), [], "video production stays on request");
  assert.equal(marketingFromLine("google-ads-management"), "From $450 / month");
  assert.equal(marketingFromLine("social-media-management"), "From $600 / month", "the Meta Ads add-on is not a package");
});

test("page copy quotes only published amounts, and the FAQ prices match the data", () => {
  const allowed = new Set([...marketingPublishedAmounts(), ...pricingPlans.map((plan) => plan.price), ...planAddons.map((addon) => addon.price)]);
  for (const service of servicePages.filter((item) => item.pricing?.published)) {
    for (const match of JSON.stringify(service).matchAll(/\$\s?(\d[\d,]*)/g)) {
      assert.ok(allowed.has(Number(match[1].replaceAll(",", ""))), `${service.slug} quotes $${match[1]}, which is not in marketingPricing.js or plans.js`);
    }
  }
  const faq = (slug, question) => getServicePage(slug).faq.find((item) => item.question === question).answer;
  const ads = faq("google-ads-management", "How much does Google Ads management cost?");
  for (const tier of googleAdsTiers) {
    assert.ok(ads.includes(formatCad(tier.monthly)) && ads.includes(formatCad(tier.setup)), `the Google Ads FAQ quotes ${tier.name}`);
  }
  const social = faq("social-media-management", "How much does social media management cost?");
  for (const tier of [...socialTiers, metaAdsAddOn]) {
    assert.ok(social.includes(formatCad(tier.monthly)) && social.includes(formatCad(tier.setup)), `the social FAQ quotes ${tier.name}`);
  }
  const bundles = faq("digital-growth-bundles", "How much does a bundle cost?");
  for (const bundle of Object.values(bundlePrices)) {
    assert.ok(bundles.includes(formatCad(bundle.oneTime)), "the bundle FAQ quotes each one-time fee");
    if (bundle.monthly) assert.ok(bundles.includes(formatCad(bundle.monthly)), "the bundle FAQ quotes each monthly fee");
  }
  assert.ok(faq("google-ads-management", "How much should I spend on Google Ads?").includes(formatCad(googleAdsRules.minimumAdBudget)));
});

test("Service JSON-LD offers match the published prices exactly, in CAD, with no ratings", () => {
  const offersFor = (slug) =>
    serviceSeoEntries.find((entry) => entry.path === `/services/${slug}`).jsonLd[0].hasOfferCatalog?.itemListElement || [];
  const monthlyOf = (offer) => offer.priceSpecification.find((spec) => spec.unitCode === "MON")?.price;
  const setupOf = (offer) => offer.priceSpecification.find((spec) => !spec.unitCode)?.price;

  const ads = offersFor("google-ads-management");
  assert.deepEqual(ads.map((offer) => [offer.name, offer.price, monthlyOf(offer), setupOf(offer)]),
    googleAdsTiers.map((tier) => [tier.name, tier.monthly, tier.monthly, tier.setup]));

  const social = offersFor("social-media-management");
  assert.deepEqual(social.slice(0, 4).map((offer) => [offer.name, monthlyOf(offer), setupOf(offer)]),
    [...socialTiers, metaAdsAddOn].map((tier) => [tier.name, tier.monthly, tier.setup]));
  assert.deepEqual(social.slice(4).map((offer) => offer.price), socialAddOns.map((addOn) => addOn.price));

  const bundles = offersFor("digital-growth-bundles");
  assert.deepEqual(bundles.map((offer) => [monthlyOf(offer), setupOf(offer)]),
    Object.values(bundlePrices).map((bundle) => [bundle.monthly || undefined, bundle.oneTime]));
  assert.equal(bundles[0].price, undefined, "Digital Launch has no standalone price: it is added to the website price");

  for (const offer of [...ads, ...social, ...bundles]) {
    assert.equal(offer.priceCurrency, marketingCurrency);
    for (const spec of offer.priceSpecification) {
      assert.equal(spec.priceCurrency, "CAD");
      assert.equal(spec.valueAddedTaxIncluded, false);
    }
  }
  assert.deepEqual(offersFor("video-production"), [], "video production publishes no offer price");
  const everyServiceSchema = JSON.stringify(serviceSeoEntries.map((entry) => entry.jsonLd));
  assert.doesNotMatch(everyServiceSchema, /aggregateRating|"@type":"Review"/, "no ratings or reviews in service JSON-LD");
});
