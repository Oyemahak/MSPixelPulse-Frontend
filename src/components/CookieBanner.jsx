import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LuCookie, LuX } from "react-icons/lu";
import { useTheme } from "@/lib/theme.js";
import {
  ANALYTICS_PREFERENCES_EVENT,
  analyticsAvailable,
  getAnalyticsConsent,
  setAnalyticsConsent,
} from "@/lib/analytics.js";

export default function CookieBanner() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Nothing to ask when nothing would be measured (a privacy signal, for example).
    setVisible(analyticsAvailable() && getAnalyticsConsent() === "unset");

    function openPreferences() {
      setVisible(true);
    }

    window.addEventListener(ANALYTICS_PREFERENCES_EVENT, openPreferences);
    return () => window.removeEventListener(ANALYTICS_PREFERENCES_EVENT, openPreferences);
  }, []);

  function choose(choice) {
    const previous = getAnalyticsConsent();
    setAnalyticsConsent(choice);
    setVisible(false);
    if (previous === "granted" && choice !== "granted") window.location.reload();
  }

  if (!visible) return null;

  return (
    <section
      className="cookie-banner"
      aria-label="Analytics preferences"
      data-theme-card={isDark ? "dark" : "light"}
    >
      <div className="cookie-icon" aria-hidden="true">
        <LuCookie className="h-5 w-5" />
      </div>
      <div className="cookie-content min-w-0">
        <h2 className="cookie-title">Analytics preferences</h2>
        <p className="cookie-copy">
          Essential storage keeps the site and portal working. With your permission,
          Google Analytics shows us which public pages and buttons are used.
        </p>
      </div>
      <div className="cookie-actions">
        <Link to="/cookies" className="cookie-link">
          Cookie details
        </Link>
        <button type="button" className="cookie-link" onClick={() => choose("essential")}>
          Essential only
        </button>
        <button type="button" className="cookie-accept" onClick={() => choose("granted")}>
          Accept analytics
        </button>
      </div>
      <button
        type="button"
        className="cookie-close"
        onClick={() => choose("essential")}
        aria-label="Use essential storage only and close analytics preferences"
      >
        <LuX className="h-4 w-4" />
      </button>
    </section>
  );
}
