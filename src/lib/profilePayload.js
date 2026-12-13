// src/lib/profilePayload.js
//
// The body of a profile save (PATCH /users/me) from the profile form.
// It deliberately never includes themePreference: the theme picker saves the
// theme on its own (useThemeChoice → accountTheme queue), and the API stamps
// themePreferenceSetAt whenever a PATCH carries a theme, so sending the
// device's current theme with every name or phone edit would record a
// "choice" the person never made.

function fromTextList(value) {
  return String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function profilePayload(form) {
  const { themePreference: _ignored, themePreferenceSetAt: _ignoredToo, ...fields } = form || {};

  return {
    ...fields,
    specialties: fromTextList(fields.specialties),
    technologies: fromTextList(fields.technologies),
    notificationPreferences: {
      portalUpdates: Boolean(fields.notificationPreferences?.portalUpdates),
      emailUpdates: Boolean(fields.notificationPreferences?.emailUpdates),
      billingAlerts: Boolean(fields.notificationPreferences?.billingAlerts),
    },
  };
}
