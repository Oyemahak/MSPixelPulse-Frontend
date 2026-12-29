// Guards that every public route stays discoverable with complete metadata.
// These run in `npm test` against the catalogues, so they fail before a build
// ships; scripts/validate-seo-release.mjs repeats the checks on the built HTML.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { publishedBlogPosts } from "../data/blogPosts.js";
import { publishedProjects } from "../data/projects.js";
import { servicePages, servicePath } from "../data/servicePages.js";
import { site } from "../data/site.js";
import {
  PRIVATE_PATH_PATTERN,
  allSeoEntries,
  isNoindex,
  sitemapRoutes,
} from "../../scripts/seo-sitemaps.mjs";

const repoFile = (relative) => fileURLToPath(new URL(`../../${relative}`, import.meta.url));
const publicFile = (src) => repoFile(`public/${src.replace(/^\//, "").split(/[?#]/)[0]}`);

const entries = allSeoEntries();
const indexable = entries.filter((entry) => !isNoindex(entry));
const noindex = entries.filter(isNoindex);
const inSitemap = new Set(sitemapRoutes());
const vercel = JSON.parse(readFileSync(repoFile("vercel.json"), "utf8"));
const redirectSources = new Set(vercel.redirects.filter((rule) => !rule.has).map((rule) => rule.source));

// Dynamic routes in App.jsx and the catalogue that must supply their pages.
// A catalogue item whose SEO entry is deliberately noindex is left out of the
// sitemaps on purpose, so it is not required here.
const noindexPathSet = new Set(entries.filter(isNoindex).map((entry) => entry.path));
const dynamicRouteCatalogues = {
  "/projects/:id": publishedProjects.map((project) => `/projects/${project.slug}`),
  "/services/:slug": servicePages.map((service) => servicePath(service.slug)).filter((path) => !noindexPathSet.has(path)),
  "/blog/:slug": publishedBlogPosts.map((post) => `/blog/${post.slug}`),
};

function appRoutes() {
  const source = readFileSync(repoFile("src/App.jsx"), "utf8");
  return [...source.matchAll(/<Route\b([^>]*?)\/?>/g)]
    .map(([, attributes]) => ({
      path: attributes.match(/\bpath="([^"]+)"/)?.[1],
      redirect: /element=\{<Navigate\b/.test(attributes),
    }))
    .filter((route) => route.path && route.path !== "*");
}

test("every public App.jsx route is in a sitemap, deliberately noindex, a redirect or private", () => {
  const noindexPaths = new Set(noindex.map((entry) => entry.path));
  const routes = appRoutes();
  assert.ok(routes.length > 20, "expected to read the route table from src/App.jsx");
  for (const { path, redirect } of routes) {
    if (dynamicRouteCatalogues[path]) continue;
    if (PRIVATE_PATH_PATTERN.test(path)) continue;
    if (redirect) {
      assert.ok(redirectSources.has(path), `${path} redirects in the app but has no permanent redirect in vercel.json`);
      continue;
    }
    assert.ok(
      inSitemap.has(path) || noindexPaths.has(path),
      `${path} is a public route with no SEO entry. Add it to src/data/seoPages.js (or another SEO catalogue) so it gets a static head, prerendered HTML and a sitemap URL, or mark it noindex on purpose.`,
    );
  }
});

test("every dynamic route catalogue item is listed in the sitemaps", () => {
  for (const [pattern, paths] of Object.entries(dynamicRouteCatalogues)) {
    assert.ok(paths.length > 0, `${pattern} has no published items`);
    for (const path of paths) assert.ok(inSitemap.has(path), `${path} (${pattern}) is missing from the sitemaps`);
  }
});

test("sitemaps list exactly the indexable catalogue entries, once each", () => {
  const routes = sitemapRoutes();
  assert.equal(new Set(routes).size, routes.length, "a URL appears in more than one sitemap entry");
  assert.deepEqual([...inSitemap].sort(), indexable.map((entry) => entry.path).sort());
});

test("private, noindex and redirected paths never reach a sitemap", () => {
  for (const path of inSitemap) {
    assert.doesNotMatch(path, PRIVATE_PATH_PATTERN, `${path} is private`);
    assert.ok(!redirectSources.has(path), `${path} is a redirect source`);
  }
  for (const entry of noindex) assert.ok(!inSitemap.has(entry.path), `${entry.path} is noindex but in a sitemap`);
  for (const path of ["/login", "/register", "/debug", "/admin", "/client", "/dev", "/student", "/tutor", "/api/contact", "/portal-shell", "/academy/verify", "/academy/set-password"]) {
    assert.match(path, PRIVATE_PATH_PATTERN, `${path} must be treated as private`);
  }
});

test("indexable paths are clean, self-canonical URLs on the production host", () => {
  for (const entry of indexable) {
    assert.match(entry.path, /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/, `${entry.path}: lowercase, no trailing slash, query or hash`);
    assert.equal(entry.canonical || entry.path, entry.path, `${entry.path}: canonical must point to itself`);
    assert.equal(new URL(entry.path, site.url).origin, "https://mspixelpulse.com");
  }
  assert.equal(site.url, "https://mspixelpulse.com");
});

test("indexable pages have a unique, non-empty title and description", () => {
  const titles = new Map();
  const descriptions = new Map();
  for (const entry of indexable) {
    const title = String(entry.title || "").trim();
    const description = String(entry.description || "").trim();
    assert.ok(title, `${entry.path}: missing title`);
    assert.ok(description, `${entry.path}: missing meta description`);
    assert.ok(!titles.has(title), `${entry.path}: title duplicates ${titles.get(title)}`);
    assert.ok(!descriptions.has(description), `${entry.path}: description duplicates ${descriptions.get(description)}`);
    titles.set(title, entry.path);
    descriptions.set(description, entry.path);
  }
});

test("share images exist and are raster files social networks can show", () => {
  for (const entry of indexable) {
    if (!entry.image || /^https:\/\//.test(entry.image)) continue;
    assert.match(entry.image, /\.(?:avif|jpe?g|png|webp)$/i, `${entry.path}: share image must not be SVG (${entry.image})`);
    assert.ok(existsSync(publicFile(entry.image)), `${entry.path}: share image ${entry.image} is not in public/`);
  }
});

test("JSON-LD serialises and every page below the homepage has a matching BreadcrumbList", () => {
  for (const entry of indexable) {
    assert.ok(entry.jsonLd, `${entry.path}: missing JSON-LD`);
    const blocks = [entry.jsonLd].flat();
    const parsed = JSON.parse(JSON.stringify(blocks));
    for (const block of parsed) assert.equal(block["@context"], "https://schema.org", `${entry.path}: JSON-LD block without schema.org context`);
    if (entry.path === "/") continue;
    const crumbs = parsed.find((block) => block["@type"] === "BreadcrumbList");
    assert.ok(crumbs, `${entry.path}: missing BreadcrumbList`);
    const items = crumbs.itemListElement;
    assert.equal(items[0].item, `${site.url}/`, `${entry.path}: breadcrumb must start at the homepage`);
    assert.equal(items.at(-1).item, `${site.url}${entry.path}`, `${entry.path}: last breadcrumb must be the page itself`);
    items.forEach((item, index) => assert.equal(item.position, index + 1, `${entry.path}: breadcrumb positions`));
  }
});

test("robots.txt points to the production sitemap index, blocks private paths and allows rendering assets", () => {
  const robots = readFileSync(repoFile("public/robots.txt"), "utf8");
  assert.match(robots, /^Sitemap: https:\/\/mspixelpulse\.com\/sitemap\.xml$/m);
  const groups = robots.split(/\n\s*\n/).filter((group) => /^User-agent:/im.test(group));
  assert.ok(groups.some((group) => /^User-agent: \*$/m.test(group)), "robots.txt needs a catch-all group");
  for (const group of groups) {
    const disallowed = [...group.matchAll(/^Disallow:\s*(\S*)/gm)].map((match) => match[1]);
    for (const path of ["/admin", "/client", "/dev", "/student", "/tutor", "/debug", "/api/"]) {
      assert.ok(disallowed.includes(path), `robots.txt group "${group.split("\n")[0]}" must disallow ${path}`);
    }
    // /login and /register are linked from public pages, so crawlers must be able
    // to fetch them and read their noindex header; a block would hide it.
    for (const path of ["/login", "/register"]) assert.ok(!disallowed.includes(path), `robots.txt must let crawlers read the noindex on ${path}`);
    for (const rule of disallowed) {
      assert.notEqual(rule, "/", "robots.txt must not block the whole site");
      for (const needed of ["/assets/", "/hero/", "/media/", "/projects/", "/blog/", "/favicon.svg", "/index.js", "/index.css"]) {
        assert.ok(!needed.startsWith(rule) || rule === "", `robots.txt rule Disallow: ${rule} blocks ${needed}, which pages need to render`);
      }
    }
  }
});

test("private workspaces send a noindex header", () => {
  const headerSources = new Set(
    vercel.headers
      .filter((rule) => rule.headers.some((header) => header.key === "X-Robots-Tag" && /noindex/.test(header.value)))
      .map((rule) => rule.source),
  );
  for (const source of ["/admin/:path*", "/client/:path*", "/dev/:path*", "/student/:path*", "/tutor/:path*", "/login", "/register", "/debug", "/academy/set-password", "/academy/verify"]) {
    assert.ok(headerSources.has(source), `vercel.json must send X-Robots-Tag: noindex for ${source}`);
  }
  for (const entry of entries.filter((item) => PRIVATE_PATH_PATTERN.test(item.path))) {
    assert.ok(isNoindex(entry), `${entry.path} is private and must be noindex`);
  }
});

test("the browser-side share image fallback matches the static head fallback and is raster", () => {
  const meta = readFileSync(repoFile("src/components/Meta.jsx"), "utf8");
  const generator = readFileSync(repoFile("scripts/generate-seo.mjs"), "utf8");
  const runtime = meta.match(/const DEFAULT_SHARE_IMAGE = "([^"]+)"/)?.[1];
  const staticDefault = generator.match(/const defaultImage = "([^"]+)"/)?.[1];
  assert.ok(runtime && staticDefault, "both fallbacks must be declared");
  assert.equal(runtime, staticDefault);
  assert.doesNotMatch(runtime, /\.svg/i);
  assert.ok(existsSync(publicFile(runtime)), `${runtime} must exist in public/`);
});
