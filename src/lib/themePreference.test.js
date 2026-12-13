import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

import {
  DEFAULT_THEME,
  THEME_COLORS,
  THEME_SOURCE_KEY,
  THEME_STORAGE_KEY,
  decideAccountTheme,
  initialThemeFor,
  isRedundantChoice,
  readDeviceTheme,
  themeFromStorageEvent,
  writeDeviceTheme,
} from "./themePreference.js";

function memoryStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
    dump: () => Object.fromEntries(data),
  };
}

const explicit = (theme) => ({ theme, source: "explicit" });
const fromAccount = (theme) => ({ theme, source: "account" });
const empty = { theme: "", source: "" };

test("a fresh device paints the light default", () => {
  const device = readDeviceTheme(memoryStorage());
  assert.deepEqual(device, empty);
  assert.equal(initialThemeFor(device), "light");
  assert.equal(DEFAULT_THEME, "light");
});

test("a stored theme without a source (pre-fix visitors) counts as explicit", () => {
  assert.deepEqual(readDeviceTheme(memoryStorage({ [THEME_STORAGE_KEY]: "light" })), explicit("light"));
  assert.deepEqual(readDeviceTheme(memoryStorage({ [THEME_STORAGE_KEY]: "dark" })), explicit("dark"));
});

test("invalid stored values are ignored", () => {
  for (const bad of ["", "auto", "system", "DARK", "null"]) {
    const device = readDeviceTheme(memoryStorage({ [THEME_STORAGE_KEY]: bad, [THEME_SOURCE_KEY]: "explicit" }));
    assert.deepEqual(device, empty, bad);
    assert.equal(initialThemeFor(device), "light");
  }
});

test("blocked storage never throws and falls back to light", () => {
  const throwing = {
    getItem() { throw new Error("blocked"); },
    setItem() { throw new Error("blocked"); },
  };
  assert.deepEqual(readDeviceTheme(throwing), empty);
  assert.doesNotThrow(() => writeDeviceTheme(throwing, "dark"));
  assert.deepEqual(readDeviceTheme(null), empty);
});

test("writing and reading round-trips theme and source", () => {
  const storage = memoryStorage();
  writeDeviceTheme(storage, "dark");
  assert.deepEqual(readDeviceTheme(storage), explicit("dark"));
  writeDeviceTheme(storage, "light", "account");
  assert.deepEqual(readDeviceTheme(storage), fromAccount("light"));
  writeDeviceTheme(storage, "sepia");
  assert.deepEqual(readDeviceTheme(storage), fromAccount("light"), "invalid themes are never written");
});

const SET_AT = "2026-12-12T18:00:00.000Z";

test("an account preference never overrides an explicit device choice", () => {
  // The owner's bug: device chose light, account (backend default) says dark.
  assert.equal(decideAccountTheme({ device: explicit("light"), accountTheme: "dark" }), null);
  assert.equal(decideAccountTheme({ device: explicit("light"), accountTheme: "dark", accountSetAt: SET_AT }), null);
  assert.equal(decideAccountTheme({ device: explicit("dark"), accountTheme: "light", accountSetAt: SET_AT }), null);
  assert.equal(decideAccountTheme({ device: explicit("light"), accountTheme: "light", accountSetAt: SET_AT }), null);
});

test("fresh device: an account theme without themePreferenceSetAt is only a default and is ignored", () => {
  // Visitor sees light, signs in without touching a control: stays light.
  for (const accountSetAt of [undefined, null, "", 0]) {
    assert.equal(decideAccountTheme({ device: empty, accountTheme: "dark", accountSetAt }), null, String(accountSetAt));
    assert.equal(decideAccountTheme({ device: fromAccount("light"), accountTheme: "dark", accountSetAt }), null);
  }
  assert.equal(initialThemeFor(empty), "light");
});

test("simulated sign-in on a fresh device with the backend default keeps light, before and after reload", () => {
  const storage = memoryStorage(); // new browser, incognito or cleared storage
  const user = { _id: "u1", themePreference: "dark" }; // default, never chosen
  assert.equal(initialThemeFor(readDeviceTheme(storage)), "light");
  const decision = decideAccountTheme({
    device: readDeviceTheme(storage),
    accountTheme: user.themePreference,
    accountSetAt: user.themePreferenceSetAt,
  });
  assert.equal(decision, null);
  assert.deepEqual(storage.dump(), {}, "nothing is stored, so sign-out cannot leave dark behind");
  assert.equal(initialThemeFor(readDeviceTheme(storage)), "light");
});

test("the account preference applies on a device with no explicit choice when the account recorded one", () => {
  assert.deepEqual(decideAccountTheme({ device: empty, accountTheme: "dark", accountSetAt: SET_AT }), { theme: "dark", source: "account" });
  assert.deepEqual(decideAccountTheme({ device: fromAccount("dark"), accountTheme: "light", accountSetAt: SET_AT }), { theme: "light", source: "account" });
  assert.equal(decideAccountTheme({ device: fromAccount("dark"), accountTheme: "dark", accountSetAt: SET_AT }), null, "no-op when already applied");
  assert.equal(decideAccountTheme({ device: empty, accountTheme: undefined, accountSetAt: SET_AT }), null);
  assert.equal(decideAccountTheme({ device: empty, accountTheme: "auto", accountSetAt: SET_AT }), null);
  assert.equal(decideAccountTheme(), null);
});

test("an unsaved explicit choice beats the stale account value", () => {
  assert.deepEqual(
    decideAccountTheme({ device: empty, accountTheme: "dark", accountSetAt: SET_AT, pendingTheme: "light" }),
    { theme: "light", source: "explicit" },
  );
  assert.equal(decideAccountTheme({ device: explicit("light"), accountTheme: "dark", pendingTheme: "light" }), null);
});

test("re-choosing the device's explicit theme is redundant; account or default themes become explicit", () => {
  assert.equal(isRedundantChoice("light", explicit("light")), true);
  assert.equal(isRedundantChoice("dark", explicit("light")), false);
  assert.equal(isRedundantChoice("light", fromAccount("light")), false);
  assert.equal(isRedundantChoice("light", empty), false);
  assert.equal(isRedundantChoice("sepia", explicit("light")), false);
});

test("simulated sessions: the latest explicit choice always wins", () => {
  const storage = memoryStorage({ [THEME_STORAGE_KEY]: "light" }); // pre-fix visitor
  const account = { themePreference: "dark" }; // backend default

  // Page load while signed in: account must not flip the page.
  assert.equal(decideAccountTheme({ device: readDeviceTheme(storage), accountTheme: account.themePreference }), null);

  // Visitor picks dark in the header, then light in the portal.
  writeDeviceTheme(storage, "dark");
  Object.assign(account, { themePreference: "dark", themePreferenceSetAt: SET_AT });
  writeDeviceTheme(storage, "light");
  account.themePreference = "light";
  assert.equal(initialThemeFor(readDeviceTheme(storage)), "light");

  // Another device later saves dark to the account: this device keeps light.
  account.themePreference = "dark";
  assert.equal(
    decideAccountTheme({ device: readDeviceTheme(storage), accountTheme: account.themePreference, accountSetAt: account.themePreferenceSetAt }),
    null,
  );
  assert.equal(initialThemeFor(readDeviceTheme(storage)), "light");
});

test("storage events from other tabs follow only real theme changes", () => {
  assert.equal(themeFromStorageEvent({ key: THEME_STORAGE_KEY, newValue: "dark" }, "light"), "dark");
  assert.equal(themeFromStorageEvent({ key: THEME_STORAGE_KEY, newValue: "dark" }, "dark"), "");
  assert.equal(themeFromStorageEvent({ key: THEME_STORAGE_KEY, newValue: null }, "dark"), "");
  assert.equal(themeFromStorageEvent({ key: "auth", newValue: "dark" }, "light"), "");
  assert.equal(themeFromStorageEvent(null, "light"), "");
});

// index.html paints before React loads; it must make the same decision.
function runInlineThemeScript(stored, { prefersDark = false } = {}) {
  const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
  const match = html.match(/<script id="theme-init">([\s\S]*?)<\/script>/);
  assert.ok(match, "index.html keeps the theme-init script");

  const attrs = {};
  const style = {};
  const meta = { content: "#000000", setAttribute(name, value) { this[name] = value; } };
  const context = {
    localStorage: memoryStorage(stored),
    matchMedia: () => ({ matches: prefersDark }),
    document: {
      documentElement: { setAttribute: (k, v) => { attrs[k] = v; }, style },
      querySelector: (selector) => (selector.includes("theme-color") ? meta : null),
    },
  };
  vm.runInNewContext(match[1], context);
  return { theme: attrs["data-theme"], colorScheme: style.colorScheme, themeColor: meta.content };
}

test("index.html first paint agrees with the provider for every stored state", () => {
  const cases = [
    {},
    { [THEME_STORAGE_KEY]: "light" },
    { [THEME_STORAGE_KEY]: "dark" },
    { [THEME_STORAGE_KEY]: "dark", [THEME_SOURCE_KEY]: "account" },
    { [THEME_STORAGE_KEY]: "light", [THEME_SOURCE_KEY]: "explicit" },
    { [THEME_STORAGE_KEY]: "bogus" },
  ];

  for (const stored of cases) {
    for (const prefersDark of [false, true]) {
      const expected = initialThemeFor(readDeviceTheme(memoryStorage(stored)));
      const painted = runInlineThemeScript(stored, { prefersDark });
      assert.equal(painted.theme, expected, JSON.stringify({ stored, prefersDark }));
      assert.equal(painted.colorScheme, expected);
      assert.equal(painted.themeColor, THEME_COLORS[expected]);
    }
  }
});
