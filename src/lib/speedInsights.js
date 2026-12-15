// src/lib/speedInsights.js
//
// Rules for Vercel Speed Insights (free tier: cookieless, Real Experience
// Score only, 10,000 events per rolling 30 days shared across the team; when
// the cap is reached collection pauses, there is no overage charge).
//
// - Loads only on the production host, so preview and local builds never
//   spend the shared event allowance.
// - Reports public marketing pages only. Portal and account pages are dropped,
//   and query strings and fragments are removed before anything is sent, so
//   tokens, ids in search parameters and form state never leave the browser.

import { isTrackablePublicPath } from "./analytics.js";

export const SPEED_INSIGHTS_HOST = "mspixelpulse.com";
// Same-origin script served by Vercel; compatible with script-src 'self'.
export const SPEED_INSIGHTS_SCRIPT = "/_vercel/speed-insights/script.js";

// Paths that are public routes but carry one-time links or account state.
const EXCLUDED_PREFIXES = ["/academy/verify", "/academy/set-password", "/portal-shell", "/share-your-experience"];

export function shouldLoadSpeedInsights({ isProduction, hostname } = {}) {
  return Boolean(isProduction) && String(hostname || "").toLowerCase() === SPEED_INSIGHTS_HOST;
}

function isReportablePath(pathname) {
  const path = String(pathname || "/");
  if (EXCLUDED_PREFIXES.some((prefix) => path === prefix || path.startsWith(prefix + "/"))) return false;
  return isTrackablePublicPath(path);
}

/** beforeSend middleware: drop non-public pages, strip query and hash. */
export function speedInsightsBeforeSend(event) {
  if (!event || typeof event.url !== "string") return null;
  let url;
  try {
    url = new URL(event.url, `https://${SPEED_INSIGHTS_HOST}`);
  } catch {
    return null;
  }
  if (!isReportablePath(url.pathname)) return null;
  url.search = "";
  url.hash = "";
  return { ...event, url: url.toString() };
}
