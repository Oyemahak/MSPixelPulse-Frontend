// /pricing card covers (owner request, 15 Dec 2026: "real icons and real
// visuals, not illustrations"): every card shows a real photo or a real
// screenshot, honestly labelled, and the platform logos appear only on the
// cards that sell that platform.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pricingCards, pricingCategories, pricingTrademarkNote } from "../data/pricingCatalog.js";
import { COVER_WIDTHS, coverLabels, coverSizes, pricingCoverKeys, pricingCovers } from "../data/pricingCovers.js";
import { brandLogos } from "../data/brandLogos.js";
import { PHOTO_BASE, sitePhotos } from "../data/sitePhotos.js";
import { projects } from "../data/projects.js";
import { isLiveClientWebsite, projectCategory } from "./portfolioStats.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const read = (relative) => readFileSync(path.join(root, relative), "utf8");
const cards = pricingCards();
const coverOf = (card) => pricingCovers[card.cover];

test("every pricing card has a cover whose image files exist", () => {
  assert.equal(cards.length, 20, "all cards are checked");
  for (const card of cards) {
    const cover = coverOf(card);
    assert.ok(cover, `${card.name}: cover "${card.cover}" is not in pricingCovers.js`);
    for (const width of COVER_WIDTHS) {
      for (const ext of ["avif", "webp"]) {
        const file = path.join(root, "public", `${cover.src}-${width}.${ext}`);
        assert.ok(existsSync(file), `${card.name}: ${cover.src}-${width}.${ext} is missing`);
      }
    }
  }
});

test("each card has its own image and no cover is unused", () => {
  const used = cards.map((card) => card.cover);
  assert.equal(new Set(used).size, used.length, "two cards share a cover key");
  const images = cards.map((card) => coverOf(card).src);
  assert.equal(new Set(images).size, images.length, "two cards show the same image");
  assert.deepEqual([...used].sort(), [...pricingCoverKeys].sort(), "a cover in pricingCovers.js is not used by any card");
});

test("cover images stay small: at most 40 KB at 480w, 80 KB at 800w", () => {
  for (const cover of Object.values(pricingCovers)) {
    for (const ext of ["avif", "webp"]) {
      assert.ok(statSync(path.join(root, "public", `${cover.src}-480.${ext}`)).size <= 40 * 1024, `${cover.src}-480.${ext} is over 40 KB`);
      assert.ok(statSync(path.join(root, "public", `${cover.src}-800.${ext}`)).size <= 80 * 1024, `${cover.src}-800.${ext} is over 80 KB`);
    }
  }
  // Every file in /media/pricing is used by a cover.
  const used = new Set(Object.values(pricingCovers).flatMap((cover) => COVER_WIDTHS.flatMap((width) => ["avif", "webp"].map((ext) => `${cover.src}-${width}.${ext}`))));
  for (const file of readdirSync(path.join(root, "public/media/pricing"))) {
    assert.ok(used.has(`/media/pricing/${file}`), `public/media/pricing/${file} is not used by any cover`);
  }
});

test("stock photos are labelled and described generically", () => {
  const reusedFiles = new Set(Object.values(sitePhotos).map((photo) => `${PHOTO_BASE}/${photo.file}`));
  for (const [key, cover] of Object.entries(pricingCovers)) {
    assert.ok(Object.hasOwn(coverLabels, cover.kind), `${key}: unknown kind ${cover.kind}`);
    assert.ok(cover.alt.length > 15, `${key} has a meaningful alt`);
    if (cover.kind !== "stock") continue;
    assert.ok(cover.src.startsWith("/media/pricing/") || reusedFiles.has(cover.src), `${key}: stock photo outside the licensed sets`);
    assert.doesNotMatch(cover.alt, /MSPixelPulse|\bour\b|\bclients?\b|founder|staff|testimonial/i, `${key}: alt presents a stock model as a real person`);
  }
});

test("screenshots say honestly whether a site is a live client website or a demo", () => {
  for (const [key, cover] of Object.entries(pricingCovers).filter(([, item]) => item.kind === "live" || item.kind === "demo")) {
    const slug = cover.src.replace("/media/pricing/site-", "");
    const project = projects.find((item) => item.slug === slug);
    assert.ok(project, `${key}: no project for ${slug}`);
    if (cover.kind === "live") assert.ok(isLiveClientWebsite(project), `${key}: ${slug} is not a live client website`);
    if (cover.kind === "demo") assert.equal(projectCategory(project), "demo", `${key}: ${slug} is not a demo website`);
    assert.ok(existsSync(path.join(root, "public/projects/screens", slug, "home-desktop-1440.webp")), `${key}: source screenshot missing`);
  }
  assert.equal(coverLabels.live, "Live client website");
  assert.equal(coverLabels.demo, "Demo website");
  assert.equal(coverLabels.stock, "Stock photo");
});

test("logos appear only on the cards that sell that platform", () => {
  const expected = {
    "google-ads-starter": ["googleAds"],
    "google-ads-growth": ["googleAds"],
    "google-ads-advanced": ["googleAds"],
    "social-essentials": ["facebook", "instagram"],
    "social-growth": ["facebook", "instagram"],
    "social-premium": ["facebook", "instagram"],
    "meta-ads-add-on": ["meta"],
    "business-growth": ["googleAds", "facebook", "instagram"],
    "complete-digital-partnership": ["googleAds", "facebook", "instagram"],
    "plan-moodle": ["moodle"],
  };
  for (const card of cards) {
    assert.deepEqual(coverOf(card).logos || [], expected[card.id] || [], `${card.name} shows the wrong logos`);
  }
  assert.deepEqual(Object.keys(expected).sort(), cards.filter((card) => coverOf(card).logos).map((card) => card.id).sort(), "an expected card is missing");
  const categoryOf = Object.fromEntries(cards.map((card) => [card.id, card.category]));
  for (const id of ["google-ads-starter", "google-ads-growth", "google-ads-advanced"]) assert.equal(categoryOf[id], "google-ads");
  for (const id of ["social-essentials", "social-growth", "social-premium", "meta-ads-add-on"]) assert.equal(categoryOf[id], "social-media");
  assert.equal(categoryOf["plan-moodle"], "custom-solutions");
});

test("brand logos are sanitized Simple Icons path data in the brand colour", () => {
  const source = read("src/data/brandLogos.js");
  assert.doesNotMatch(source, /<|script|javascript:|\bon[a-z]+\s*=|href|xlink|url\(/i, "brandLogos.js carries markup, scripts or links");
  assert.deepEqual(Object.keys(brandLogos).sort(), ["facebook", "googleAds", "instagram", "meta", "moodle"]);
  const brand = { googleAds: ["googleads", "Google Ads", "#4285F4"], meta: ["meta", "Meta", "#0467DF"], facebook: ["facebook", "Facebook", "#0866FF"], instagram: ["instagram", "Instagram", "#FF0069"], moodle: ["moodle", "Moodle", "#F98012"] };
  for (const [key, logo] of Object.entries(brandLogos)) {
    assert.deepEqual(Object.keys(logo).sort(), ["hex", "path", "slug", "title", "viewBox"], `${key} has extra fields`);
    assert.deepEqual([logo.slug, logo.title, logo.hex], brand[key], `${key}: slug, name or colour changed`);
    assert.equal(logo.viewBox, "0 0 24 24", `${key}: viewBox changed (logo distorted?)`);
    assert.match(logo.path, /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s-]+$/, `${key}: path data has unexpected characters`);
  }
});

test("cover sizes follow the 1, 2, 3 and 4 card layouts", () => {
  assert.match(coverSizes(1), /^\(min-width: 1100px\) 32rem, \(min-width: 640px\) 34rem, calc\(100vw - 2rem\)$/);
  assert.match(coverSizes(3), /\(min-width: 1280px\) 395px/);
  assert.match(coverSizes(4), /\(min-width: 1280px\) 292px/);
  for (const count of [2, 3, 4]) assert.match(coverSizes(count), /\(min-width: 640px\) calc\(50vw - 2rem\), calc\(100vw - 2rem\)$/);
  assert.ok(pricingCategories.every((category) => category.cards.length <= 4));
});

test("the trademark line is on the page and in its prerendered snapshot", () => {
  assert.equal(
    pricingTrademarkNote,
    "Google Ads, Meta, Facebook, Instagram and Moodle are trademarks of their respective owners. MSPixelPulse is an independent agency and is not affiliated with or endorsed by them.",
  );
  assert.match(read("src/pages/Pricing.jsx"), /<p className="pricing-trademark-note">\{pricingTrademarkNote\}<\/p>/);
  const hardening = read("scripts/seo-hardening.mjs");
  const snapshot = hardening.slice(hardening.indexOf("function renderPricingSnapshot"), hardening.indexOf("function renderContactSnapshot"));
  assert.match(snapshot, /<p>\$\{escapeHtml\(pricingTrademarkNote\)\}<\/p>/, "renderPricingSnapshot prints the trademark line");
  // After `npm run build`, the prerendered page itself.
  for (const built of ["dist/pricing.html", "dist/pricing/index.html"].map((file) => path.join(root, file)).filter(existsSync)) {
    assert.ok(readFileSync(built, "utf8").includes(pricingTrademarkNote), `${built} has the trademark line`);
  }
});

test("no illustration code is left", () => {
  const files = ["src/data/pricingCovers.js", "src/components/pricing/PricingCover.jsx", "src/styles/pricing-simple.css", "src/data/pricingCatalog.js", "src/components/pricing/PricingCategories.jsx"];
  for (const file of files) {
    const source = read(file);
    assert.doesNotMatch(source, /pricingCoverArt|pricingCoverViewBox|pricingCoverClasses|--cv-|drawing/, `${file} still has illustration code`);
  }
  assert.doesNotMatch(read("src/components/pricing/PricingCover.jsx"), /<(rect|circle|text|g)\b/, "PricingCover.jsx still draws shapes");
});
