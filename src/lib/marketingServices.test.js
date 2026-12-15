// Guards for the marketing services that lead with a free consultation
// (Google Ads, social media, video production, bundles). Google Ads, social
// media and the bundles publish prices from marketingPricing.js (owner
// approval, 13 Dec 2026; see marketingPricing.test.js); video production is
// priced on request and never shows a figure. Every page says that ad spend
// goes directly to Google or Meta, and none promises results or claims a
// platform partnership.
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
const onRequest = consultation.filter((service) => service.pricing.onRequest);
const published = consultation.filter((service) => service.pricing.published);
const text = (service) => JSON.stringify(service);
// Statements only: FAQ questions ("Do you guarantee…?") are not claims.
const statements = (service) =>
  JSON.stringify({ ...service, faq: service.faq.map((item) => item.answer) });

test("the marketing services exist; three publish prices and video is on request", () => {
  const slugs = consultation.map((service) => service.slug).sort();
  assert.deepEqual(slugs, ["digital-growth-bundles", "google-ads-management", "social-media-management", "video-production"]);
  assert.deepEqual(published.map((service) => service.slug).sort(), ["digital-growth-bundles", "google-ads-management", "social-media-management"]);
  assert.deepEqual(onRequest.map((service) => service.slug), ["video-production"]);
  for (const service of consultation) {
    assert.equal(service.group, "marketing", `${service.slug} belongs in the digital marketing group`);
    assert.ok(!service.pricing.plans?.length && !service.pricing.builder?.length, `${service.slug} must not reuse a website plan price card`);
  }
  for (const service of onRequest) {
    assert.match(service.pricing.lead, /on request after a free consultation/i);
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

test("no figure, currency or percentage appears in copy priced on request", () => {
  for (const service of onRequest) {
    const copy = text(service);
    assert.doesNotMatch(copy, /\$|\bCAD\b|\bUSD\b|\d+\s?%|per month|\/mo\b/i, `${service.slug} publishes a price-like figure`);
  }
});

test("video production says it involves no ad spend, and any later ad budget goes to the platform", () => {
  const video = servicePages.find((service) => service.slug === "video-production");
  assert.match(video.pricing.note, /no ad spend/i);
  assert.match(video.pricing.note, /paid directly to the platform and is not part of our fee/);
});

test("ad spend is always described as paid directly to the platform", () => {
  for (const service of published) {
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
    // "unlimited" and "24/7" may appear only to rule them out ("not 24/7", "never unlimited").
    for (const match of copy.matchAll(/[^.!?"]*\b(unlimited|24\/7)[^.!?"]*/gi)) {
      assert.match(match[0], /\b(no|not|never)\b/i, `${service.slug}: "${match[0].trim()}" reads like an unlimited or 24/7 promise`);
    }
    assert.doesNotMatch(copy, /viral(?! posts\.)/i, `${service.slug} uses a viral claim`);
  }
});

test("the Google Ads page links Google's third-party advertiser guide", () => {
  const ads = servicePages.find((service) => service.slug === "google-ads-management");
  const links = ads.sections.flatMap((section) => section.links || []);
  assert.ok(links.some((link) => link.href === "https://support.google.com/adspolicy/answer/9457109"));
});

test("the digital marketing group is listed and labels route to the new pages", () => {
  const group = servicesByGroup().find((item) => item.id === "marketing");
  assert.equal(group?.services.length, 4);
  assert.equal(servicePathForLabel("Video production"), "/services/video-production");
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
    // Figures live only in marketingPricing.js (pkg.pricing); the package
    // copy itself types none.
    const { pricing, ...copyOnly } = pkg;
    const copy = JSON.stringify(copyOnly);
    assert.ok(pricing?.adSpendNote, `${pkg.name} has a published price card`);
    // The approved $25 hourly maintenance rate (plans.js) is the one exception.
    assert.doesNotMatch(copy, /\$(?!25 an hour)|\bCAD\b|discount|cheaper/i, `${pkg.name} types a price outside marketingPricing.js`);
    assert.doesNotMatch(copy, /unlimited|24\/7|within \w+ hours|guarantee(?!d)/i, `${pkg.name} makes an unlimited, response-time or guarantee claim`);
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

test("community management is a bounded service: responsibilities, platforms, hours and limits", () => {
  const social = servicePages.find((service) => service.slug === "social-media-management");
  const addOn = social.addOn;
  assert.equal(addOn.id, "community-management");
  assert.deepEqual(addOn.groups.map((group) => group.key), ["responsibilities", "platforms", "hours", "limits"]);
  const groupText = (key) => addOn.groups.find((group) => group.key === key).items.join(" ");
  assert.match(groupText("responsibilities"), /approve/);
  assert.match(groupText("responsibilities"), /spam/);
  assert.match(groupText("responsibilities"), /complaints, reviews, refund requests and any legal, medical or safety matter to you the same business day/);
  assert.match(groupText("responsibilities"), /weekly summary/);
  // Only platforms the page already lists as supported.
  for (const platform of ["Instagram", "Facebook", "LinkedIn", "TikTok", "YouTube"]) {
    assert.match(groupText("platforms"), new RegExp(platform));
    assert.match(social.sections[0].body, new RegExp(platform));
  }
  assert.match(groupText("hours"), /Eastern-time business hours, Monday to Friday/);
  assert.match(groupText("hours"), /No evenings, weekends or statutory holidays unless separately quoted/);
  assert.match(groupText("hours"), /within 1 business day/);
  assert.match(groupText("limits"), /Not a 24\/7 service, and not unlimited/);
  assert.match(groupText("limits"), /No crisis PR, legal or medical advice/);
  assert.match(groupText("limits"), /No buying followers/);
  assert.match(groupText("limits"), /approve replies on sensitive topics/);
  assert.match(groupText("limits"), /ownership of your accounts and your own admin access/);
  assert.match(addOn.lead, /never 24\/7 and never unlimited/);
  // The FAQ and the summary (Service JSON-LD description) say the same thing.
  const faq = social.faq.find((item) => item.question === "Do you reply to comments and messages?");
  assert.match(faq.answer, /never a 24\/7 or unlimited service/);
  assert.match(social.summary, /never around the clock/);
  assert.doesNotMatch(JSON.stringify(social), /Replying to comments and messages is not part/, "the old 'no replies' line is gone");
});

test("video production: remote-first, honest voice-over, no promised shoots or results", () => {
  const video = servicePages.find((service) => service.slug === "video-production");
  const titles = video.deliverables.map((item) => item.title.toLowerCase()).join(" | ");
  for (const item of ["promotional videos", "website walkthrough", "social media videos", "voice-over", "motion graphics and captions"]) {
    assert.ok(titles.includes(item), `video deliverables cover "${item}"`);
  }
  const copy = text(video);
  assert.match(copy, /synthetic \(AI text-to-speech\)/);
  assert.match(copy, /never presented as a human recording/);
  assert.match(copy, /only by custom arrangement and quotation/);
  assert.doesNotMatch(copy, /we (will )?film on location|on-site shoot included/i);
  assert.match(copy, /No guaranteed views, reach, followers or leads/);
  assert.equal(video.ctaLabel, "Request a Free Consultation");
  assert.deepEqual(video.relatedProjects, []);
  const social = servicePages.find((service) => service.slug === "social-media-management");
  const bundles = servicePages.find((service) => service.slug === "digital-growth-bundles");
  for (const page of [social, bundles]) {
    const links = page.sections.flatMap((section) => section.links || []).map((link) => link.to);
    assert.ok(links.includes("/services/video-production"), `${page.slug} links to video production`);
  }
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

// Google Ads, social media and the bundles have published prices since
// 13 Dec 2026, so neither their pages nor anything that describes them may
// still say they are priced on request.
test("nothing describes a service with published prices as priced on request", async () => {
  const { readFileSync } = await import("node:fs");
  const read = (file) => readFileSync(new URL(file, import.meta.url), "utf8");
  const pricedOnRequest = /pric(?:ed|ing) (?:is )?(?:available )?on request/i;
  for (const service of published) {
    assert.doesNotMatch(text(service), /on request/i, `${service.slug} has published prices but says "on request"`);
  }
  const publishedNames = /Google Ads|social media|Complete Digital Partnership|Business Growth|Digital Launch|bundle/i;
  for (const service of servicePages.filter((item) => !item.pricing?.onRequest)) {
    for (const sentence of text(service).split(/(?<=[.!?])\s+|","/)) {
      if (publishedNames.test(sentence)) assert.doesNotMatch(sentence, pricedOnRequest, `${service.slug}: ${sentence}`);
    }
  }
  // The package section lead on the service page and in its prerendered snapshot.
  for (const file of ["../pages/ServiceDetail.jsx", "../../scripts/seo-hardening.mjs"]) {
    const source = read(file);
    assert.doesNotMatch(source, /Pricing is on request: your written proposal/, `${file} still says the packages are priced on request`);
    assert.doesNotMatch(source, /Google Ads and social media management \(priced on request\)/, `${file} still says marketing is priced on request`);
  }
  const { googleAdsCostCanadaPost } = await import("../data/blogArticles/googleAdsCostCanada.js");
  assert.doesNotMatch(JSON.stringify(googleAdsCostCanadaPost.faq), pricedOnRequest);
});

test("the small-business page shows each package's audience and features from plans.js", async () => {
  const { servicePricingItems } = await import("../data/servicePages.js");
  const { pricingPlans } = await import("../data/plans.js");
  const smallBusiness = servicePages.find((service) => service.slug === "small-business-websites");
  for (const item of servicePricingItems(smallBusiness)) {
    const plan = pricingPlans.find((entry) => `plan-${entry.key}` === item.key);
    assert.equal(item.bestFor, plan.bestFor);
    assert.deepEqual(item.features, plan.features);
  }
  const design = servicePages.find((service) => service.slug === "website-design");
  assert.ok(servicePricingItems(design).every((item) => item.bestFor === undefined), "plan details stay opt-in");
});

test("the redesign page lists the audit groups and labels its related work honestly", async () => {
  const { AUDIT_GROUPS } = await import("./websiteAudit.js");
  const redesign = servicePages.find((service) => service.slug === "website-redesign");
  const audit = redesign.sections.find((section) => section.heading === "Start with a free website audit");
  assert.deepEqual(audit.bullets, AUDIT_GROUPS.map((group) => group.label));
  assert.ok(audit.links.some((link) => link.to === "/free-website-audit"));
  assert.match(redesign.relatedWorkHeading, /none of these is a before-and-after redesign case study/);
});

test("the Moodle page names its process and links the customization guide", () => {
  const moodle = servicePages.find((service) => service.slug === "moodle-lms-development");
  assert.equal(moodle.processHeading, "How a Moodle implementation runs");
  const customization = moodle.sections.find((section) => section.heading === "What Moodle customization covers");
  assert.ok(customization.links.some((link) => link.to === "/blog/moodle-customization-vs-custom-learning-platform"));
  assert.match(moodle.pricing.note, /not affiliated with or endorsed by Moodle HQ/);
});

test("the school websites page links the long-form school guides, at most six", () => {
  const school = servicePages.find((service) => service.slug === "school-websites");
  const slugs = school.guides.map((guide) => guide.slug);
  assert.ok(slugs.length <= 6);
  for (const slug of ["private-school-website-cost-canada", "online-enrolment-systems-private-schools", "school-website-accessibility-performance-ontario", "digital-marketing-private-schools-ontario"]) {
    assert.ok(slugs.includes(slug), `${slug} is missing from the school websites guides`);
  }
});

test("service guide lists stay short enough to scan", () => {
  for (const service of servicePages) {
    assert.ok((service.guides || []).length <= 6, `${service.slug} lists ${service.guides.length} guides`);
  }
});
