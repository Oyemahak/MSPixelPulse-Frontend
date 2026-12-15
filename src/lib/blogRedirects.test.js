import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { publishedBlogPosts } from "../data/blogPosts.js";
import { curatedGuideLinks } from "../data/blogArticles/relatedGuides.js";

// Retired (merged) guides are 301-redirected in vercel.json. A redirect must
// never shadow a live guide, must land on a live guide in one hop, and no
// retired slug may linger in the curated links.
const vercel = JSON.parse(readFileSync(new URL("../../vercel.json", import.meta.url), "utf8"));
const blogRedirects = vercel.redirects.filter((rule) => !rule.has && rule.source.startsWith("/blog/"));
const published = new Set(publishedBlogPosts.map((post) => post.slug));
const slugOf = (path) => path.replace(/^\/blog\//, "");

test("blog redirects retire unpublished slugs into published guides, in one hop", () => {
  assert.ok(blogRedirects.length > 0);
  const sources = new Set(blogRedirects.map((rule) => rule.source));
  assert.equal(sources.size, blogRedirects.length, "a blog redirect source is listed twice");
  for (const rule of blogRedirects) {
    assert.equal(rule.statusCode, 301, `${rule.source} must be a 301`);
    assert.ok(!published.has(slugOf(rule.source)), `${rule.source} is redirected but still published`);
    assert.match(rule.destination, /^\/blog\/[a-z0-9-]+$/, `${rule.source} -> ${rule.destination}`);
    assert.ok(published.has(slugOf(rule.destination)), `${rule.source} -> ${rule.destination}, which is not a published guide`);
    assert.ok(!sources.has(rule.destination), `${rule.source} -> ${rule.destination} is a redirect chain`);
  }
});

test("no retired guide is still linked from curated related lists", () => {
  const retired = new Set(blogRedirects.map((rule) => slugOf(rule.source)));
  for (const [slug, entry] of Object.entries(curatedGuideLinks)) {
    assert.ok(!retired.has(slug), `${slug} is retired but still has curated links`);
    for (const related of entry.related) assert.ok(!retired.has(related), `${slug} links retired ${related}`);
  }
  for (const post of publishedBlogPosts) {
    for (const related of post.related || []) assert.ok(!retired.has(related), `${post.slug} links retired ${related}`);
  }
});
