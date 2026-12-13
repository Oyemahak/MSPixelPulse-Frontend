// Guards for the services that have no approved price (Google Ads, social
// media, bundles). Their pages must never publish a figure, must say that ad
// spend goes directly to Google or Meta, and must not promise results or claim
// a platform partnership.
import test from "node:test";
import assert from "node:assert/strict";
import {
  isConsultationService,
  onRequestPricingFor,
  servicePages,
  servicePathForLabel,
  servicesByGroup,
} from "../data/servicePages.js";

const consultation = servicePages.filter(isConsultationService);
const text = (service) => JSON.stringify(service);
// Statements only: FAQ questions ("Do you guarantee…?") are not claims.
const statements = (service) =>
  JSON.stringify({ ...service, faq: service.faq.map((item) => item.answer) });

test("the marketing services exist and are priced on request", () => {
  const slugs = consultation.map((service) => service.slug).sort();
  assert.deepEqual(slugs, ["digital-growth-bundles", "google-ads-management", "social-media-management"]);
  for (const service of consultation) {
    assert.equal(service.group, "marketing", `${service.slug} belongs in the digital marketing group`);
    assert.equal(service.pricing.onRequest, true, `${service.slug} must be marked pricing on request`);
    assert.ok(!service.pricing.plans?.length && !service.pricing.builder?.length, `${service.slug} must not reuse a published plan price`);
    assert.match(service.pricing.lead, /on request after a free consultation/i);
  }
  for (const service of consultation) {
    const card = onRequestPricingFor(service);
    assert.doesNotMatch(JSON.stringify(card), /\d|\$/, `${service.slug} pricing card shows a figure`);
    assert.ok(card.points.length >= 3, `${service.slug} pricing card lists what the written plan states`);
  }
});

test("each page names the platform its ad budget is paid to", () => {
  const bySlug = Object.fromEntries(consultation.map((service) => [service.slug, service]));
  const ads = bySlug["google-ads-management"];
  const social = bySlug["social-media-management"];
  assert.doesNotMatch(text(ads), /\bMeta\b/, "the Google Ads page should name Google only");
  assert.match(ads.pricing.note, /directly to Google\b/);
  assert.equal(ads.pricing.adPayee, "Google");
  assert.doesNotMatch(text(social), /Google or Meta/, "the social page should name Meta, not Google");
  assert.match(social.pricing.note, /directly to Meta/);
  assert.match(social.pricing.adPayee, /^Meta/);
  assert.match(bySlug["digital-growth-bundles"].pricing.note, /directly to Google or Meta/);
});

test("no figure, currency or percentage appears in marketing service copy", () => {
  for (const service of consultation) {
    const copy = text(service);
    assert.doesNotMatch(copy, /\$|\bCAD\b|\bUSD\b|\d+\s?%|per month|\/mo\b/i, `${service.slug} publishes a price-like figure`);
  }
});

test("ad spend is always described as paid directly to the platform", () => {
  for (const service of consultation) {
    const pricingCopy = `${service.pricing.lead} ${service.pricing.note}`;
    assert.match(pricingCopy, /directly to (Google|Meta)/i, `${service.slug} must say ad spend is paid directly to Google or Meta`);
    assert.match(pricingCopy, /separate|never part/i, `${service.slug} must say ad spend is separate from our fee`);
  }
});

test("no guarantees and no platform partnership claims", () => {
  for (const service of consultation) {
    const copy = statements(service);
    for (const match of copy.matchAll(/[^.!?"]*\bguarantee[sd]?\b[^.!?"]*/gi)) {
      assert.match(match[0], /\b(no|not|never|wary)\b/i, `${service.slug}: "${match[0].trim()}" reads like a guarantee`);
    }
    for (const match of copy.matchAll(/[^.!?"]*\b(Google Partner|Premier Partner|Meta (Business )?Partner|certified)\b[^.!?"]*/gi)) {
      assert.match(match[0], /\b(no|not|does not)\b/i, `${service.slug}: "${match[0].trim()}" reads like a partnership claim`);
    }
    assert.doesNotMatch(copy, /\bunlimited\b(?![^"]*\bno\b)|24\/7|viral(?! posts\.)/i, `${service.slug} uses an unlimited, 24/7 or viral claim`);
  }
});

test("the Google Ads page links Google's third-party advertiser guide", () => {
  const ads = servicePages.find((service) => service.slug === "google-ads-management");
  const links = ads.sections.flatMap((section) => section.links || []);
  assert.ok(links.some((link) => link.href === "https://support.google.com/adspolicy/answer/9457109"));
});

test("the digital marketing group is listed and labels route to the new pages", () => {
  const group = servicesByGroup().find((item) => item.id === "marketing");
  assert.equal(group?.services.length, 3);
  assert.equal(servicePathForLabel("Google Ads"), "/services/google-ads-management");
  assert.equal(servicePathForLabel("Social media"), "/services/social-media-management");
  assert.equal(servicePathForLabel("Local SEO"), "/services/website-seo");
});

test("blog posts about consultation services show no case study", async () => {
  const { blogPosts } = await import("../data/blogPosts.js");
  const { relatedProjectFor, relatedServiceFor } = await import("../components/blog/relatedContent.js");
  const consultationPaths = new Set(consultation.map((service) => `/services/${service.slug}`));
  const posts = blogPosts.filter((post) => consultationPaths.has(relatedServiceFor(post).path));
  assert.ok(posts.length >= 5, "the Google Ads and social media guides point at the new services");
  for (const post of posts) {
    assert.equal(relatedProjectFor(post, relatedServiceFor(post).path), null, `${post.slug} must not show an unrelated case study`);
  }
});

test("consultation services list no published client work", () => {
  for (const service of consultation) {
    assert.deepEqual(service.relatedProjects, [], `${service.slug} has no client who bought this service yet`);
  }
});

// Owner decisions, 13 Dec 2026: packages, badges, Ads and social scope, CTAs.
test("the three packages have the approved names and honest scope", async () => {
  const { growthPackages, packageCtaLabel } = await import("../data/growthPackages.js");
  assert.deepEqual(growthPackages.map((pkg) => pkg.name), ["Digital Launch", "Business Growth", "Complete Digital Partnership"]);
  assert.equal(packageCtaLabel, "Discuss Your Business Goals");
  for (const pkg of growthPackages) {
    assert.ok(pkg.audience.startsWith("For "), `${pkg.name} states who it is for`);
    assert.ok(pkg.highlights.length >= 4 && pkg.highlights.length <= 6, `${pkg.name} card lists 4 to 6 inclusions`);
    assert.ok(pkg.includes.length >= pkg.highlights.length - 1, `${pkg.name} explains each inclusion`);
    assert.ok(pkg.notIncluded.length && pkg.limits.length && pkg.limitLine, `${pkg.name} lists exclusions and limits`);
    const copy = JSON.stringify(pkg);
    assert.doesNotMatch(copy, /\$|\bCAD\b|\d|save|saving|discount|cheaper|lower combined/i, `${pkg.name} shows a figure or a saving`);
    assert.doesNotMatch(copy, /unlimited|24\/7|within \w+ (hours|business days)|guarantee(?!d)/i, `${pkg.name} makes an unlimited, response-time or guarantee claim`);
  }
  assert.match(growthPackages[2].format, /ongoing monthly/i, "Complete Digital Partnership is an ongoing monthly relationship");
});

test("no New badges on the homepage growth cards", async () => {
  const { growthServices } = await import("../data/growthServices.js");
  for (const item of growthServices) assert.equal(item.badge, undefined, `${item.title} has a badge`);
});

test("the Google Ads page covers the agreed scope and makes no certification claim", () => {
  const ads = servicePages.find((service) => service.slug === "google-ads-management");
  const titles = ads.deliverables.map((item) => item.title.toLowerCase()).join(" | ");
  for (const item of [
    "account setup", "search campaign management", "local business advertising", "keyword and competitor research",
    "ad copy", "negative keyword management", "conversion tracking", "budget monitoring", "campaign optimization",
    "landing page recommendations", "performance reporting",
  ]) {
    assert.ok(titles.includes(item), `Google Ads deliverables cover "${item}"`);
  }
  assert.doesNotMatch(text(ads), /certified|certification/i);
});

test("social media separates organic work from Meta-only paid social", () => {
  const social = servicePages.find((service) => service.slug === "social-media-management");
  const headings = social.sections.map((section) => section.heading);
  assert.ok(headings.includes("Organic social media management"));
  assert.ok(headings.includes("Paid social: Meta Ads only"));
  assert.equal(social.pricing.adPayee, "Meta");
  for (const platform of ["Instagram", "Facebook", "LinkedIn", "TikTok", "YouTube"]) {
    assert.match(social.sections[0].body, new RegExp(platform));
  }
  assert.doesNotMatch(text(social), /certified|certification/i);
});

test("primary actions follow the owner's table", async () => {
  const { serviceActions } = await import("../data/servicePages.js");
  const bySlug = Object.fromEntries(servicePages.map((service) => [service.slug, serviceActions(service)]));
  for (const slug of [
    "web-development", "website-design", "wordpress-development", "react-development", "ui-ux-design",
    "small-business-websites", "website-redesign", "ecommerce-development", "school-websites",
  ]) {
    assert.equal(bySlug[slug].hero[0], "demo", `${slug} leads with the free website demo`);
  }
  assert.equal(bySlug["google-ads-management"].contactLabel, "Request a Free Consultation");
  assert.equal(bySlug["social-media-management"].contactLabel, "Request a Free Consultation");
  assert.equal(bySlug["digital-growth-bundles"].contactLabel, "Discuss Your Business Goals");
  assert.equal(bySlug["website-maintenance"].hero[0], "contact");
  assert.equal(bySlug["website-maintenance"].contactLabel, "Request a Personalized Quote");
  assert.equal(bySlug["website-seo"].hero[0], "audit");
  assert.equal(bySlug["website-accessibility"].hero[0], "audit");
});

test("website maintenance keeps the approved hourly rate", async () => {
  const { servicePricingItems } = await import("../data/servicePages.js");
  const maintenance = servicePages.find((service) => service.slug === "website-maintenance");
  assert.match(servicePricingItems(maintenance).map((item) => item.priceLine).join(" "), /\$25 CAD \/ hour/);
});

test("the maintenance plan button matches the service page's quote action", async () => {
  const { pricingPlans } = await import("../data/plans.js");
  const maintenance = pricingPlans.find((plan) => plan.key === "maintenance");
  assert.equal(maintenance.cta, "Request a Personalized Quote");
  assert.equal(maintenance.price, 25);
});

test("social media management promises no comment or message replies", () => {
  const social = servicePages.find((service) => service.slug === "social-media-management");
  const withoutScopeFaq = {
    ...social,
    faq: social.faq.filter((item) => item.question !== "Do you reply to comments and messages?"),
  };
  assert.doesNotMatch(JSON.stringify(withoutScopeFaq), /comment support|comments and messages|replies/i);
  const scopeFaq = social.faq.find((item) => item.question === "Do you reply to comments and messages?");
  if (scopeFaq) assert.equal(scopeFaq.answer, "Replying to comments and messages is not part of the standard service.");
});

test("bundle copy keeps Digital Launch one-time and describes work, not results", async () => {
  const { getGrowthPackage } = await import("../data/growthPackages.js");
  const bundles = servicePages.find((service) => service.slug === "digital-growth-bundles");
  assert.match(bundles.summary, /marketing set-up or ongoing marketing/);
  assert.equal(bundles.pricing.title, "What a website and marketing bundle costs");
  assert.match(bundles.process.at(-1).title, /monthly packages/);
  assert.doesNotMatch(bundles.pricing.highlights.join(" "), /more visibility|more inquiries|more leads|growth in/i);
  assert.equal(getGrowthPackage("digital-launch").oneTime, true);
  assert.equal(Boolean(getGrowthPackage("business-growth").oneTime), false);
});
