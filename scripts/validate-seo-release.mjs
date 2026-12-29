import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { publishedBlogPosts } from "../src/data/blogPosts.js";
import { locationSeoEntries, serviceSeoEntries } from "../src/data/discoverabilitySeo.js";
import { publishedProjects } from "../src/data/projects.js";
import { seoPages } from "../src/data/seoPages.js";
import { locationPages } from "../src/data/locationPages.js";
import { planAddons, planBuilderServices, pricingPlans } from "../src/data/plans.js";
import { formatCad, marketingPriceCards, marketingPublishedAmounts, socialAddOns } from "../src/data/marketingPricing.js";
import { pricingCards, pricingCategories } from "../src/data/pricingCatalog.js";
import { servicePages, servicePath } from "../src/data/servicePages.js";
import { site } from "../src/data/site.js";
import {
  IMAGE_NS,
  MAX_SITEMAP_URLS,
  PRIVATE_PATH_PATTERN,
  SITEMAP_NS,
  allSeoEntries,
  buildSitemapFiles,
  isNoindex,
  sitemapGroups,
} from "./seo-sitemaps.mjs";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(rootDir, "dist");
// Derived from the content catalogues, so adding a page, service, project or
// article never requires editing a hard-coded total here. (+1 is /faq.)
// Noindex entries are excluded the same way the sitemap builder excludes them.
const expectedRouteCount =
  Object.values(seoPages).filter((entry) => !isNoindex(entry)).length +
  1 +
  locationSeoEntries.filter((entry) => !isNoindex(entry)).length +
  serviceSeoEntries.filter((entry) => !isNoindex(entry)).length +
  publishedProjects.length +
  publishedBlogPosts.length;
const requiredRoutes = new Set([
  "/free-website-demo",
  "/web-design-brampton",
  "/free-website-audit",
  "/services/ecommerce-development",
  "/services/website-seo",
  "/services/website-accessibility",
  "/services/client-portal-development",
  "/services/business-automation",
  "/services/education-technology",
  "/services/google-ads-management",
  "/services/social-media-management",
  "/services/video-production",
]);

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

function routeFile(route) {
  return route === "/"
    ? path.join(distDir, "index.html")
    : path.join(distDir, `${route.replace(/^\//, "")}.html`);
}

function elementContent(html, element) {
  return html.match(new RegExp(`<${element}[^>]*>([\\s\\S]*?)<\\/${element}>`, "i"))?.[1]?.trim() || "";
}

function metaContent(html, name) {
  // The value ends at its own closing quote, so an apostrophe inside a
  // double-quoted description is not mistaken for the end of the attribute.
  return html.match(new RegExp(`<meta[^>]+(?:name|property)=["']${name}["'][^>]+content=(["'])(.*?)\\1[^>]*>`, "i"))?.[2] || "";
}

function linkHref(html, rel) {
  return html.match(new RegExp(`<link[^>]+rel=["']${rel}["'][^>]+href=["']([^"']+)["'][^>]*>`, "i"))?.[1] || "";
}

// Sitemaps: the built files must be exactly what the catalogues produce, list
// every indexable route once, and never list private, noindex or redirected URLs.
const expectedSitemaps = buildSitemapFiles();
const groups = sitemapGroups();
const sitemapIndex = await readFile(path.join(distDir, "sitemap.xml"), "utf8");
const sitemapFiles = [...sitemapIndex.matchAll(/<loc>https:\/\/mspixelpulse\.com\/([^<]+\.xml)<\/loc>/g)].map((match) => match[1]);
assert(sitemapIndex.includes(`<sitemapindex xmlns="${SITEMAP_NS}">`), "Sitemap index is missing the sitemap namespace.");
assert(
  JSON.stringify(sitemapFiles) === JSON.stringify(groups.map((group) => group.file)),
  `Sitemap index lists ${sitemapFiles.join(", ")}; expected ${groups.map((group) => group.file).join(", ")}.`,
);
for (const [name, xml] of Object.entries(expectedSitemaps)) {
  const built = await readFile(path.join(distDir, name), "utf8");
  assert(built === xml, `dist/${name} differs from the catalogues. Re-run the build; sitemaps must be generated, never hand-edited.`);
}

const routes = [];
const sitemapImages = [];
for (const sitemapFile of sitemapFiles) {
  const xml = await readFile(path.join(distDir, sitemapFile), "utf8");
  assert(xml.includes(`xmlns="${SITEMAP_NS}"`), `${sitemapFile} is missing the sitemap namespace.`);
  if (xml.includes("<image:image>")) assert(xml.includes(`xmlns:image="${IMAGE_NS}"`), `${sitemapFile} uses image entries without the image namespace.`);
  const urls = [...xml.matchAll(/<url><loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert(urls.length > 0, `${sitemapFile} contains no URLs.`);
  assert(urls.length <= MAX_SITEMAP_URLS, `${sitemapFile} holds ${urls.length} URLs; split it.`);
  for (const url of urls) {
    assert(url.startsWith(`${site.url}/`) || url === site.url, `Non-canonical sitemap URL: ${url}`);
    routes.push(new URL(url).pathname);
  }
  for (const match of xml.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)) sitemapImages.push(`${sitemapFile}: ${match[1]}`);
}

const indexableEntries = allSeoEntries().filter((entry) => !isNoindex(entry));
assert(routes.length === expectedRouteCount, `Expected ${expectedRouteCount} indexable routes, found ${routes.length}.`);
const missingFromSitemaps = indexableEntries.map((entry) => entry.path).filter((route) => !routes.includes(route));
const unexpectedInSitemaps = routes.filter((route) => !indexableEntries.some((entry) => entry.path === route));
assert(missingFromSitemaps.length === 0, `Indexable routes missing from the sitemaps:\n${missingFromSitemaps.join("\n")}`);
assert(unexpectedInSitemaps.length === 0, `Sitemap URLs that are not indexable catalogue routes:\n${unexpectedInSitemaps.join("\n")}`);
requiredRoutes.add("/projects/lumina-dental-studio");
requiredRoutes.add("/projects/aurel-frame");
requiredRoutes.add("/projects/savora-kitchen-table");
assert(!routes.includes("/projects/savora-restaurant-operations"), "Retired operations presentation must not appear in the sitemap.");
requiredRoutes.add("/projects/aurelia-restaurant-bar");
assert(new Set(routes).size === routes.length, "Duplicate URLs were found across sitemap files.");
for (const route of requiredRoutes) assert(routes.includes(route), `Missing required route ${route}.`);
assert(!routes.some((route) => PRIVATE_PATH_PATTERN.test(route)), "A private route entered a sitemap.");

for (const item of sitemapImages) {
  const url = item.slice(item.indexOf(": ") + 2);
  assert(url.startsWith(`${site.url}/`), `Sitemap image is not on the production host: ${item}`);
  assert(await exists(path.join(distDir, new URL(url).pathname.replace(/^\//, ""))), `Sitemap image file is missing from dist: ${item}`);
}

// Short pages such as /contact are mostly a form; anything below this is an
// empty or broken prerender rather than a deliberately brief page.
const minimumPrerenderedWords = 60;
const linkedRoutes = new Set();
const titles = new Map();
const descriptions = new Map();
const headings = new Map();
const brokenLinks = [];
const missingImages = [];
let schemaBlocks = 0;

for (const route of routes) {
  const filePath = routeFile(route);
  assert(await exists(filePath), `Missing generated HTML for ${route}.`);
  const html = await readFile(filePath, "utf8");
  const title = elementContent(html, "title");
  const description = metaContent(html, "description");
  const canonical = linkHref(html, "canonical");
  const robots = metaContent(html, "robots").toLowerCase();
  const h1 = elementContent(html, "h1");
  const h1Count = [...html.matchAll(/<h1(?:\s[^>]*)?>/gi)].length;

  assert(title, `Missing title on ${route}.`);
  assert(description, `Missing description on ${route}.`);
  assert(title.length >= 25 && title.length <= 72, `Title length outside the release range on ${route}: ${title.length}`);
  assert(description.length >= 70 && description.length <= 160, `Description length outside the release range on ${route}: ${description.length}`);
  assert(canonical === `${site.url}${route}`, `Canonical mismatch on ${route}: ${canonical}`);
  assert(!robots.includes("noindex"), `Indexable route is noindex: ${route}`);
  assert(h1, `Missing crawlable H1 on ${route}.`);
  assert(h1Count === 1, `Expected one crawlable H1 on ${route}, found ${h1Count}.`);
  assert(metaContent(html, "og:title") === title, `Open Graph title mismatch on ${route}.`);
  assert(metaContent(html, "og:description") === description, `Open Graph description mismatch on ${route}.`);
  assert(metaContent(html, "og:url") === canonical, `Open Graph URL mismatch on ${route}.`);
  assert(metaContent(html, "twitter:title") === title, `Twitter title mismatch on ${route}.`);
  assert(metaContent(html, "twitter:description") === description, `Twitter description mismatch on ${route}.`);
  assert(metaContent(html, "twitter:card") === "summary_large_image", `Missing large Twitter card on ${route}.`);

  const shareImage = metaContent(html, "og:image");
  assert(shareImage && metaContent(html, "twitter:image") === shareImage, `Open Graph and Twitter images differ or are missing on ${route}.`);
  assert(/^https:\/\//.test(shareImage), `Share image must be an absolute https URL on ${route}: ${shareImage}`);
  assert(!/\.svg(?:[?#]|$)/i.test(shareImage), `Share image on ${route} is SVG, which social networks do not render: ${shareImage}`);
  if (shareImage.startsWith(`${site.url}/`)) {
    const sharePath = new URL(shareImage).pathname.replace(/^\//, "");
    assert(await exists(path.join(distDir, sharePath)), `Share image for ${route} is missing from dist: ${shareImage}`);
  }
  assert(metaContent(html, "og:image:alt"), `Missing share image alt text on ${route}.`);

  // The prerendered fallback is what non-rendering crawlers and link previews read.
  const rootMarkup = html.split('<div id="root">')[1]?.split(/<\/div>\s*<\/body>/)[0] || "";
  const rootWords = rootMarkup.replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  assert(rootWords >= minimumPrerenderedWords, `Prerendered body on ${route} has only ${rootWords} words; expected at least ${minimumPrerenderedWords}.`);
  for (const match of rootMarkup.matchAll(/href=["'](\/[^"'?#]*)/gi)) {
    const target = match[1].replace(/\/$/, "") || "/";
    if (target !== route) linkedRoutes.add(target);
  }

  if (titles.has(title)) throw new Error(`Duplicate title on ${route} and ${titles.get(title)}: ${title}`);
  if (descriptions.has(description)) throw new Error(`Duplicate description on ${route} and ${descriptions.get(description)}.`);
  if (headings.has(h1)) throw new Error(`Duplicate H1 on ${route} and ${headings.get(h1)}: ${h1}`);
  titles.set(title, route);
  descriptions.set(description, route);
  headings.set(h1, route);

  const schemaTypes = new Set();
  const articles = [];
  for (const match of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    let parsed;
    try {
      parsed = JSON.parse(match[1]);
    } catch (error) {
      throw new Error(`Invalid JSON-LD on ${route}: ${error.message}`);
    }
    for (const block of [parsed].flat()) schemaTypes.add(block?.["@type"]);
    for (const block of [parsed].flat()) {
      // Google reads the author, publisher and provider where they are written,
      // so a bare {"@id"} pointing at another page counts as unnamed.
      for (const role of ["author", "publisher", "provider", "creator"]) {
        for (const party of [block?.[role]].flat().filter(Boolean)) {
          assert(party["@type"] && party.name, `${block["@type"]} JSON-LD on ${route} has a ${role} without a type and name.`);
        }
      }
      if (["Article", "BlogPosting"].includes(block?.["@type"])) articles.push(block);
    }
    schemaBlocks += 1;
  }
  if (route.startsWith("/blog/")) {
    assert(articles.length === 1, `Expected one article JSON-LD block on ${route}, found ${articles.length}.`);
    for (const field of ["headline", "image", "datePublished", "dateModified", "author"]) {
      assert(articles[0][field], `Article JSON-LD on ${route} is missing ${field}.`);
    }
  }
  if (route !== "/") assert(schemaTypes.has("BreadcrumbList"), `Missing BreadcrumbList JSON-LD on ${route}.`);

  for (const match of html.matchAll(/href=["'](\/[^"']*)["']/gi)) {
    const target = match[1].split(/[?#]/)[0];
    if (!target || target === "/" || target.startsWith("//")) continue;
    if (target.startsWith("/api/")) continue;
    const targetFile = path.extname(target)
      ? path.join(distDir, target.replace(/^\//, ""))
      : routeFile(target.replace(/\/$/, ""));
    if (!(await exists(targetFile))) brokenLinks.push(`${route} -> ${target}`);
  }

  for (const match of html.matchAll(/(?:src|href)=["'](\/[^"']+\.(?:avif|gif|jpe?g|png|svg|webp))(?:[?#][^"']*)?["']/gi)) {
    const target = match[1];
    if (!(await exists(path.join(distDir, target.replace(/^\//, ""))))) missingImages.push(`${route} -> ${target}`);
  }
}

assert(schemaBlocks >= routes.length, `Expected schema coverage across routes, found ${schemaBlocks} blocks.`);
const orphans = routes.filter((route) => route !== "/" && !linkedRoutes.has(route));
assert(orphans.length === 0, `Sitemap routes with no internal link from any prerendered page:\n${orphans.join("\n")}`);

// The prerendered /blog is replaced by React on load, and the rendered library
// shows only a few cards at a time. Its "All guides by topic" list is rendered
// by the same component in both (BlogAllGuides.jsx, which Blog.jsx always
// renders), so every guide must be linked from that list, not just from
// somewhere in the prerendered HTML.
const blogIndexHtml = await readFile(routeFile("/blog"), "utf8");
const allGuidesMarkup = blogIndexHtml.match(/<section class="blog-all-guides"[\s\S]*?<\/section>/)?.[0] || "";
assert(allGuidesMarkup, "/blog is missing the All guides by topic list.");
const allGuidesLinked = new Set([...allGuidesMarkup.matchAll(/href="\/blog\/([^"?#]+)"/g)].map((match) => match[1]));
const notInAllGuides = publishedBlogPosts.map((post) => post.slug).filter((slug) => !allGuidesLinked.has(slug));
assert(notInAllGuides.length === 0, `Guides missing from the /blog All guides by topic list (React-rendered /blog would not link them):\n${notInAllGuides.join("\n")}`);

// Every other built HTML page must be noindex: nothing indexable may exist
// outside the sitemaps, and private shells must never be indexable.
const sitemapRouteSet = new Set(routes);
async function htmlFiles(dir) {
  const found = [];
  for (const item of await readdir(dir, { withFileTypes: true })) {
    const itemPath = path.join(dir, item.name);
    if (item.isDirectory()) found.push(...await htmlFiles(itemPath));
    else if (item.name.endsWith(".html")) found.push(itemPath);
  }
  return found;
}
for (const filePath of await htmlFiles(distDir)) {
  const relative = path.relative(distDir, filePath);
  // Search-engine and platform ownership files are plain verification tokens,
  // not pages (Google, Yandex, Pinterest and similar naming patterns).
  if (/^(?:google[0-9a-f]+|yandex_[0-9a-f]+|pinterest-[0-9a-f]+)\.html$/.test(relative)) continue;
  const route = relative === "index.html" ? "/" : `/${relative.replace(/\.html$/, "")}`;
  if (sitemapRouteSet.has(route)) continue;
  const html = await readFile(filePath, "utf8");
  assert(metaContent(html, "robots").toLowerCase().includes("noindex"), `${route} is built as an indexable page but is not in any sitemap. Add it to a catalogue or mark it noindex.`);
}
for (const privateRoute of ["/login", "/portal-shell"]) {
  assert(metaContent(await readFile(routeFile(privateRoute), "utf8"), "robots").includes("noindex"), `${privateRoute} must be noindex.`);
}
assert(brokenLinks.length === 0, `Broken internal links:\n${brokenLinks.join("\n")}`);
assert(missingImages.length === 0, `Missing local images:\n${missingImages.join("\n")}`);

const serviceIntents = new Set();
for (const service of servicePages) {
  assert(service.primaryIntent, `Missing primary search intent for ${service.slug}.`);
  assert(service.headline, `Missing service H1 for ${service.slug}.`);
  assert(!serviceIntents.has(service.primaryIntent), `Duplicate service intent: ${service.primaryIntent}`);
  serviceIntents.add(service.primaryIntent);
  assert(routes.includes(servicePath(service.slug)), `Service route missing from sitemaps: ${service.slug}`);
}

assert(serviceIntents.size === servicePages.length, `Expected ${servicePages.length} unique service intents, found ${serviceIntents.size}.`);

// Service and location copy may only quote prices that are already published
// in src/data/plans.js (plans, the pricing builder, and its add-ons) or, for
// Google Ads, social media and the bundles, in src/data/marketingPricing.js.
const publishedAmounts = new Set([
  ...pricingPlans.map((plan) => plan.price),
  ...planBuilderServices.map((item) => item.basePrice ?? item.hourlyRate),
  ...planAddons.map((addon) => addon.price),
  ...marketingPublishedAmounts(),
]);
for (const page of [...servicePages, ...locationPages]) {
  const copy = JSON.stringify(page);
  for (const match of copy.matchAll(/\$\s?(\d[\d,]*(?:\.\d+)?)/g)) {
    const amount = Number(match[1].replaceAll(",", ""));
    assert(publishedAmounts.has(amount), `Unpublished price $${match[1]} in ${page.slug}. Prices must come from src/data/plans.js or src/data/marketingPricing.js.`);
  }
  // A service priced on request never shows a figure.
  if (page.pricing?.onRequest) assert(!/\$\s?\d/.test(copy), `${page.slug} is priced on request but its copy shows a price.`);
}

// Published marketing prices reach the crawlable HTML, each with its ad-spend note.
for (const service of servicePages.filter((item) => item.pricing?.published && !item.packages?.length)) {
  const html = await readFile(routeFile(servicePath(service.slug)), "utf8");
  for (const card of marketingPriceCards(service.slug)) {
    assert(html.includes(card.price) && html.includes(card.setup), `${service.slug}: the prerendered page is missing ${card.name} (${card.price}).`);
  }
  assert(/not included in our fee/.test(html), `${service.slug}: the prerendered page must say ad spend is not included in our fee.`);
}

// /pricing: every category, every card price and every card's details reach
// the crawlable HTML (rendered from PricingCategories.jsx by seo-hardening.mjs).
{
  const html = (await readFile(routeFile("/pricing"), "utf8")).replaceAll("&amp;", "&").replaceAll("&#x27;", "'");
  for (const category of pricingCategories) {
    assert(new RegExp(`<h2[^>]*>${category.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</h2>`).test(html), `/pricing: the prerendered page is missing the ${category.title} heading.`);
  }
  for (const card of pricingCards()) {
    assert(html.includes(`>${card.price.display}</strong>`), `/pricing: the prerendered page is missing ${card.name} (${card.price.display}).`);
    for (const item of card.details.features) assert(html.includes(item), `/pricing: the prerendered details for ${card.name} are missing "${item}".`);
  }
  for (const amount of [...planAddons.map((addon) => addon.price), ...socialAddOns.map((addOn) => addOn.price)]) {
    assert(html.includes(formatCad(amount)), `/pricing: the prerendered page is missing the add-on price ${formatCad(amount)}.`);
  }
  assert((html.match(/<details class="pc-details">/g) || []).length === pricingCards().length, "/pricing: every card needs a prerendered details accordion.");
}

for (const service of servicePages) {
  const html = await readFile(routeFile(servicePath(service.slug)), "utf8");
  // Counts the page content only, not the static site-pages list after </main>.
  const words = (html.match(/<div data-static-seo-fallback[\s\S]*?<\/main>/)?.[0] || "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  assert(words >= 700, `Service page ${service.slug} has only ${words} crawlable words; expected at least 700.`);
  assert(service.faq.length >= 6, `Service page ${service.slug} needs at least 6 FAQs.`);
}

assert(!elementContent(await readFile(routeFile("/"), "utf8"), "title").startsWith("MSPixelPulse"), "Homepage title must lead with non-branded intent.");

const robots = await readFile(path.join(distDir, "robots.txt"), "utf8");
assert(robots.includes(`Sitemap: ${site.url}/sitemap.xml`), "robots.txt does not point to the canonical sitemap.");
assert(robots.includes("Disallow: /admin"), "robots.txt does not protect admin routes.");
assert(robots.includes("OAI-SearchBot"), "robots.txt is missing the OAI-SearchBot policy.");
assert(robots.includes("PerplexityBot"), "robots.txt is missing the PerplexityBot policy.");

const llms = await readFile(path.join(distDir, "llms.txt"), "utf8");
for (const route of requiredRoutes) assert(llms.includes(`${site.url}${route}`), `llms.txt is missing ${route}.`);

const vercel = JSON.parse(await readFile(path.join(rootDir, "vercel.json"), "utf8"));
assert(vercel.cleanUrls === true, "Vercel cleanUrls must remain enabled.");
assert(vercel.trailingSlash === false, "Vercel trailingSlash must enforce non-trailing canonical paths.");
for (const rule of vercel.redirects.filter((item) => !item.has)) {
  assert(!routes.includes(rule.source), `Redirected path ${rule.source} must not be in a sitemap.`);
}

console.log(`SEO validation passed: ${routes.length} unique canonical routes in ${sitemapFiles.length} sitemaps (${sitemapImages.length} image entries), 0 orphans, ${serviceIntents.size} unique service intents, ${schemaBlocks} JSON-LD blocks, one H1 per route, 0 duplicate titles/descriptions/H1s, 0 broken internal links, 0 missing local images.`);
