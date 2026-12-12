import test from "node:test";
import assert from "node:assert/strict";
import {
  AUDIT_GROUPS,
  AUDIT_STATUS,
  auditAnalyticsCounts,
  buildConsultationMessage,
  describeAuditError,
  formatWait,
  groupAuditChecks,
  isAuditReport,
  validateAuditUrl,
  validateConsultation,
} from "./websiteAudit.js";

const check = (id, group, status) => ({ id, group, status, label: id, finding: `${id} finding`, why: "why", fix: "fix" });
const report = {
  url: "https://example.org/",
  summary: {
    passed: 3, warnings: 2, failed: 1, info: 1, notMeasured: 1, measured: 6, headline: "3 of 6 checks passed",
    topFixes: [
      { id: "https", label: "HTTPS", status: "fail", finding: "Served over plain http.", fix: "Install a certificate." },
      { id: "title", label: "Page title", status: "warn", finding: "The title is\n  very short.", fix: "Write a longer title." },
    ],
  },
  checks: [
    check("status_code", "search", "pass"), check("title", "search", "warn"), check("sitemap", "search", "info"),
    check("viewport", "mobile_accessibility", "pass"), check("lang", "mobile_accessibility", "warn"),
    check("https", "security", "fail"), check("favicon", "content_sharing", "pass"), check("pagespeed", "speed", "not_measured"),
  ],
};

test("accepts ordinary website addresses", () => {
  for (const value of ["example.com", "www.example.co.uk/pricing", "https://example.com", "http://example.com/a?b=1", "  example.com  ", "HTTPS://Example.com", "sub.domain.example.ca"]) {
    assert.deepEqual(validateAuditUrl(value), { ok: true, value: value.trim() }, value);
  }
});

test("rejects empty, malformed and non-web addresses with a clear message", () => {
  const cases = [
    ["", /enter your website address/], ["   ", /enter your website address/], [null, /enter your website address/],
    ["my site.com", /cannot contain spaces/], ["someone@example.com", /email address/], ["mailto:someone@example.com", /email address/],
    ["ftp://example.com", /http:\/\/ or https:\/\//], ["file:///etc/passwd", /http:\/\/ or https:\/\//], ["javascript:alert(1)", /http:\/\/ or https:\/\//],
    ["example", /full domain/], ["localhost", /private network/], ["http://localhost:3000", /without a port/], ["example.com:8080", /without a port/],
    ["printer.local", /private network/], ["https://", /valid website address/], [`example.com/${"a".repeat(2100)}`, /too long/],
  ];
  for (const [value, pattern] of cases) {
    const result = validateAuditUrl(value);
    assert.equal(result.ok, false, String(value));
    assert.match(result.error, pattern, String(value));
  }
});

test("groups checks in the fixed order with items needing attention first", () => {
  const groups = groupAuditChecks(report);
  assert.deepEqual(groups.map((group) => group.label), AUDIT_GROUPS.map((group) => group.label));
  assert.deepEqual(groups[0].checks.map((item) => item.id), ["title", "sitemap", "status_code"]);
  assert.deepEqual(groups[1].checks.map((item) => item.id), ["lang", "viewport"]);
  assert.equal(groups[0].passed, 1);
  assert.equal(groups[0].attention, 1);
  assert.equal(groups[2].attention, 1);
});

test("unknown groups are kept and empty groups are dropped", () => {
  const groups = groupAuditChecks({ checks: [check("a", "search", "pass"), check("b", "something_new", "warn")] });
  assert.deepEqual(groups.map((group) => group.id), ["search", "speed"]);
  assert.deepEqual(groups[1].checks.map((item) => item.id), ["b"]);
  assert.deepEqual(groupAuditChecks(null), []);
  assert.deepEqual(groupAuditChecks({ checks: "nope" }), []);
});

test("every status has a label and tone", () => {
  for (const status of ["pass", "warn", "fail", "info", "not_measured"]) {
    assert.ok(AUDIT_STATUS[status].label);
    assert.ok(AUDIT_STATUS[status].tone);
  }
});

test("analytics parameters contain counts only", () => {
  const params = auditAnalyticsCounts(report.summary);
  assert.deepEqual(params, { checks_passed: 3, checks_warned: 2, checks_failed: 1, checks_measured: 6, checks_not_measured: 1 });
  assert.ok(Object.values(params).every((value) => typeof value === "number"));
  assert.ok(!JSON.stringify(auditAnalyticsCounts({ ...report.summary, url: "https://example.org/", headline: "x" })).includes("example"));
  assert.deepEqual(auditAnalyticsCounts(undefined), { checks_passed: 0, checks_warned: 0, checks_failed: 0, checks_measured: 0, checks_not_measured: 0 });
  assert.equal(auditAnalyticsCounts({ passed: "7", warnings: -3, failed: 2.6 }).checks_passed, 0);
  assert.equal(auditAnalyticsCounts({ warnings: -3 }).checks_warned, 0);
  assert.equal(auditAnalyticsCounts({ failed: 2.6 }).checks_failed, 3);
});

test("wait times read naturally", () => {
  assert.equal(formatWait(1), "1 second");
  assert.equal(formatWait(19.2), "20 seconds");
  assert.equal(formatWait(60), "about 1 minute");
  assert.equal(formatWait(595), "about 10 minutes");
  assert.equal(formatWait(undefined), "a moment");
  assert.equal(formatWait(-5), "a moment");
});

test("API errors become friendly messages", () => {
  assert.deepEqual(describeAuditError({ network: true }).code, "network");
  const limited = describeAuditError({ status: 429, body: { code: "rate_limited", retryAfterSeconds: 420 } });
  assert.equal(limited.code, "rate_limited");
  assert.match(limited.message, /try again in about 7 minutes/);
  assert.equal(describeAuditError({ status: 429, body: {} }).code, "rate_limited");
  assert.match(describeAuditError({ status: 429, body: { code: "target_cooldown", retryAfterSeconds: 12 } }).message, /12 seconds/);
  assert.equal(describeAuditError({ status: 503, body: { code: "busy" } }).code, "busy");
  assert.equal(describeAuditError({ status: 503 }).code, "busy");
  const invalid = describeAuditError({ status: 400, body: { code: "invalid_url", error: "Only the standard web ports (80 and 443) can be audited." } });
  assert.deepEqual(invalid, { code: "invalid_url", field: true, message: "Only the standard web ports (80 and 443) can be audited." });
  assert.equal(describeAuditError({ status: 400, body: { code: "invalid_url", error: "x".repeat(500) } }).message, "Please enter a valid public website address.");
  assert.equal(describeAuditError({ status: 422, body: { code: "unreachable" } }).field, true);
  assert.equal(describeAuditError({ status: 422, body: { code: "not_html" } }).field, true);
  assert.equal(describeAuditError({ status: 422, body: { code: "timeout" } }).field, false);
  assert.equal(describeAuditError({ status: 422, body: { code: "too_many_redirects" } }).code, "too_many_redirects");
  assert.equal(describeAuditError({ status: 422, body: { code: "insecure_redirect" } }).code, "insecure_redirect");
  assert.equal(describeAuditError({ status: 500, body: { message: "Server error" } }).code, "audit_failed");
  assert.equal(describeAuditError({ status: 500, body: { code: "<script>" } }).code, "audit_failed");
  assert.equal(describeAuditError().code, "audit_failed");
});

test("recognises a usable report", () => {
  assert.equal(isAuditReport(report), true);
  assert.equal(isAuditReport(null), false);
  assert.equal(isAuditReport({ url: "x", summary: {}, checks: [] }), false);
  assert.equal(isAuditReport({ summary: {}, checks: [check("a", "search", "pass")] }), false);
});

test("the consultation message carries the audit context in the agreed order", () => {
  const attribution = ["Lead attribution (first page of this visit):", "Traffic source: google", "Referring domain: google.com", "Landing page: /free-website-audit", "Campaign: none"];
  const lines = buildConsultationMessage(report, attribution).split("\n");
  assert.deepEqual(lines, [
    "Inquiry type: Free Website Audit Request",
    "Audited URL: https://example.org/",
    "Audit summary: 3 of 6 checks passed",
    "Counts: 3 passed, 2 could be better, 1 need fixing, 1 for information, 1 not measured",
    "Top findings:",
    "1. HTTPS: Served over plain http.",
    "2. Page title: The title is very short.",
    "Consent to contact: Confirmed",
    "",
    ...attribution,
  ]);
});

test("the consultation message handles a clean report and missing data", () => {
  const clean = buildConsultationMessage({ url: "https://example.org/", summary: { passed: 20, measured: 20, headline: "20 of 20 checks passed", topFixes: [] } }, []);
  assert.match(clean, /None: no fixes stood out/);
  assert.ok(clean.endsWith("Consent to contact: Confirmed\n"));
  const empty = buildConsultationMessage(undefined);
  assert.match(empty, /Audited URL: Not available/);
  const long = buildConsultationMessage({ url: `https://example.org/${"a".repeat(1000)}`, summary: { topFixes: Array.from({ length: 9 }, (_, index) => ({ label: `L${index}`, finding: "f".repeat(900) })) } });
  assert.ok(long.length < 12000, "fits the lead message limit");
  assert.equal(long.split("\n").filter((line) => /^\d+\. /.test(line)).length, 5);
});

test("consultation form validation matches the contact form rules", () => {
  assert.deepEqual(validateConsultation({ name: "Sam", email: "sam@example.org", consent: true }), {});
  assert.deepEqual(Object.keys(validateConsultation({ name: " ", email: "", consent: false })), ["name", "email", "consent"]);
  assert.equal(validateConsultation({ name: "Sam", email: "not-an-email", consent: true }).email, "Please enter a valid email address.");
  assert.equal(validateConsultation({ name: "Sam", email: "sam@example.org" }).consent, "Please confirm that we may contact you about this request.");
  assert.deepEqual(Object.keys(validateConsultation(undefined)), ["name", "email", "consent"]);
});
