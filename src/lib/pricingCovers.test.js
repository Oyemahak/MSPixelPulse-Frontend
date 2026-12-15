// /pricing card covers (owner decision, 15 Dec 2026): every card gets an
// original drawing, with no third-party brand marks and no claimed results.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pricingCards, pricingCategories } from "../data/pricingCatalog.js";
import { pricingCoverArt, pricingCoverClasses, pricingCoverKeys, pricingCoverViewBox } from "../data/pricingCovers.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const coverFiles = ["src/data/pricingCovers.js", "src/components/pricing/PricingCover.jsx"];
const cards = pricingCards();

// Every shape in a drawing, groups flattened.
const flatten = (shapes) => shapes.flatMap((shape) => (shape[0] === "g" ? flatten(shape[2]) : [shape]));
const classOf = (shape) => ({ r: shape[6], c: shape[4], p: shape[2], t: shape[4] })[shape[0]];

test("every pricing card has a cover that exists", () => {
  assert.ok(cards.length >= 20, "all cards are checked");
  for (const card of cards) {
    assert.equal(typeof card.cover, "string", `${card.name} names a cover`);
    assert.ok(Object.hasOwn(pricingCoverArt, card.cover), `${card.name}: cover "${card.cover}" is not in pricingCovers.js`);
    assert.ok(pricingCoverArt[card.cover].length >= 5, `${card.name}: cover "${card.cover}" is empty`);
  }
});

test("each card has its own cover and no cover is unused", () => {
  const used = cards.map((card) => card.cover);
  assert.equal(new Set(used).size, used.length, "two cards share a cover");
  assert.deepEqual([...used].sort(), [...pricingCoverKeys].sort(), "a cover in pricingCovers.js is not used by any card");
});

test("tiers in the same category get different drawings", () => {
  for (const category of pricingCategories) {
    const drawings = category.cards.map((card) => JSON.stringify(pricingCoverArt[card.cover]));
    assert.equal(new Set(drawings).size, drawings.length, `${category.title}: two tiers look the same`);
  }
});

test("covers use only known shapes and themed classes", () => {
  const { width, height } = pricingCoverViewBox;
  for (const [key, art] of Object.entries(pricingCoverArt)) {
    for (const shape of flatten(art)) {
      assert.ok(["r", "c", "p", "t"].includes(shape[0]), `${key}: unknown shape ${shape[0]}`);
      assert.ok(pricingCoverClasses.includes(classOf(shape)), `${key}: unknown class ${classOf(shape)}`);
      for (const value of shape.slice(1)) {
        if (typeof value === "number") assert.ok(Number.isFinite(value) && value >= -40 && value <= Math.max(width, height) + 10, `${key}: odd number ${value}`);
      }
    }
    for (const shape of art.filter((item) => item[0] === "r")) {
      assert.ok(shape[1] >= 0 && shape[1] + shape[3] <= width, `${key}: rectangle outside the cover`);
      assert.ok(shape[2] >= 0 && shape[2] + shape[4] <= height, `${key}: rectangle outside the cover`);
    }
  }
});

test("cover text is only the Ad and Sponsored labels: no figures, ratings or claims", () => {
  const labels = new Set();
  for (const art of Object.values(pricingCoverArt)) {
    for (const shape of flatten(art).filter((item) => item[0] === "t")) labels.add(shape[3]);
  }
  assert.deepEqual([...labels].sort(), ["Ad", "Sponsored"]);
});

test("cover files contain no third-party brand names, marks or asset paths", () => {
  for (const file of coverFiles) {
    const source = readFileSync(path.join(root, file), "utf8");
    for (const term of ["google", "meta", "facebook", "instagram", "apple", "logo"]) {
      assert.ok(!source.toLowerCase().includes(term), `${file} mentions "${term}"`);
    }
    assert.doesNotMatch(source, /<image|href=|url\(|\.(png|jpe?g|webp|gif|svg)\b/i, `${file} loads an outside image`);
    assert.doesNotMatch(source, /#[0-9a-f]{3,8}\b|rgba?\(/i, `${file} hard-codes a colour; use the classes in pricing-simple.css`);
  }
});
