import test from "node:test";
import assert from "node:assert/strict";
import { publishedProjects } from "../data/projects.js";
import { caseStudies } from "../data/caseStudies/index.js";
import { projectScreens } from "../data/caseStudies/screens.js";
import {
  CATEGORY_IDS,
  isLiveClientWebsite,
  portfolioStats,
  projectCategory,
} from "./portfolioStats.js";

test("category counts add up to the published total", () => {
  const stats = portfolioStats(publishedProjects);
  assert.deepEqual(Object.keys(stats).sort(), ["client", "concept", "demo", "employment", "internal", "total"]);
  assert.equal(stats.total, publishedProjects.length);
  assert.equal(CATEGORY_IDS.reduce((sum, id) => sum + stats[id], 0), stats.total);
});

test("every published project carries exactly one of the five categories", () => {
  for (const project of publishedProjects) {
    assert.ok(CATEGORY_IDS.includes(project.category), `${project.slug} has category ${project.category}`);
  }
});

test("the founder's employer is never counted as client work", () => {
  const canstem = publishedProjects.find((project) => project.slug === "canstem-education");
  assert.equal(projectCategory(canstem), "employment");
  assert.equal(isLiveClientWebsite(canstem), false);
});

test("fictional demos and concepts are never client work", () => {
  for (const project of publishedProjects.filter((item) => item.businessDemo)) {
    assert.ok(["demo", "concept"].includes(projectCategory(project)), project.slug);
  }
});

test("records without a category fall back conservatively", () => {
  assert.equal(projectCategory({ classification: "live", relationship: "founder-in-house" }), "employment");
  assert.equal(projectCategory({ classification: "live" }), "client");
  assert.equal(projectCategory({ classification: "technical" }), "client");
  assert.equal(projectCategory({ classification: "concept" }), "concept");
  assert.equal(projectCategory({}), "demo");
  assert.equal(projectCategory({ category: "unexpected", classification: "demo" }), "demo");
  assert.deepEqual(portfolioStats([]), { total: 0, client: 0, internal: 0, employment: 0, concept: 0, demo: 0 });
});

test("live client websites need a public link", () => {
  assert.equal(isLiveClientWebsite({ category: "client", live: "https://example.com" }), true);
  assert.equal(isLiveClientWebsite({ category: "client", live: "" }), false);
  assert.equal(isLiveClientWebsite({ category: "demo", live: "https://example.com" }), false);
});

test("every published project has a case study whose category matches", () => {
  for (const project of publishedProjects) {
    const study = caseStudies[project.slug];
    assert.ok(study, `missing case study for ${project.slug}`);
    assert.equal(study.category, project.category, project.slug);
    for (const field of ["overview", "problem", "objectives", "design", "development", "responsive", "accessibility", "outcome"]) {
      assert.ok(Array.isArray(study[field]) && study[field].length > 0, `${project.slug}.${field}`);
    }
  }
});

test("screenshots declare dimensions and alt text", () => {
  for (const [slug, screens] of Object.entries(projectScreens)) {
    assert.ok(publishedProjects.some((project) => project.slug === slug), slug);
    for (const screen of screens) {
      assert.ok(screen.src.startsWith(`/projects/screens/${slug}/`), screen.src);
      assert.ok(screen.width > 0 && screen.height > 0, screen.src);
      assert.ok(screen.alt && screen.alt.length > 20, `${screen.src} alt`);
    }
  }
});
