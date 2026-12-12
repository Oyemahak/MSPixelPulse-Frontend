// Pure helpers for the free website audit page (src/pages/WebsiteAudit.jsx).
// No React, no browser globals and no imports, so everything here is unit-tested with node:test.
//
// Tone rule shared with the backend: describe what was found at its real severity. Never exaggerate a
// finding to pressure a visitor.

export const AUDIT_STATUS = {
  pass: { label: "Passed", tone: "pass" },
  warn: { label: "Could be better", tone: "warn" },
  fail: { label: "Needs fixing", tone: "fail" },
  info: { label: "For information", tone: "info" },
  not_measured: { label: "Not measured", tone: "muted" },
};

// Fixed order and labels for the result groups; the API sends the same ids.
export const AUDIT_GROUPS = [
  { id: "search", label: "Found by search engines" },
  { id: "mobile_accessibility", label: "Mobile & accessibility basics" },
  { id: "security", label: "Security" },
  { id: "content_sharing", label: "Content & sharing" },
  { id: "speed", label: "Speed signals" },
];

export const AUDIT_CANNOT_TELL = [
  "It reads one page, once, from our server. It is not a crawl of the whole site.",
  "It reads the HTML before JavaScript runs, so content added by scripts is not seen.",
  "It does not render the page on a phone or measure how fast it feels to real visitors.",
  "It is not a full accessibility review, a security test or a ranking prediction.",
  "It cannot see Search Console data, backlinks, competitors or how well the wording persuades customers.",
];

const STATUS_ORDER = ["fail", "warn", "info", "not_measured", "pass"];
const MAX_URL_LENGTH = 2048;

/**
 * Checks what a visitor typed before it is sent. The server repeats and extends these checks; this only
 * catches obvious mistakes early with a clear message.
 * @returns {{ ok: true, value: string } | { ok: false, error: string }}
 */
export function validateAuditUrl(input) {
  const value = String(input ?? "").trim();
  if (!value) return { ok: false, error: "Please enter your website address." };
  if (value.length > MAX_URL_LENGTH) return { ok: false, error: "That address is too long. Please enter a shorter one." };
  if (/\s/.test(value)) return { ok: false, error: "A website address cannot contain spaces." };
  if (/@/.test(value.split(/[/?#]/)[0].replace(/^[a-z][a-z0-9+.-]*:\/\//i, ""))) {
    return { ok: false, error: "That looks like an email address. Please enter a website address such as yourbusiness.ca." };
  }
  const hasScheme = /^[a-z][a-z0-9+.-]*:/i.test(value) && !/^[^/:]+:\d{1,5}(\/|$)/.test(value);
  if (hasScheme && !/^https?:\/\//i.test(value)) {
    return { ok: false, error: "Only web addresses that start with http:// or https:// can be audited." };
  }
  let url;
  try {
    url = new URL(hasScheme ? value : `https://${value.replace(/^\/+/, "")}`);
  } catch {
    return { ok: false, error: "Please enter a valid website address, for example yourbusiness.ca." };
  }
  const host = url.hostname.replace(/\.$/, "").toLowerCase();
  if (url.port) return { ok: false, error: "Please enter the address without a port number." };
  if (host === "localhost" || /\.(local|internal|localhost)$/.test(host)) {
    return { ok: false, error: "That address is on a private network. Please enter a public website address." };
  }
  if (!host.includes(".") && !host.startsWith("[")) {
    return { ok: false, error: "Please enter the full domain, for example yourbusiness.ca." };
  }
  return { ok: true, value };
}

/** Result groups in display order, each with its checks sorted so items that need attention come first. */
export function groupAuditChecks(report) {
  const checks = Array.isArray(report?.checks) ? report.checks : [];
  const known = new Set(AUDIT_GROUPS.map((group) => group.id));
  const rank = (status) => {
    const index = STATUS_ORDER.indexOf(status);
    return index === -1 ? STATUS_ORDER.length : index;
  };
  return AUDIT_GROUPS.map((group, groupIndex) => {
    const items = checks
      .filter((check) => check.group === group.id || (groupIndex === AUDIT_GROUPS.length - 1 && !known.has(check.group)))
      .map((check, index) => ({ check, index }))
      .sort((a, b) => rank(a.check.status) - rank(b.check.status) || a.index - b.index)
      .map(({ check }) => check);
    const count = (status) => items.filter((check) => check.status === status).length;
    return { ...group, checks: items, passed: count("pass"), attention: count("warn") + count("fail") };
  }).filter((group) => group.checks.length > 0);
}

/** Counts only. Safe to send to analytics: no address, no findings, no personal data. */
export function auditAnalyticsCounts(summary) {
  const number = (value) => (Number.isFinite(value) ? Math.max(0, Math.round(value)) : 0);
  return {
    checks_passed: number(summary?.passed),
    checks_warned: number(summary?.warnings),
    checks_failed: number(summary?.failed),
    checks_measured: number(summary?.measured),
    checks_not_measured: number(summary?.notMeasured),
  };
}

export function formatWait(seconds) {
  const value = Number(seconds);
  if (!Number.isFinite(value) || value <= 0) return "a moment";
  if (value < 60) return `${Math.ceil(value)} second${Math.ceil(value) === 1 ? "" : "s"}`;
  const minutes = Math.ceil(value / 60);
  return `about ${minutes} minute${minutes === 1 ? "" : "s"}`;
}

const KNOWN_ERROR_CODES = new Set(["invalid_url", "unreachable", "timeout", "too_many_redirects", "insecure_redirect", "not_html", "rate_limited", "target_cooldown", "busy", "audit_failed"]);

/**
 * Turns an API failure into a friendly message and a stable code for analytics.
 * `field: true` means the message belongs next to the address field.
 */
export function describeAuditError({ status = 0, body = null, network = false } = {}) {
  if (network) {
    return { code: "network", field: false, message: "We could not reach our audit service. Please check your connection and try again in a moment." };
  }
  const code = KNOWN_ERROR_CODES.has(body?.code) ? body.code : "";
  const wait = formatWait(body?.retryAfterSeconds);
  if (code === "rate_limited" || (!code && status === 429)) {
    return { code: "rate_limited", field: false, message: `You have run several audits in a short time. Please try again in ${wait}.` };
  }
  if (code === "target_cooldown") {
    return { code, field: false, message: `That website was audited a moment ago. Please try again in ${wait}.` };
  }
  if (code === "busy" || (!code && status === 503)) {
    return { code: "busy", field: false, message: "The audit tool is busy right now. Please try again in a few seconds." };
  }
  if (code === "invalid_url") {
    return { code, field: true, message: typeof body?.error === "string" && body.error.length <= 200 ? body.error : "Please enter a valid public website address." };
  }
  if (code === "unreachable") {
    return { code, field: true, message: "We could not reach that website. Please check the address and try again." };
  }
  if (code === "timeout") {
    return { code, field: false, message: "That website took too long to answer, so we stopped. Please try again later." };
  }
  if (code === "too_many_redirects") {
    return { code, field: true, message: "That address redirects too many times for us to follow. Try the address you land on in your browser." };
  }
  if (code === "insecure_redirect") {
    return { code, field: false, message: "That address redirects from a secure https page to an insecure http page, so we stopped the audit." };
  }
  if (code === "not_html") {
    return { code, field: true, message: "That address did not return a web page. Please enter the address of a page, not a file." };
  }
  return { code: code || "audit_failed", field: false, message: "The audit could not be completed this time. Please try again." };
}

/** True when the API answer is a usable report. */
export function isAuditReport(report) {
  return Boolean(report && typeof report === "object" && Array.isArray(report.checks) && report.checks.length > 0 && report.summary && typeof report.url === "string");
}

/**
 * The message stored with a consultation request. `attributionLines` comes from formatLeadAttribution().
 */
export function buildConsultationMessage(report, attributionLines = []) {
  const summary = report?.summary || {};
  const fixes = Array.isArray(summary.topFixes) ? summary.topFixes.slice(0, 5) : [];
  const clip = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
  return [
    "Inquiry type: Free Website Audit Request",
    `Audited URL: ${clip(report?.url, 300) || "Not available"}`,
    `Audit summary: ${clip(summary.headline, 80) || "Not available"}`,
    `Counts: ${Number(summary.passed) || 0} passed, ${Number(summary.warnings) || 0} could be better, ${Number(summary.failed) || 0} need fixing, ${Number(summary.info) || 0} for information, ${Number(summary.notMeasured) || 0} not measured`,
    "Top findings:",
    ...(fixes.length
      ? fixes.map((fix, index) => `${index + 1}. ${clip(fix.label, 80)}: ${clip(fix.finding, 300)}`)
      : ["None: no fixes stood out in this first-pass audit."]),
    "Consent to contact: Confirmed",
    "",
    ...attributionLines,
  ].join("\n");
}

/** Same rules as the contact form (src/pages/Contact.jsx). */
export function validateConsultation(form) {
  const errors = {};
  if (!String(form?.name ?? "").trim()) errors.name = "Please enter your name.";
  const email = String(form?.email ?? "").trim();
  if (!email) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email address.";
  if (!form?.consent) errors.consent = "Please confirm that we may contact you about this request.";
  return errors;
}
