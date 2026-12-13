import test from "node:test";
import assert from "node:assert/strict";
import { publishedProjects } from "../data/projects.js";
import { caseStudies } from "../data/caseStudies/index.js";
import { projectScreens } from "../data/caseStudies/screens.js";
import { normalizePublicProjects } from "./publicPortfolio.js";
import {
  CATEGORY_IDS,
  isLiveClientWebsite,
  portfolioStats,
  projectCategory,
} from "./portfolioStats.js";

test("category counts add up to the published total", () => {
  const stats = portfolioStats(publishedProjects);
  assert.deepEqual(Object.keys(stats).sort(), ["client", "concept", "demo", "employment", "freelance", "internal", "total"]);
  assert.equal(stats.total, publishedProjects.length);
  assert.equal(CATEGORY_IDS.reduce((sum, id) => sum + stats[id], 0), stats.total);
});

test("every published project carries exactly one of the six categories", () => {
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
  assert.equal(projectCategory({ classification: "live", relationship: "founder-freelance" }), "freelance");
  assert.equal(projectCategory({ classification: "live" }), "client");
  assert.equal(projectCategory({ classification: "technical" }), "client");
  assert.equal(projectCategory({ classification: "concept" }), "concept");
  assert.equal(projectCategory({}), "demo");
  assert.equal(projectCategory({ category: "unexpected", classification: "demo" }), "demo");
  assert.deepEqual(portfolioStats([]), { total: 0, client: 0, freelance: 0, internal: 0, employment: 0, concept: 0, demo: 0 });
});

test("live client websites need a public link", () => {
  assert.equal(isLiveClientWebsite({ category: "client", live: "https://example.com" }), true);
  assert.equal(isLiveClientWebsite({ category: "client", live: "" }), false);
  assert.equal(isLiveClientWebsite({ category: "demo", live: "https://example.com" }), false);
  assert.equal(isLiveClientWebsite({ category: "freelance", live: "https://example.com" }), false);
});

// Owner decision (Phase 3 §24): the founder's own freelance work stays in the
// portfolio but is never presented as an MSPixelPulse client engagement.
test("Dazzling Smile and Aimze are founder freelance work, not agency clients", () => {
  for (const slug of ["dazzling-smile-dental", "aimze-salon"]) {
    const project = publishedProjects.find((item) => item.slug === slug);
    assert.ok(project, `${slug} stays published`);
    assert.equal(projectCategory(project), "freelance", slug);
    assert.equal(project.relationship, "founder-freelance", slug);
    assert.match(project.disclosure, /Not contracted through MSPixelPulse/, slug);
    assert.equal(project.categoryLabel, undefined, `${slug} must use the freelance badge`);
    assert.equal(isLiveClientWebsite(project), false, slug);
  }
});

test("a stale API record cannot turn founder freelance work back into client work", () => {
  const stale = [
    { _id: "a", slug: "aimze-salon", projectClassification: "live", liveUrl: "https://www.aimzestudio.com/" },
    { _id: "d", slug: "dazzling-smile-dental", projectClassification: "live", liveUrl: "" },
  ];
  const merged = normalizePublicProjects(stale);
  for (const slug of ["aimze-salon", "dazzling-smile-dental"]) {
    const project = merged.find((item) => item.slug === slug);
    assert.equal(projectCategory(project), "freelance", slug);
    assert.ok(project.disclosure, `${slug} keeps its disclosure`);
    assert.equal(isLiveClientWebsite(project), false, slug);
  }
});

test("Dazzling Smile's live status is labelled honestly", () => {
  const dazzling = publishedProjects.find((item) => item.slug === "dazzling-smile-dental");
  assert.equal(dazzling.live, "");
  assert.match(dazzling.liveStatus, /unavailable.*archived April 2025/i);
  // No faithful archived capture exists, so the card image stays a flagged illustration.
  assert.equal(projectScreens["dazzling-smile-dental"], undefined);
  assert.equal(dazzling.thumbIsIllustration, true);
  assert.equal(dazzling.factsVerified, true);
  assert.match(caseStudies["dazzling-smile-dental"].verifiedAgainst, /Internet Archive copy of the home page from April 2025/);
});

test("homepage proof figures count only what they say", () => {
  const stats = portfolioStats(publishedProjects);
  const liveClients = publishedProjects.filter(isLiveClientWebsite);
  // Every "live client website" is agency client work with a public link.
  for (const project of liveClients) {
    assert.equal(projectCategory(project), "client", project.slug);
    assert.match(project.live, /^https:\/\//, project.slug);
  }
  assert.ok(liveClients.length <= stats.client);
  // Founder freelance and employment work appear only in the published total.
  assert.ok(stats.freelance >= 2);
  assert.equal(
    stats.total,
    stats.client + stats.freelance + stats.employment + stats.internal + stats.demo + stats.concept,
  );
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
