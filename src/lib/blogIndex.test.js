import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { publishedBlogPosts } from "../data/blogPosts.js";
import { relatedPostsFor } from "../components/blog/relatedContent.js";
import { resolveTopicGroups } from "../data/blogTopicGroups.js";
import { BLOG_INDEX_FIELDS, allGuidesByTopic, blogIndexEntry } from "./blogIndex.js";

const read = (file) => readFileSync(new URL(file, import.meta.url), "utf8");
const index = publishedBlogPosts.map(blogIndexEntry);

test("listing components only read fields the blog index carries", () => {
  // Every post the listing renders comes from the index, under these names.
  const listingSources = ["../pages/Blog.jsx", "../components/blog/BlogHero.jsx", "../components/blog/BlogCard.jsx", "../components/blog/BlogTopicGroups.jsx", "../components/blog/BlogAllGuides.jsx", "../data/blogTopicGroups.js"];
  const names = /\b(?:post|lead|heroPost|featuredPost|related|item)\.([a-zA-Z]+)/g;
  for (const file of listingSources) {
    for (const [, field] of read(file).matchAll(names)) {
      assert.ok(BLOG_INDEX_FIELDS.includes(field), `${file} reads post.${field}, which is not in BLOG_INDEX_FIELDS`);
    }
  }
  // On an article, other posts appear only as "keep reading" links.
  const article = read("../pages/BlogPost.jsx");
  for (const [, field] of article.matchAll(/\brelated\.([a-zA-Z]+)/g)) {
    assert.ok(BLOG_INDEX_FIELDS.includes(field), `BlogPost.jsx reads related.${field}, which is not in BLOG_INDEX_FIELDS`);
  }
});

test("index entries are the listing fields of the full posts, unchanged", () => {
  assert.equal(index.length, publishedBlogPosts.length);
  publishedBlogPosts.forEach((post, i) => {
    for (const field of BLOG_INDEX_FIELDS) assert.deepEqual(index[i][field], post[field]);
    assert.equal(index[i].sections, undefined);
  });
});

test("related guides and topic groups pick the same posts from the index as from the full posts", () => {
  const slugs = (list) => list.map((post) => post.slug);
  for (const post of publishedBlogPosts) {
    assert.deepEqual(slugs(relatedPostsFor(post, index, 4)), slugs(relatedPostsFor(post, publishedBlogPosts, 4)), post.slug);
  }
  const groups = (posts) => resolveTopicGroups(posts).map((group) => [group.id, group.featuredPost?.slug, ...slugs(group.posts)]);
  assert.deepEqual(groups(index), groups(publishedBlogPosts));
});

test("the index is a small part of the full blog data", () => {
  const full = JSON.stringify(publishedBlogPosts).length;
  const listing = JSON.stringify(index).length;
  assert.ok(listing < full / 4, `index is ${listing} of ${full} characters`);
});

// /blog shows only a few library cards at a time and filters with buttons, so
// the "All guides by topic" list is what gives every guide a plain link from
// the rendered page, not only from the prerendered HTML.
test("the all-guides list on /blog links every published guide exactly once", () => {
  const listed = allGuidesByTopic(index).flatMap((group) => group.posts.map((post) => post.slug));
  assert.equal(new Set(listed).size, listed.length, "a guide is listed twice");
  assert.deepEqual([...listed].sort(), publishedBlogPosts.map((post) => post.slug).sort());
  assert.deepEqual(allGuidesByTopic(index), allGuidesByTopic(publishedBlogPosts));
});

test("Blog.jsx always renders the all-guides list from the full index", () => {
  const page = read("../pages/Blog.jsx");
  assert.match(page, /^\s*<BlogAllGuides posts=\{blogIndex\} \/>$/m, "Blog.jsx must render <BlogAllGuides posts={blogIndex} /> unconditionally");
  const component = read("../components/blog/BlogAllGuides.jsx");
  assert.match(component, /<Link to=\{`\/blog\/\$\{post\.slug\}`\}>/);
  assert.doesNotMatch(component, /\.slice\(/, "the all-guides list must not be truncated");
});
