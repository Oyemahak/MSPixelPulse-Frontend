// Everything the site measures goes through this file. docs/ANALYTICS.md
// explains the events, the consent rules and the matching GA4 settings.
//
// Google Analytics runs only on the production site, on public pages, after
// the visitor pressed "Accept analytics", and never when the browser sends a
// privacy signal. Names, emails, phone numbers and messages are never sent.
import { ANALYTICS_EVENTS } from "./analyticsEvents.js";
import { isPortalPath } from "./portalRoutes.js";

export const PRODUCTION_HOST = "mspixelpulse.com";
export const OWNER_SWITCH_KEY = "mspixelpulse-stats-off";
export const ANALYTICS_CONSENT_KEY = "mspixelpulse-analytics-consent-v1";
export const ANALYTICS_CONSENT_EVENT = "mspixelpulse:analytics-consent";
export const ANALYTICS_PREFERENCES_EVENT = "mspixelpulse:open-analytics-preferences";

const runtimeEnv = import.meta.env || {};
const mode = String(runtimeEnv.VITE_ANALYTICS_MODE || "direct").toLowerCase();

// Primary reporting property: "MSPixelPulse Website" (account 403241195,
// stream G-NE4X6VC7BV), which the owner's Google account can open.
export const OWNER_VISIBLE_MEASUREMENT_ID = "G-NE4X6VC7BV";

// An earlier build sent hits to G-02FD3CJQ9V. Its ownership could not be
// verified (13 Dec 2026), so it is never used, even if an environment variable
// still names it.
const UNVERIFIED_MEASUREMENT_IDS = new Set(["G-02FD3CJQ9V"]);

export const ANALYTICS_MEASUREMENT_ID = String(
  runtimeEnv.VITE_GA_MEASUREMENT_ID || OWNER_VISIBLE_MEASUREMENT_ID,
).trim();
const measurementIdPattern = /^G-[A-Z0-9]+$/i;
export const ANALYTICS_MEASUREMENT_IDS = [
  ...new Set(
    [
      ANALYTICS_MEASUREMENT_ID,
      OWNER_VISIBLE_MEASUREMENT_ID,
      ...String(runtimeEnv.VITE_GA_EXTRA_MEASUREMENT_IDS || "").split(","),
    ]
      .map((id) => String(id || "").trim())
      .filter((id) => measurementIdPattern.test(id) && !UNVERIFIED_MEASUREMENT_IDS.has(id.toUpperCase())),
  ),
];

const campaignKeys = new Set([
  "utm_id",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_source_platform",
  "utm_creative_format",
  "utm_marketing_tactic",
]);
const clickIdKeys = new Set([
  "gclid",
  "dclid",
  "gclsrc",
  "gbraid",
  "wbraid",
  "msclkid",
]);

// Public addresses that carry an account, a one-time link or a private code.
// Nothing on them is measured, by this file or by Vercel Speed Insights.
const EXCLUDED_PREFIXES = [
  "/login",
  "/register",
  "/debug",
  "/portal-shell",
  "/academy/verify",
  "/academy/set-password",
  "/share-your-experience",
];
const emailPattern = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i;
const phonePattern = /(?:\+?\d[\s().-]*){10,}/;

let initialized = false;

function currentLocation() {
  return typeof window === "undefined" ? "" : window.location.href;
}

function initialBrowserContext() {
  if (typeof window === "undefined") {
    return { landingUrl: "", referrer: "", siteOrigin: "" };
  }
  return {
    landingUrl: window.location.href,
    referrer: document.referrer,
    siteOrigin: window.location.origin,
  };
}

const initialContext = initialBrowserContext();

function parseUrl(value, base = "https://mspixelpulse.com") {
  if (!String(value || "").trim()) return null;
  try {
    return new URL(String(value || ""), base);
  } catch {
    return null;
  }
}

export function containsPotentialPii(value) {
  const text = String(value || "");
  return emailPattern.test(text) || phonePattern.test(text);
}

function sanitizeCampaignValue(value, maxLength = 120) {
  const text = String(value || "").trim().slice(0, maxLength);
  if (!text || containsPotentialPii(text)) return "";
  return /^[A-Za-z0-9._~:+/ -]+$/.test(text) ? text : "";
}

function sanitizeClickId(value) {
  const text = String(value || "").trim().slice(0, 220);
  if (!text || containsPotentialPii(text)) return "";
  return /^[A-Za-z0-9._~-]+$/.test(text) ? text : "";
}

export function sanitizePageLocation(value = currentLocation()) {
  const url = parseUrl(value);
  if (!url) return "";

  const safe = new URL(`${url.origin}${url.pathname}`);
  url.searchParams.forEach((rawValue, key) => {
    const normalizedKey = key.toLowerCase();
    const sanitized = campaignKeys.has(normalizedKey)
      ? sanitizeCampaignValue(rawValue)
      : clickIdKeys.has(normalizedKey)
        ? sanitizeClickId(rawValue)
        : "";
    if (sanitized) safe.searchParams.append(normalizedKey, sanitized);
  });

  return safe.toString();
}

export function sanitizePageReferrer(value, siteOrigin = "https://mspixelpulse.com") {
  const referrer = parseUrl(value);
  const site = parseUrl(siteOrigin);
  if (!referrer) return "";
  if (site && referrer.origin === site.origin) {
    // A sign-in or portal address is never named, only the site.
    return isTrackablePublicPath(referrer.pathname) ? `${referrer.origin}${referrer.pathname}` : `${referrer.origin}/`;
  }
  return `${referrer.origin}/`;
}

function normalizedHostname(value) {
  const url = parseUrl(value);
  return url?.hostname?.toLowerCase().replace(/^www\./, "") || "";
}

function matchesGoogle(hostname) {
  return (
    hostname === "google" ||
    hostname.startsWith("google_") ||
    /(^|\.)google\.[a-z.]+$/i.test(hostname) ||
    hostname.endsWith("googleusercontent.com")
  );
}

function matchesBing(source) {
  return source === "bing" || source.startsWith("bing_") || /(^|\.)bing\.com$/i.test(source);
}

// Assistants recognized by the site that sent the visitor.
const ASSISTANT_HOSTS = new Map([
  ["claude.ai", "claude"],
  ["chat.deepseek.com", "deepseek"],
  ["grok.com", "grok"],
  ["meta.ai", "meta_ai"],
  ["chat.mistral.ai", "mistral"],
  ["you.com", "you"],
]);
const SEARCH_HOSTS = [
  [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
  [/(^|\.)search\.yahoo\.com$/, "yahoo"],
];

export const AI_ASSISTANT_SOURCES = Object.freeze([
  "chatgpt", "perplexity", "gemini", "copilot", ...ASSISTANT_HOSTS.values(),
]);
export const SEARCH_SOURCES = Object.freeze(["google", "bing", "duckduckgo", "yahoo"]);

/** ai_assistant, search, campaign, direct, internal or referral. */
export function trafficSourceType(group) {
  if (AI_ASSISTANT_SOURCES.includes(group)) return "ai_assistant";
  if (SEARCH_SOURCES.includes(group)) return "search";
  return ["campaign", "direct", "internal"].includes(group) ? group : "referral";
}

export function classifyTrafficSource({ landingUrl = "", referrer = "", siteOrigin = "" } = {}) {
  const landing = parseUrl(landingUrl);
  const site = parseUrl(siteOrigin || landing?.origin);
  const referrerHost = normalizedHostname(referrer);
  const referrerUrl = parseUrl(referrer);
  const utmSource = sanitizeCampaignValue(landing?.searchParams.get("utm_source") || "").toLowerCase();
  const source = utmSource || referrerHost;

  if (/chatgpt|chat\.openai|openai/.test(source)) return "chatgpt";
  if (/perplexity/.test(source)) return "perplexity";
  if (/gemini|bard\.google/.test(source)) return "gemini";
  if (
    /copilot/.test(source) ||
    (/(^|\.)bing\.com$/.test(referrerHost) && referrerUrl?.pathname.startsWith("/chat"))
  ) return "copilot";
  if (matchesGoogle(source)) return "google";
  if (matchesBing(source)) return "bing";
  const assistant = ASSISTANT_HOSTS.get(source) || [...ASSISTANT_HOSTS.values()].find((name) => name === utmSource);
  if (assistant) return assistant;
  const search = SEARCH_HOSTS.find(([pattern]) => pattern.test(source));
  if (search) return search[1];
  if (utmSource) return "campaign";
  if (!referrerHost) return "direct";
  if (site && referrerUrl?.origin === site.origin) return "internal";
  return "other_referral";
}

export function getAttributionContext(context = initialContext) {
  const referrerHost = normalizedHostname(context.referrer);
  return {
    traffic_source_group: classifyTrafficSource(context),
    referring_domain: referrerHost || "direct",
  };
}

const initialReferrer = sanitizePageReferrer(initialContext.referrer, initialContext.siteOrigin);

const LEAD_ATTRIBUTION_KEY = "mspixelpulse-lead-attribution-v1";

/**
 * Build first-touch attribution for a lead from the first page of the visit.
 * Contains no personal data: a traffic-source group, the referring domain, the
 * landing path and sanitized campaign parameters only.
 */
export function buildLeadAttribution(context = initialContext) {
  const attribution = getAttributionContext(context);
  const landing = parseUrl(sanitizePageLocation(context.landingUrl));
  const param = (key) => landing?.searchParams.get(key) || "";
  return {
    trafficSource: attribution.traffic_source_group,
    referringDomain: attribution.referring_domain,
    landingPage: landing ? `${landing.pathname}${landing.search}` : "",
    utmSource: param("utm_source"),
    utmMedium: param("utm_medium"),
    utmCampaign: param("utm_campaign"),
    utmTerm: param("utm_term"),
    utmContent: param("utm_content"),
    gclid: param("gclid"),
    // The referring site's origin (or the internal path); never a full
    // external URL, which can carry search terms or personal data.
    referrer: sanitizePageReferrer(context.referrer, context.siteOrigin || landing?.origin),
    paidClick: ["gclid", "gbraid", "wbraid", "msclkid"].some((key) => param(key)),
  };
}

/**
 * First-touch attribution for this browser session. Stored in sessionStorage so
 * full-page navigations (for example to /login and back) keep the original
 * landing page. Only sent to MSPixelPulse when the visitor submits a form.
 */
export function getLeadAttribution() {
  const fresh = buildLeadAttribution(initialContext);
  if (typeof window === "undefined") return fresh;
  try {
    const stored = JSON.parse(window.sessionStorage.getItem(LEAD_ATTRIBUTION_KEY) || "null");
    if (stored && typeof stored === "object" && stored.trafficSource) return stored;
    // A visit that starts on an internal page (for example after a reload) has
    // no first touch of its own; do not record "internal" as the source.
    if (fresh.trafficSource !== "internal") {
      window.sessionStorage.setItem(LEAD_ATTRIBUTION_KEY, JSON.stringify(fresh));
    }
  } catch {
    // Storage can be unavailable (private mode); fall back to this page load.
  }
  return fresh;
}

export function formatLeadAttribution(attribution = getLeadAttribution()) {
  const campaign = [attribution.utmSource, attribution.utmMedium, attribution.utmCampaign]
    .filter(Boolean)
    .join(" / ");
  return [
    "Lead attribution (first page of this visit):",
    `Traffic source: ${attribution.trafficSource || "unknown"}${attribution.paidClick ? " (paid click)" : ""}`,
    `Referring domain: ${attribution.referringDomain || "direct"}`,
    `Landing page: ${attribution.landingPage || "unknown"}`,
    `Campaign: ${campaign || "none"}`,
  ];
}

// Where the visit began, kept through reloads. Added to every event.
function visitSource() {
  const { trafficSource, referringDomain } = getLeadAttribution();
  return {
    traffic_source_group: trafficSource,
    traffic_source_type: trafficSourceType(trafficSource),
    referring_domain: referringDomain,
  };
}

function storage(scope = globalThis.window) {
  try {
    return scope?.localStorage || null;
  } catch {
    return null; // Storage can be blocked. Then nothing is measured.
  }
}

/**
 * ?stats=off keeps the owner's own visits (and test runs) in this browser out
 * of the numbers; ?stats=on undoes it. Kept apart from the consent choice.
 */
export function readOwnerSwitch(search, store = storage()) {
  const value = new URLSearchParams(search || "").get("stats");
  try {
    if (value === "off") store?.setItem(OWNER_SWITCH_KEY, "1");
    if (value === "on") store?.removeItem(OWNER_SWITCH_KEY);
  } catch {
    // Without storage nothing is measured anyway.
  }
}

/** The owner's browsers and automated browsers are not visitors. */
export function isCountedVisitor(scope = globalThis.window) {
  if (scope?.navigator?.webdriver) return false;
  try {
    return storage(scope)?.getItem(OWNER_SWITCH_KEY) !== "1";
  } catch {
    return true;
  }
}

const debugRequested = new URLSearchParams(parseUrl(initialContext.landingUrl)?.search || "").get("ga_debug") === "1";

/**
 * Whether analytics may be offered at all: the production site, a counted
 * visitor, working storage and no privacy signal. Global Privacy Control and
 * Do Not Track both count as "no", without asking. ?ga_debug=1 allows another
 * host, for testing.
 */
export function analyticsAvailable(scope = globalThis.window, debug = debugRequested) {
  if (!scope || !storage(scope)) return false;
  if (!debug && String(scope.location?.hostname || "").replace(/^www\./, "") !== PRODUCTION_HOST) return false;
  if (scope.navigator?.globalPrivacyControl || scope.navigator?.doNotTrack === "1") return false;
  return isCountedVisitor(scope);
}

export function getAnalyticsConsent() {
  try {
    const choice = storage()?.getItem(ANALYTICS_CONSENT_KEY);
    return choice === "granted" || choice === "essential" ? choice : "unset";
  } catch {
    return "unset";
  }
}

export function hasAnalyticsConsent() {
  return getAnalyticsConsent() === "granted";
}

function setCollectionBlocked(blocked) {
  for (const id of ANALYTICS_MEASUREMENT_IDS) {
    // Google's own off switch: while it is true the tag sends nothing and
    // sets no cookies, including the events it would record by itself.
    if (blocked) window[`ga-disable-${id}`] = true;
    else delete window[`ga-disable-${id}`];
  }
}

function clearAnalyticsCookies() {
  const names = document.cookie
    .split("; ")
    .map((pair) => pair.split("=")[0])
    .filter((name) => /^_ga(_|$)/.test(name));
  const host = window.location.hostname;
  for (const name of names) {
    for (const domain of ["", `; domain=${host}`, `; domain=.${host}`]) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
    }
  }
}

/** Stop at once and remove Google's cookies. Also used when another tab withdrew. */
export function stopAnalytics() {
  if (typeof window === "undefined") return;
  setCollectionBlocked(true);
  clearAnalyticsCookies();
}

export function setAnalyticsConsent(choice) {
  if (typeof window === "undefined") return;
  const safeChoice = choice === "granted" ? "granted" : "essential";
  if (safeChoice === "essential") stopAnalytics();
  try {
    storage()?.setItem(ANALYTICS_CONSENT_KEY, safeChoice);
  } catch {
    return; // The answer cannot be kept, so nothing starts.
  }
  window.dispatchEvent(
    new CustomEvent(ANALYTICS_CONSENT_EVENT, { detail: safeChoice }),
  );
}

export function openAnalyticsPreferences() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(ANALYTICS_PREFERENCES_EVENT));
}

export function isTrackablePublicPath(pathname) {
  const path = String(pathname || "/");
  if (EXCLUDED_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`))) return false;
  return !isPortalPath(path);
}

// Google's script reads the real address of the page it starts on. It starts
// only where that address holds nothing personal in its other parameters.
export function mayStartOn(address) {
  const url = parseUrl(address);
  if (!url || !isTrackablePublicPath(url.pathname)) return false;
  return ![...url.searchParams].some(([key, value]) => (
    !campaignKeys.has(key.toLowerCase()) && !clickIdKeys.has(key.toLowerCase()) && containsPotentialPii(value)
  ));
}

function allowed() {
  return typeof window !== "undefined"
    && mode === "direct"
    && ANALYTICS_MEASUREMENT_IDS.length > 0
    && analyticsAvailable()
    && hasAnalyticsConsent()
    && isTrackablePublicPath(window.location.pathname);
}

function ensureGtag() {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };
}

function appendAnalyticsScript() {
  if (document.getElementById("mspixelpulse-ga4")) return;
  const script = document.createElement("script");
  script.id = "mspixelpulse-ga4";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ANALYTICS_MEASUREMENT_IDS[0])}`;
  document.head.appendChild(script);
}

const sendTo = () => (ANALYTICS_MEASUREMENT_IDS.length === 1 ? ANALYTICS_MEASUREMENT_IDS[0] : ANALYTICS_MEASUREMENT_IDS);

function start(page) {
  if (initialized) return;
  initialized = true;
  ensureGtag();
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  // "set" and not "config": a value given to config would stay on every later
  // event, and this site changes pages without a reload.
  window.gtag("set", page);
  ANALYTICS_MEASUREMENT_IDS.forEach((id) => window.gtag("config", id, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    ads_data_redaction: true,
    ...(debugRequested ? { debug_mode: true } : {}),
  }));
  appendAnalyticsScript();
  measureSpeed(page.page_location);
}

let lastPageSent = "";
let previousPage = "";
let pageViews = 0;

// A visitor may accept on their third page. The first page view then still
// carries the campaign tags of the page the visit began on.
function withLandingCampaign(address) {
  const url = parseUrl(address);
  const landing = parseUrl(sanitizePageLocation(initialContext.landingUrl));
  landing?.searchParams.forEach((value, key) => {
    if (!url.searchParams.has(key)) url.searchParams.append(key, value);
  });
  return url.toString();
}

/** One page_view per public page, with a cleaned address. Called by AnalyticsManager. */
export function trackPageView() {
  if (!allowed()) return false;
  const address = sanitizePageLocation();
  if (address === lastPageSent) return false;
  if (!initialized && !mayStartOn(window.location.href)) return false;

  const page = {
    page_location: pageViews === 0 ? withLandingCampaign(address) : address,
    page_title: document.title,
    page_referrer: previousPage || initialReferrer,
  };
  start(page);
  setCollectionBlocked(false);
  window.gtag("set", page);
  window.gtag("event", "page_view", {
    ...page,
    ...visitSource(),
    ...(debugRequested ? { debug_mode: true } : {}),
    send_to: sendTo(),
  });
  lastPageSent = address;
  previousPage = address;
  pageViews += 1;
  return true;
}

/**
 * Called first on every page change. On sign-in, portal and one-time-link pages,
 * and without consent, Google's tag is switched off entirely.
 */
export function applyCollectionRules(pathname) {
  if (typeof window === "undefined") return;
  if (!isTrackablePublicPath(pathname)) {
    // The next public page names only the site as the page before it.
    lastPageSent = "";
    previousPage = `${window.location.origin}/`;
  }
  setCollectionBlocked(!isTrackablePublicPath(pathname) || !allowed());
}

/** Core Web Vitals as whole numbers: milliseconds, and layout shift times 1,000. */
export function speedDetails({ name, value, rating }) {
  return { metric: String(name).toLowerCase(), rating, metric_value: Math.round(name === "CLS" ? value * 1000 : value) };
}

// Google's script holds an event for a few seconds and cannot take it back, so
// measurements wait here until the page is hidden. A visitor who withdraws
// consent before that sends nothing.
export function holdUntilHidden(send, doc = document) {
  const held = new Map();
  const release = () => {
    if (doc.visibilityState !== "hidden") return;
    const metrics = [...held.values()];
    held.clear();
    metrics.forEach(send);
  };
  doc.addEventListener("visibilitychange", release);
  return (metric) => {
    held.set(metric.name, metric);
    release();
  };
}

// The numbers describe the page the visit began on, so they carry its address.
// The library is downloaded only by visitors who accepted analytics.
function measureSpeed(pageLocation) {
  const hold = holdUntilHidden((metric) => trackEvent("page_speed", speedDetails(metric), { pageLocation }));
  import("web-vitals").then(({ onCLS, onINP, onLCP }) => {
    for (const watch of [onLCP, onINP, onCLS]) watch(hold);
  }).catch(() => {}); // Measuring must never disturb the page.
}

const CONTENT_LINKS = [
  [/^\/services(\/|$)/, "service"],
  [/^\/pricing$/, "pricing"],
  [/^\/contact$/, "contact"],
  [/^\/free-website-demo$/, "demo"],
  [/^\/free-website-audit$/, "audit"],
  [/^\/projects(\/|$)/, "project"],
  [/^\/web-design-[a-z-]+$/, "location"],
];

/**
 * A click in a blog article that leads towards the business: which kind of
 * page, and its path without any query. Null for every other link.
 */
export function describeContentLink(address, origin, pathname) {
  if (!/^\/blog(\/|$)/.test(String(pathname || ""))) return null;
  const url = parseUrl(address, origin);
  if (!url || url.origin !== origin) return null;
  const path = url.pathname.replace(/(.)\/$/, "$1");
  const match = CONTENT_LINKS.find(([pattern]) => pattern.test(path));
  return match ? { link_type: match[1], link_target: path } : null;
}

export function sanitizeAnalyticsParameters(parameters = {}) {
  const safe = {};

  Object.entries(parameters).forEach(([rawKey, rawValue]) => {
    const key = String(rawKey || "").replace(/[^a-zA-Z0-9_]/g, "").slice(0, 40);
    if (!key || rawValue === null || rawValue === undefined) return;

    if (typeof rawValue === "boolean") {
      safe[key] = rawValue;
      return;
    }

    if (typeof rawValue === "number" && Number.isFinite(rawValue)) {
      safe[key] = rawValue;
      return;
    }

    if (typeof rawValue !== "string") return;
    const value = rawValue.trim().slice(0, key.startsWith("page_") ? 500 : 100);
    if (!value || containsPotentialPii(value)) return;
    safe[key] = value;
  });

  return safe;
}

export function trackEvent(name, parameters = {}, options = {}) {
  const permitted = ANALYTICS_EVENTS[name];
  if (!permitted || !allowed()) return false;
  if (!initialized && !mayStartOn(window.location.href)) return false;

  // With several destinations gtag can call event_callback once per
  // destination, so the caller's callback (often a navigation) runs only once.
  let called = false;
  const callback =
    typeof options.callback === "function"
      ? (...args) => {
          if (called) return;
          called = true;
          options.callback(...args);
        }
      : null;
  const timeout = Number.isFinite(options.timeout)
    ? Math.max(0, Math.min(options.timeout, 5000))
    : 1000;
  const pageLocation = options.pageLocation || sanitizePageLocation();
  const details = Object.fromEntries(permitted.map((key) => [key, parameters[key]]));
  const safeParameters = sanitizeAnalyticsParameters({
    ...details,
    ...visitSource(),
    page_location: pageLocation,
    ...(debugRequested ? { debug_mode: true } : {}),
  });

  start({ page_location: pageLocation, page_title: document.title, page_referrer: previousPage || initialReferrer });
  setCollectionBlocked(false);
  window.gtag("event", name, {
    ...safeParameters,
    send_to: sendTo(),
    transport_type: "beacon",
    ...(callback ? { event_callback: callback, event_timeout: timeout } : {}),
  });
  return true;
}

if (typeof window !== "undefined") readOwnerSwitch(window.location.search);
