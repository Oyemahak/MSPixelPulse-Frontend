import { getToken, users } from "@/lib/api.js";
import {
  clearPendingAccountTheme,
  getPendingAccountTheme,
  rememberPendingAccountTheme,
} from "@/lib/theme.js";
import { createThemeSaveQueue } from "@/lib/themeSaveQueue.js";

// The account signed in right now, kept in step by AccountThemeSync (App.jsx),
// and the auth token that belongs to it. Saves and their results are bound to
// both: see themeSaveQueue.js.
let sessionUserId = "";
let sessionToken = "";
// Set when ANOTHER tab changes the stored auth token (storage events only fire
// across tabs). From then on this tab keeps the token it had, so a save made
// here can never go out under the other tab's account.
let authChangedElsewhere = false;

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key === "auth" || event.key === null) authChangedElsewhere = true;
  });
}

function currentSessionToken() {
  // Same-tab sign-ins update the token without changing the user id.
  if (!authChangedElsewhere) sessionToken = getToken();
  return sessionToken;
}

export function setThemeSessionUser(userId) {
  const next = String(userId || "");
  const previous = sessionUserId;
  sessionUserId = next;
  sessionToken = getToken();
  authChangedElsewhere = false;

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
  currentToken: getToken,
  sessionToken: currentSessionToken,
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
