import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { renderStaticHomeHero, staticHomeHeroCopy } from "../../scripts/static-home-hero.mjs";
import { heroMedia, heroMediaQueries } from "../data/media.js";

const read = (file) => readFileSync(new URL(file, import.meta.url), "utf8");
const flat = (text) => text.replace(/\s+/g, " ");
const homeSource = flat(read("../pages/Home.jsx"));
const heroVideoSource = read("../components/public/HeroVideo.jsx");

test("the static hero repeats the copy of the React hero in Home.jsx", () => {
  const { titleLines, primary, secondary, ...rest } = staticHomeHeroCopy;
  for (const text of Object.values(rest)) assert.ok(homeSource.includes(text), `Home.jsx no longer says: ${text}`);
  assert.ok(homeSource.includes(`<span>${titleLines[0]}</span>`));
  assert.ok(homeSource.includes(`<span>${titleLines[1].replace("\u00a0", '{"\\u00a0"}')}</span>`));
  assert.ok(homeSource.includes(primary.label) && homeSource.includes(secondary.label));
  assert.ok(homeSource.includes(`to="${secondary.to}"`));
  assert.ok(homeSource.includes('className="hx-hero" aria-labelledby="home-hero-title"'));
  assert.ok(homeSource.includes('<Container className="hx-hero-inner">'));
});

test("the static hero uses the same poster sources and classes as HeroVideo.jsx", () => {
  const html = renderStaticHomeHero();
  assert.ok(html.includes(`src="${heroMedia.desktop.poster}"`));
  assert.ok(html.includes(`srcset="${heroMedia.mobile.poster}"`));
  assert.ok(html.includes(`srcset="${heroMedia.landscape.poster}"`));
  assert.ok(html.includes(`media="${heroMediaQueries.mobile}"`));
  for (const marker of ['className="hx-hero-poster"', 'className="hx-hero-shade"', 'className={`hx-hero-media', 'width="1920"', 'height="1080"']) {
    assert.ok(heroVideoSource.includes(marker), `HeroVideo.jsx changed: ${marker}`);
  }
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
});
