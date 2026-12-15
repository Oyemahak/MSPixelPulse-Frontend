import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

// The site-wide security headers live in vercel.json. These checks keep them in
// step with index.html: if the inline theme script changes, its CSP hash must
// change too, or browsers will refuse the script once the policy is enforced.

const vercel = JSON.parse(readFileSync(new URL("../../vercel.json", import.meta.url), "utf8"));
const indexHtml = readFileSync(new URL("../../index.html", import.meta.url), "utf8");

const siteWide = vercel.headers.find((rule) => rule.source === "/(.*)");
const header = (key) => siteWide?.headers.find((item) => item.key.toLowerCase() === key.toLowerCase())?.value;

function directives(policy) {
  return Object.fromEntries(
    policy.split(";").map((part) => part.trim()).filter(Boolean).map((part) => {
      const [name, ...sources] = part.split(/\s+/);
      return [name, sources];
    }),
  );
}

test("the site-wide security header rule comes first so page-specific rules can override it", () => {
  assert.equal(vercel.headers[0]?.source, "/(.*)");
});

test("the basic security headers are present", () => {
  assert.equal(header("X-Content-Type-Options"), "nosniff");
  assert.equal(header("Referrer-Policy"), "strict-origin-when-cross-origin");
  assert.equal(header("X-Frame-Options"), "SAMEORIGIN");
  // No includeSubDomains or preload: not every subdomain is known to serve HTTPS.
  assert.equal(header("Strict-Transport-Security"), "max-age=63072000");
});

test("Permissions-Policy never blocks video features", () => {
  const policy = header("Permissions-Policy");
  assert.ok(policy);
  for (const feature of ["fullscreen", "picture-in-picture", "autoplay", "encrypted-media"]) {
    assert.ok(!policy.includes(feature), `${feature} must stay allowed`);
  }
});

test("the enforced CSP only contains directives that cannot block resources", () => {
  const enforced = directives(header("Content-Security-Policy"));
  assert.deepEqual(Object.keys(enforced).sort(), ["base-uri", "form-action", "frame-ancestors", "object-src"]);
});

test("the inline theme script is allowed by its hash, not by 'unsafe-inline'", () => {
  const match = indexHtml.match(/<script id="theme-init">([\s\S]*?)<\/script>/);
  assert.ok(match, "index.html keeps its inline theme script");
  const hash = `'sha256-${createHash("sha256").update(match[1]).digest("base64")}'`;
  const scriptSrc = directives(header("Content-Security-Policy-Report-Only"))["script-src"];
  assert.ok(scriptSrc.includes(hash), `script-src must list ${hash}; update vercel.json after editing the theme script`);
  assert.ok(!scriptSrc.includes("'unsafe-inline'"));
  assert.ok(!scriptSrc.includes("'unsafe-eval'"));
});

test("the full policy allows the API, analytics and private Academy media", () => {
  const policy = directives(header("Content-Security-Policy-Report-Only"));
  assert.ok(policy["connect-src"].includes("https://api.mspixelpulse.com"));
  assert.ok(policy["connect-src"].includes("https://*.google-analytics.com"));
  // gtag.js retries a failed collect hit on www.google.com/g/collect (Google signals: *.g.doubleclick.net).
  assert.ok(policy["connect-src"].includes("https://www.google.com"));
  assert.ok(policy["connect-src"].includes("https://*.g.doubleclick.net"));
  assert.ok(policy["script-src"].includes("https://*.googletagmanager.com"));
  assert.ok(policy["media-src"].includes("https://api.mspixelpulse.com"));
  assert.ok(policy["media-src"].includes("blob:"));
});
