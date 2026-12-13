// Sitemap correctness: valid XML, stable bytes, content-based lastmod and
// image entries that point at real, local, public files.
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { publishedBlogPosts } from "../data/blogPosts.js";
import { projectScreens } from "../data/caseStudies/screens.js";
import { publishedProjects } from "../data/projects.js";
import {
  IMAGE_NS,
  MAX_IMAGES_PER_URL,
  MAX_SITEMAP_URLS,
  SITEMAP_NS,
  buildSitemapFiles,
  sitemapGroups,
} from "../../scripts/seo-sitemaps.mjs";

const sitemapModule = new URL("../../scripts/seo-sitemaps.mjs", import.meta.url).href;
const publicFile = (src) => fileURLToPath(new URL(`../../public/${src.replace(/^\//, "")}`, import.meta.url));
const files = buildSitemapFiles();
const children = Object.keys(files).filter((name) => name !== "sitemap.xml");

// Minimal well-formedness check for the generated XML: one declaration, only
// known elements, every element closed in order, and escaped text.
function assertWellFormed(name, xml) {
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n'), `${name}: XML declaration`);
  const body = xml.slice(xml.indexOf("?>") + 2);
  const stack = [];
  for (const [, closing, tag] of body.matchAll(/<(\/?)([A-Za-z][\w:.-]*)[^>]*>/g)) {
    if (closing) assert.equal(stack.pop(), tag, `${name}: </${tag}> closes the wrong element`);
    else stack.push(tag);
  }
  assert.deepEqual(stack, [], `${name}: unclosed elements`);
  const text = body.replace(/<[^>]+>/g, "");
  assert.doesNotMatch(text, /[<>]|&(?!(?:amp|lt|gt|quot|apos);)/, `${name}: unescaped text`);
}

const locs = (xml, tag = "loc") => [...xml.matchAll(new RegExp(`<${tag}>([^<]+)</${tag}>`, "g"))].map((match) => match[1]);
const isRealDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value) && new Date(`${value}T00:00:00Z`).toISOString().startsWith(value);

test("index and child sitemaps are well-formed with the right namespaces and limits", () => {
  assertWellFormed("sitemap.xml", files["sitemap.xml"]);
  assert.match(files["sitemap.xml"], new RegExp(`<sitemapindex xmlns="${SITEMAP_NS}">`));
  assert.deepEqual(locs(files["sitemap.xml"]), children.map((name) => `https://mspixelpulse.com/${name}`));
  for (const name of children) {
    const xml = files[name];
    assertWellFormed(name, xml);
    assert.match(xml, new RegExp(`<urlset xmlns="${SITEMAP_NS}"`), `${name}: sitemap namespace`);
    const usesImages = xml.includes("<image:image>");
    if (usesImages) assert.ok(xml.includes(`xmlns:image="${IMAGE_NS}"`), `${name}: image entries need the image namespace`);
    const urls = xml.match(/<url>/g) || [];
    assert.ok(urls.length > 0 && urls.length <= MAX_SITEMAP_URLS, `${name}: ${urls.length} URLs`);
    for (const block of xml.match(/<url>[\s\S]*?<\/url>/g)) {
      assert.equal((block.match(/<loc>/g) || []).length, 1, `${name}: one <loc> per <url>`);
      assert.ok((block.match(/<image:image>/g) || []).length <= MAX_IMAGES_PER_URL, `${name}: too many images on one URL`);
    }
    for (const url of locs(xml)) assert.match(url, /^https:\/\/mspixelpulse\.com\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/, `${name}: ${url}`);
  }
});

test("two builds of the same content produce byte-identical sitemaps, whatever the clock says", () => {
  const fakeClock = (offsetDays) =>
    `data:text/javascript,${encodeURIComponent(`
      const RealDate = Date;
      const offset = ${offsetDays} * 864e5;
      globalThis.Date = class extends RealDate {
        constructor(...args) { if (args.length) super(...args); else super(RealDate.now() + offset); }
        static now() { return RealDate.now() + offset; }
      };`)}`;
  const build = (offsetDays, tz) =>
    execFileSync(
      process.execPath,
      ["--input-type=module", "--import", fakeClock(offsetDays), "-e", `const m = await import(${JSON.stringify(sitemapModule)}); process.stdout.write(JSON.stringify(m.buildSitemapFiles()));`],
      { encoding: "utf8", env: { ...process.env, TZ: tz } },
    );
  const now = JSON.stringify(files);
  assert.equal(build(-4000, "Pacific/Kiritimati"), now, "sitemaps changed when the clock moved back");
  assert.equal(build(4000, "America/Los_Angeles"), now, "sitemaps changed when the clock moved forward");
});

test("lastmod values are real content dates, never build time", () => {
  const today = new Date().toISOString().slice(0, 10);
  for (const { file, entries } of sitemapGroups()) {
    for (const entry of entries) {
      assert.ok(entry.lastModified, `${file}: ${entry.path} needs a content lastModified date`);
      assert.ok(isRealDate(entry.lastModified), `${file}: ${entry.path} lastmod ${entry.lastModified} is not a YYYY-MM-DD date`);
      assert.ok(entry.lastModified <= today, `${file}: ${entry.path} lastmod ${entry.lastModified} is in the future`);
    }
  }
  const byPath = new Map(sitemapGroups().flatMap(({ entries }) => entries.map((entry) => [entry.path, entry.lastModified])));
  for (const post of publishedBlogPosts) assert.equal(byPath.get(`/blog/${post.slug}`), post.updatedAt, `${post.slug}: lastmod must be the article's updated date`);
  // A listing's lastmod follows what its cards show: article publish dates,
  // project record dates and service dates. A body-only article edit (updatedAt)
  // or a re-verified case study must not move the listing.
  const listedDates = {
    "/blog": publishedBlogPosts.map((post) => post.publishedAt),
    "/projects": publishedProjects.map((project) => project.lastModified),
    "/services": [...byPath].filter(([path]) => path.startsWith("/services/")).map(([, date]) => date),
  };
  for (const [listing, dates] of Object.entries(listedDates)) {
    const newest = dates.filter(Boolean).sort().at(-1);
    assert.ok(byPath.get(listing) >= newest, `${listing} lastmod must not be older than the newest card it shows`);
  }
  for (const { file, entries } of sitemapGroups()) {
    const newest = entries.map((entry) => entry.lastModified).sort().at(-1);
    assert.ok(files["sitemap.xml"].includes(`<loc>https://mspixelpulse.com/${file}</loc><lastmod>${newest}</lastmod>`), `${file}: index lastmod must be its newest URL`);
  }
});

test("image entries are local public files shown on the page", () => {
  const groups = Object.fromEntries(sitemapGroups().map((group) => [group.file, group]));
  for (const project of publishedProjects) {
    const entry = groups["sitemap-projects.xml"].entries.find((item) => item.path === `/projects/${project.slug}`);
    const screens = projectScreens[project.slug] || [];
    // ScreenshotGallery's grid renders srcSmall (falling back to src) on load;
    // the full-size file appears only in the lightbox after a click.
    const shown = screens.length ? screens.map((screen) => screen.srcSmall || screen.src) : [project.thumb];
    assert.ok(entry.sitemapImages.length > 0, `${project.slug}: expected at least one image entry`);
    for (const src of entry.sitemapImages) {
      assert.ok(shown.includes(src), `${project.slug}: ${src} is not rendered on the project page`);
      assert.ok(existsSync(publicFile(src)), `${project.slug}: ${src} is missing from public/`);
    }
  }
  for (const name of children) {
    for (const url of locs(files[name], "image:loc")) {
      assert.match(url, /^https:\/\/mspixelpulse\.com\/(?!api\/)[^?#]+\.(?:avif|gif|jpe?g|png|webp)$/, `${name}: ${url} must be a local public image`);
      assert.doesNotMatch(url, /blob\.vercel-storage|\/admin\/|\/client\/|\/private\//, `${name}: ${url} looks private`);
      assert.ok(existsSync(publicFile(new URL(url).pathname)), `${name}: ${url} is missing from public/`);
    }
  }
  for (const post of publishedBlogPosts) {
    const entry = groups["sitemap-blog.xml"].entries.find((item) => item.path === `/blog/${post.slug}`);
    for (const src of entry.sitemapImages) assert.equal(src, post.cover, `${post.slug}: blog image must be the article cover`);
  }
});
