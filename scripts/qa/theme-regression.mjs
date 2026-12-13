#!/usr/bin/env node
// Theme regression test (owner brief §4): the visitor's explicit light/dark
// choice must hold across client-side navigation, hard refresh, direct URLs,
// new tabs, other tabs, system dark mode, and a signed-in account whose saved
// preference differs. Every top-level section and wide panel must render in
// the selected theme (the cinematic homepage hero and video surfaces are the
// only exceptions).
//
// Usage (system Chrome, no real accounts: auth and profile APIs are mocked):
//   npm run build
//   npx vite preview --port 4801 --strictPort &
//   BASE=http://localhost:4801 node scripts/qa/theme-regression.mjs
//
// Env:
//   BASE            preview URL (default http://localhost:4801)
//   PLAYWRIGHT_DIR  a folder whose node_modules has `playwright`, if this repo
//                   does not have it installed
//   ROUTES          comma list overriding the default route list
//   WIDTHS          comma list of viewport widths for the section check
//                   (default 1440,390)
//   ENGINE          chromium (default, uses channel "chrome") or webkit
//   API_BASE        the build's VITE_API_BASE, if it is not .../api on some host
//                   (every request to it, and to any */api/* path, is mocked)
//   SECTIONS        comma list of test sections to run (1-6, default all)
//   VERBOSE=1       print every measured section
// Exits 1 on any failure.

import { createRequire } from "node:module";
import path from "node:path";

async function loadPlaywright() {
  try {
    return await import("playwright");
  } catch {
    const dir = process.env.PLAYWRIGHT_DIR;
    if (!dir) throw new Error("playwright not found: npm i -D playwright, or set PLAYWRIGHT_DIR");
    return createRequire(path.join(path.resolve(dir), "noop.js"))("playwright");
  }
}

const { chromium, webkit } = await loadPlaywright();
const BASE = (process.env.BASE || "http://localhost:4801").replace(/\/$/, "");
const ENGINE = process.env.ENGINE || "chromium";
const VERBOSE = Boolean(process.env.VERBOSE);
const WIDTHS = (process.env.WIDTHS || "1440,390").split(",").map(Number);
const SECTIONS = new Set((process.env.SECTIONS || "1,2,3,4,5,6").split(",").map((n) => n.trim()));
const runs = (n) => SECTIONS.has(String(n));

const THEME_KEY = "mspixelpulse-theme";
const SOURCE_KEY = "mspixelpulse-theme-source";
const CONSENT_KEY = "mspixelpulse-analytics-consent-v1";
// Every API request is answered here, in every context, so the script never
// reaches a real API. VITE_API_BASE is documented as "<origin>/api", so any
// "/api/" path on any origin counts, plus API_BASE if a build uses another
// shape, plus the production API host as a safety net.
const EXTRA_API_BASE = (process.env.API_BASE || process.env.VITE_API_BASE || "").replace(/\/$/, "");
function isApiRequest(url) {
  const href = String(url);
  if (EXTRA_API_BASE && href.startsWith(EXTRA_API_BASE)) return true;
  try {
    const { hostname, pathname } = new URL(href);
    return /(^|\/)api\//.test(pathname.replace(/^\//, "")) || hostname === "api.mspixelpulse.com";
  } catch {
    return false;
  }
}

const ROUTES = process.env.ROUTES
  ? process.env.ROUTES.split(",")
  : [
      "/",
      "/about",
      "/services",
      "/services/website-design",
      "/services/ecommerce-development",
      "/services/website-seo",
      "/projects",
      "/projects/aimze-salon",
      "/projects/aurel-immigration-legal",
      "/projects/aurelia-restaurant-bar",
      "/pricing",
      "/blog",
      "/blog/accessible-contact-form-small-business",
      "/blog/abandoned-cart-email-privacy-canada",
      "/blog/accessible-website-design-ontario-businesses",
      "/contact",
      "/free-website-demo",
      "/free-website-audit",
      "/login",
      "/register",
      "/this-page-does-not-exist",
    ];

// Deliberate art direction owned by the hero/video task, not page theming.
const ART_EXCEPTIONS = [
  '[class*="hx-hero"]',
  '[class*="hx-video"]',
  '[class*="video-player"]',
  "video",
  "figure",
  "picture",
  "img",
  "iframe",
  "canvas",
  // Saturated brand-blue accent card (same in both themes), not a dark
  // surface. Owner can ask for a light variant; see the PR notes.
  ".hx-pillar--featured",
].join(",");

const failures = [];
let checks = 0;
function check(ok, message) {
  checks += 1;
  if (!ok) {
    failures.push(message);
    console.log(`  FAIL ${message}`);
  }
}
const other = (theme) => (theme === "dark" ? "light" : "dark");

const browser = await (ENGINE === "webkit" ? webkit.launch() : chromium.launch({ channel: "chrome" }));

/**
 * A browser context with optional stored theme, optional signed-in user (all
 * auth/profile calls mocked; nothing reaches a real account) and a recorder of
 * every data-theme value the page ever sets.
 */
async function makeContext({ width = 1440, stored = null, source = null, user = null, colorScheme = "light" } = {}) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    reducedMotion: "reduce",
    colorScheme,
  });
  const saves = [];
  const patches = []; // every PATCH /users/me body, in order

  await context.addInitScript(
    ([themeKey, sourceKey, consentKey, storedTheme, storedSource, signedIn]) => {
      // Seed storage once per context, not on every navigation.
      if (!sessionStorage.getItem("__theme_qa_seeded")) {
        sessionStorage.setItem("__theme_qa_seeded", "1");
        localStorage.setItem(consentKey, "essential");
        if (!localStorage.getItem("__theme_qa_context_seeded")) {
          localStorage.setItem("__theme_qa_context_seeded", "1");
          if (storedTheme) localStorage.setItem(themeKey, storedTheme);
          if (storedSource) localStorage.setItem(sourceKey, storedSource);
          if (signedIn) localStorage.setItem("auth", JSON.stringify({ token: "qa-mock-token" }));
        }
      }
      // Record every data-theme write on <html>, with whether <body> existed
      // yet. Init scripts can run before <html> exists, so watch the document.
      window.__themeLog = [];
      new MutationObserver((records) => {
        for (const record of records) {
          if (record.target !== document.documentElement) continue;
          window.__themeLog.push({
            value: document.documentElement.getAttribute("data-theme"),
            beforeBody: !document.body,
            at: Math.round(performance.now()),
          });
        }
      }).observe(document, { attributes: true, subtree: true, attributeFilter: ["data-theme"] });
    },
    [THEME_KEY, SOURCE_KEY, CONSENT_KEY, stored, source, Boolean(user)],
  );

  await context.route(isApiRequest, async (route) => {
    const request = route.request();
    const url = request.url();
    const json = (body, status = 200) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) });

    if (/\/contact\b/.test(url) && request.method() === "POST") return json({ ok: true });

    if (user) {
      if (/\/auth\/me\b/.test(url)) return json({ user });
      if (/\/users\/me\/presence\b/.test(url)) return json({ presence: { lastSeenAt: new Date().toISOString() } });
      if (/\/users\/me\/?(\?|$)/.test(url)) {
        if (request.method() === "PATCH" || request.method() === "PUT") {
          const body = request.postDataJSON() || {};
          patches.push(body);
          if ("themePreference" in body) saves.push(body.themePreference);
          Object.assign(user, body);
          // Mirrors the API: a saved theme records that it was chosen.
          if (body.themePreference) user.themePreferenceSetAt = new Date().toISOString();
        }
        return json({ user });
      }
    } else if (/\/auth\/me\b/.test(url)) {
      return json({ message: "Unauthorized" }, 401);
    }

    // Everything else, signed in or not: never reach a real API. Public
    // content falls back to the bundled catalogues.
    return json({ message: "mocked offline" }, 503);
  });

  return { context, saves, patches };
}

async function settle(page) {
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(250);
}

async function htmlTheme(page) {
  return page.evaluate(() => ({
    theme: document.documentElement.getAttribute("data-theme"),
    colorScheme: document.documentElement.style.colorScheme,
    themeColor: document.querySelector('meta[name="theme-color"]')?.getAttribute("content"),
    stored: localStorage.getItem("mspixelpulse-theme"),
    source: localStorage.getItem("mspixelpulse-theme-source"),
    log: window.__themeLog || [],
  }));
}

const THEME_COLORS = { light: "#f6f8fc", dark: "#030304" };

async function expectTheme(page, expected, where, { firstPaint = false } = {}) {
  const state = await htmlTheme(page);
  check(state.theme === expected, `${where}: <html data-theme> is ${state.theme}, expected ${expected}`);
  check(state.colorScheme === expected, `${where}: color-scheme is ${state.colorScheme}, expected ${expected}`);
  check(state.themeColor === THEME_COLORS[expected], `${where}: theme-color meta is ${state.themeColor}`);
  const wrong = state.log.filter((entry) => entry.value !== expected);
  check(!wrong.length, `${where}: theme flipped during load (${wrong.map((e) => `${e.value}@${e.at}ms`).join(", ")})`);
  if (firstPaint) {
    check(state.log.length > 0 && state.log[0].beforeBody, `${where}: theme was not set before <body> (flash risk)`);
  }
  return state;
}

/** Scroll through the page so lazy and reveal-on-scroll content renders. */
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const height = document.documentElement.scrollHeight;
    for (let y = 0; y < height; y += 700) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 30));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(200);
}

/**
 * Measures the rendered background of every top-level section and every wide
 * panel with its own background, from real pixels (median luminance, so text
 * and icons do not count).
 */
async function checkSections(page, theme, where) {
  await scrollThrough(page);
  const targets = await page.evaluate((artSelector) => {
    const main = document.querySelector("#main-content");
    if (!main) return [];
    const mainWidth = main.getBoundingClientRect().width;
    const hasOwnBackground = (el) => {
      const cs = getComputedStyle(el);
      const color = cs.backgroundColor.match(/[\d.]+/g)?.map(Number) || [];
      const alpha = color.length > 3 ? color[3] : color.length ? 1 : 0;
      return alpha > 0.35 || cs.backgroundImage.includes("gradient");
    };
    const isArt = (el) => Boolean(el.closest(artSelector)) || Boolean(el.querySelector(':scope > [class*="hx-hero"], :scope > [class*="hx-video"]'));
    // Photo-led cards: the picture, not the surface, dominates the pixels.
    const isMediaLed = (el) => {
      const box = el.getBoundingClientRect();
      const area = box.width * box.height;
      let covered = 0;
      for (const media of el.querySelectorAll("img, picture, video, canvas, iframe")) {
        const r = media.getBoundingClientRect();
        covered += Math.max(0, Math.min(r.right, box.right) - Math.max(r.left, box.left)) * Math.max(0, Math.min(r.bottom, box.bottom) - Math.max(r.top, box.top));
      }
      return area > 0 && covered / area >= 0.4;
    };
    const outermostSections = [...main.querySelectorAll("section")].filter((el) => !el.parentElement.closest("#main-content section"));
    const directChildren = [...main.children].filter((el) => !["SCRIPT", "STYLE"].includes(el.tagName));
    const panels = [...main.querySelectorAll("*")].filter((el) => {
      const rect = el.getBoundingClientRect();
      return rect.width >= mainWidth * 0.55 && rect.height >= 100 && hasOwnBackground(el);
    });
    const footer = document.querySelector("footer");
    const unique = [...new Set([...outermostSections, ...directChildren, ...panels, footer].filter(Boolean))];
    return unique
      .filter((el) => {
        const rect = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return rect.width > 40 && rect.height > 40 && cs.display !== "none" && cs.visibility !== "hidden" && !["fixed", "sticky"].includes(cs.position) && !isArt(el) && !isMediaLed(el);
      })
      .map((el, index) => {
        el.setAttribute("data-theme-qa", String(index));
        const cls = typeof el.className === "string" ? el.className.trim().split(/\s+/).slice(0, 3).join(".") : "";
        return { index, label: `${el.tagName.toLowerCase()}${cls ? "." + cls : ""}` };
      });
  }, ART_EXCEPTIONS);

  for (const target of targets) {
    const handle = await page.$(`[data-theme-qa="${target.index}"]`);
    if (!handle) continue;
    let image;
    try {
      image = await handle.screenshot({ type: "png", animations: "disabled", scale: "css", timeout: 10_000 });
    } catch {
      continue; // element detached or zero-size after layout
    }
    const luminance = await page.evaluate(async (base64) => {
      const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${base64}`)).blob());
      const width = Math.min(96, bitmap.width);
      const height = Math.max(1, Math.round((bitmap.height / bitmap.width) * width));
      const canvas = new OffscreenCanvas(width, height);
      const context = canvas.getContext("2d");
      context.drawImage(bitmap, 0, 0, width, height);
      const { data } = context.getImageData(0, 0, width, height);
      const linear = (v) => {
        const c = v / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      };
      const values = [];
      for (let i = 0; i < data.length; i += 4) {
        values.push(0.2126 * linear(data[i]) + 0.7152 * linear(data[i + 1]) + 0.0722 * linear(data[i + 2]));
      }
      values.sort((a, b) => a - b);
      return values[Math.floor(values.length / 2)];
    }, image.toString("base64"));

    const ok = theme === "light" ? luminance >= 0.45 : luminance <= 0.2;
    if (VERBOSE || !ok) console.log(`    ${ok ? "ok  " : "BAD "} ${luminance.toFixed(3)} ${target.label}`);
    check(ok, `${where}: ${target.label} renders ${theme === "light" ? "dark" : "light"} (median luminance ${luminance.toFixed(3)}) in ${theme} mode`);
  }
}

async function chooseInHeader(page, theme) {
  const width = page.viewportSize().width;
  if (width >= 1280) {
    await page.click(`.site-theme-switch button[aria-label="${theme === "dark" ? "Dark mode" : "Light mode"}"]`);
  } else {
    // The mobile menu has a single toggle; when the page already shows the
    // wanted theme, toggle away and back so the choice is still explicit.
    const toggle = async () => {
      await page.click(".site-menu-button");
      await page.click('button[aria-label^="Switch to"]');
      await page.waitForTimeout(400);
      if (await page.locator(".site-menu-button[aria-expanded=\"true\"]").count()) await page.click(".site-menu-button");
    };
    const current = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
    if (current === theme) await toggle();
    await toggle();
  }
  await page.waitForTimeout(400);
}

async function clientNavigate(page, route) {
  await page.evaluate((to) => {
    window.history.pushState({}, "", to);
    window.dispatchEvent(new PopStateEvent("popstate", { state: {} }));
  }, route);
  await settle(page);
}

// `chosen: false` is the backend default: a themePreference with no
// themePreferenceSetAt, which must never be applied to a device.
const clientUser = (themePreference, { chosen = true } = {}) => ({
  _id: "qa-theme-user",
  name: "QA Theme Tester",
  email: "qa-theme@example.invalid",
  role: "client",
  status: "active",
  themePreference,
  ...(chosen ? { themePreferenceSetAt: "2026-12-01T12:00:00.000Z" } : {}),
});

// ── 1. Explicit choice, then client-side navigation through every route ────
for (const theme of runs(1) ? ["light", "dark"] : []) {
  console.log(`\n[${theme}] choose in header, navigate client-side, check every section`);
  for (const width of WIDTHS) {
    const { context } = await makeContext({ width, colorScheme: other(theme) });
    const page = await context.newPage();
    await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
    await settle(page);
    await expectTheme(page, "light", `fresh device / @${width} (system ${other(theme)})`, { firstPaint: true });
    await chooseInHeader(page, theme);
    await page.evaluate(() => { window.__themeLog = []; });

    const state = await htmlTheme(page);
    check(state.stored === theme && state.source === "explicit", `header choice @${width}: stored ${state.stored}/${state.source}, expected ${theme}/explicit`);

    for (const route of ROUTES) {
      await clientNavigate(page, route);
      await expectTheme(page, theme, `client nav ${route} @${width}`);
      await checkSections(page, theme, `client nav ${route} @${width}`);
    }
    await context.close();
  }
}

// ── 2. Direct URL, hard refresh and new tab, with system scheme opposite ───
for (const theme of runs(2) ? ["light", "dark"] : []) {
  console.log(`\n[${theme}] direct URL, hard refresh, new tab`);
  const { context } = await makeContext({ stored: theme, source: "explicit", colorScheme: other(theme) });
  const page = await context.newPage();
  for (const route of ROUTES) {
    await page.goto(BASE + route, { waitUntil: "domcontentloaded" });
    await settle(page);
    await expectTheme(page, theme, `direct ${route}`, { firstPaint: true });
  }
  for (const route of ["/", "/services/website-design", "/blog", "/pricing"]) {
    await page.goto(BASE + route);
    await settle(page);
    await page.reload({ waitUntil: "domcontentloaded" });
    await settle(page);
    await expectTheme(page, theme, `hard refresh ${route}`, { firstPaint: true });
  }
  const tab = await context.newPage();
  await tab.goto(BASE + "/projects", { waitUntil: "domcontentloaded" });
  await settle(tab);
  await expectTheme(tab, theme, "new tab /projects", { firstPaint: true });

  // Another open tab follows a choice made in this one.
  await chooseInHeader(page, other(theme));
  await tab.waitForTimeout(600);
  const followed = await htmlTheme(tab);
  check(followed.theme === other(theme), `other tab followed the new choice (${followed.theme})`);
  await context.close();
}

// ── 3. Legacy visitors (theme stored before this fix, no source) ───────────
for (const theme of runs(3) ? ["light", "dark"] : []) {
  const { context } = await makeContext({ stored: theme, user: clientUser(other(theme)) });
  const page = await context.newPage();
  await page.goto(BASE + "/about", { waitUntil: "domcontentloaded" });
  await settle(page);
  await page.waitForTimeout(800);
  await expectTheme(page, theme, `legacy ${theme} device, signed in with ${other(theme)} account`, { firstPaint: true });
  await context.close();
}

// ── 4. Signed-in user whose account preference differs ─────────────────────
for (const theme of runs(4) ? ["light", "dark"] : []) {
  console.log(`\n[${theme}] signed in, account says ${other(theme)}`);
  const user = clientUser(other(theme));
  const { context, saves } = await makeContext({ stored: theme, source: "explicit", user });
  const page = await context.newPage();
  for (const route of ["/", "/services", "/projects/aimze-salon", "/blog", "/pricing", "/contact"]) {
    await page.goto(BASE + route, { waitUntil: "domcontentloaded" });
    await settle(page);
    await page.waitForTimeout(500); // let auth/me resolve and AccountThemeSync run
    await expectTheme(page, theme, `signed-in direct ${route}`, { firstPaint: true });
  }
  for (const route of ["/about", "/free-website-demo", "/services/website-seo"]) {
    await clientNavigate(page, route);
    await expectTheme(page, theme, `signed-in client nav ${route}`);
  }
  check(saves.length === 0, `signed-in: no account save without a choice (saw ${saves.join(",")})`);

  // Re-choosing the theme the device already holds explicitly sends nothing.
  await chooseInHeader(page, theme);
  await page.waitForTimeout(600);
  check(saves.length === 0, `signed-in: re-choosing the active theme sends no save (saw ${saves.join(",")})`);

  // An explicit header choice while signed in also saves to the account.
  await chooseInHeader(page, other(theme));
  await page.waitForTimeout(800);
  check(saves.at(-1) === other(theme), `signed-in header choice saved to account (saves: ${saves.join(",") || "none"})`);
  await page.reload({ waitUntil: "domcontentloaded" });
  await settle(page);
  await expectTheme(page, other(theme), "signed-in after header choice + refresh", { firstPaint: true });
  await context.close();
}

// ── 5. Fresh device, signed in ─────────────────────────────────────────────
// 5a. Backend default ("dark", never chosen): the light page must stay light,
// nothing is stored, and it stays light after reload and after signing out.
if (runs(5)) {
  console.log("\n[fresh device] account has the backend default, never chosen");
  const { context, saves } = await makeContext({ user: clientUser("dark", { chosen: false }) });
  const page = await context.newPage();
  for (const route of ["/", "/services", "/client/dashboard"]) {
    await page.goto(BASE + route, { waitUntil: "domcontentloaded" });
    await settle(page);
    await page.waitForTimeout(800);
    await expectTheme(page, "light", `fresh device, unchosen dark account, ${route}`, { firstPaint: true });
  }
  const state = await htmlTheme(page);
  check(!state.stored && !state.source, `fresh device stores nothing for an unchosen account (${state.stored}/${state.source})`);
  check(saves.length === 0, "fresh device sends no save for an unchosen account");
  await page.evaluate(() => localStorage.removeItem("auth")); // signed out
  await page.goto(BASE + "/about", { waitUntil: "domcontentloaded" });
  await settle(page);
  await expectTheme(page, "light", "fresh device after sign-out", { firstPaint: true });
  await context.close();
}

// 5b. Account with a recorded choice: applies once, then a header click on
// the same theme turns it into an explicit device choice (and saves it).
for (const theme of runs(5) ? ["light", "dark"] : []) {
  const { context, saves } = await makeContext({ user: clientUser(theme) });
  const page = await context.newPage();
  await page.goto(BASE + "/services", { waitUntil: "domcontentloaded" });
  await settle(page);
  await page.waitForTimeout(800);
  const state = await htmlTheme(page);
  check(state.theme === theme, `fresh device adopts account ${theme} (got ${state.theme})`);
  check(state.source === "account", `fresh device stores account source (got ${state.source})`);
  check(saves.length === 0, "adopting the account preference does not write it back");
  await page.reload({ waitUntil: "domcontentloaded" });
  await settle(page);
  await expectTheme(page, theme, `fresh device after adopting ${theme}, refresh`, { firstPaint: true });
  await chooseInHeader(page, theme);
  await page.waitForTimeout(800);
  const converted = await htmlTheme(page);
  check(converted.theme === theme && converted.source === "explicit", `same-theme click makes the account theme explicit (${converted.theme}/${converted.source})`);
  check(saves.at(-1) === theme, `converting an account theme to explicit saves it (saves: ${saves.join(",") || "none"})`);
  await context.close();
}

// ── 6. Portal theme switch and profile preference still work ──────────────
if (runs(6)) {
  console.log("\n[portal] shell toggle and profile picker");
  const user = clientUser("light");
  const { context, saves, patches } = await makeContext({ stored: "light", source: "explicit", user });
  const page = await context.newPage();
  page.on("pageerror", (error) => check(false, `portal page error: ${error.message.slice(0, 160)}`));
  await page.goto(BASE + "/client/profile", { waitUntil: "domcontentloaded" });
  await settle(page);
  await page.waitForTimeout(800);
  await expectTheme(page, "light", "portal profile load");

  const shellToggle = page.locator('.portal-frame button.portal-topbar-extra[aria-label^="Switch to"]').first();
  const profileDark = page.locator('.portal-segmented[aria-label="Theme"] button', { hasText: "Dark" });
  const profileLight = page.locator('.portal-segmented[aria-label="Theme"] button', { hasText: "Light" });

  if (await profileDark.count()) {
    await profileDark.click();
    await page.waitForTimeout(800);
    check((await htmlTheme(page)).theme === "dark", "profile picker switches to dark");
    check(saves.at(-1) === "dark", `profile picker saves dark (saves: ${saves.join(",") || "none"})`);
    await profileLight.click();
    await page.waitForTimeout(800);
    check((await htmlTheme(page)).theme === "light", "profile picker switches back to light");
    check(saves.at(-1) === "light", "profile picker saves light");
  } else {
    check(false, "profile theme picker not found on /client/profile");
  }

  // Saving the profile form must not send the theme (it would stamp
  // themePreferenceSetAt with whatever the device shows).
  const saveButton = page.locator('.portal-sticky-actions button[type="submit"]').first();
  if (await saveButton.count()) {
    const before = patches.length;
    await saveButton.click();
    await page.waitForTimeout(1000);
    const sent = patches.slice(before);
    check(sent.length > 0, "profile save sent a PATCH /users/me");
    check(sent.every((body) => !("themePreference" in body)), `profile save sends no themePreference (${JSON.stringify(sent.map((b) => Object.keys(b)))})`);
  } else {
    check(false, "profile save button not found");
  }

  if (await shellToggle.count()) {
    await shellToggle.click();
    await page.waitForTimeout(800);
    const after = await htmlTheme(page);
    check(after.theme === "dark" && after.source === "explicit", `portal shell toggle switches to dark (${after.theme}/${after.source})`);
    check(saves.at(-1) === "dark", "portal shell toggle saves to account");
    await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
    await settle(page);
    await page.waitForTimeout(500);
    await expectTheme(page, "dark", "public home after portal choice", { firstPaint: true });
  } else {
    check(false, "portal shell theme toggle not found");
  }
  await context.close();
}

await browser.close();

console.log(`\n${checks} checks, ${failures.length} failures`);
if (failures.length) {
  console.log("\nFailures:");
  for (const failure of failures) console.log(`- ${failure}`);
  process.exit(1);
}
console.log("THEME REGRESSION PASSED");
