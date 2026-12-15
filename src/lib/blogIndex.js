import { blogPillarOrder, resolveTopicGroups } from "../data/blogTopicGroups.js";

// The fields of a blog post that listings need: the /blog page, its topic
// groups and cards, and the "keep reading" links on an article. The browser
// gets these for every post (virtual:blog-index, scripts/vite-blog-data.mjs);
// an article's full content is a separate chunk loaded only on its own page.
// src/lib/blogIndex.test.js fails if a listing component reads a field that
// is not here.
export const BLOG_INDEX_FIELDS = [
  "slug",
  "title",
  "excerpt",
  "pillar",
  "category",
  "tags",
  "popularRank",
  "publishedAt",
  "readingTime",
  "cover",
  "coverPreview",
  "coverAlt",
  "coverCredit",
];

export function blogIndexEntry(post) {
  const entry = {};
  for (const field of BLOG_INDEX_FIELDS) if (post[field] !== undefined) entry[field] = post[field];
  return entry;
}

const pillarRank = (pillar) => {
  const index = blogPillarOrder.indexOf(pillar);
  return index === -1 ? blogPillarOrder.length : index;
};

// What the top of /blog shows. Shared by Blog.jsx (from the index) and the
// prerendered /blog page (from the full posts), so both pick the same posts.
export function blogListing(posts) {
  const pillars = [
    "All",
    ...new Set(
      posts
        .map((post) => post.pillar)
        .filter(Boolean)
        .sort((a, b) => pillarRank(a) - pillarRank(b) || a.localeCompare(b)),
    ),
  ];
  const popularPosts = posts.filter((post) => post.popularRank).sort((a, b) => a.popularRank - b.popularRank);
  const topicGroups = resolveTopicGroups(posts);
  const heroPost = topicGroups[0]?.featuredPost || popularPosts[0];
  return { pillars, popularPosts, topicGroups, heroPost };
}

// Every guide, grouped by pillar, for the always-rendered "All guides by
// topic" list on /blog. The library above it shows a few cards at a time and
// filters with buttons, so without this list most guides would have no plain
// link from /blog once React replaces the prerendered page. Blog.jsx (from the
// index) and the prerendered /blog page (scripts/seo-hardening.mjs) both render
// this through BlogAllGuides.jsx, so the raw and rendered link sets match.
// Uses only BLOG_INDEX_FIELDS.
export function allGuidesByTopic(posts) {
  const groups = new Map();
  for (const post of posts) {
    const pillar = post.pillar || "Guides";
    if (!groups.has(pillar)) groups.set(pillar, []);
    groups.get(pillar).push(post);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => pillarRank(a) - pillarRank(b) || a.localeCompare(b))
    .map(([pillar, items]) => ({
      pillar,
      posts: items
        .slice()
        .sort((a, b) => String(b.publishedAt || "").localeCompare(String(a.publishedAt || "")) || a.title.localeCompare(b.title))
        .map(({ slug, title }) => ({ slug, title })),
    }));
}
