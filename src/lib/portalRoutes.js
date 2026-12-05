const portalRoots = new Map([
  ["admin", "/admin"],
  ["client", "/client"],
  ["developer", "/dev"],
  ["tutor", "/tutor"],
  ["student", "/student"],
]);

export function portalPathForRole(role) {
  return portalRoots.get(role) || "/";
}

export function isPortalPath(path) {
  return Array.from(portalRoots.values()).some(
    (root) => path === root || path.startsWith(root + "/"),
  );
}
