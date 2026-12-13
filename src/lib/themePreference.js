// src/lib/themePreference.js
//
// Pure theme decision logic (no React, no DOM globals) so it can be unit
// tested with `node --test` and shared by the provider, the account sync and
// the inline first-paint script in index.html.
//
// THE RULE (one source of truth)
// 1. The device's stored theme is what every page paints. Nothing else
//    (route, component, system setting, account) changes it on its own.
// 2. An explicit choice (public header, portal shell, profile page) is stored
//    on the device with source "explicit" and, when signed in, also queued as
//    the account preference.
// 3. The account preference is applied only while the device has NO explicit
//    choice (a fresh browser, or one that only ever followed the account). It
//    is then stored with source "account", so later account changes made on
//    another device can still update it, but it can never overwrite a choice
//    the visitor made on this device.
// 4. A stored theme from before this rule existed (no source recorded) counts
//    as explicit: it is what the visitor has been seeing, so the account must
//    not flip it. The backend defaults every account to "dark", so an account
//    value alone is not evidence of a choice.
// 5. `prefers-color-scheme` is never consulted. With no stored theme the site
//    paints the brand default, light.
// 6. A choice made in another tab (storage event) is the visitor's latest
//    explicit choice, so open tabs follow it.

export const THEME_STORAGE_KEY = "mspixelpulse-theme";
export const THEME_SOURCE_KEY = "mspixelpulse-theme-source";
export const DEFAULT_THEME = "light";

export const THEME_SOURCE_EXPLICIT = "explicit";
export const THEME_SOURCE_ACCOUNT = "account";

// Browser UI colours; index.html's inline script uses the same values.
export const THEME_COLORS = Object.freeze({
  light: "#f6f8fc",
  dark: "#030304",
});

export function isTheme(value) {
  return value === "light" || value === "dark";
}

function safeGet(storage, key) {
  try {
    return storage?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

function safeSet(storage, key, value) {
  try {
    storage?.setItem(key, value);
  } catch {
    // Private mode or blocked storage: the in-memory theme still applies.
  }
}

/**
 * Reads what this device has stored.
 * @returns {{ theme: "light"|"dark"|"", source: "explicit"|"account"|"" }}
 */
export function readDeviceTheme(storage) {
  const theme = safeGet(storage, THEME_STORAGE_KEY);
  if (!isTheme(theme)) return { theme: "", source: "" };

  const source = safeGet(storage, THEME_SOURCE_KEY) === THEME_SOURCE_ACCOUNT
    ? THEME_SOURCE_ACCOUNT
    : THEME_SOURCE_EXPLICIT; // explicit, or a legacy value with no source

  return { theme, source };
}

export function writeDeviceTheme(storage, theme, source = THEME_SOURCE_EXPLICIT) {
  if (!isTheme(theme)) return;
  safeSet(storage, THEME_STORAGE_KEY, theme);
  safeSet(
    storage,
    THEME_SOURCE_KEY,
    source === THEME_SOURCE_ACCOUNT ? THEME_SOURCE_ACCOUNT : THEME_SOURCE_EXPLICIT,
  );
}

/** The theme to paint before anything else is known. */
export function initialThemeFor(device) {
  return isTheme(device?.theme) ? device.theme : DEFAULT_THEME;
}

/**
 * Decides what a signed-in user's account preference may do on this device.
 *
 * @param {object} input
 * @param {{theme: string, source: string}} input.device  readDeviceTheme()
 * @param {string} [input.accountTheme]  user.themePreference from the API
 * @param {string} [input.pendingTheme]  an explicit choice for this user that
 *                                       has not reached the API yet
 * @returns {{ theme: "light"|"dark", source: "explicit"|"account" } | null}
 *          the theme to apply and store, or null to leave the device alone.
 */
export function decideAccountTheme({ device, accountTheme, pendingTheme } = {}) {
  // Rule 3/4: an explicit device choice always wins.
  if (isTheme(device?.theme) && device.source !== THEME_SOURCE_ACCOUNT) return null;

  // An unsaved explicit choice for this account is newer than the API value.
  const wanted = isTheme(pendingTheme) ? pendingTheme : accountTheme;
  if (!isTheme(wanted)) return null;

  const source = isTheme(pendingTheme) ? THEME_SOURCE_EXPLICIT : THEME_SOURCE_ACCOUNT;
  if (device?.theme === wanted && device?.source === source) return null;

  return { theme: wanted, source };
}

/**
 * Rule 6: the theme a `storage` event from another tab asks for, or "" when
 * the event is not about the theme or does not change anything.
 */
export function themeFromStorageEvent(event, currentTheme) {
  if (!event || event.key !== THEME_STORAGE_KEY) return "";
  if (!isTheme(event.newValue) || event.newValue === currentTheme) return "";
  return event.newValue;
}
