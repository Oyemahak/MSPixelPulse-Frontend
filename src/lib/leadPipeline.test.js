import test from "node:test";
import assert from "node:assert/strict";

import {
  businessMsBetween,
  isUnrepliedOverOneBusinessDay,
  pipelineFromLeads,
  pipelineFromServerStats,
  sourceLabel,
} from "./leadPipeline.js";

const HOUR = 60 * 60 * 1000;
// Wednesday 16 Dec 2026, 12:00 UTC
const NOW = new Date(Date.UTC(2026, 11, 16, 12));

test("counts only weekday hours (UTC)", () => {
  // Friday 18:00 -> Monday 18:00 = 6 h Friday + 18 h Monday = 24 h
  const friday = new Date(Date.UTC(2026, 11, 11, 18));
  const monday = new Date(Date.UTC(2026, 11, 14, 18));
  assert.equal(businessMsBetween(friday, monday), 24 * HOUR);
});

test("a lead is unreplied only while 'new' and past one business day", () => {
  const old = new Date(NOW.getTime() - 30 * HOUR).toISOString();
  const recent = new Date(NOW.getTime() - 3 * HOUR).toISOString();
  assert.equal(isUnrepliedOverOneBusinessDay({ status: "new", createdAt: old }, NOW), true);
  assert.equal(isUnrepliedOverOneBusinessDay({ createdAt: old }, NOW), true);
  assert.equal(isUnrepliedOverOneBusinessDay({ status: "contacted", createdAt: old }, NOW), false);
  assert.equal(isUnrepliedOverOneBusinessDay({ status: "new", createdAt: recent }, NOW), false);
  assert.equal(isUnrepliedOverOneBusinessDay({ status: "new" }, NOW), false);
});

test("source labels never echo free text", () => {
  assert.equal(sourceLabel({ source: "free-website-demo" }), "free-website-demo");
  assert.equal(sourceLabel({}), "public-contact");
  assert.equal(sourceLabel({ source: "Jane Doe <jane@example.com>" }), "other");
  assert.equal(sourceLabel({ source: "call-4165550123" }), "other");
});

test("browser fallback excludes test leads and counts the panel figures", () => {
  const leads = [
    { name: "TEST LEAD - QA", status: "new", source: "contact-page", createdAt: new Date(NOW.getTime() - HOUR).toISOString() },
    { name: "A", status: "new", source: "free-website-demo", createdAt: new Date(NOW.getTime() - 2 * HOUR).toISOString() },
    { name: "B", status: "new", source: "contact-page", createdAt: new Date(NOW.getTime() - 50 * HOUR).toISOString() },
    { name: "C", status: "proposal-sent", source: "pricing-plan-builder", createdAt: "2026-11-01T10:00:00Z" },
    { name: "D", status: "legacy-status", source: "contact-page", createdAt: "2026-10-01T10:00:00Z" },
  ];
  const out = pipelineFromLeads(leads, { now: NOW, truncated: true });
  assert.equal(out.origin, "browser");
  assert.equal(out.truncated, true);
  assert.equal(out.counted, 4);
  assert.equal(out.excludedTestLeads, 1);
  assert.equal(out.last24Hours, 1);
  assert.equal(out.unreplied, 1);
  assert.equal(out.byStatus.find((row) => row.key === "new").count, 2);
  assert.equal(out.byStatus.find((row) => row.key === "other").count, 1);
  assert.deepEqual(out.byLeadType.map((row) => [row.key, row.count]), [["inquiry", 2], ["quote", 1], ["free-demo", 1], ["website-audit", 0]]);
  assert.deepEqual(out.bySource.map((row) => [row.key, row.count]), [["contact-page", 2], ["free-website-demo", 1], ["pricing-plan-builder", 1]]);
});

test("server stats are normalised to the same shape", () => {
  const out = pipelineFromServerStats({
    generatedAt: NOW.toISOString(),
    totals: { received: 6, counted: 5, excludedTestLeads: 1, last24Hours: 2, unrepliedOverOneBusinessDay: 1, undated: 0 },
    byStatus: [{ status: "new", count: 3 }, { status: "converted", count: 1 }, { status: "other", count: 1 }],
    byLeadType: [{ type: "inquiry", count: 4 }, { type: "free-demo", count: 1 }],
    bySource: [{ source: "contact-page", count: 4 }, { source: "free-website-demo", count: 1 }, { source: "unused", count: 0 }],
  });
  assert.equal(out.origin, "server");
  assert.equal(out.generatedAt.toISOString(), NOW.toISOString());
  assert.equal(out.counted, 5);
  assert.equal(out.unreplied, 1);
  assert.equal(out.byStatus.find((row) => row.key === "new").count, 3);
  assert.equal(out.byStatus.find((row) => row.key === "converted").count, 1);
  assert.equal(out.byStatus.find((row) => row.key === "other").count, 1);
  assert.deepEqual(out.byLeadType.map((row) => row.count), [4, 0, 1, 0]);
  assert.deepEqual(out.bySource.map((row) => row.key), ["contact-page", "free-website-demo"]);
});

test("an unexpected server response is rejected so the page can fall back", () => {
  assert.equal(pipelineFromServerStats(null), null);
  assert.equal(pipelineFromServerStats("<html>"), null);
  assert.equal(pipelineFromServerStats({ leads: [] }), null);
});
