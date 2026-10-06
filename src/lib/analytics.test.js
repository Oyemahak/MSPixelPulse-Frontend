import test from "node:test";
import assert from "node:assert/strict";
import {
  ANALYTICS_MEASUREMENT_ID,
  classifyTrafficSource,
  contactCtaId,
  containsPotentialPii,
  isTrackablePublicPath,
  isNewPersistedLead,
  sanitizeAnalyticsParameters,
  sanitizePageLocation,
  sanitizePageReferrer,
} from "./analytics.js";

test("uses the production GA4 measurement ID", () => {
  assert.equal(ANALYTICS_MEASUREMENT_ID, "G-02FD3CJQ9V");
});

test("counts only a newly persisted backend lead as a conversion", () => {
  assert.equal(isNewPersistedLead({ ok: true, leadId: "lead-123" }), true);
  assert.equal(isNewPersistedLead({ ok: true, leadId: "lead-123", duplicate: true }), false);
  assert.equal(isNewPersistedLead({ ok: true }), false);
  assert.equal(isNewPersistedLead({ ok: true, leadId: " " }), false);
  assert.equal(isNewPersistedLead({ ok: false, leadId: "lead-123" }), false);
});

test("recognizes inquiry CTA variants without classifying external or unrelated links", () => {
  assert.equal(contactCtaId("/contact"), "contact_link");
  assert.equal(contactCtaId("/contact?service=Website%20design&location=Brampton"), "contact_link");
  assert.equal(contactCtaId("/contact?request=free-demo"), "request_free_demo");
  assert.equal(contactCtaId("https://other.example/contact"), "");
  assert.equal(contactCtaId("/projects"), "");
  assert.equal(contactCtaId("mailto:info@mspixelpulse.com"), "");
});

test("late consent records the current page and initializes once", async () => {
  const previousWindow = globalThis.window;
  const previousDocument = globalThis.document;
  let consent = "essential";
  globalThis.window = {
    location: { href: "https://mspixelpulse.com/", origin: "https://mspixelpulse.com", search: "" },
    localStorage: { getItem: () => consent },
    dataLayer: [],
  };
  globalThis.document = {
    referrer: "https://www.google.ca/",
    getElementById: () => null,
    createElement: () => ({}),
    head: { appendChild: () => {} },
  };
  try {
    const analytics = await import("./analytics.js?late-consent-test");
    assert.equal(analytics.trackEvent("cta_click"), false);
    assert.equal(window.dataLayer.length, 0);
    window.location.href = "https://mspixelpulse.com/contact";
    consent = "granted";
    analytics.initializeAnalytics();
    analytics.initializeAnalytics();
    const configs = window.dataLayer.filter((args) => args[0] === "config");
    assert.equal(configs.length, 1);
    assert.equal(configs[0][2].page_location, "https://mspixelpulse.com/contact");
    assert.equal(configs[0][2].send_page_view, true);
  } finally {
    if (previousWindow === undefined) delete globalThis.window;
    else globalThis.window = previousWindow;
    if (previousDocument === undefined) delete globalThis.document;
    else globalThis.document = previousDocument;
  }
});

test("classifies priority AI and search referrers", () => {
  const context = (referrer) => ({
    landingUrl: "https://mspixelpulse.com/services",
    referrer,
    siteOrigin: "https://mspixelpulse.com",
  });

  assert.equal(classifyTrafficSource(context("https://chatgpt.com/")), "chatgpt");
  assert.equal(classifyTrafficSource(context("https://www.perplexity.ai/")), "perplexity");
  assert.equal(classifyTrafficSource(context("https://gemini.google.com/")), "gemini");
  assert.equal(classifyTrafficSource(context("https://copilot.microsoft.com/")), "copilot");
  assert.equal(classifyTrafficSource(context("https://www.google.ca/")), "google");
  assert.equal(classifyTrafficSource(context("https://www.bing.com/")), "bing");
  assert.equal(classifyTrafficSource(context("")), "direct");
  assert.equal(
    classifyTrafficSource({ ...context(""), landingUrl: "https://mspixelpulse.com/?utm_source=google" }),
    "google",
  );
  assert.equal(
    classifyTrafficSource({ ...context(""), landingUrl: "https://mspixelpulse.com/?utm_source=bing" }),
    "bing",
  );
});

test("keeps valid campaign attribution while removing arbitrary and PII query data", () => {
  const location = sanitizePageLocation(
    "https://mspixelpulse.com/contact?email=person%40example.com&utm_source=chatgpt&utm_medium=referral&utm_campaign=agency_launch&gclid=abc123&phone=4165551234#private",
  );

  assert.equal(
    location,
    "https://mspixelpulse.com/contact?utm_source=chatgpt&utm_medium=referral&utm_campaign=agency_launch&gclid=abc123",
  );
  assert.equal(location.includes("person"), false);
  assert.equal(location.includes("4165551234"), false);
  assert.equal(location.includes("#"), false);
});

test("sanitizes referrers and event parameters without contact details", () => {
  assert.equal(
    sanitizePageReferrer("https://chatgpt.com/c/secret?email=person@example.com"),
    "https://chatgpt.com/",
  );
  assert.equal(containsPotentialPii("person@example.com"), true);
  assert.equal(containsPotentialPii("+1 (416) 555-1234"), true);
  assert.deepEqual(
    sanitizeAnalyticsParameters({
      lead_type: "project_inquiry",
      email: "person@example.com",
      phone: "+1 (416) 555-1234",
      valid_number: 2,
    }),
    { lead_type: "project_inquiry", valid_number: 2 },
  );
});

test("tracks public pages but excludes auth and portal paths", () => {
  assert.equal(isTrackablePublicPath("/"), true);
  assert.equal(isTrackablePublicPath("/services/website-design"), true);
  assert.equal(isTrackablePublicPath("/login"), false);
  assert.equal(isTrackablePublicPath("/admin"), false);
  assert.equal(isTrackablePublicPath("/client/projects"), false);
  assert.equal(isTrackablePublicPath("/dev/requirements"), false);
});
