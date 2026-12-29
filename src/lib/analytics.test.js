import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { ANALYTICS_EVENTS, fieldErrorType, requestErrorType } from "./analyticsEvents.js";
import {
  ANALYTICS_MEASUREMENT_ID,
  ANALYTICS_MEASUREMENT_IDS,
  OWNER_SWITCH_KEY,
  OWNER_VISIBLE_MEASUREMENT_ID,
  analyticsAvailable,
  classifyTrafficSource,
  containsPotentialPii,
  describeContentLink,
  holdUntilHidden,
  isTrackablePublicPath,
  readOwnerSwitch,
  sanitizeAnalyticsParameters,
  sanitizePageLocation,
  sanitizePageReferrer,
  speedDetails,
  trafficSourceType,
} from "./analytics.js";

test("uses the owner's GA4 property as the primary measurement ID", () => {
  assert.equal(ANALYTICS_MEASUREMENT_ID, "G-NE4X6VC7BV");
  assert.equal(OWNER_VISIBLE_MEASUREMENT_ID, "G-NE4X6VC7BV");
});

test("sends only to the verified property, never the unverified earlier ID", () => {
  assert.deepEqual(ANALYTICS_MEASUREMENT_IDS, ["G-NE4X6VC7BV"]);
  assert.ok(!ANALYTICS_MEASUREMENT_IDS.includes("G-02FD3CJQ9V"));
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
  assert.equal(isTrackablePublicPath("/academy/set-password"), false);
  assert.equal(isTrackablePublicPath("/academy/verify"), false);
  assert.equal(isTrackablePublicPath("/share-your-experience"), false);
  assert.equal(isTrackablePublicPath("/admin"), false);
  assert.equal(isTrackablePublicPath("/client/projects"), false);
  assert.equal(isTrackablePublicPath("/dev/requirements"), false);
});

test("lead attribution keeps source, landing path and campaign without personal data", async () => {
  const { buildLeadAttribution, formatLeadAttribution } = await import("./analytics.js");
  const attribution = buildLeadAttribution({
    landingUrl: "https://mspixelpulse.com/services/website-design?utm_source=linkedin&utm_medium=social&utm_campaign=dec&email=a@b.co&gclid=abc123",
    referrer: "https://www.linkedin.com/feed/",
    siteOrigin: "https://mspixelpulse.com",
  });
  assert.equal(attribution.trafficSource, "campaign");
  assert.equal(attribution.referringDomain, "linkedin.com");
  assert.equal(attribution.landingPage, "/services/website-design?utm_source=linkedin&utm_medium=social&utm_campaign=dec&gclid=abc123");
  assert.equal(attribution.paidClick, true);
  const lines = formatLeadAttribution(attribution).join("\n");
  assert.match(lines, /Campaign: linkedin \/ social \/ dec/);
  assert.doesNotMatch(lines, /a@b\.co/);

  const organic = buildLeadAttribution({
    landingUrl: "https://mspixelpulse.com/blog/how-much-does-a-website-cost",
    referrer: "https://www.google.com/",
    siteOrigin: "https://mspixelpulse.com",
  });
  assert.equal(organic.trafficSource, "google");
  assert.equal(organic.landingPage, "/blog/how-much-does-a-website-cost");
});

test("other assistants and search engines are recognized by host", () => {
  const from = (referrer) => classifyTrafficSource({
    landingUrl: "https://mspixelpulse.com/blog",
    referrer,
    siteOrigin: "https://mspixelpulse.com",
  });
  const expected = {
    "https://claude.ai/": ["claude", "ai_assistant"],
    "https://chat.deepseek.com/": ["deepseek", "ai_assistant"],
    "https://grok.com/": ["grok", "ai_assistant"],
    "https://www.meta.ai/": ["meta_ai", "ai_assistant"],
    "https://chat.mistral.ai/": ["mistral", "ai_assistant"],
    "https://you.com/": ["you", "ai_assistant"],
    "https://chatgpt.com/": ["chatgpt", "ai_assistant"],
    "https://duckduckgo.com/": ["duckduckgo", "search"],
    "https://ca.search.yahoo.com/": ["yahoo", "search"],
    "https://www.google.ca/": ["google", "search"],
    "https://thankyou.com/": ["other_referral", "referral"],
    "": ["direct", "direct"],
  };
  for (const [referrer, [group, type]] of Object.entries(expected)) {
    assert.equal(from(referrer), group, referrer);
    assert.equal(trafficSourceType(group), type, group);
  }
});

test("account, one-time-link and private pages are never measured or named", () => {
  for (const path of [
    "/login", "/register", "/debug", "/portal-shell", "/academy/verify", "/academy/set-password",
    "/share-your-experience", "/share-your-experience/abc", "/student/lessons/1", "/tutor", "/admin/leads",
  ]) {
    assert.equal(isTrackablePublicPath(path), false, path);
    assert.equal(
      sanitizePageReferrer(`https://mspixelpulse.com${path}?code=secret`, "https://mspixelpulse.com"),
      "https://mspixelpulse.com/",
      path,
    );
  }
  assert.equal(isTrackablePublicPath("/academy"), true);
});

test("content links are described without their query, and only from articles", () => {
  const origin = "https://mspixelpulse.com";
  const from = (href, page = "/blog/a-guide") => describeContentLink(href, origin, page);
  assert.deepEqual(from("/services/website-maintenance"), { link_type: "service", link_target: "/services/website-maintenance" });
  assert.deepEqual(from("/contact?service=Website%20Maintenance&email=a@b.co"), { link_type: "contact", link_target: "/contact" });
  assert.deepEqual(from("/web-design-brampton/"), { link_type: "location", link_target: "/web-design-brampton" });
  assert.equal(from("/blog/another-guide"), null);
  assert.equal(from("https://example.com/services/x"), null);
  assert.equal(from("/pricing", "/services"), null);
});

test("analytics is offered only to a counted visitor on the production site", () => {
  const visitor = (over = {}, stored = {}) => ({
    location: { hostname: "mspixelpulse.com" },
    navigator: {},
    localStorage: { getItem: (key) => stored[key] ?? null },
    ...over,
  });
  assert.equal(analyticsAvailable(visitor()), true);
  assert.equal(analyticsAvailable(visitor({ location: { hostname: "preview.vercel.app" } })), false);
  assert.equal(analyticsAvailable(visitor({ location: { hostname: "localhost" } }), true), true);
  assert.equal(analyticsAvailable(visitor({ navigator: { globalPrivacyControl: true } })), false);
  assert.equal(analyticsAvailable(visitor({ navigator: { doNotTrack: "1" } })), false);
  assert.equal(analyticsAvailable(visitor({ navigator: { webdriver: true } })), false);
  assert.equal(analyticsAvailable(visitor({}, { [OWNER_SWITCH_KEY]: "1" })), false);
  assert.equal(analyticsAvailable({ get localStorage() { throw new Error("blocked"); } }), false);
});

test("?stats=off and ?stats=on set and clear the owner switch", () => {
  const stored = new Map();
  const store = { setItem: (key, value) => stored.set(key, value), removeItem: (key) => stored.delete(key) };
  readOwnerSwitch("?stats=off", store);
  assert.equal(stored.get(OWNER_SWITCH_KEY), "1");
  readOwnerSwitch("?page=2", store);
  assert.equal(stored.get(OWNER_SWITCH_KEY), "1");
  readOwnerSwitch("?stats=on", store);
  assert.equal(stored.size, 0);
});

test("speed numbers wait until the page is hidden, and are whole numbers", () => {
  assert.deepEqual(speedDetails({ name: "CLS", value: 0.0834, rating: "good" }), { metric: "cls", rating: "good", metric_value: 83 });
  assert.deepEqual(speedDetails({ name: "LCP", value: 1234.6, rating: "good" }), { metric: "lcp", rating: "good", metric_value: 1235 });
  const sent = [];
  const listeners = [];
  const doc = { visibilityState: "visible", addEventListener: (_, run) => listeners.push(run) };
  const hold = holdUntilHidden((metric) => sent.push(metric.value), doc);
  hold({ name: "LCP", value: 1 });
  hold({ name: "LCP", value: 2 });
  assert.deepEqual(sent, []);
  doc.visibilityState = "hidden";
  listeners.forEach((run) => run());
  assert.deepEqual(sent, [2]);
});

test("every event the site sends is listed, and only one file talks to Google", () => {
  const root = new URL("../", import.meta.url).pathname;
  const files = readdirSync(root, { recursive: true }).filter((file) => /\.jsx?$/.test(file) && !/\.test\.js$/.test(file));
  const used = new Set();
  for (const file of files) {
    const code = readFileSync(join(root, file), "utf8");
    for (const [, name] of code.matchAll(/(?:trackEvent|track)\("([a-z_]+)"/g)) used.add(name);
    for (const [, name] of code.matchAll(/eventName = "([a-z_]+)"/g)) used.add(name);
    if (file !== "lib/analytics.js") assert.doesNotMatch(code, /googletagmanager\.com|\bgtag\(/, file);
  }
  for (const name of used) assert.ok(ANALYTICS_EVENTS[name], `${name} is not in analyticsEvents.js`);
  for (const reserved of ["form_start", "form_submit", "video_start", "video_progress"]) assert.ok(!ANALYTICS_EVENTS[reserved]);
});

test("form failures become fixed words, never the visitor's or the server's text", () => {
  assert.equal(fieldErrorType({ email: "Please check x@y" }), "invalid_email");
  assert.equal(fieldErrorType({ contact: "Please enter" }), "missing_contact");
  assert.equal(fieldErrorType({}), "");
  assert.equal(requestErrorType("rate_limit"), "rate_limit");
  assert.equal(requestErrorType("validation"), "server_validation");
  assert.equal(requestErrorType("anything else"), "server");
});
