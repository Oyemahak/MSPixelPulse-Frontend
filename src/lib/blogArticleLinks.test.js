import { test } from "node:test";
import assert from "node:assert/strict";
import { publishedBlogPosts } from "../data/blogPosts.js";
import { servicePages } from "../data/servicePages.js";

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
