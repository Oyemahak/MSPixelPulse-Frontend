import test from "node:test";
import assert from "node:assert/strict";
import { isPortalPath, portalPathForRole } from "./portalRoutes.js";

test("each role opens its own private portal", () => {
  for (const [role, root] of Object.entries({
    admin: "/admin", client: "/client", developer: "/dev", tutor: "/tutor", student: "/student",
  })) {
    assert.equal(portalPathForRole(role), root);
    assert.equal(isPortalPath(root), true);
    assert.equal(isPortalPath(root + "/dashboard"), true);
    assert.equal(isPortalPath(root + "-public"), false);
  }
  assert.equal(portalPathForRole("unknown"), "/");
  assert.equal(isPortalPath("/training/courses"), false);
});
