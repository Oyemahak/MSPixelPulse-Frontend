// src/lib/leadPipeline.js
//
// The "Lead pipeline" panel on /admin/growth. Its numbers come from the
// backend's GET /api/admin/leads/stats (counted on the server from every
// stored lead) when that endpoint is deployed. If it is not (404) or fails,
// the same figures are computed in the browser from the lead list already
// loaded for the growth report, and the panel says so. Either way the panel
// shows one normalised shape, built here, so it never mixes the two sources.
//
// Rules match the backend (src/features/leads/stats.js):
// - leads named "TEST LEAD …" are left out;
// - "still new after one business day" = status "new" after more than 24
//   weekday hours (Monday to Friday, UTC);
// - unexpected source values are grouped as "other".

import { LEAD_STATUSES, LEAD_TYPES, deriveLeadType, isTestLead } from "./leadInsights.js";

const DAY_MS = 24 * 60 * 60 * 1000;

function lower(value) {
  return String(value ?? "").trim().toLowerCase();
}

function toCount(value) {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? Math.floor(number) : 0;
}

function leadDate(lead) {
  const value = lead?.createdAt || lead?.submittedAt;
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Milliseconds between two instants that fall on Monday to Friday (UTC). */
export function businessMsBetween(start, end) {
  let total = 0;
  let cursor = start.getTime();
  const stop = end.getTime();
  while (cursor < stop) {
    const day = new Date(cursor);
    const nextMidnight = Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate() + 1);
    const sliceEnd = Math.min(nextMidnight, stop);
    const weekday = day.getUTCDay();
    if (weekday !== 0 && weekday !== 6) total += sliceEnd - cursor;
    if (total >= 10 * DAY_MS) break;
    cursor = sliceEnd;
  }
  return total;
}

export function isUnrepliedOverOneBusinessDay(lead, now = new Date()) {
  if (lower(lead?.status || "new") !== "new") return false;
  const created = leadDate(lead);
  if (!created || created > now) return false;
  return businessMsBetween(created, now) > DAY_MS;
}

/** The stored form source as a category label; free text becomes "other". */
export function sourceLabel(lead) {
  const value = lower(lead?.source) || "public-contact";
  if (!/^[a-z][a-z0-9._-]{0,59}$/.test(value)) return "other";
  if (/\d{5,}/.test(value)) return "other";
  return value;
}

function statusRows(counts) {
  const known = LEAD_STATUSES.map((status) => ({ key: status.value, label: status.label, tone: status.tone, count: toCount(counts.get(status.value)) }));
  const other = [...counts.entries()]
    .filter(([key]) => !LEAD_STATUSES.some((status) => status.value === key))
    .reduce((sum, [, count]) => sum + toCount(count), 0);
  return other ? [...known, { key: "other", label: "Other stored status", tone: "unknown", count: other }] : known;
}

function typeRows(counts) {
  return LEAD_TYPES.map((type) => ({ key: type.key, label: type.label, count: toCount(counts.get(type.key)) }));
}

function sourceRows(counts) {
  return [...counts.entries()]
    .map(([key, count]) => ({ key, label: key, count: toCount(count) }))
    .filter((row) => row.count > 0)
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

function tally(values) {
  const counts = new Map();
  for (const value of values) counts.set(value, (counts.get(value) || 0) + 1);
  return counts;
}

/** Normalise the backend response. Returns null if it is not the expected shape. */
export function pipelineFromServerStats(stats) {
  if (!stats || typeof stats !== "object" || !stats.totals || typeof stats.totals !== "object") return null;
  const asMap = (rows, keyName) => new Map((Array.isArray(rows) ? rows : [])
    .filter((row) => row && typeof row[keyName] === "string")
    .map((row) => [row[keyName], row.count]));
  const generated = stats.generatedAt ? new Date(stats.generatedAt) : null;
  return {
    origin: "server",
    generatedAt: generated && !Number.isNaN(generated.getTime()) ? generated : null,
    counted: toCount(stats.totals.counted),
    excludedTestLeads: toCount(stats.totals.excludedTestLeads),
    last24Hours: toCount(stats.totals.last24Hours),
    unreplied: toCount(stats.totals.unrepliedOverOneBusinessDay),
    byStatus: statusRows(asMap(stats.byStatus, "status")),
    byLeadType: typeRows(asMap(stats.byLeadType, "type")),
    bySource: sourceRows(asMap(stats.bySource, "source")),
  };
}

/** The same figures computed in the browser from the loaded lead list. */
export function pipelineFromLeads(leads = [], { now = new Date(), truncated = false } = {}) {
  const all = Array.isArray(leads) ? leads.filter(Boolean) : [];
  const counted = all.filter((lead) => !isTestLead(lead));
  const since = now.getTime() - DAY_MS;
  return {
    origin: "browser",
    generatedAt: now,
    truncated: Boolean(truncated),
    counted: counted.length,
    excludedTestLeads: all.length - counted.length,
    last24Hours: counted.filter((lead) => {
      const date = leadDate(lead);
      return date && date.getTime() >= since && date <= now;
    }).length,
    unreplied: counted.filter((lead) => isUnrepliedOverOneBusinessDay(lead, now)).length,
    byStatus: statusRows(tally(counted.map((lead) => lower(lead.status) || "new"))),
    byLeadType: typeRows(tally(counted.map(deriveLeadType))),
    bySource: sourceRows(tally(counted.map(sourceLabel))),
  };
}
