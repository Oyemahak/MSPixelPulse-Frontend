import assert from "node:assert/strict";
import test from "node:test";

// First-touch attribution for QuickContact comes from analytics.js. The module
// reads the landing page once when it loads, so each scenario imports a fresh
// copy with its own fake browser.
function memoryStorage() {
  const data = new Map();
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
    data,
  };
}

let copy = 0;
async function loadAnalytics({ href, referrer = "", sessionStorage = memoryStorage() }) {
  const url = new URL(href);
  globalThis.window = {
    location: { href, origin: url.origin, hostname: url.hostname, pathname: url.pathname, search: url.search },
    sessionStorage,
    localStorage: memoryStorage(),
    addEventListener() {},
    dispatchEvent() {},
  };
  globalThis.document = { referrer };
  copy += 1;
  const module = await import(`./analytics.js?attribution=${copy}`);
  return { module, sessionStorage };
}

test.after(() => {
  delete globalThis.window;
  delete globalThis.document;
});

test("UTM tags, gclid, landing page and referrer are captured without personal data", async () => {
  const { module } = await loadAnalytics({
    href: "https://mspixelpulse.com/services/google-ads-management?utm_source=google&utm_medium=cpc&utm_campaign=winter&utm_term=ads%20toronto&utm_content=headline-a&gclid=Cj0abc_123&email=sam%40example.org&phone=4165550123",
    referrer: "https://www.google.com/search?q=sam%40example.org",
  });
  const attribution = module.getLeadAttribution();
  assert.equal(attribution.utmSource, "google");
  assert.equal(attribution.utmMedium, "cpc");
  assert.equal(attribution.utmCampaign, "winter");
  assert.equal(attribution.utmTerm, "ads toronto");
  assert.equal(attribution.utmContent, "headline-a");
  assert.equal(attribution.gclid, "Cj0abc_123");
  assert.equal(attribution.paidClick, true);
  // Only the referring origin is kept, never its path or query.
  assert.equal(attribution.referrer, "https://www.google.com/");
  assert.ok(attribution.landingPage.startsWith("/services/google-ads-management?"));
  const text = JSON.stringify(attribution);
  assert.doesNotMatch(text, /example\.org|4165550123|sam/);
});

test("the first landing page is kept for the whole session", async () => {
  const sessionStorage = memoryStorage();
  const first = await loadAnalytics({
    href: "https://mspixelpulse.com/blog/google-ads-cost?utm_source=newsletter&utm_medium=email&utm_campaign=dec",
    referrer: "",
    sessionStorage,
  });
  const landing = first.module.getLeadAttribution();
  assert.equal(landing.landingPage, "/blog/google-ads-cost?utm_source=newsletter&utm_medium=email&utm_campaign=dec");
  assert.equal(sessionStorage.data.size, 1, "stored in sessionStorage");

  // A later full page load in the same tab (for example /contact) keeps the first touch.
  const later = await loadAnalytics({
    href: "https://mspixelpulse.com/contact?interest=google-ads-starter",
    referrer: "https://mspixelpulse.com/blog/google-ads-cost",
    sessionStorage,
  });
  assert.deepEqual(later.module.getLeadAttribution(), landing);
});

test("a visit that starts on an internal reload records no first touch", async () => {
  const sessionStorage = memoryStorage();
  const { module } = await loadAnalytics({
    href: "https://mspixelpulse.com/contact",
    referrer: "https://mspixelpulse.com/pricing",
    sessionStorage,
  });
  assert.equal(module.getLeadAttribution().trafficSource, "internal");
  assert.equal(sessionStorage.data.size, 0);
});
