// /pricing (owner brief, 15 Dec 2026): seven categories of simple cards.
// Every price must equal the approved data, every card must lead to the
// Contact page with a resolvable interest, essential charges must be on the
// card, and no component may type its own price.
import test, { after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { createServer } from "vite";
import { planAddons, planBuilderServices, pricingPlans } from "../data/plans.js";
import {
  bundlePrices,
  formatCad,
  googleAdsTiers,
  marketingPublishedAmounts,
  metaAdsAddOn,
  socialAddOns,
  socialTiers,
} from "../data/marketingPricing.js";
import { growthPackages } from "../data/growthPackages.js";
import {
  buildPricingCategories,
  cardContactHref,
  helpMeChoose,
  pricingCards,
  pricingCategories,
  pricingCtas,
  pricingHero,
  pricingTrustStrip,
} from "../data/pricingCatalog.js";
import { contactHrefFor, resolveInterestId } from "./contactInterest.js";
import { coverLabels, coverSizes, pricingCovers } from "../data/pricingCovers.js";
import { packageRules } from "../data/growthPackages.js";
import { trustPointItems } from "../data/trustPoints.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const read = (relative) => readFileSync(path.join(root, relative), "utf8");
const cards = pricingCards();
const cardById = new Map(cards.map((card) => [card.id, card]));

/* ── Structure ──────────────────────────────────────────────────────── */

test("the page has the seven owner categories, in order", () => {
  assert.deepEqual(pricingCategories.map((category) => category.title), [
    "Websites",
    "Online Stores",
    "Website Updates & Support",
    "Google Ads",
    "Social Media",
    "Business Growth Packages",
    "Custom Business Solutions",
  ]);
  for (const category of pricingCategories) {
    assert.ok(category.cards.length >= 1, `${category.title} has no card`);
    assert.match(category.id, /^[a-z-]+$/);
    assert.ok(category.learnMore?.to.startsWith("/services/"), `${category.title} links to its service page`);
  }
  assert.equal(new Set(cards.map((card) => card.id)).size, cards.length, "card ids are unique");
});

test("the hero uses the owner's heading and description", () => {
  assert.equal(pricingHero.title, "Big ideas. Simple pricing.");
  assert.equal(pricingHero.description, "Professional websites, powerful digital solutions and ongoing support — all designed around your business.");
});

/* ── Prices equal the data ──────────────────────────────────────────── */

test("every website plan is on the page once, at its approved price", () => {
  for (const plan of pricingPlans) {
    const card = cardById.get(`plan-${plan.key}`);
    assert.ok(card, `${plan.name} is missing`);
    assert.equal(card.price.amount, plan.price, plan.name);
    assert.equal(card.price.display, formatCad(plan.price), plan.name);
    assert.equal(card.price.from, plan.pricePrefix === "From", `${plan.name}: "from" only where the data says so`);
    assert.equal(card.price.unit, /hour/.test(plan.priceSuffix) ? "per hour" : "one-time", plan.name);
    assert.equal(card.name, plan.name);
  }
});

test("Google Ads, social media and Meta Ads cards show the approved monthly and setup fees", () => {
  for (const tier of [...googleAdsTiers, ...socialTiers, metaAdsAddOn]) {
    const card = cardById.get(tier.key);
    assert.ok(card, `${tier.name} is missing`);
    assert.equal(card.price.amount, tier.monthly, tier.name);
    assert.equal(card.price.display, formatCad(tier.monthly), tier.name);
    assert.equal(card.price.unit, "per month", tier.name);
    assert.equal(card.price.from, false, `${tier.name} is a fixed fee, not "from"`);
    assert.ok(card.costs.includes(`+ ${formatCad(tier.setup)} setup`), `${tier.name} shows its setup fee on the card`);
    assert.deepEqual(card.details.features, tier.includes, `${tier.name} details list everything included`);
  }
});

test("the three packages show the approved bundle fees", () => {
  for (const pkg of growthPackages) {
    const bundle = bundlePrices[pkg.key];
    const card = cardById.get(pkg.key);
    assert.ok(card, `${pkg.name} is missing`);
    if (bundle.monthly) {
      assert.equal(card.price.amount, bundle.monthly);
      assert.equal(card.price.display, formatCad(bundle.monthly));
      assert.equal(card.price.unit, "per month");
      assert.ok(card.costs.includes(`+ ${formatCad(bundle.oneTime)} setup`), `${pkg.name} shows its setup fee`);
    } else {
      assert.equal(card.price.amount, bundle.oneTime);
      assert.equal(card.price.display, formatCad(bundle.oneTime));
      assert.equal(card.price.unit, "one-time");
      assert.match(card.price.prefix, /website's price \+/, `${pkg.name} says the fee is added to the website price`);
    }
    assert.ok(card.details.finePrint.includes(pkg.pricing.breakdown), `${pkg.name} details carry the price breakdown`);
  }
});

test("custom development cards use the published starting price; video stays a custom quote", () => {
  const custom = planBuilderServices.find((item) => item.id === "custom-development");
  for (const id of ["client-portal-development", "business-automation"]) {
    const card = cardById.get(id);
    assert.equal(card.price.amount, custom.basePrice);
    assert.equal(card.price.display, formatCad(custom.basePrice));
    assert.equal(card.price.from, true);
  }
  const video = cardById.get("video-production");
  assert.equal(video.price.custom, true);
  assert.equal(video.price.amount, null);
  assert.doesNotMatch(JSON.stringify(video), /\$\s?\d/, "a custom quote shows no figure");
  assert.equal(video.cta, pricingCtas.talkToUs);
});

test("add-on prices come from the data", () => {
  const websites = pricingCategories.find((category) => category.id === "websites");
  assert.deepEqual(websites.extras.items.map((item) => [item.name, item.price]), planAddons.map((addon) => [addon.label, formatCad(addon.price)]));
  const social = pricingCategories.find((category) => category.id === "social-media");
  assert.deepEqual(social.extras.items.map((item) => [item.name, item.price, item.unit]), socialAddOns.map((addOn) => [addOn.name, formatCad(addOn.price), addOn.unit]));
});

test("saved editorial content can rename a plan but never change its price", () => {
  const categories = buildPricingCategories({ plans: pricingPlans.map((plan) => ({ ...plan, name: `${plan.name} (edited)` })) });
  const starter = pricingCards(categories).find((card) => card.id === "plan-starter");
  assert.equal(starter.name, "Starter Business Website (edited)");
  assert.equal(starter.price.amount, pricingPlans.find((plan) => plan.key === "starter").price);
});

/* ── Calls to action ────────────────────────────────────────────────── */

test("every card leads to the Contact page with an interest that resolves to that card", () => {
  for (const card of cards) {
    assert.equal(cardContactHref(card), contactHrefFor(card.id));
    const interest = resolveInterestId(card.id);
    assert.ok(interest, `${card.name}: ${card.id} does not resolve on the Contact page`);
    assert.equal(interest.id, card.id);
    assert.equal(interest.label, card.name, `${card.id} shows "${interest.label}" in the "You're asking about" chip`);
    const expected = card.price.custom ? pricingCtas.talkToUs : pricingCtas.getStarted;
    assert.equal(card.cta, expected, `${card.name} button label`);
  }
  assert.equal(pricingCtas.getStarted, "Get Started");
  assert.equal(pricingCtas.details, "View Package Details");
});

test("Help Me Choose records the pricing page as its source", () => {
  assert.equal(helpMeChoose.interest, "help-me-choose");
  assert.equal(resolveInterestId(helpMeChoose.interest).label, helpMeChoose.interestLabel);
  assert.equal(helpMeChoose.source, "pricing_page");
  assert.equal(helpMeChoose.leadType, "pricing_help");
});

/* ── Essential costs and plain language ─────────────────────────────── */

test("essential charges are on the card face, not only in the details", () => {
  for (const card of cards) {
    assert.ok(card.costs.includes("Plus applicable taxes"), `${card.name} mentions taxes`);
    if (card.price.unit === "per month") assert.ok(card.costs.includes("3\u2011month minimum"), `${card.name} states the minimum term`);
  }
  for (const tier of googleAdsTiers) assert.ok(cardById.get(tier.key).costs.includes("Ad spend paid directly to Google"));
  assert.ok(cardById.get(metaAdsAddOn.key).costs.includes("Ad spend paid directly to Meta"));
  for (const key of ["business-growth", "complete-digital-partnership"]) assert.ok(cardById.get(key).costs.includes("Ad spend paid directly to Google"));
  for (const key of ["one-page", "starter", "growth"]) assert.ok(cardById.get(`plan-${key}`).costs.some((item) => /hosting/i.test(item)));
  assert.ok(cardById.get("business-growth").costs.includes("Website billed separately"));
});

test("cards stay short and plain", () => {
  const jargon = /\b(CRO|SERP|omnichannel|API|APIs|plugin|framework|conversion rate|remarketing|LMS|UI|UX|SEO)\b/;
  for (const card of cards) {
    assert.ok(card.benefits.length >= 3 && card.benefits.length <= 5, `${card.name} has ${card.benefits.length} benefits`);
    for (const line of [card.tagline, ...card.benefits]) {
      assert.ok(line.length <= 70, `${card.name}: "${line}" is too long for a card`);
      assert.doesNotMatch(line, jargon, `${card.name}: "${line}" uses jargon`);
    }
    assert.ok(card.costs.join(" · ").length <= 120, `${card.name}: the charges line is too long`);
    assert.ok(card.details.features.length || card.details.lead, `${card.name} has package details`);
  }
});

test("the trust strip repeats statements the site already makes", () => {
  assert.ok(pricingTrustStrip[0].includes("Canadian dollars"));
  for (const item of pricingTrustStrip.slice(1)) {
    assert.ok(packageRules.includes(item) || Object.values(trustPointItems).some((point) => point.title === item), `"${item}" is not an existing site statement`);
  }
  assert.doesNotMatch(pricingTrustStrip.join(" "), /\d+\s*(clients|reviews|stars|years)|rated|award|certified|guarantee/i);
});

test("no price, discount or urgency is typed in the /pricing page, its components or its catalogue", () => {
  const published = [...marketingPublishedAmounts(), ...pricingPlans.map((plan) => plan.price), ...planAddons.map((addon) => addon.price)].filter((amount) => amount >= 25);
  for (const file of ["src/pages/Pricing.jsx", "src/components/pricing/PricingCategories.jsx", "src/data/pricingCatalog.js"]) {
    const source = read(file);
    assert.doesNotMatch(source, /\$\s?\d/, `${file} types a dollar figure`);
    assert.doesNotMatch(source, /\bwas \$|limited time|only \d+ left|% off|\bsave \d/i, `${file} uses discount or urgency wording`);
    for (const amount of published) {
      assert.doesNotMatch(source, new RegExp(`(?<![\\w.-])${amount}(?![\\w.])`), `${file} types the price ${amount}`);
    }
  }
  assert.doesNotMatch(read("src/components/pricing/PlanBuilder.jsx"), /\$\d/, "PlanBuilder reads its hourly rate from plans.js");
});

/* ── Rendered markup (the same component the snapshot prerenders) ───── */

const vite = await createServer({
  root,
  configFile: path.join(root, "vite.config.js"),
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true, include: [] },
});
after(() => vite.close());
const { default: PricingCategories, PricingCategoryNav } = await vite.ssrLoadModule("/src/components/pricing/PricingCategories.jsx");
const render = (Component) => renderToStaticMarkup(createElement(MemoryRouter, null, createElement(Component, {})));
const html = render(PricingCategories);
const navHtml = render(PricingCategoryNav);
const decode = (text) => text.replaceAll("&amp;", "&").replaceAll("&#x27;", "'").replaceAll("&quot;", '"');
const text = decode(html);
// React escapes "&" and "'" in attributes; match the alt as rendered.
const decodeless = (alt) => alt.replaceAll("&", "&amp;").replaceAll("'", "&#x27;").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const category = (card) => pricingCategories.find((item) => item.id === card.category);

test("rendered cards show every price, heading, button and details", () => {
  for (const category of pricingCategories) {
    assert.ok(text.includes(`<h2 id="${category.id}-title">${category.title}</h2>`), `${category.title} H2`);
    assert.ok(html.includes(`<section id="${category.id}"`), `${category.title} anchor`);
    assert.ok(navHtml.includes(`href="#${category.id}"`), `${category.title} category link`);
  }
  for (const card of cards) {
    assert.ok(text.includes(`>${card.name}</h3>`), `${card.name} H3`);
    assert.ok(text.includes(`<strong class="pc-price-amount">${card.price.display}</strong>`), `${card.name} price ${card.price.display}`);
    assert.ok(html.includes(`href="${cardContactHref(card).replaceAll("&", "&amp;")}"`), `${card.name} button link`);
    assert.ok(text.includes(`aria-label="${card.cta}: ${card.name}"`), `${card.name} button label`);
    for (const item of card.costs) assert.ok(text.includes(item), `${card.name} charge: ${item}`);
    for (const item of card.details.features) assert.ok(text.includes(item), `${card.name} detail: ${item}`);
  }
  for (const item of [...planAddons.map((addon) => formatCad(addon.price)), ...socialAddOns.map((addOn) => formatCad(addOn.price))]) {
    assert.ok(text.includes(item), `add-on price ${item}`);
  }
  const detailsCount = (html.match(/<details class="pc-details">/g) || []).length;
  assert.equal(detailsCount, cards.length, "one details accordion per card");
  assert.equal((text.match(/View Package Details/g) || []).length, cards.length);
  assert.ok(html.includes('id="digital-marketing-pricing"'), "older /pricing#digital-marketing-pricing links still land");
  assert.equal((html.match(/<h1/g) || []).length, 0, "the cards add no H1");
  assert.equal((html.match(/<h4/g) || []).length, 0, "cards use H3 only");
});

test("each card opens with one real photo or screenshot; the heading still names the card", () => {
  const articles = html.split("<article ").slice(1);
  assert.equal(articles.length, cards.length);
  for (const [index, article] of articles.entries()) {
    const card = cards[index];
    const cover = pricingCovers[card.cover];
    const figure = article.slice(article.indexOf("<figure"), article.indexOf("</figure>") + 9);
    assert.equal((article.match(/class="pc-cover"/g) || []).length, 1, `${card.name} has one cover`);
    assert.ok(article.includes(`<figure class="pc-cover" data-cover="${card.cover}" data-kind="${cover.kind}">`), `${card.name} cover`);
    assert.ok(article.startsWith(`class="pc-card${card.highlight ? " is-highlighted" : ""}" aria-labelledby="pc-${card.id}"`), `${card.name} is named by its heading`);
    assert.ok(article.indexOf("pc-cover") < article.indexOf("<h3"), `${card.name} cover sits above the heading`);
    assert.doesNotMatch(figure, /<h\d|<a |<button|tabindex/, `${card.name} cover has no heading or control`);
    // AVIF first, then WebP, a sized lazy image and its honesty label.
    assert.ok(figure.indexOf('type="image/avif"') < figure.indexOf('type="image/webp"'), `${card.name}: AVIF before WebP`);
    assert.match(figure, new RegExp(`<img src="${cover.src}-800\\.webp" alt="${decodeless(cover.alt)}" width="800" height="533" loading="lazy" decoding="async"`), `${card.name}: sized, lazy image with alt`);
    assert.ok(figure.includes(`sizes="${coverSizes(category(card).cards.length)}"`), `${card.name}: sizes for its grid`);
    assert.ok(decode(figure).includes(`<figcaption class="pc-cover-label">${coverLabels[cover.kind]}</figcaption>`), `${card.name}: "${coverLabels[cover.kind]}" label`);
    if (cover.kind === "stock") assert.ok(figure.includes(">Stock photo</figcaption>"), `${card.name}: stock photo label`);
    // Logos: only the expected ones, hidden from assistive technology (the card text names the service).
    const logos = [...figure.matchAll(/data-logo="([^"]+)"/g)].map((match) => match[1]);
    assert.deepEqual(logos, cover.logos || [], `${card.name} logos`);
    if (logos.length) assert.match(figure, /<span class="pc-cover-logos" aria-hidden="true">/);
    assert.doesNotMatch(figure, /<script|\son[a-z]+=|javascript:/i, `${card.name}: cover markup is inert`);
  }
  const plain = renderToStaticMarkup(createElement(MemoryRouter, null, createElement(PricingCategories, { covers: false })));
  assert.ok(!plain.includes("pc-cover"), "the prerendered text snapshot leaves the covers out");
  assert.equal(plain, html.replace(/<figure class="pc-cover"[\s\S]*?<\/figure>/g, ""), "covers change nothing else");
});

