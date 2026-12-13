import test from "node:test";
import assert from "node:assert/strict";
import { publishedProjects } from "../data/projects.js";
import { industryShowcase, industryShowcaseMore } from "../data/industryShowcase.js";
import { projectShowcaseVideos } from "../data/showcaseVideos.js";
import { showcaseVideoSlugs } from "../data/showcaseVideoSlugs.js";

const published = new Set(publishedProjects.map((project) => project.slug || project.id));

test("the homepage video slug list matches the walkthrough catalogue", () => {
  assert.deepEqual([...showcaseVideoSlugs].sort(), Object.keys(projectShowcaseVideos).sort());
});

test("every industry card points at a published project", () => {
  for (const entry of [...industryShowcase, ...industryShowcaseMore]) {
    assert.ok(published.has(entry.slug), `${entry.key}: ${entry.slug} is not published`);
    assert.ok(entry.industry, `${entry.key}: missing free-demo industry`);
  }
});

test("industry cards keep three benefits and the compact cards one", () => {
  for (const entry of industryShowcase) assert.equal(entry.benefits.length, 3, entry.key);
  for (const entry of industryShowcaseMore) assert.ok(entry.benefit, entry.key);
});
