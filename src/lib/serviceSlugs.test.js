// Home loads with the first page, so it reads service slugs from the small
// serviceSlugs.js list instead of the full catalogue. These checks keep that
// list identical to servicePages.js.
import test from "node:test";
import assert from "node:assert/strict";
import { servicePages, servicePath } from "../data/servicePages.js";
import { growthPackagesIntro, growthServices } from "../data/growthServices.js";
import { hasService, serviceCount, serviceSlugs, serviceUrl } from "../data/serviceSlugs.js";

test("serviceSlugs matches the service catalogue in order", () => {
  assert.deepEqual(serviceSlugs, servicePages.map((service) => service.slug));
  assert.equal(serviceCount, servicePages.length);
});

test("serviceSlugs builds the same paths as the catalogue", () => {
  for (const slug of serviceSlugs) {
    assert.equal(hasService(slug), true);
    assert.equal(serviceUrl(slug), servicePath(slug));
  }
  assert.equal(hasService("not-a-service"), false);
});

test("every homepage growth link points at a real service", () => {
  for (const item of [...growthServices, growthPackagesIntro]) {
    assert.match(item.to, /^\/services\//);
    assert.equal(hasService(item.to.replace("/services/", "")), true, item.to);
  }
});
