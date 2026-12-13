import test from "node:test";
import assert from "node:assert/strict";
import { Buffer } from "node:buffer";
import { closeSync, existsSync, openSync, readFileSync, readSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { publishedProjects } from "../data/projects.js";
import { projectSeo } from "../data/seoPages.js";
import { adminPortalVideo } from "../data/media.js";
import {
  projectFeatureVideos,
  projectFeatureVideosFor,
  projectPageVideosFor,
  projectShowcaseVideos,
  projectVideosFor,
} from "../data/showcaseVideos.js";
import { projectCategory } from "./portfolioStats.js";
import { posterVariants } from "./videoPoster.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const publicFile = (src) => path.join(root, "public", src.replace(/^\//, ""));
const MAX_MP4_BYTES = 4.5 * 1000 * 1000;
const appleNames = /\b(?:apple|mac\s?book|iphone|ipad|imac|safari|dynamic island)\b/i;
const allVideos = Object.values(projectShowcaseVideos).flat();

// Top-level MP4 boxes, in file order (faststart = moov before mdat).
function topLevelBoxes(file) {
  const fd = openSync(file, "r");
  const boxes = [];
  try {
    const size = statSync(file).size;
    const header = Buffer.alloc(16);
    let offset = 0;
    while (offset + 8 <= size) {
      readSync(fd, header, 0, 16, offset);
      let length = header.readUInt32BE(0);
      boxes.push(header.toString("latin1", 4, 8));
      if (length === 1) length = Number(header.readBigUInt64BE(8));
      if (length < 8) break;
      offset += length;
    }
  } finally {
    closeSync(fd);
  }
  return boxes;
}

test("every walkthrough belongs to a published project and carries that project's honesty label", () => {
  for (const [slug, videos] of Object.entries(projectShowcaseVideos)) {
    const project = publishedProjects.find((item) => item.slug === slug);
    assert.ok(project, `${slug}: not a published project`);
    const expected = projectCategory(project) === "client" ? "Live website" : "Demo website";
    for (const video of videos) assert.equal(video.label, expected, `${video.id}: label`);
  }
  assert.equal(allVideos.length, 7);
  assert.equal(new Set(allVideos.map((video) => video.id)).size, allVideos.length, "video ids must be unique");
  assert.deepEqual(
    projectVideosFor({ slug: "savora-kitchen-table" }).map((video) => video.media),
    ["savora-restaurant", "savora-operations-demo"],
  );
});

test("only the web MP4, poster and captions ship, and each MP4 is small and faststart", () => {
  for (const video of allVideos) {
    assert.deepEqual(video.sources.map((source) => source.type), ["video/mp4"], `${video.id}: MP4 only`);
    const mp4 = publicFile(video.sources[0].src);
    assert.ok(existsSync(mp4), `${video.id}: missing ${video.sources[0].src}`);
    assert.ok(statSync(mp4).size <= MAX_MP4_BYTES, `${video.id}: MP4 is over 4.5 MB`);
    const boxes = topLevelBoxes(mp4);
    assert.ok(boxes.indexOf("moov") > -1 && boxes.indexOf("moov") < boxes.indexOf("mdat"), `${video.id}: MP4 is not faststart`);
    assert.match(video.poster, /\.webp$/);
    assert.ok(existsSync(publicFile(video.poster)), `${video.id}: missing poster`);
    for (const captions of [video.captions, video.captionsDisplay].filter(Boolean)) {
      assert.ok(readFileSync(publicFile(captions), "utf8").startsWith("WEBVTT"), `${video.id}: ${captions} is not WebVTT`);
    }
  }
  const referenced = new Set(
    allVideos.flatMap((video) => [
      video.sources[0].src,
      video.poster,
      // The poster's smaller responsive copies (src/lib/videoPoster.js).
      ...posterVariants(video.poster).map((variant) => variant.src),
      video.captions,
      video.captionsDisplay,
    ].filter(Boolean)),
  );
  const dir = path.join(root, "public/media/showcase");
  for (const media of readdirSync(dir)) {
    for (const name of readdirSync(path.join(dir, media))) {
      assert.ok(referenced.has(`/media/showcase/${media}/${name}`), `unreferenced showcase file ${media}/${name}`);
    }
  }
});

test("a display caption copy keeps the original words and only splits cues", () => {
  const words = (file) =>
    readFileSync(publicFile(file), "utf8")
      .split(/\r?\n\r?\n/)
      .filter((block) => block.includes("-->"))
      .map((block) => block.split(/\r?\n/).slice(2).join(" "))
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
  for (const video of allVideos.filter((item) => item.captionsDisplay)) {
    assert.equal(words(video.captionsDisplay), words(video.captions), `${video.id}: display captions changed the words`);
  }
});

test("copy is honest about the synthetic narration and never names Apple products", () => {
  for (const video of allVideos) {
    assert.match(video.note, /Narration is synthetic \(text-to-speech\)\./, `${video.id}: narration note`);
    const text = [video.title, video.label, video.description, video.posterAlt, video.note, ...video.transcript].join(" ");
    assert.doesNotMatch(text, appleNames, `${video.id}: Apple product name`);
    assert.doesNotMatch(text, /\b(?:human|voice actor|real voice)\b/i, `${video.id}: narration must not read as human`);
    assert.doesNotMatch(readFileSync(publicFile(video.captions), "utf8"), appleNames, `${video.id}: captions`);
  }
});

test("each project page describes its walkthroughs with complete VideoObject JSON-LD", () => {
  for (const [slug, videos] of Object.entries(projectShowcaseVideos)) {
    const project = publishedProjects.find((item) => item.slug === slug);
    const seo = projectSeo(project, projectVideosFor(project));
    const objects = seo.jsonLd.filter((block) => block["@type"] === "VideoObject");
    assert.equal(objects.length, videos.length, `${slug}: one VideoObject per video`);
    for (const [index, object] of objects.entries()) {
      const video = videos[index];
      for (const field of ["name", "description", "thumbnailUrl", "uploadDate", "duration", "contentUrl"]) {
        assert.ok(object[field], `${slug}: VideoObject.${field}`);
      }
      assert.equal(object["@context"], "https://schema.org");
      assert.match(object.contentUrl, /^https:\/\/mspixelpulse\.com\/media\/showcase\/.+\.mp4$/);
      assert.match(object.thumbnailUrl[0], /^https:\/\/mspixelpulse\.com\/media\/showcase\/.+\.webp$/);
      assert.match(object.uploadDate, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/);
      const [minutes, seconds] = video.duration.split(":").map(Number);
      assert.equal(object.duration, `PT${minutes ? `${minutes}M` : ""}${seconds}S`, `${slug}: ISO duration matches ${video.duration}`);
    }
    assert.ok(seo.lastModified >= "2026-12-13", `${slug}: lastmod reflects the added video`);
  }
  const withoutVideo = publishedProjects.find((item) => !projectShowcaseVideos[item.slug] && !item.video);
  assert.equal(projectSeo(withoutVideo, projectVideosFor(withoutVideo)).jsonLd.some((block) => block["@type"] === "VideoObject"), false);
});

// The website admin portal promo (media.js), shown on the Unity & Hope page
// as a feature video and on /services/website-maintenance.
test("the admin portal video ships web files only, small and faststart, with 2-line captions", () => {
  const video = adminPortalVideo;
  assert.deepEqual(video.sources.map((source) => source.type), ["video/mp4"]);
  const mp4 = publicFile(video.sources[0].src);
  assert.ok(existsSync(mp4), "missing MP4");
  assert.ok(statSync(mp4).size <= 6 * 1000 * 1000, "MP4 is over 6 MB");
  const boxes = topLevelBoxes(mp4);
  assert.ok(boxes.indexOf("moov") > -1 && boxes.indexOf("moov") < boxes.indexOf("mdat"), "MP4 is not faststart");
  assert.match(video.poster, /\.webp$/);
  assert.ok(statSync(publicFile(video.poster)).size < 100 * 1024, "poster is 100 KB or more");
  const vtt = readFileSync(publicFile(video.captions), "utf8");
  assert.ok(vtt.startsWith("WEBVTT"));
  for (const block of vtt.split(/\r?\n\r?\n/).filter((item) => item.includes("-->"))) {
    const lines = block.split(/\r?\n/).slice(2).filter(Boolean);
    assert.ok(lines.length >= 1 && lines.length <= 2, `cue has ${lines.length} lines: ${block}`);
  }
});

test("the admin portal video copy is honest and claims only features the portal has", () => {
  const video = adminPortalVideo;
  assert.match(video.note, /Narration is synthetic \(text-to-speech\)\./);
  assert.match(video.note, /stock actors, not MSPixelPulse clients/);
  assert.match(video.note, /optional custom work, scoped in writing/);
  const text = [video.title, video.label, video.description, video.posterAlt, video.note, ...video.transcript].join(" ");
  assert.doesNotMatch(text, appleNames);
  assert.doesNotMatch(text, /\b(?:human|voice actor|real voice)\b/i);
  assert.doesNotMatch(text, /\b(?:appointment|scheduling|analytics|payment)s?\b/i, "features the Unity & Hope portal does not have");
  assert.doesNotMatch(readFileSync(publicFile(video.captions), "utf8"), appleNames);
});

test("the Unity & Hope page describes the admin portal video with VideoObject JSON-LD", () => {
  assert.deepEqual(Object.keys(projectFeatureVideos), ["unity-and-hope-home-care"]);
  const project = publishedProjects.find((item) => item.slug === "unity-and-hope-home-care");
  assert.deepEqual(projectFeatureVideosFor(project).map((video) => video.id), ["website-admin-portal"]);
  const videos = projectPageVideosFor(project);
  assert.equal(videos.length, projectVideosFor(project).length + 1);
  const objects = projectSeo(project, videos).jsonLd.filter((block) => block["@type"] === "VideoObject");
  const object = objects.find((block) => block["@id"].endsWith("#website-admin-portal"));
  assert.ok(object, "VideoObject for the admin portal video");
  assert.match(object.contentUrl, /^https:\/\/mspixelpulse\.com\/media\/video\/mspixelpulse-website-admin-portal-1280x720\.mp4$/);
  const [minutes, seconds] = adminPortalVideo.duration.split(":").map(Number);
  assert.equal(object.duration, `PT${minutes}M${seconds}S`);
  const other = publishedProjects.find((item) => item.slug !== project.slug);
  assert.deepEqual(projectFeatureVideosFor(other), []);
});
