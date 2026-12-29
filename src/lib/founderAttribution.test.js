import test from "node:test";
import assert from "node:assert/strict";
import { projects } from "../data/projects.js";
import { projectSeo, organizationId } from "../data/seoPages.js";
import { applyProofNoteCorrections, proofNotes } from "../data/proofNotes.js";
import { servicePages } from "../data/servicePages.js";

const founderCredited = new Set(["founder-in-house", "founder-freelance"]);

function creatorOf(project) {
  const seo = projectSeo(project);
  const blocks = JSON.stringify(seo);
  const match = blocks.match(/"creator":\{[^{}]*"@id":"([^"]+)"[^{}]*\}/);
  assert.ok(match, `${project.slug}: no creator in JSON-LD`);
  return match[1];
}

test("Founder freelance and in-house projects credit the founder, not the agency, in JSON-LD", () => {
  const founderWork = projects.filter((p) => founderCredited.has(p.relationship));
  assert.ok(founderWork.some((p) => p.slug === "aimze-salon"));
  assert.ok(founderWork.some((p) => p.slug === "dazzling-smile-dental"));
  assert.ok(founderWork.some((p) => p.slug === "canstem-education"));
  for (const project of founderWork) {
    assert.notEqual(creatorOf(project), organizationId, project.slug);
    assert.match(creatorOf(project), /\/about#mahak-patel$/, project.slug);
  }
  const agencyWork = projects.filter((p) => p.published !== false && !founderCredited.has(p.relationship));
  for (const project of agencyWork) assert.equal(creatorOf(project), organizationId, project.slug);
});

test("Founder freelance work is never described as client work in public copy", () => {
  const freelance = projects.filter((p) => p.relationship === "founder-freelance").map((p) => p.title.split(" ")[0]);
  for (const service of servicePages) {
    for (const name of freelance) {
      if ((service.imageAlt || "").includes(name)) assert.doesNotMatch(service.imageAlt, /client work/i, service.slug);
    }
  }
  const aimze = proofNotes.find((note) => note.key === "aimze-live-work");
  assert.equal(aimze.name, "Founder freelance project");
  assert.match(aimze.message, /not contracted through MSPixelPulse/);
});

test("A stored proof note with the old Aimze wording is corrected; an Admin edit is kept", () => {
  const [stale, edited] = applyProofNoteCorrections([
    { key: "aimze-live-work", name: "Live website work", business: "Aimze Studio Salon & Spa", message: "old" },
    { key: "aimze-live-work", name: "Custom admin label", business: "Aimze Studio Salon & Spa", message: "kept" },
  ]);
  assert.equal(stale.name, "Founder freelance project");
  assert.match(stale.message, /personal freelance work/);
  assert.equal(edited.name, "Custom admin label");
  assert.equal(edited.message, "kept");
});
