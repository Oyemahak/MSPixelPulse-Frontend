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

import { isCountedVisitor, isTrackablePublicPath } from "./analytics.js";

export const SPEED_INSIGHTS_HOST = "mspixelpulse.com";
// Same-origin script served by Vercel; compatible with script-src 'self'.
export const SPEED_INSIGHTS_SCRIPT = "/_vercel/speed-insights/script.js";

export function shouldLoadSpeedInsights({ isProduction, hostname } = {}) {
  return Boolean(isProduction) && String(hostname || "").toLowerCase() === SPEED_INSIGHTS_HOST;
}

/** beforeSend middleware: drop non-public pages and the owner's own visits, strip query and hash. */
export function speedInsightsBeforeSend(event) {
  if (!event || typeof event.url !== "string" || !isCountedVisitor()) return null;
  let url;
  try {
    url = new URL(event.url, `https://${SPEED_INSIGHTS_HOST}`);
  } catch {
    return null;
  }
  if (!isTrackablePublicPath(url.pathname)) return null;
  url.search = "";
  url.hash = "";
  return { ...event, url: url.toString() };
}
