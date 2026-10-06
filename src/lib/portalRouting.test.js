import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolvePath } from "react-router-dom";

function redirectTarget(role, route) {
  const source = readFileSync(new URL(`../portals/${role}/index.jsx`, import.meta.url), "utf8");
  const escapedRoute = route.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = source.match(new RegExp(`<Route path="${escapedRoute}" element=\\{<Navigate to="([^"]+)" replace`));
  assert.ok(match, `${role} redirect for ${route} exists`);
  return match[1];
}

test("unknown private paths resolve to a stable role dashboard instead of extending the current URL", () => {
  for (const role of ["admin", "client", "dev"]) {
    const target = redirectTarget(role, "*");
    for (const current of [`/${role}/unknown`, `/${role}/unknown/dashboard/dashboard`, `/${role}/nested/missing`]) {
      const resolved = resolvePath(target, current).pathname;
      assert.equal(resolved, `/${role}/dashboard`);
      assert.equal(resolvePath(target, resolved).pathname, resolved);
    }
  }
});

test("existing lead-notification URLs recover into the current admin Leads page", () => {
  const target = redirectTarget("admin", "blog-engagement/*");
  for (const legacy of ["/admin/blog-engagement", "/admin/blog-engagement/dashboard/dashboard"]) {
    assert.equal(resolvePath(target, legacy).pathname, "/admin/leads");
  }
});
