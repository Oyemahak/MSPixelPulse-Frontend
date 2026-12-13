import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { publishedProjects } from "../data/projects.js";
import { mockupImageProps, mockupSrcSet } from "./projectImage.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const mockups = path.join(root, "public/projects/mockups");

test("mockupSrcSet pairs a mockup with its 640px copy and ignores other images", () => {
  assert.equal(
    mockupSrcSet("/projects/mockups/aurel-frame.webp"),
    "/projects/mockups/aurel-frame-640.webp 640w, /projects/mockups/aurel-frame.webp 1200w",
  );
  assert.equal(mockupSrcSet("/projects/mockups/aurel-frame-640.webp"), undefined);
  assert.equal(mockupSrcSet("/projects/screens/aurel-frame/home-desktop-720.webp"), undefined);
  assert.equal(mockupSrcSet(undefined), undefined);
  assert.deepEqual(mockupImageProps("/blog/covers/x.webp", "100vw"), {});
});

test("every project mockup has a smaller 640px copy", () => {
  const files = readdirSync(mockups).filter((name) => name.endsWith(".webp") && !name.endsWith("-640.webp"));
  assert.ok(files.length > 10);
  for (const name of files) {
    const copy = path.join(mockups, name.replace(/\.webp$/, "-640.webp"));
    assert.ok(existsSync(copy), `missing ${name.replace(/\.webp$/, "-640.webp")}`);
    assert.ok(statSync(copy).size < statSync(path.join(mockups, name)).size, `${name}: copy is not smaller`);
  }
  for (const project of publishedProjects.filter((item) => mockupSrcSet(item.thumb))) {
    assert.ok(existsSync(path.join(root, "public", project.thumb)), `${project.slug}: missing ${project.thumb}`);
  }
});
