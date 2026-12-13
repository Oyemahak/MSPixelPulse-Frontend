import { isPortalPath, portalPathForRole } from "@/lib/portalRoutes.js";
// src/components/layout/AppHeader.jsx
import { useEffect, useRef, useState, useCallback } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext.jsx";
import { useThemeChoice } from "@/lib/useThemeChoice.js";

/* Icons */
import {
  LuLayoutGrid,
  LuFolderOpen,
  LuWrench,
  LuTags,
  LuMail,
  LuBookOpen,
  LuLogIn,
  LuLayoutDashboard,
  LuMenu,
  LuX,
  LuUser,
  LuLifeBuoy,
  LuLogOut,
  LuSun,
  LuMoon,
  LuHandshake,
  LuSend,
  LuSparkles,
} from "react-icons/lu";
import SocialContactLinks from "@/components/SocialContactLinks.jsx";
import { useScrollThreshold } from "@/hooks/useScrollThreshold.js";

/* Helper: initials for avatar fallback */
function initials(name = "", email = "") {
  const base = (name || email || "").trim();
  if (!base) return "U";
  const parts = base.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return base.slice(0, 2).toUpperCase();
}

export default function AppHeader() {
  const { isAuthed, role, user, logout } = useAuth();
  // Header switches are explicit choices: saved on this device and, when
  // signed in, to the account (a failed save is retried by AccountThemeSync).
  const { theme, chooseTheme } = useThemeChoice();
  const setTheme = (next) => {
    void chooseTheme(next).catch(() => {});
  };
  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");
  const actualIsDark = theme === "dark";
  const isDark = actualIsDark;
  const nav = useNavigate();
  const scrolled = useScrollThreshold(12);

  const [open, setOpen] = useState(false); // mobile nav
  const [menuOpen, setMenuOpen] = useState(false); // profile dropdown
  const menuRef = useRef(null);
  const mobileButtonRef = useRef(null);
  const mobilePanelRef = useRef(null);

  const avatarUrl = user?.avatarUrl || "";

  // portal routes
  const portalPath = portalPathForRole(role);
  const myAccountPath = `${portalPath}/profile`;

  const supportPath = "/client/support";

  async function doLogout() {
    try {
      await logout();
    } finally {
      nav("/", { replace: true });
      setOpen(false);
      setMenuOpen(false);
    }
  }

  // Close profile menu on outside click / ESC
  useEffect(() => {
    function onDoc(e) {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target)) setMenuOpen(false);
    }
    function onEsc(e) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    const mobileTrigger = mobileButtonRef.current;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const panel = mobilePanelRef.current;
    const focusable = () => Array.from(panel?.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ) || []);
    const focusTimer = window.setTimeout(() => focusable()[0]?.focus(), 80);

    function onMobileKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        mobileButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onMobileKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
      document.removeEventListener("keydown", onMobileKeyDown);
      window.clearTimeout(focusTimer);
      mobileTrigger?.focus();
    };
  }, [open]);

  const closeMobile = useCallback(() => setOpen(false), []);

  // Desktop nav links share one geometry in every state (same padding, border
  // width and font weight), so the active pill never changes an item's width.
  const linkClass = ({ isActive }) =>
    `site-nav-link${isActive ? " is-active" : ""}`;

  const headerClass = `public-site-header fixed inset-x-0 z-50 pointer-events-none${scrolled ? " is-scrolled" : ""}`;

  const loginBtnClass = "public-header-cta site-header-button site-header-button--primary";

  return (
    <header className={headerClass}>
      <div className="public-header-shell site-glass-header relative mx-auto flex items-center justify-between gap-3 pointer-events-auto">
        {/* Brand */}
        <Link
          to="/"
          aria-label="MSPixelPulse home"
          className="site-brand flex shrink-0 items-center gap-2.5 whitespace-nowrap font-black tracking-tight"
          onClick={closeMobile}
        >
          <img
            src="/icon.svg?v=black-mark-v10"
            alt=""
            aria-hidden="true"
            className="brand-logo-mark h-8 w-8 object-contain"
            width="32"
            height="32"
            style={isDark ? { filter: "brightness(0) invert(1)" } : undefined}
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
          <span className="site-brand-name hidden xl:inline">
            MSPixelPulse
          </span>
        </Link>

        {/* Mobile title — stays visually centered independent of the logo/menu widths */}
        <Link
          to="/"
          onClick={closeMobile}
          className="site-brand-name site-brand-centered absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-black tracking-tight xl:hidden"
          tabIndex={-1}
          aria-hidden="true"
        >
          MSPixelPulse
        </Link>

        {/* Desktop nav */}
        <nav className="site-nav hidden xl:flex min-w-0 flex-1 items-center justify-center" aria-label="Main navigation">
          <NavLink to="/" className={linkClass} end>
            <LuLayoutGrid aria-hidden="true" /> Home
          </NavLink>
          <NavLink to="/projects" className={linkClass}>
            <LuFolderOpen aria-hidden="true" /> Projects
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            <LuHandshake aria-hidden="true" /> About
          </NavLink>
          <NavLink to="/services" className={linkClass}>
            <LuWrench aria-hidden="true" /> Services
          </NavLink>
          <NavLink to="/pricing" className={linkClass}>
            <LuTags aria-hidden="true" /> Pricing
          </NavLink>
          <NavLink to="/blog" className={linkClass}>
            <LuBookOpen aria-hidden="true" /> Blog
          </NavLink>
          <NavLink
            to="/contact"
            className={linkClass}
            data-analytics-cta="contact_navigation"
            data-analytics-placement="header_desktop"
          >
            <LuMail aria-hidden="true" /> Contact
          </NavLink>
        </nav>

        {/* Right actions (desktop) */}
        <div className="hidden xl:flex shrink-0 items-center gap-2">
          {/* 2-icon desktop switch */}
          <div className="site-theme-switch" role="group" aria-label="Color theme">
            {/* Dark button */}
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`site-theme-option${actualIsDark ? " is-active" : ""}`}
              aria-pressed={actualIsDark}
              aria-label="Dark mode"
              title="Use dark mode"
            >
              <LuMoon aria-hidden="true" />
            </button>

            {/* Light button */}
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`site-theme-option${!actualIsDark ? " is-active" : ""}`}
              aria-pressed={!actualIsDark}
              aria-label="Light mode"
              title="Use light mode"
            >
              <LuSun aria-hidden="true" />
            </button>
          </div>

          {!isAuthed ? (
            <>
              <NavLink
                to="/login"
                className="site-header-button site-header-button--glass site-header-login"
                reloadDocument
                title="Client, student and team portal login"
              >
                <LuLogIn aria-hidden="true" /> Login
              </NavLink>
              <Link
                to="/free-website-demo"
                className={loginBtnClass}
                data-analytics-cta="request_free_demo"
                data-analytics-placement="header_desktop"
              >
                <LuSparkles aria-hidden="true" /> Free demo
              </Link>
            </>
          ) : (
            <>
              {/* Portal */}
              <Link
                to={portalPath}
                reloadDocument
                className="site-header-button site-header-button--glass"
              >
                <LuLayoutDashboard aria-hidden="true" /> Portal
              </Link>

              {/* Profile */}
              <div className="relative" ref={menuRef}>
                <button
                  className="profile-chip"
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  aria-label="Open profile and account menu"
                  onClick={() => setMenuOpen((v) => !v)}
                  title={user?.email ? `Open account menu for ${user.email}` : "Open account menu"}
                >
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt="profile"
                      className="h-9 w-9 rounded-full object-cover"
                    />
                  ) : (
                    <span className="avatar-fallback h-9 w-9 rounded-full">
                      {initials(user?.name, user?.email)}
                    </span>
                  )}
                </button>

                <div
                  className={[
                    "user-menu",
                    isDark ? "bg-[rgba(15,15,20,0.92)]" : "bg-white/95 border border-slate-200",
                    menuOpen
                      ? "scale-100 opacity-100 pointer-events-auto"
                      : "scale-95 opacity-0 pointer-events-none",
                  ].join(" ")}
                  role="menu"
                  aria-hidden={!menuOpen}
                  inert={!menuOpen}
                >
                  <div
                    className={`flex items-center gap-3 pb-2 border-b ${
                      isDark ? "border-white/10" : "border-slate-200"
                    }`}
                  >
                    <div className="shrink-0">
                      {avatarUrl ? (
                        <img
                          src={avatarUrl}
                          alt=""
                          className="h-9 w-9 rounded-full object-cover"
                        />
                      ) : (
                        <span className="avatar-fallback h-9 w-9 rounded-full">
                          {initials(user?.name, user?.email)}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <div
                        className={`text-sm font-semibold truncate ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {user?.name || "User"}
                      </div>
                      <div
                        className={`text-xs truncate ${
                          isDark ? "text-white/60" : "text-slate-500"
                        }`}
                      >
                        {user?.email}
                      </div>
                    </div>
                  </div>

                  <MenuLink
                    to={myAccountPath}
                    onClick={() => setMenuOpen(false)}
                    dark={isDark}
                  >
                    <LuUser className="h-4 w-4" /> <span>My account</span>
                  </MenuLink>

                  {role === "client" && (
                    <MenuLink
                      to={supportPath}
                      onClick={() => setMenuOpen(false)}
                      dark={isDark}
                    >
                      <LuLifeBuoy className="h-4 w-4" /> <span>Support</span>
                    </MenuLink>
                  )}

                  <button
                    className={
                      isDark
                        ? "menu-item danger"
                        : "w-full flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-rose-600 hover:bg-rose-50 rounded-xl mt-1"
                    }
                    onClick={doLogout}
                    role="menuitem"
                  >
                    <LuLogOut className="h-4 w-4" /> <span>Sign out</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {!isAuthed && (
          <Link
            to="/free-website-demo"
            className="site-mobile-quote xl:hidden"
            data-analytics-cta="request_free_demo"
            data-analytics-placement="header_mobile"
          >
            Free demo
          </Link>
        )}

        {/* Mobile hamburger */}
        <button
          ref={mobileButtonRef}
          className="site-menu-button xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          title={open ? "Close website menu" : "Open website menu"}
          aria-expanded={open}
          aria-controls="public-mobile-navigation"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile sheet */}
      <div
        id="public-mobile-navigation"
        aria-hidden={!open}
        inert={!open}
        className={[
          "xl:hidden pointer-events-auto overflow-hidden transition-[max-height,opacity] duration-300",
          // Upper bound for the open animation only; .public-mobile-menu sets the
          // real height and scrolls, so nothing is clipped here.
          open ? "max-h-[100dvh] opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <div className="site-mobile-sheet pt-2 pb-3">
          <div
            ref={mobilePanelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className={
              isDark
                ? "public-mobile-menu rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
                : "public-mobile-menu rounded-2xl border border-slate-200 bg-white shadow-md"
            }
          >
            <nav className="p-2">
              <MobileLink to="/" onClick={closeMobile} end dark={isDark}>
                <LuLayoutGrid className="h-4 w-4 mr-2" /> Home
              </MobileLink>
              <MobileLink to="/projects" onClick={closeMobile} dark={isDark}>
                <LuFolderOpen className="h-4 w-4 mr-2" /> Projects
              </MobileLink>
              <MobileLink to="/about" onClick={closeMobile} dark={isDark}>
                <LuHandshake className="h-4 w-4 mr-2" /> About
              </MobileLink>
              <MobileLink to="/services" onClick={closeMobile} dark={isDark}>
                <LuWrench className="h-4 w-4 mr-2" /> Services
              </MobileLink>
              <MobileLink to="/pricing" onClick={closeMobile} dark={isDark}>
                <LuTags className="h-4 w-4 mr-2" /> Pricing
              </MobileLink>
              <MobileLink to="/blog" onClick={closeMobile} dark={isDark}>
                <LuBookOpen className="h-4 w-4 mr-2" /> Blog
              </MobileLink>
              <MobileLink
                to="/contact"
                onClick={closeMobile}
                dark={isDark}
                data-analytics-cta="contact_navigation"
                data-analytics-placement="header_mobile"
              >
                <LuMail className="h-4 w-4 mr-2" /> Contact
              </MobileLink>

              {/* mobile theme toggle — KEEPING YOUR OLD ONE */}
              <button
                type="button"
                onClick={toggleTheme}
                className={
                  isDark
                    ? "w-full mt-1.5 h-11 rounded-xl font-semibold inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white/85"
                    : "liquid-glass-button w-full mt-1.5 h-11 rounded-xl font-semibold inline-flex items-center justify-center gap-2 text-slate-800"
                }
                aria-label={actualIsDark ? "Switch to light mode" : "Switch to dark mode"}
                title={actualIsDark ? "Switch to light mode" : "Switch to dark mode"}
              >
                {actualIsDark ? (
                  <>
                    <LuSun className="h-4 w-4" /> Light mode
                  </>
                ) : (
                  <>
                    <LuMoon className="h-4 w-4" /> Dark mode
                  </>
                )}
              </button>

              <div className={isDark ? "h-px my-1.5 bg-white/10" : "h-px my-1.5 bg-slate-200"} />

              {!isAuthed ? (
                <>
                  <MobileCTA
                    to="/free-website-demo"
                    onClick={closeMobile}
                    variant="primary"
                    dark={isDark}
                    analyticsCta="request_free_demo"
                    analyticsPlacement="header_mobile_menu"
                  >
                    <LuSparkles className="h-4 w-4 mr-2" /> Get Your Free Website Demo
                  </MobileCTA>
                  <MobileCTA
                    to="/contact"
                    onClick={closeMobile}
                    variant="secondary"
                    dark={isDark}
                    analyticsCta="quote_header"
                    analyticsPlacement="header_mobile_menu"
                  >
                    <LuSend className="h-4 w-4 mr-2" /> Get a quote
                  </MobileCTA>
                  <MobileCTA
                    to="/login"
                    onClick={closeMobile}
                    variant="secondary"
                    dark={isDark}
                  >
                    <LuLogIn className="h-4 w-4 mr-2" /> Portal login
                  </MobileCTA>
                  <SocialContactLinks
                    include={["email", "phone", "messages", "whatsapp"]}
                    variant="icons"
                    className="mobile-contact-links"
                  />
                </>
              ) : (
                <>
                  <MobileCTA
                    to={portalPath}
                    onClick={closeMobile}
                    variant="outline"
                    dark={isDark}
                  >
                    <LuLayoutDashboard className="h-4 w-4 mr-2" /> Portal
                  </MobileCTA>
                  <MobileCTA
                    to={myAccountPath}
                    onClick={closeMobile}
                    variant="outline"
                    dark={isDark}
                  >
                    <LuUser className="h-4 w-4 mr-2" /> My account
                  </MobileCTA>
                  {role === "client" && (
                    <MobileCTA
                      to={supportPath}
                      onClick={closeMobile}
                      variant="outline"
                      dark={isDark}
                    >
                      <LuLifeBuoy className="h-4 w-4 mr-2" /> Support
                    </MobileCTA>
                  )}
                  <button
                    type="button"
                    onClick={async () => {
                      await doLogout();
                      closeMobile();
                    }}
                    className={
                      isDark
                        ? "w-full mt-1.5 h-11 rounded-xl font-bold bg-primary hover:bg-primaryAccent text-white inline-flex items-center justify-center gap-2"
                        : "w-full mt-1.5 h-11 rounded-xl font-bold bg-blue-600 hover:bg-blue-500 text-white inline-flex items-center justify-center gap-2"
                    }
                  >
                    <LuLogOut className="h-4 w-4" /> Sign out
                  </button>
                </>
              )}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

/* Re-usable dropdown item */
function MenuLink({ to, onClick, children, dark }) {
  return (
    <Link
      to={to}
      reloadDocument={isPortalPath(to)}
      onClick={onClick}
      className={
        dark
          ? "menu-item"
          : "flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
      }
      role="menuitem"
    >
      {children}
    </Link>
  );
}

/* Mobile helpers */
const isActiveClass = (isActive) => (isActive ? "is-active" : "");

function MobileLink({ to, end, onClick, children, dark, ...props }) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      {...props}
      className={({ isActive }) =>
        [
          "site-mobile-link block w-full px-3 py-2.5 rounded-xl font-semibold transition-colors inline-flex items-center",
          isActiveClass(isActive),
          dark
            ? isActive
              ? "bg-white/10 text-white"
              : "hover:bg-white/5 text-white/85"
            : isActive
              ? "bg-slate-100 text-slate-900"
              : "hover:bg-slate-100 text-slate-700",
        ].join(" ")
      }
    >
      {children}
    </NavLink>
  );
}

function MobileCTA({ to, variant = "primary", onClick, children, dark, analyticsCta, analyticsPlacement }) {
  const base =
    "public-mobile-cta w-full mt-1.5 h-11 rounded-xl font-bold inline-flex items-center justify-center gap-2 transition-colors";
  let styles;
  if (variant === "primary") {
    styles = dark
      ? "bg-primary hover:bg-primaryAccent text-white"
      : "bg-blue-600 hover:bg-blue-500 text-white";
  } else {
    styles = dark
      ? "border border-white/10 bg-transparent text-white/90 hover:bg-white/5"
      : "liquid-glass-button text-slate-800";
  }
  return (
    <Link
      to={to}
      reloadDocument={to === "/login" || isPortalPath(to)}
      onClick={onClick}
      data-analytics-cta={analyticsCta}
      data-analytics-placement={analyticsPlacement}
      className={[base, styles].join(" ")}
    >
      {children}
    </Link>
  );
}
