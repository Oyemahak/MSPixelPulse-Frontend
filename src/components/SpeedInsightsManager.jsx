import { SpeedInsights } from "@vercel/speed-insights/react";
import {
  SPEED_INSIGHTS_SCRIPT,
  shouldLoadSpeedInsights,
  speedInsightsBeforeSend,
} from "@/lib/speedInsights.js";

// Vercel Speed Insights (free tier). Rendered once in the app shell; it only
// runs in the browser (the effect injects a deferred same-origin script), so
// prerendered HTML is unchanged. See src/lib/speedInsights.js for the rules.
export default function SpeedInsightsManager() {
  if (typeof window === "undefined") return null;
  if (!shouldLoadSpeedInsights({ isProduction: import.meta.env.PROD, hostname: window.location.hostname })) return null;
  return <SpeedInsights scriptSrc={SPEED_INSIGHTS_SCRIPT} beforeSend={speedInsightsBeforeSend} />;
}
