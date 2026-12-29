// Runs a whole visit against a stand-in browser: what reaches Google, and when.
import test from "node:test";
import assert from "node:assert/strict";

const CONSENT = "mspixelpulse-analytics-consent-v1";
let run = 0;

async function visit(href, { stored = {}, referrer = "", navigator = {} } = {}) {
  const storage = (values) => ({
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: (key) => values.delete(key),
  });
  const local = new Map(Object.entries(stored));
  const scripts = [];
  let cookies = new Map([["_ga", "1"], ["_ga_NE4X6VC7BV", "1"], ["theme", "dark"]]);
  const document = {
    title: "Page",
    referrer,
    visibilityState: "visible",
    addEventListener() {},
    getElementById: () => null,
    createElement: () => ({}),
    head: { appendChild: (script) => scripts.push(script.src) },
    get cookie() { return [...cookies].map(([key, value]) => `${key}=${value}`).join("; "); },
    set cookie(text) { cookies.delete(text.split("=")[0]); },
  };
  const window = {
    location: new URL(href), navigator, document,
    localStorage: storage(local), sessionStorage: storage(new Map()),
    addEventListener() {}, dispatchEvent() {},
  };
  globalThis.window = window;
  globalThis.document = document;
  run += 1;
  const analytics = await import(`./analytics.js?visit=${run}`);
  const goTo = (path, title = path) => {
    window.location = new URL(path, window.location.origin);
    document.title = title;
    analytics.applyCollectionRules(window.location.pathname);
    if (analytics.isTrackablePublicPath(window.location.pathname)) analytics.trackPageView();
  };
  const events = () => (window.dataLayer || []).map((entry) => [...entry]).filter(([kind]) => kind === "event");
  return {
    analytics, window, scripts, goTo, events,
    calls: () => (window.dataLayer || []).map((entry) => [...entry]),
    views: () => events().filter(([, name]) => name === "page_view").map(([, , page]) => page),
    blocked: () => window["ga-disable-G-NE4X6VC7BV"] === true,
    cookies: () => [...cookies.keys()],
  };
}

test.afterEach(() => {
  delete globalThis.window;
  delete globalThis.document;
});

test("nothing loads or is sent before consent", async () => {
  const v = await visit("https://mspixelpulse.com/services");
  v.goTo("/services");
  assert.equal(v.analytics.trackEvent("cta_click", { cta_id: "x" }), false);
  assert.deepEqual(v.scripts, []);
  assert.deepEqual(v.calls(), []);
  assert.equal(v.blocked(), true);
});

test("one page view per page, sent by the site and not by Google's tag", async () => {
  const v = await visit("https://mspixelpulse.com/?email=a@b.co&utm_source=linkedin", {
    stored: { [CONSENT]: "granted" }, referrer: "https://www.linkedin.com/feed/?x=1",
  });
  // The start address holds an email, so Google's script waits for the next page.
  v.goTo("/?email=a@b.co&utm_source=linkedin");
  assert.deepEqual(v.scripts, []);
  v.goTo("/pricing", "Pricing");
  v.goTo("/pricing");
  v.goTo("/contact?service=Website%20Design", "Contact");
  assert.equal(v.scripts.length, 1);
  assert.deepEqual(v.views().map((page) => [page.page_location, page.page_referrer]), [
    ["https://mspixelpulse.com/pricing?utm_source=linkedin", "https://www.linkedin.com/"],
    ["https://mspixelpulse.com/contact", "https://mspixelpulse.com/pricing"],
  ]);
  const config = v.calls().find(([kind]) => kind === "config")[2];
  assert.equal(config.send_page_view, false);
  assert.equal(config.page_location, undefined);
  assert.doesNotMatch(JSON.stringify(v.calls()), /a@b\.co/);
});

test("sign-in and portal pages switch the tag off, and are never named afterwards", async () => {
  const v = await visit("https://mspixelpulse.com/", { stored: { [CONSENT]: "granted" } });
  v.goTo("/");
  assert.equal(v.blocked(), false);
  for (const path of ["/login", "/student/lessons/42"]) {
    v.goTo(path);
    assert.equal(v.blocked(), true, path);
    assert.equal(v.analytics.trackEvent("cta_click", { cta_id: "x" }), false);
  }
  v.goTo("/about");
  assert.equal(v.blocked(), false);
  assert.equal(v.views().at(-1).page_referrer, "https://mspixelpulse.com/");
  assert.doesNotMatch(JSON.stringify(v.calls()), /login|student/);
});

test("withdrawing consent stops the tag and removes only Google's cookies", async () => {
  const v = await visit("https://mspixelpulse.com/", { stored: { [CONSENT]: "granted" } });
  v.goTo("/");
  const before = v.calls().length;
  v.analytics.setAnalyticsConsent("essential");
  assert.equal(v.blocked(), true);
  assert.deepEqual(v.cookies(), ["theme"]);
  assert.equal(v.analytics.trackEvent("cta_click", { cta_id: "x" }), false);
  assert.equal(v.calls().length, before);
});

test("unknown events and unknown details are dropped", async () => {
  const v = await visit("https://mspixelpulse.com/", { stored: { [CONSENT]: "granted" } });
  assert.equal(v.analytics.trackEvent("made_up", { a: 1 }), false);
  assert.equal(v.analytics.trackEvent("cta_click", { cta_id: "demo", visitor: "Sam Rivera" }), true);
  const [, name, details] = v.events().at(-1);
  assert.equal(name, "cta_click");
  assert.equal(details.cta_id, "demo");
  assert.equal(details.visitor, undefined);
  assert.equal(details.traffic_source_type, "direct");
});

test("a privacy signal counts as no, even with an old yes", async () => {
  const v = await visit("https://mspixelpulse.com/", { stored: { [CONSENT]: "granted" }, navigator: { globalPrivacyControl: true } });
  v.goTo("/");
  assert.deepEqual(v.calls(), []);
  assert.equal(v.blocked(), true);
});
