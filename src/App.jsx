// src/App.jsx
// src/App.jsx
import React, { Suspense, lazy, useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation, Outlet, useSearchParams } from "react-router-dom";
import AppHeader from "./components/layout/AppHeader.jsx";
import AppFooter from "./components/layout/AppFooter.jsx";
import BackToTop from "./components/layout/BackToTop.jsx";
import CookieBanner from "@/components/CookieBanner.jsx";
import AnalyticsManager from "@/components/AnalyticsManager.jsx";
import SpeedInsightsManager from "@/components/SpeedInsightsManager.jsx";
import { useAuth } from "@/context/AuthContext.jsx";
import {
  getPendingAccountTheme,
  readStoredDeviceTheme,
  ThemeProvider,
  useTheme,
} from "@/lib/theme.js";
import { decideAccountTheme } from "@/lib/themePreference.js";
import { isThemeSessionUser, queueAccountThemeSave, setThemeSessionUser } from "@/lib/accountTheme.js";

import { isPortalPath, portalPathForRole } from "@/lib/portalRoutes.js";
import { blogPage, blogPostPage, homePage } from "./pages/routeLoaders.js";

/** Public pages */
// Home is code-split like every other page: the static HTML for "/" preloads
// its chunk (generate-seo.mjs adds a modulepreload per route), so the homepage
// still fetches it in parallel with the main bundle, and other pages no longer
// download the homepage, its data and its video components up front.
const Home = homePage.component;
const Projects = lazy(() => import("./pages/Projects.jsx"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail.jsx"));
const Services = lazy(() => import("./pages/Services.jsx"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail.jsx"));
const Pricing = lazy(() => import("./pages/Pricing.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const FreeWebsiteDemo = lazy(() => import("./pages/FreeWebsiteDemo.jsx"));
const Blog = blogPage.component;
const BlogPost = blogPostPage.component;
const About = lazy(() => import("./pages/About.jsx"));
const Faq = lazy(() => import("./pages/Faq.jsx"));
const WebsiteAudit = lazy(() => import("./pages/WebsiteAudit.jsx"));
const LocationPage = lazy(() => import("./pages/LocationPage.jsx"));
const LegalPage = lazy(() => import("./pages/LegalPage.jsx"));
const Login = lazy(() => import("./pages/auth/Login.jsx"));
const ShareExperience = lazy(() => import("./pages/ShareExperience.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

/** Portals */
const AdminPortal = lazy(() => import("@/portals/admin/index.jsx"));
const ClientPortal = lazy(() => import("@/portals/client/index.jsx"));
const DevPortal = lazy(() => import("@/portals/dev/index.jsx"));

const AcademyPasswordSetup = lazy(() => import("@/portals/academy/AcademyPublic.jsx").then((module) => ({ default: module.AcademyPasswordSetup })));
const VerifyAcademyCertificate = lazy(() => import("@/portals/academy/AcademyPublic.jsx").then((module) => ({ default: module.VerifyAcademyCertificate })));
const AcademyPortal = lazy(() => import("@/portals/academy/index.jsx"));

/** Optional utilities */
const DebugConnection = import.meta.env.DEV
  ? lazy(() => import("./pages/DebugConnection.jsx"))
  : null;


// Older links used /contact?request=free-demo. The offer now has its own page;
// keep those links working and carry over where the visitor came from.
function ContactRoute() {
  const [params] = useSearchParams();
  if (params.get("request") !== "free-demo") return <Contact />;
  const next = new URLSearchParams();
  const article = params.get("article");
  const location = params.get("location");
  if (article) next.set("ref", `blog:${article}`);
  else if (location) next.set("ref", `location:${location}`);
  const query = next.toString();
  return <Navigate to={`/free-website-demo${query ? `?${query}` : ""}`} replace />;
}

function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

// How long a hash target is kept in place while late content (API data, images)
// changes the layout above it: until the layout has been quiet this long, and
// never longer than the hard cap.
const HASH_SETTLE_QUIET_MS = 2000;
const HASH_SETTLE_MAX_MS = 8000;
const HASH_FIND_MAX_MS = 6000;
const USER_SCROLL_EVENTS = ["wheel", "touchstart", "keydown", "pointerdown"];

// True when the target is not where scrollIntoView would put it (CSS
// scroll-padding plus the target's scroll-margin), and the page can still move
// towards that spot. A target near the top of the page (such as the skip link's
// #main-content) or near the bottom may never reach it; once the page is
// scrolled as far as it can go in that direction, the target counts as aligned.
function targetIsOffPosition(target) {
  const root = document.documentElement;
  const offset = (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0)
    + (parseFloat(getComputedStyle(target).scrollMarginTop) || 0);
  const top = target.getBoundingClientRect().top;
  const atTop = window.scrollY <= 1;
  const atBottom = window.scrollY >= root.scrollHeight - window.innerHeight - 1;
  if (Math.abs(top - offset) <= 2) return false;
  if (top < offset && atTop) return false;
  if (top > offset && atBottom) return false;
  return true;
}

function scrollInstantlyTo(target) {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  target.scrollIntoView({ behavior: "auto", block: "start" });
  root.style.scrollBehavior = previous;
}

// New routes start at the top instantly (the CSS smooth-scroll setting must not
// animate a page change). Links with a hash scroll smoothly to their target once
// the lazy route has rendered; CSS scroll-padding keeps it clear of the header.
// If content above the target loads later and pushes it down, the target is
// re-aligned instantly, unless the visitor has started scrolling themselves.
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      let frame = 0;
      // A lazy route (its script and stylesheet) can take a while on a slow
      // connection, so look for the target for a few seconds, not a few frames.
      const findUntil = performance.now() + HASH_FIND_MAX_MS;
      let observer = null;
      let quietTimer = 0;
      let capTimer = 0;
      let idleCheck = 0;
      let onScroll = null;
      let lastTop = null;
      const id = decodeURIComponent(hash.slice(1));

      const stopSettling = () => {
        observer?.disconnect();
        observer = null;
        window.clearTimeout(quietTimer);
        window.clearTimeout(capTimer);
        window.clearInterval(idleCheck);
        if (onScroll) window.removeEventListener("scroll", onScroll);
        onScroll = null;
        USER_SCROLL_EVENTS.forEach((type) => window.removeEventListener(type, stopSettling, true));
      };

      const keepTargetInPlace = (target) => {
        if (typeof ResizeObserver !== "function") return;
        const restartQuietTimer = () => {
          window.clearTimeout(quietTimer);
          quietTimer = window.setTimeout(stopSettling, HASH_SETTLE_QUIET_MS);
        };
        lastTop = target.getBoundingClientRect().top + window.scrollY;
        observer = new ResizeObserver(() => {
          if (!target.isConnected) return stopSettling();
          const top = target.getBoundingClientRect().top + window.scrollY;
          if (lastTop !== null && Math.abs(top - lastTop) > 2) scrollInstantlyTo(target);
          lastTop = top;
          restartQuietTimer();
        });
        observer.observe(document.body);
        // Once the target is in place, a scroll that moves it away without any
        // layout change is the visitor (for example dragging the scrollbar).
        // A target that is already in place (such as #main-content from the
        // skip link) starts aligned, because no scroll event will say so.
        // The page height is compared too: a browser that moves the scroll
        // position while the page is still growing is not the visitor.
        let aligned = false;
        let alignedTop = 0;
        let alignedHeight = 0;
        const noteAlignment = (off) => {
          aligned = !off;
          if (!aligned) return;
          alignedTop = target.getBoundingClientRect().top + window.scrollY;
          alignedHeight = document.documentElement.scrollHeight;
        };
        noteAlignment(targetIsOffPosition(target));
        onScroll = () => {
          const top = target.getBoundingClientRect().top + window.scrollY;
          const off = targetIsOffPosition(target);
          const sameLayout = Math.abs(top - alignedTop) <= 2
            && document.documentElement.scrollHeight === alignedHeight;
          if (aligned && off && sameLayout) return stopSettling();
          noteAlignment(off);
        };
        // Safari finishes a smooth scroll at its original destination even if
        // the page grew meanwhile, so re-check whenever scrolling has stopped.
        let previousY = window.scrollY;
        idleCheck = window.setInterval(() => {
          if (!target.isConnected) return stopSettling();
          const y = window.scrollY;
          if (y === previousY) {
            const off = targetIsOffPosition(target);
            if (off) scrollInstantlyTo(target);
            else noteAlignment(false);
          }
          previousY = window.scrollY;
        }, 200);
        window.addEventListener("scroll", onScroll, { passive: true });
        USER_SCROLL_EVENTS.forEach((type) => window.addEventListener(type, stopSettling, { capture: true, passive: true }));
        restartQuietTimer();
        capTimer = window.setTimeout(stopSettling, HASH_SETTLE_MAX_MS);
      };

      const scrollToTarget = () => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
          keepTargetInPlace(target);
          return;
        }
        if (performance.now() < findUntil) frame = window.requestAnimationFrame(scrollToTarget);
      };
      scrollToTarget();
      return () => {
        window.cancelAnimationFrame(frame);
        stopSettling();
      };
    }

    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
    return undefined;
  }, [pathname, hash]);

  return null;
}

function RequireRole({ allow, children }) {
  const { isAuthed, role, checked } = useAuth();
  const location = useLocation();
  const allowed = Array.isArray(allow) ? allow : [allow];

  if (!checked) {
    return <PageFallback />;
  }

  if (!isAuthed) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  if (!allowed.includes(role)) {
    return <Navigate to={portalPathForRole(role)} replace />;
  }
  return children;
}

function PageFallback() {
  return (
    <div className="route-fallback px-4 py-12 md:px-6 lg:px-8">
      <div className="animate-pulse space-y-4">
        <div className="h-8 w-1/3 rounded bg-white/10" />
        <div className="h-5 w-2/3 rounded bg-white/10" />
        <div className="h-64 w-full rounded-2xl bg-white/10" />
      </div>
    </div>
  );
}

function ProtectedLayout() {
  return <Outlet />;
}

// Applies the signed-in account's theme only when decideAccountTheme() allows
// it: the account must record an explicit choice (themePreferenceSetAt) and
// the device must have none of its own (rules in src/lib/themePreference.js).
// Also binds theme saves to the current session and retries unsaved choices.
//
// Signing out deliberately leaves the visible theme alone, even if it came
// from the account: switching on sign-out would be another "theme changed by
// itself". Account themes only apply when explicitly chosen, so what remains
// is always something this person chose.
function AccountThemeSync() {
  const { user, updateUser } = useAuth();
  const { applyAccountTheme } = useTheme();
  const { pathname } = useLocation();
  const userId = String(user?._id || "");

  // First, so saves queued below are bound to this session; a sign-out or a
  // different account drops the previous account's unsaved choice.
  useEffect(() => {
    setThemeSessionUser(userId);
  }, [userId]);

  useEffect(() => {
    if (!userId) return;

    const decision = decideAccountTheme({
      device: readStoredDeviceTheme(),
      accountTheme: user?.themePreference,
      accountSetAt: user?.themePreferenceSetAt,
      pendingTheme: getPendingAccountTheme(userId),
    });

    if (decision) applyAccountTheme(decision.theme, decision.source);
  }, [applyAccountTheme, userId, user?.themePreference, user?.themePreferenceSetAt]);

  useEffect(() => {
    const pendingTheme = getPendingAccountTheme(userId);

    if (!userId || !pendingTheme) return;

    let active = true;

    void queueAccountThemeSave(userId)
      .then((result) => {
        if (active && result?.user && isThemeSessionUser(userId)) {
          updateUser(result.user);
        }
      })
      .catch(() => {
        // Keep the pending preference so a later route change or reload can retry it.
      });

    return () => {
      active = false;
    };
  }, [pathname, updateUser, userId]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const isPortalRoute = isPortalPath(pathname);
  const hidePublicChrome = isPortalRoute;
  const ContentRoot = hidePublicChrome ? "div" : "main";
  // The entry fade runs only after in-app navigation, never on the first load.
  const [landingPath] = useState(pathname);
  const [hasNavigated, setHasNavigated] = useState(false);
  if (!hasNavigated && pathname !== landingPath) setHasNavigated(true);

  return (
    <ThemeProvider>
      <AccountThemeSync />
      <div className="app-shell min-h-screen flex flex-col bg-transparent" data-wellness-project-sync={pathname === "/projects" || pathname === "/projects/ms-pixelpulse-wellness-studio" || pathname === "/admin/projects" ? "true" : undefined}>
        <AnalyticsManager />
        <SpeedInsightsManager />
        <a className="skip-link" href="#main-content">Skip to main content</a>
        {!hidePublicChrome && <AppHeader />}

        {/* Public pages fade in on navigation (the key replays the entry
            animation); portals keep one stable key so their internal
            navigation never remounts the workspace. */}
        <ContentRoot
          key={hidePublicChrome ? "portal" : pathname}
          id="main-content"
          tabIndex={hidePublicChrome ? undefined : -1}
          className={hidePublicChrome ? "flex-1" : `public-main${hasNavigated ? " route-stage" : ""} flex-1 pt-20 md:pt-24`}
        >
          <ScrollManager />
          <Suspense fallback={<PageFallback />}>
            <Routes>
              {/* Public */}
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/contact" element={<ContactRoute />} />
              <Route path="/free-website-demo" element={<FreeWebsiteDemo />} />
              <Route path="/free-demo" element={<Navigate to="/free-website-demo" replace />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/about" element={<About />} />
              <Route path="/faq" element={<Faq />} />
              <Route path="/free-website-audit" element={<WebsiteAudit />} />
              <Route path="/web-design-brampton" element={<LocationPage />} />
              <Route path="/privacy" element={<LegalPage page="privacy" />} />
              <Route path="/terms" element={<LegalPage page="terms" />} />
              <Route path="/cookies" element={<LegalPage page="cookies" />} />
              <Route path="/accessibility" element={<LegalPage page="accessibility" />} />
              <Route path="/security" element={<LegalPage page="security" />} />
              <Route path="/login" element={<Login />} />
              <Route path="/share-your-experience" element={<ShareExperience />} />
              <Route path="/academy/set-password" element={<AcademyPasswordSetup />} />
              <Route path="/academy/verify" element={<VerifyAcademyCertificate />} />
              <Route path="/register" element={<Navigate to="/login" replace />} />
              {import.meta.env.DEV && DebugConnection && (
                <Route path="/debug" element={<DebugConnection />} />
              )}

              {/* Admin */}
              <Route
                element={
                  <RequireRole allow="admin">
                    <ProtectedLayout />
                  </RequireRole>
                }
              >
                <Route path="/admin/*" element={<AdminPortal />} />
              </Route>

              {/* Developer */}
              <Route
                element={
                  <RequireRole allow="developer">
                    <ProtectedLayout />
                  </RequireRole>
                }
              >
                <Route path="/dev/*" element={<DevPortal />} />
              </Route>

              {/* Client */}
              <Route
                element={
                  <RequireRole allow="client">
                    <ProtectedLayout />
                  </RequireRole>
                }
              >
                <Route path="/client/*" element={<ClientPortal />} />
              </Route>

              {["tutor", "student"].map((role) => (
                <Route
                  key={role}
                  path={`/${role}/*`}
                  element={<RequireRole allow={role}><AcademyPortal /></RequireRole>}
                />
              ))}

              {/* 404 fallback — must be LAST */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ContentRoot>

        {!hidePublicChrome && <AppFooter />}
        {!hidePublicChrome && <BackToTop />}
        {!hidePublicChrome && <CookieBanner />}
      </div>
    </ThemeProvider>
  );
}
