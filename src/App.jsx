// src/App.jsx
// src/App.jsx
import React, { Suspense, lazy, useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation, Outlet, useSearchParams } from "react-router-dom";
import AppHeader from "./components/layout/AppHeader.jsx";
import AppFooter from "./components/layout/AppFooter.jsx";
import BackToTop from "./components/layout/BackToTop.jsx";
import Home from "./pages/Home.jsx";
import CookieBanner from "@/components/CookieBanner.jsx";
import AnalyticsManager from "@/components/AnalyticsManager.jsx";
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

/** Public pages */
const Projects = lazy(() => import("./pages/Projects.jsx"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail.jsx"));
const Services = lazy(() => import("./pages/Services.jsx"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail.jsx"));
const Pricing = lazy(() => import("./pages/Pricing.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const FreeWebsiteDemo = lazy(() => import("./pages/FreeWebsiteDemo.jsx"));
const Blog = lazy(() => import("./pages/Blog.jsx"));
const BlogPost = lazy(() => import("./pages/BlogPost.jsx"));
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

// New routes start at the top instantly (the CSS smooth-scroll setting must not
// animate a page change). Links with a hash scroll smoothly to their target once
// the lazy route has rendered; CSS scroll-padding keeps it clear of the header.
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      let frame = 0;
      let attempts = 0;
      const id = decodeURIComponent(hash.slice(1));
      const scrollToTarget = () => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
          return;
        }
        if (attempts++ < 60) frame = window.requestAnimationFrame(scrollToTarget);
      };
      scrollToTarget();
      return () => window.cancelAnimationFrame(frame);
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
