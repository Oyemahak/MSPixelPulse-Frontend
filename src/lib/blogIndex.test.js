import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { publishedBlogPosts } from "../data/blogPosts.js";
import { relatedPostsFor } from "../components/blog/relatedContent.js";
import { resolveTopicGroups } from "../data/blogTopicGroups.js";
import { BLOG_INDEX_FIELDS, blogIndexEntry } from "./blogIndex.js";

const read = (file) => readFileSync(new URL(file, import.meta.url), "utf8");
const index = publishedBlogPosts.map(blogIndexEntry);

test("listing components only read fields the blog index carries", () => {
  // Every post the listing renders comes from the index, under these names.
  const listingSources = ["../pages/Blog.jsx", "../components/blog/BlogHero.jsx", "../components/blog/BlogCard.jsx", "../components/blog/BlogTopicGroups.jsx", "../data/blogTopicGroups.js"];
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
