import test from "node:test";
import assert from "node:assert/strict";

import { profilePayload } from "./profilePayload.js";

const form = {
  name: "Profile Tester",
  phone: "555-0100",
  specialties: "React, Moodle , ",
  technologies: "",
  notificationPreferences: { portalUpdates: true, emailUpdates: false, billingAlerts: true },
};

test("a profile save never sends themePreference", () => {
  const body = profilePayload(form);
  assert.equal("themePreference" in body, false);
  assert.equal("themePreferenceSetAt" in body, false);
  // Even if a theme sneaks into the form state, it is not sent.
  const sneaky = profilePayload({ ...form, themePreference: "dark", themePreferenceSetAt: "2026-01-01" });
  assert.equal("themePreference" in sneaky, false);
  assert.equal("themePreferenceSetAt" in sneaky, false);
});

test("profile fields are kept and normalised as before", () => {
  const body = profilePayload(form);
  assert.equal(body.name, "Profile Tester");
  assert.equal(body.phone, "555-0100");
  assert.deepEqual(body.specialties, ["React", "Moodle"]);
  assert.deepEqual(body.technologies, []);
  assert.deepEqual(body.notificationPreferences, { portalUpdates: true, emailUpdates: false, billingAlerts: true });
});
