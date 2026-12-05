// src/components/portal/PortalShell.jsx
import "@/portals/css/portal.css";
import "@/portals/css/portal-upgrades.css";
import "@/portals/css/portal-mobile.css";
import "@/portals/css/portal-productivity.css";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext.jsx";
import {
  useTheme,
} from "@/lib/theme.js";
import { queueAccountThemeSave } from "@/lib/accountTheme.js";
import NotificationCenter from "@/components/portal/NotificationCenter.jsx";
import {
  LuBell,
  LuBookOpen,
  LuBriefcaseBusiness,
  LuChevronRight,
  LuCreditCard,
  LuFolderKanban,
  LuHouse,
  LuInbox,
  LuLayoutDashboard,
  LuLogOut,
  LuMenu,
  LuMessageSquare,
  LuMoon,
  LuPanelsTopLeft,
  LuSettings,
  LuShieldCheck,
  LuSparkles,
  LuSun,
  LuUsers,
  LuUserRound,
  LuX,
} from "react-icons/lu";

function academyNavigation(role, label) {
  const home = `/${role}`;
  return {
    label, home, tone: "MSPixelPulse Academy", academy: true,
    nav: [
      { to: home + "/dashboard", label: "My courses", icon: LuBookOpen, end: true },
      { to: home + "/profile", label: "Profile", icon: LuUserRound, section: "account" },
    ],
  };
}

const roleMeta = {
  tutor: academyNavigation("tutor", "Tutor portal"),
  student: academyNavigation("student", "Student portal"),
  admin: {
    label: "Admin Portal",
    home: "/admin",
    tone: "Operations",
    nav: [
      { to: "/admin/dashboard", label: "Dashboard", icon: LuLayoutDashboard, end: true },
      { to: "/admin/training", label: "Academy", icon: LuBookOpen },
      { to: "/admin/projects", label: "Projects", icon: LuFolderKanban },
      { to: "/admin/users", label: "Users", icon: LuUsers },
      { to: "/admin/leads", label: "Leads", icon: LuInbox },
      { to: "/admin/content", label: "Site content", icon: LuPanelsTopLeft },
      { to: "/admin/billing", label: "Billing", icon: LuCreditCard },
      { to: "/admin/discussions", label: "Project rooms", icon: LuMessageSquare },
      { to: "/admin/messages", label: "Messages", icon: LuMessageSquare, aliases: ["/admin/direct"] },
      { to: "/admin/notifications", label: "Notifications", icon: LuBell },
      { to: "/admin/profile", label: "Profile", icon: LuUserRound, aliases: ["/admin/my-account"], section: "account" },
      { to: "/admin/settings", label: "Settings", icon: LuSettings, section: "account" },
    ],
  },
  developer: {
    label: "Developer Portal",
    home: "/dev",
    tone: "Delivery",
    nav: [
      { to: "/dev/dashboard", label: "Dashboard", icon: LuLayoutDashboard, end: true },
      { to: "/dev/projects", label: "Projects", icon: LuFolderKanban },
      { to: "/dev/discussions", label: "Project rooms", icon: LuMessageSquare },
      { to: "/dev/messages", label: "Messages", icon: LuMessageSquare, aliases: ["/dev/direct"] },
      { to: "/dev/notifications", label: "Notifications", icon: LuBell },
      { to: "/dev/team", label: "Team", icon: LuUsers },
      { to: "/dev/profile", label: "Profile", icon: LuUserRound, aliases: ["/dev/my-account"], section: "account" },
      { to: "/dev/settings", label: "Settings", icon: LuSettings, section: "account" },
    ],
  },
  client: {
    label: "Client Portal",
    home: "/client",
    tone: "Projects",
    nav: [
      { to: "/client/dashboard", label: "Dashboard", icon: LuLayoutDashboard, end: true },
      { to: "/client/projects", label: "Projects", icon: LuFolderKanban },
      { to: "/client/discussions", label: "Project rooms", icon: LuMessageSquare },
      { to: "/client/messages", label: "Messages", icon: LuMessageSquare, aliases: ["/client/direct"] },
      { to: "/client/billing", label: "Billing", icon: LuCreditCard },
      { to: "/client/notifications", label: "Notifications", icon: LuBell },
      { to: "/client/support", label: "Support", icon: LuShieldCheck },
      { to: "/client/profile", label: "Profile", icon: LuUserRound, aliases: ["/client/my-account"], section: "account" },
      { to: "/client/settings", label: "Settings", icon: LuSettings, section: "account" },
    ],
  },
};

function initials(user) {
  const source = user?.name || user?.email || "MS";
  return source
    .split(/[ @._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "MS";
}

function isActivePath(pathname, item) {
  const targets = [item.to, ...(item.aliases || [])];
  return targets.some((target) => {
    if (item.end) return pathname === target || pathname === target.replace(/\/dashboard$/, "");
    return pathname === target || pathname.startsWith(`${target}/`);
  });
}

function PortalNav({ links, pathname, onNavigate, label = "Portal navigation" }) {
  return (
    <nav className="portal-nav" aria-label={label}>
      {links.map((item) => {
        const Icon = item.icon;
        const active = isActivePath(pathname, item);

        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={active ? "portal-nav-item is-active" : "portal-nav-item"}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}

export default function PortalShell({ children }) {
  const { role, user, logout, updateUser } = useAuth();
  const { theme, setTheme } = useTheme();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [themeBusy, setThemeBusy] = useState(false);
  const [themeError, setThemeError] = useState("");
  const menuButtonRef = useRef(null);
  const drawerRef = useRef(null);

  const meta = roleMeta[role] || roleMeta.client;
  const links = meta.nav;
  const primaryLinks = links.filter((item) => item.section !== "account");
  const accountLinks = links.filter((item) => item.section === "account");
  const activeItem = useMemo(
    () => links.find((item) => isActivePath(pathname, item)) || links[0],
    [links, pathname]
  );

  useEffect(() => {
    setAvatarFailed(false);
  }, [user?.avatarUrl]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const menuTrigger = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    const drawer = drawerRef.current;
    const getFocusable = () => Array.from(drawer?.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ) || []);
    const focusTimer = window.setTimeout(() => getFocusable()[0]?.focus(), 50);

    function onKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        setDrawerOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = getFocusable();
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

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
      menuTrigger?.focus();
    };
  }, [drawerOpen]);

  async function onLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  async function changeTheme() {
    if (themeBusy) return;

    const nextTheme = theme === "dark" ? "light" : "dark";
    const userId = String(user?._id || "");
    setTheme(nextTheme);
    setThemeBusy(true);
    setThemeError("");

    try {
      const result = await queueAccountThemeSave(userId, nextTheme);
      updateUser(result.user || { themePreference: nextTheme });
    } catch {
      setThemeError("Theme changed on this device. Account sync will retry automatically.");
    } finally {
      setThemeBusy(false);
    }
  }

  return (
    <div className="portal-frame">
      <aside className="portal-sidebar">
        <Link to={meta.home} className="portal-brand" aria-label="MSPixelPulse portal dashboard">
          <img
            src="/icon.svg?v=black-mark-v10"
            alt=""
            aria-hidden="true"
            className="portal-logo-mark brand-logo-mark"
            width="38"
            height="38"
          />
          <span>
            <span className="portal-brand-name">MSPixelPulse</span>
            <span className="portal-brand-sub">{meta.label}</span>
          </span>
        </Link>

        <div className="portal-context-card">
          <LuBriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
          <div>
            <div className="portal-context-kicker">{meta.tone}</div>
            <div className="portal-context-title">{meta.academy ? "Learning workspace" : "Agency workspace"}</div>
          </div>
        </div>

        <PortalNav links={primaryLinks} pathname={pathname} />

        <div className="portal-sidebar-footer">
          <PortalNav links={accountLinks} pathname={pathname} label="Account navigation" />
          <Link to="/" className="portal-ghost-link">
            <LuHouse className="h-4 w-4" aria-hidden="true" />
            Public website
          </Link>
        </div>
      </aside>

      {drawerOpen && (
        <div className="portal-drawer-backdrop" onClick={() => setDrawerOpen(false)} role="presentation">
          <aside
            id="portal-mobile-navigation"
            ref={drawerRef}
            className="portal-drawer"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Portal navigation"
          >
            <div className="portal-drawer-head">
              <Link to={meta.home} className="portal-brand" onClick={() => setDrawerOpen(false)}>
                <img
                  src="/icon.svg?v=black-mark-v10"
                  alt=""
                  aria-hidden="true"
                  className="portal-logo-mark brand-logo-mark"
                  width="38"
                  height="38"
                />
                <span>
                  <span className="portal-brand-name">MSPixelPulse</span>
                  <span className="portal-brand-sub">{meta.label}</span>
                </span>
              </Link>
              <button
                type="button"
                className="portal-icon-button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                title="Close portal menu"
              >
                <LuX className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <PortalNav links={primaryLinks} pathname={pathname} onNavigate={() => setDrawerOpen(false)} />
            <div className="portal-drawer-account">
              <PortalNav links={accountLinks} pathname={pathname} onNavigate={() => setDrawerOpen(false)} label="Account navigation" />
              <Link to="/" className="portal-ghost-link" onClick={() => setDrawerOpen(false)}>
                <LuHouse className="h-4 w-4" aria-hidden="true" />
                Public website
              </Link>
            </div>
          </aside>
        </div>
      )}

      <section className="portal-main">
        <header className="portal-topbar">
          <div className="portal-topbar-left">
            <button
              ref={menuButtonRef}
              type="button"
              className="portal-icon-button portal-menu-button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open portal menu"
              title="Open portal menu"
              aria-expanded={drawerOpen}
              aria-controls="portal-mobile-navigation"
            >
              <LuMenu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div>
              <div className="portal-breadcrumb">
                {meta.label}
                <LuChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                {activeItem?.label || "Workspace"}
              </div>
              <h1 className="portal-page-heading">{activeItem?.label || "Workspace"}</h1>
            </div>
          </div>

          <div className="portal-actions">
            {!meta.academy && <NotificationCenter notificationsPath={`${meta.home}/notifications`} />}
            <button
              type="button"
              className="portal-icon-button"
              onClick={changeTheme}
              disabled={themeBusy}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? (
                <LuSun className="h-5 w-5" aria-hidden="true" />
              ) : (
                <LuMoon className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            {themeError ? (
              <span className="portal-theme-error" role="alert">
                {themeError}
              </span>
            ) : null}

            <Link
              to={`${meta.home}/profile`}
              className="portal-user-chip"
              aria-label="Open profile and account details"
              title="Open profile and account details"
            >
              <span className="portal-avatar">
                {user?.avatarUrl && !avatarFailed ? (
                  <img src={user.avatarUrl} alt="" onError={() => setAvatarFailed(true)} />
                ) : (
                  initials(user)
                )}
              </span>
              <span className="portal-user-copy">
                <span>{user?.name || "Profile"}</span>
                <small>{user?.email || "Signed in"}</small>
              </span>
            </Link>

            <button
              type="button"
              className="portal-icon-button"
              onClick={onLogout}
              aria-label="Sign out of the portal"
              title="Sign out of the portal"
            >
              <LuLogOut className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </header>

        <main className="portal-content">{children}</main>

        <footer className="portal-footer">
          <span>MSPixelPulse secure workspace</span>
          <span className="portal-footer-dot" />
          <span>{meta.academy ? "MSPixelPulse Academy" : "Toronto agency operations"}</span>
          <span className="portal-footer-dot" />
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/security">Security</Link>
          <LuSparkles className="h-4 w-4" aria-hidden="true" />
        </footer>
      </section>
    </div>
  );
}
