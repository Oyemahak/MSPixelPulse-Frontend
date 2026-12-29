import test from "node:test";
import assert from "node:assert/strict";
import { inlineToHtml, inlineToPlain, parseInline } from "../components/blog/richText.js";

test("a link inside strong marks renders as a bold link, not as raw Markdown", () => {
  const text = "**[Bloom](/projects/bloom)** (demo): **cart** and [more](https://example.com).";
  assert.deepEqual(parseInline(text)[0], { type: "link", label: "Bloom", href: "/projects/bloom", strong: true });
  assert.equal(
    inlineToHtml(text),
    '<strong><a href="/projects/bloom">Bloom</a></strong> (demo): <strong>cart</strong> and <a href="https://example.com" rel="noopener noreferrer">more</a>.',
  );
  assert.equal(inlineToPlain(text), "Bloom (demo): cart and more.");
});
