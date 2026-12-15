import assert from "node:assert/strict";
import test from "node:test";
import { makePost } from "../data/blogLeadGenerationPosts.js";

const templateHeadings = [
  "What to review",
  "A practical implementation plan",
  "What to measure",
  "Connect the insight to the customer journey",
];

const base = {
  slug: "template-override-fixture",
  title: "Template override fixture",
  pillar: "Local SEO",
  resourceKeys: ["seoStarter"],
  openingHeading: "Opening",
  challenge: "Challenge.",
  priorities: ["Priority."],
  steps: [{ title: "Step", body: "Body." }],
  measurement: "Measure.",
  nextStep: "Next.",
};

test("a lead-generation post with its own sections replaces the template", () => {
  const sections = [
    { heading: "A rewritten first section", paragraphs: ["Text."] },
    { heading: "A rewritten second section", bullets: ["Point."] },
  ];
  const post = makePost({ ...base, sections });
  assert.deepEqual(post.sections, sections);
  for (const heading of templateHeadings) {
    assert.ok(!post.sections.some((section) => section.heading === heading), `template heading "${heading}" rendered`);
  }
  assert.equal(post.updatedAt, "2026-08-10");
  assert.equal(makePost({ ...base, sections, updatedAt: "2026-12-15" }).updatedAt, "2026-12-15");
});

test("a lead-generation post without sections keeps the template and its extra sections", () => {
  const extra = { heading: "An added section", blocks: ["Text."] };
  const post = makePost({ ...base, extraSections: [extra] });
  const headings = post.sections.map((section) => section.heading);
  assert.deepEqual(headings, ["Opening", "An added section", ...templateHeadings]);
});
