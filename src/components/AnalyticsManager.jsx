import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  ANALYTICS_CONSENT_EVENT,
  ANALYTICS_CONSENT_KEY,
  applyCollectionRules,
  describeContentLink,
  getAnalyticsConsent,
  getLeadAttribution,
  isTrackablePublicPath,
  stopAnalytics,
  trackEvent,
  trackPageView,
} from "@/lib/analytics.js";

// Meta.jsx sets the title and canonical once the page's own code has loaded.
// Wait for the canonical to name this page, so its page view carries its title.
function whenHeadIsReady(pathname, send) {
  const deadline = Date.now() + 3000;
  let timer = 0;
  const check = () => {
    const canonical = document.querySelector('link[rel="canonical"]')?.href;
    const ready = canonical && new URL(canonical).pathname.replace(/(.)\/$/, "$1") === pathname.replace(/(.)\/$/, "$1");
    if (ready || Date.now() > deadline) send();
    else timer = window.setTimeout(check, 100);
  };
  timer = window.setTimeout(check, 0);
  return () => window.clearTimeout(timer);
}

export default function AnalyticsManager() {
  const { pathname } = useLocation();

  // Remember the first page of the visit for lead attribution (first-party
  // sessionStorage only; nothing is sent anywhere until a form is submitted).
  useEffect(() => {
    getLeadAttribution();
  }, []);

  // One page view per path. Google's own page views are off, because they carry
  // the raw address of every page, portal pages included.
  useEffect(() => {
    applyCollectionRules(pathname);
    if (!isTrackablePublicPath(pathname)) return undefined;
    const cancel = whenHeadIsReady(pathname, trackPageView);

    function handleConsent(event) {
      if (event.detail !== "granted") return;
      applyCollectionRules(pathname);
      trackPageView();
    }

    window.addEventListener(ANALYTICS_CONSENT_EVENT, handleConsent);
    return () => {
      cancel();
      window.removeEventListener(ANALYTICS_CONSENT_EVENT, handleConsent);
    };
  }, [pathname]);

  // Permission withdrawn in another tab stops this one too.
  useEffect(() => {
    function handleStorage(event) {
      if ((event.key === ANALYTICS_CONSENT_KEY || event.key === null) && getAnalyticsConsent() !== "granted") stopAnalytics();
    }
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    if (!isTrackablePublicPath(pathname)) return undefined;

    function handleClick(event) {
      const origin = event.target instanceof Element ? event.target : event.target?.parentElement;
      const target = origin?.closest?.("a, button");
      if (!target || target.closest("[data-analytics-ignore]")) return;

      const href = target instanceof HTMLAnchorElement
        ? target.getAttribute("href") || ""
        : "";
      const normalizedHref = href.toLowerCase();
      const placement = target.closest("[data-analytics-placement]")?.dataset.analyticsPlacement || "public_site";
      const ctaId = target.dataset.analyticsCta || "";
      let eventName = "";

      if (normalizedHref.startsWith("tel:")) eventName = "phone_click";
      else if (normalizedHref.startsWith("mailto:")) eventName = "email_click";
      else if (normalizedHref.startsWith("sms:")) eventName = "sms_click";
      else if (normalizedHref.includes("wa.me/")) eventName = "whatsapp_click";
      else if (normalizedHref.includes("calendly.com/")) eventName = "booking_click";
      else if (ctaId) eventName = "cta_click";

      if (!eventName) {
        // Links inside articles that lead to a service, price or contact page.
        const found = href ? describeContentLink(target.href, window.location.origin, pathname) : null;
        if (found) trackEvent("content_link_click", { ...found, cta_placement: placement });
        return;
      }
      trackEvent(eventName, {
        page_path: pathname,
        cta_placement: placement,
        ...(ctaId ? { cta_id: ctaId } : {}),
      });
    }

    document.addEventListener("click", handleClick, { capture: true });
    return () => document.removeEventListener("click", handleClick, { capture: true });
  }, [pathname]);

  return null;
}
