// src/lib/theme.js
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import {
  DEFAULT_THEME,
  THEME_COLORS,
  THEME_SOURCE_ACCOUNT,
  THEME_SOURCE_EXPLICIT,
  isTheme,
  readDeviceTheme,
  safeGet,
  safeRemove,
  safeSet,
  themeFromStorageEvent,
  writeDeviceTheme,
} from "./themePreference.js";

const ThemeContext = createContext({
  theme: DEFAULT_THEME,
  setTheme: () => {},
  toggleTheme: () => {},
  applyAccountTheme: () => {},
});

const PENDING_ACCOUNT_THEME_KEY = "mspixelpulse-account-theme-pending";

const validTheme = isTheme;

// The pending entry is a convenience for retries; storage that throws
// (private mode, blocked or full) must never break a theme choice. The save
// queue attempts the save once from memory when this cannot be stored.
export function rememberPendingAccountTheme(userId, theme) {
  if (!userId || !validTheme(theme)) return;
  safeSet(browserStorage(), PENDING_ACCOUNT_THEME_KEY, JSON.stringify({ userId: String(userId), theme }));
}

export function getPendingAccountTheme(userId) {
  if (!userId) return "";

  try {
    const pending = JSON.parse(safeGet(browserStorage(), PENDING_ACCOUNT_THEME_KEY) || "null");

    if (String(pending?.userId || "") !== String(userId)) return "";
    return validTheme(pending?.theme) ? pending.theme : "";
  } catch {
    return "";
  }
}

export function clearPendingAccountTheme(userId, theme) {
  const pending = getPendingAccountTheme(userId);
  if (!pending || (theme && pending !== theme)) return;

  safeRemove(browserStorage(), PENDING_ACCOUNT_THEME_KEY);
}

// Crossfades the page between themes where the View Transitions API exists.
// The attribute and React state are both committed inside the transition so
// the "after" snapshot already shows the new palette. Without support, with
// reduced motion, or in a background tab, the theme switches instantly.
function crossfadeTheme(next, commit) {
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  if (typeof document.startViewTransition !== "function" || reduceMotion || document.hidden) {
    commit();
    return;
  }

  document.startViewTransition(() => {
    applyThemeToDocument(next);
    flushSync(commit);
  });
}

// Mirrors the inline script in index.html: data-theme, color-scheme and the
// browser theme-color always describe the same theme.
function applyThemeToDocument(theme) {
  const root = document.documentElement;

  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
}

function browserStorage() {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

function getInitialTheme() {
  if (typeof window === "undefined") return DEFAULT_THEME;

  // Prefer what the inline script already painted, so React never disagrees
  // with the first frame; fall back to storage, then the light default.
  const painted = document.documentElement.getAttribute("data-theme");
  const device = readDeviceTheme(browserStorage());
  if (device.theme) return device.theme;
  return isTheme(painted) ? painted : DEFAULT_THEME;
}

/**
 * Single owner of the site theme. Pages and components only read `theme`;
 * the only writers are explicit visitor choices (`setTheme`, `toggleTheme`)
 * and the account sync (`applyAccountTheme`), which follows the rule in
 * themePreference.js and can never override an explicit device choice.
 */
export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getInitialTheme);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  const commitTheme = useCallback((next, source) => {
    if (!isTheme(next)) return;
    writeDeviceTheme(browserStorage(), next, source);

    if (next === document.documentElement.getAttribute("data-theme")) {
      setThemeState(next);
      return;
    }
    crossfadeTheme(next, () => setThemeState(next));
  }, []);

  // An explicit visitor choice. Callers that know the signed-in user should
  // use useThemeChoice() so the account preference is saved too.
  const setTheme = useCallback((value) => {
    commitTheme(value, THEME_SOURCE_EXPLICIT);
  }, [commitTheme]);

  const toggleTheme = useCallback(() => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    commitTheme(next, THEME_SOURCE_EXPLICIT);
  }, [commitTheme]);

  // Used only by the account sync, after decideAccountTheme() allowed it.
  const applyAccountTheme = useCallback((value, source = THEME_SOURCE_ACCOUNT) => {
    commitTheme(value, source);
  }, [commitTheme]);

  // A choice made in another tab is the visitor's latest choice: follow it.
  useEffect(() => {
    function onStorage(event) {
      const next = themeFromStorageEvent(event, document.documentElement.getAttribute("data-theme"));
      if (next) crossfadeTheme(next, () => setThemeState(next));
    }

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme, applyAccountTheme }),
    [applyAccountTheme, setTheme, theme, toggleTheme],
  );

  return React.createElement(
    ThemeContext.Provider,
    {
      value,
    },
    children
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

export function readStoredDeviceTheme() {
  return readDeviceTheme(browserStorage());
}
