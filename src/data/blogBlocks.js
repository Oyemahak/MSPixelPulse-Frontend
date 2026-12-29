// Small builders for the rich article blocks rendered by
// src/components/blog/ArticleBlocks.jsx and the static SEO snapshot.
// A plain string inside `blocks` is a paragraph.

export const h3 = (text) => ({ type: "h3", text });
export const ul = (items) => ({ type: "ul", items });
export const ol = (items) => ({ type: "ol", items });
export const checklist = (items, title) => ({ type: "checklist", items, title });
export const steps = (items) => ({ type: "steps", items });
export const table = ({ caption, columns, rows, note }) => ({ type: "table", caption, columns, rows, note });
export const figure = ({ src, alt, width, height, caption }) => ({ type: "figure", src, alt, width, height, caption });
// Horizontal bars on a fixed 0-100% scale. `detail` carries the counts, so the
// chart reads as a plain list without colour or graphics.
export const bars = ({ caption, items, note }) => ({ type: "bars", caption, items, note });
export const callout = (title, text, tone = "info") => ({ type: "callout", title, text, tone });
export const links = (items) => ({ type: "links", items });

export const editorialAuthor = "Mahak Patel";

// Every in-article free-demo CTA goes to the free demo landing page and tells
// it which guide the visitor came from.
export const blogDemoPath = (slug) => `/free-website-demo?ref=blog:${slug}`;
