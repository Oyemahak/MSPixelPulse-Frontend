import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { POSTER_VARIANT_WIDTHS, posterSrcSet, posterVariants } from "./videoPoster.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const publicFile = (src) => path.join(root, "public", src.replace(/^\//, ""));

// Width and height from a WebP header (lossy VP8, lossless VP8L or extended VP8X).
function webpSize(file) {
  const b = readFileSync(file);
  assert.equal(b.toString("latin1", 0, 4), "RIFF", `${file}: not RIFF`);
  assert.equal(b.toString("latin1", 8, 12), "WEBP", `${file}: not WebP`);
  const chunk = b.toString("latin1", 12, 16);
  if (chunk === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (chunk === "VP8L") {
    const bits = b.readUInt32LE(21);
    return [1 + (bits & 0x3fff), 1 + ((bits >> 14) & 0x3fff)];
  }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}

function postersUnder(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return postersUnder(full);
    return /-poster-1280x720\.webp$/.test(entry.name) ? [full] : [];
  });
}

test("posterSrcSet lists the smaller copies and the 1280px original", () => {
  const poster = "/media/video/example-poster-1280x720.webp";
  assert.deepEqual(
    posterVariants(poster).map((variant) => variant.src),
    [
      "/media/video/example-poster-480x270.webp",
      "/media/video/example-poster-720x405.webp",
      "/media/video/example-poster-960x540.webp",
    ],
  );
  assert.equal(
    posterSrcSet(poster),
    "/media/video/example-poster-480x270.webp 480w, /media/video/example-poster-720x405.webp 720w, /media/video/example-poster-960x540.webp 960w, /media/video/example-poster-1280x720.webp 1280w",
  );
  assert.equal(posterSrcSet("/media/video/other.webp"), undefined);
  assert.equal(posterSrcSet(undefined), undefined);
});

test("every 1280x720 web poster has smaller WebP copies of the right size", () => {
  const posters = postersUnder(path.join(root, "public/media"));
  assert.ok(posters.length >= 10, "expected the promo and showcase posters");
  for (const file of posters) {
    const src = `/${path.relative(path.join(root, "public"), file).split(path.sep).join("/")}`;
    assert.deepEqual(webpSize(file), [1280, 720], `${src}: not 1280x720`);
    let previous = 0;
    for (const variant of posterVariants(src)) {
      const variantFile = publicFile(variant.src);
      assert.ok(existsSync(variantFile), `missing ${variant.src}`);
      assert.deepEqual(webpSize(variantFile), [variant.width, Math.round((variant.width * 9) / 16)], `${variant.src}: wrong size`);
      const bytes = statSync(variantFile).size;
      assert.ok(bytes > previous, `${variant.src}: should be larger than the next smaller copy`);
      assert.ok(bytes < statSync(file).size, `${variant.src}: should be smaller than the 1280px poster`);
      previous = bytes;
    }
  }
  assert.deepEqual(POSTER_VARIANT_WIDTHS, [480, 720, 960]);
});
