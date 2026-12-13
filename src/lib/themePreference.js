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
//    the account preference. Re-choosing the theme that is already the
//    device's explicit choice is a no-op (no account save).
// 3. The account preference is applied only when BOTH are true:
//    a. the account records an explicit choice (`themePreferenceSetAt`, set by
//       the API only when the user saves a theme themselves), and
//    b. the device has no explicit choice of its own.
//    The backend defaults every account to "dark", so a themePreference with
//    no SetAt is only a default and is ignored: a visitor who signs in on a
//    fresh device keeps the light default. An applied account theme is
//    stored with source "account", so a later account change can still
//    update it, but it can never overwrite a choice made on this device.
//    Before the API returns SetAt, every account counts as "not chosen".
// 4. A stored theme from before this rule existed (no source recorded) counts
//    as explicit: it is what the visitor has been seeing.
// 5. `prefers-color-scheme` is never consulted. With no stored theme the site
//    paints the brand default, light.
// 6. A choice made in another tab (storage event) is the visitor's latest
//    explicit choice, so open tabs follow it.
// 7. Signing out never changes the visible theme (that would be another
//    "switch by itself"); the device keeps what it shows.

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

export function safeGet(storage, key) {
  try {
    return storage?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

export function safeSet(storage, key, value) {
  try {
    storage?.setItem(key, value);
  } catch {
    // Private mode or blocked storage: the in-memory theme still applies.
  }
}

export function safeRemove(storage, key) {
  try {
    storage?.removeItem(key);
  } catch {
    // Blocked storage: nothing to remove.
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
 * @param {string} [input.accountTheme]   user.themePreference from the API
 * @param {string} [input.accountSetAt]   user.themePreferenceSetAt: present
 *                                        only when the user chose the theme
 * @param {string} [input.pendingTheme]   an explicit choice for this user made
 *                                        on this device, not yet saved
 * @returns {{ theme: "light"|"dark", source: "explicit"|"account" } | null}
 *          the theme to apply and store, or null to leave the device alone.
 */
export function decideAccountTheme({ device, accountTheme, accountSetAt, pendingTheme } = {}) {
  // Rule 3b/4: an explicit device choice always wins.
  if (isTheme(device?.theme) && device.source !== THEME_SOURCE_ACCOUNT) return null;

  // An unsaved choice made on this device is newer than anything the API has.
  if (isTheme(pendingTheme)) {
    if (device?.theme === pendingTheme && device?.source === THEME_SOURCE_EXPLICIT) return null;
    return { theme: pendingTheme, source: THEME_SOURCE_EXPLICIT };
  }

  // Rule 3a: without a recorded choice the account value is only a default.
  if (!accountSetAt || !isTheme(accountTheme)) return null;
  if (device?.theme === accountTheme && device?.source === THEME_SOURCE_ACCOUNT) return null;

  return { theme: accountTheme, source: THEME_SOURCE_ACCOUNT };
}

/**
 * Rule 2: whether an explicit choice changes anything. Choosing the theme the
 * device already holds as an explicit choice is a no-op (no repaint, no
 * account save); choosing it when it only came from the account or the
 * default turns it into an explicit choice.
 */
export function isRedundantChoice(next, device) {
  return isTheme(next) && device?.theme === next && device?.source === THEME_SOURCE_EXPLICIT;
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
