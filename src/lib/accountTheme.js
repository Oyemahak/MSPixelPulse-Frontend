import { users } from "@/lib/api.js";
import {
  clearPendingAccountTheme,
  getPendingAccountTheme,
  rememberPendingAccountTheme,
} from "@/lib/theme.js";
import { createThemeSaveQueue } from "@/lib/themeSaveQueue.js";

// The account signed in right now, kept in step by AccountThemeSync (App.jsx).
// Saves and their results are bound to it: see themeSaveQueue.js.
let sessionUserId = "";

export function setThemeSessionUser(userId) {
  const next = String(userId || "");
  const previous = sessionUserId;
  sessionUserId = next;

  // Sign-out or a different account: drop the previous account's unsaved
  // choice so no retry can ever send it under someone else's session.
  if (previous && previous !== next) accountThemeQueue.drop(previous);
}

export function isThemeSessionUser(userId) {
  return Boolean(userId) && String(userId) === sessionUserId;
}

const accountThemeQueue = createThemeSaveQueue({
  save: (theme) => users.updateMe({ themePreference: theme }, { keepalive: true }),
  currentUserId: () => sessionUserId,
  getPending: getPendingAccountTheme,
  rememberPending: rememberPendingAccountTheme,
  clearPending: clearPendingAccountTheme,
});

/**
 * Queues `theme` (when given) as `userId`'s account preference and drains
 * any unsaved choice. Resolves to the API result, or null when there was
 * nothing to send or the session changed (the result must then be ignored).
 */
export function queueAccountThemeSave(userId, theme = "") {
  return accountThemeQueue.queue(userId, theme);
}
