import { test } from "node:test";
import assert from "node:assert/strict";
import { publishedBlogPosts, readingTimeFor } from "../data/blogPosts.js";
import { servicePages, servicePathForLabel } from "../data/servicePages.js";
import { postWordCount } from "../components/blog/richText.js";

// The Contact page preselects a service only when ?service= matches one of its
// options exactly; servicePages names are among those options.
const contactServiceNames = new Set(servicePages.map((page) => page.name));

test("every article contact CTA preselects a service the Contact page lists", () => {
  const contactLinks = publishedBlogPosts
    .map((post) => ({ slug: post.slug, to: post.finalCta?.to }))
    .filter((entry) => typeof entry.to === "string" && entry.to.startsWith("/contact?"));
  assert.ok(contactLinks.length > 0, "expected at least one article with a contact CTA");
  for (const { slug, to } of contactLinks) {
    const service = new URLSearchParams(to.split("?")[1]).get("service");
    if (service === null) continue;
    assert.ok(contactServiceNames.has(service), `${slug}: "${service}" is not a Contact page service option`);
  }
});

test("article free-demo links carry the blog reference", () => {
  for (const post of publishedBlogPosts) {
    const to = post.finalCta?.to;
    if (typeof to !== "string" || !to.startsWith("/free-website-demo")) continue;
    assert.equal(new URLSearchParams(to.split("?")[1]).get("ref"), `blog:${post.slug}`, post.slug);
  }
});

// Every internal link written inside an article, its section link buttons,
// its curated related guides and its related service must point at a page
// that exists, so audits do not have to re-check them by hand.
const blogSlugs = new Set(publishedBlogPosts.map((post) => post.slug));
const serviceSlugs = new Set(servicePages.map((page) => page.slug));

function collectStrings(value, out = []) {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((item) => collectStrings(item, out));
  else if (value && typeof value === "object") Object.values(value).forEach((item) => collectStrings(item, out));
  return out;
}

function internalLinksOf(post) {
  const text = collectStrings([post.sections, post.faq, post.shortAnswer]).join("\n");
  const inline = [...text.matchAll(/\]\((\/[^)\s]+)\)/g)].map((match) => match[1]);
  const buttons = post.sections.flatMap((section) => (section.links || []).map((link) => link.to));
  return [...inline, ...buttons];
}

test("article links to guides and services point at pages that exist", () => {
  for (const post of publishedBlogPosts) {
    for (const href of internalLinksOf(post)) {
      const route = href.split(/[?#]/)[0];
      if (route.startsWith("/blog/")) assert.ok(blogSlugs.has(route.slice(6)), `${post.slug}: ${href}`);
      if (route.startsWith("/services/")) assert.ok(serviceSlugs.has(route.slice(10)), `${post.slug}: ${href}`);
      if (route === "/free-website-demo") {
        assert.equal(new URLSearchParams(href.split("?")[1]).get("ref"), `blog:${post.slug}`, `${post.slug}: ${href}`);
      }
    }
    for (const slug of post.related || []) {
      assert.ok(blogSlugs.has(slug) && slug !== post.slug, `${post.slug}: related "${slug}"`);
    }
    if (post.relatedService?.to) {
      assert.ok(serviceSlugs.has(post.relatedService.to.replace("/services/", "")), `${post.slug}: ${post.relatedService.to}`);
    }
  }
});

test("every short guide has curated related reading and in-article guide links", () => {
  for (const post of publishedBlogPosts.filter((item) => !item.shortAnswer)) {
    assert.ok((post.related || []).length >= 2, `${post.slug} has no curated related guides`);
    assert.ok(internalLinksOf(post).some((href) => href.startsWith("/blog/")), `${post.slug} links to no other guide`);
  }
});

test("article sources are unique per article and use https", () => {
  for (const post of publishedBlogPosts) {
    const urls = (post.resources || []).map((resource) => resource.url);
    assert.equal(new Set(urls).size, urls.length, `${post.slug} lists a source twice`);
    for (const url of urls) assert.match(url, /^https:\/\//, `${post.slug}: ${url}`);
  }
});

test("reading time reflects the article's length, not a hand-typed estimate", () => {
  for (const post of publishedBlogPosts) {
    const minutes = Math.max(1, Math.round(postWordCount(post) / 220));
    assert.equal(post.readingTime, `${minutes} min read`, post.slug);
  }
});

// Independent of the catalogue: fixed fixtures whose word counts are known.
test("reading time is about 220 words a minute, with a one-minute floor", () => {
  const words = (count) => Array.from({ length: count }, () => "word").join(" ");
  const fixture = (count) => ({ sections: [{ heading: "", body: words(count) }] });
  assert.equal(readingTimeFor(fixture(100)), "1 min read");
  assert.equal(readingTimeFor(fixture(660)), "3 min read");
  assert.equal(readingTimeFor(fixture(1540)), "7 min read");
});

test("tag-based service mapping matches whole words, so Customer is not custom", () => {
  assert.notEqual(servicePathForLabel("Customer trust"), "/services/web-development");
  assert.notEqual(servicePathForLabel("Google reviews Customer trust Canada"), "/services/web-development");
  assert.equal(servicePathForLabel("Custom software"), "/services/web-development");
  assert.equal(servicePathForLabel("custom"), "/services/web-development");
});

test("an article never calls a demo or concept project a case study", async () => {
  const { relatedProjectFor, relatedProjectLink, relatedServiceFor } = await import("../components/blog/relatedContent.js");
  const { projectCategory } = await import("./portfolioStats.js");
  for (const post of publishedBlogPosts) {
    const project = relatedProjectFor(post, relatedServiceFor(post).path);
    if (!project) continue;
    const link = relatedProjectLink(project);
    // Voice control matches the visible words, so the accessible name starts with them.
    assert.ok(link.aria.toLowerCase().startsWith(link.button.toLowerCase()), `${post.slug}: ${link.aria}`);
    if (["demo", "concept"].includes(projectCategory(project))) {
      assert.match(link.anchor, /demo$/, `${post.slug}: ${link.anchor}`);
      assert.doesNotMatch(`${link.anchor} ${link.button} ${link.aria}`, /case study/i, post.slug);
    } else {
      assert.match(link.anchor, /case study$/, `${post.slug}: ${link.anchor}`);
    }
  }
});

// Inbound links that actually render: the three "keep reading" guides React
// shows (relatedPostsFor, limit 3), the curated links withCuratedLinks adds to
// the last section, and links written in the article. Related slugs past the
// third are never rendered, so they do not count.
test("every published guide has at least two rendered links from other guides", async () => {
  const { relatedPostsFor } = await import("../components/blog/relatedContent.js");
  const inbound = new Map(publishedBlogPosts.map((post) => [post.slug, new Set()]));
  for (const post of publishedBlogPosts) {
    const targets = new Set(relatedPostsFor(post, publishedBlogPosts, 3).map((item) => item.slug));
    for (const href of internalLinksOf(post)) {
      if (href.startsWith("/blog/")) targets.add(href.slice(6).split(/[?#]/)[0]);
    }
    for (const slug of targets) if (slug !== post.slug && inbound.has(slug)) inbound.get(slug).add(post.slug);
  }
  const weak = [...inbound].filter(([, sources]) => sources.size < 2).map(([slug, sources]) => `${slug} (${[...sources].join(", ") || "none"})`);
  assert.deepEqual(weak, [], `guides with fewer than two rendered inbound links:\n${weak.join("\n")}`);
});

// relatedProjectFor falls back to the first published project whose services
// map to the article's service, so a new service label on an earlier project
// can silently swap the case study. Pin the ones that matter.
test("school articles show Nexus Education and WordPress articles show Aimze", async () => {
  const { relatedProjectFor, relatedServiceFor } = await import("../components/blog/relatedContent.js");
  const expected = { "/services/school-websites": "nexus-education-private-school", "/services/wordpress-development": "aimze-salon" };
  let checked = 0;
  for (const post of publishedBlogPosts) {
    const path = relatedServiceFor(post).path;
    if (!expected[path]) continue;
    checked += 1;
    assert.equal(relatedProjectFor(post, path)?.slug, expected[path], `${post.slug} (${path})`);
  }
  assert.ok(checked >= 3, `only ${checked} school or WordPress articles checked`);
});
