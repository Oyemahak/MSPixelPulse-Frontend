import test from "node:test";
import assert from "node:assert/strict";
import {
  SPEED_INSIGHTS_SCRIPT,
  shouldLoadSpeedInsights,
  speedInsightsBeforeSend,
} from "./speedInsights.js";

test("loads only on the production build served from mspixelpulse.com", () => {
  assert.equal(shouldLoadSpeedInsights({ isProduction: true, hostname: "mspixelpulse.com" }), true);
  assert.equal(shouldLoadSpeedInsights({ isProduction: true, hostname: "MSPixelPulse.com" }), true);
  assert.equal(shouldLoadSpeedInsights({ isProduction: false, hostname: "mspixelpulse.com" }), false);
  assert.equal(shouldLoadSpeedInsights({ isProduction: true, hostname: "mspixelpulse-frontend-git-x.vercel.app" }), false);
  assert.equal(shouldLoadSpeedInsights({ isProduction: true, hostname: "localhost" }), false);
  assert.equal(shouldLoadSpeedInsights(), false);
});

test("uses the same-origin script so a script-src 'self' policy allows it", () => {
  assert.equal(SPEED_INSIGHTS_SCRIPT.startsWith("/"), true);
});

test("keeps public pages and strips query strings and fragments", () => {
  const out = speedInsightsBeforeSend({ type: "vital", url: "https://mspixelpulse.com/services/seo?utm_source=x&email=a@b.co#faq" });
  assert.deepEqual(out, { type: "vital", url: "https://mspixelpulse.com/services/seo" });
  assert.equal(speedInsightsBeforeSend({ type: "vital", url: "https://mspixelpulse.com/" }).url, "https://mspixelpulse.com/");
});

test("drops portal, account and one-time-link pages", () => {
  for (const path of ["/admin/growth", "/client/projects/123", "/dev", "/student/x", "/tutor", "/login", "/register", "/debug", "/academy/verify", "/academy/set-password", "/portal-shell"]) {
    assert.equal(speedInsightsBeforeSend({ type: "vital", url: `https://mspixelpulse.com${path}?token=abc` }), null, path);
  }
});

test("drops malformed events", () => {
  assert.equal(speedInsightsBeforeSend(null), null);
  assert.equal(speedInsightsBeforeSend({ type: "vital" }), null);
});
