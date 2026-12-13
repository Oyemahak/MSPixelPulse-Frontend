// src/lib/themeSaveQueue.js
//
// Saves explicit theme choices to the signed-in account, with retries, bound
// to the session that made them. The API call reads the auth token when it
// is sent, so a retry that outlived a sign-out could otherwise write one
// person's theme to the next person's account. Each save is bound to the
// account AND the auth token that were current when it was queued. Before
// every attempt, and before the result is handed back to be applied, both
// must still match; otherwise the save is dropped and nothing is sent. The
// token check also covers another tab signing out or in, which this tab's
// React state would not see yet.
//
// If the pending entry cannot be stored (blocked or full storage), the save
// is still attempted once, from memory.
//
// Pure (all I/O injected) so it can be unit tested with `node --test`.

export function createThemeSaveQueue({
  save, // (theme) => Promise<{ user? }>, sends with the current session
  currentUserId, // () => id of the account signed in right now, or ""
  currentToken = () => "", // () => auth token the API client would send now
  sessionToken = currentToken, // () => token this tab's session owns (see accountTheme.js)
  getPending, // (userId) => pending theme for that user, or ""
  rememberPending, // (userId, theme) => void
  clearPending, // (userId, theme?) => void
  wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  maxAttempts = 3,
}) {
  const inflight = new Map();
  const boundTokens = new Map();
  const isCurrent = (userId) => String(currentUserId() || "") === userId;
  const isValid = (userId) => isCurrent(userId) && String(currentToken() || "") === boundTokens.get(userId);

  // A different account or token is active: forget this account's save.
  function abandon(userId) {
    clearPending(userId);
    return null;
  }

  async function drain(userId) {
    let latest = null;

    while (getPending(userId)) {
      const requested = getPending(userId);
      let lastError = null;

      for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
        // Never send a save once a different session (or none) is active.
        if (!isValid(userId)) return abandon(userId);

        try {
          latest = await save(requested);
          lastError = null;
          break;
        } catch (error) {
          lastError = error;
          if (attempt < maxAttempts) await wait(attempt * 500);
        }
      }

      if (lastError) throw lastError;
      if (!isValid(userId)) return abandon(userId);
      if (getPending(userId) === requested) clearPending(userId, requested);
    }

    return latest;
  }

  // Storage refused the pending entry: one attempt from memory, same checks.
  async function saveOnce(userId, theme) {
    if (!isValid(userId)) return null;
    const result = await save(theme);
    return isValid(userId) ? result : null;
  }

  /** Queues `theme` (when given) for `userId` and drains the queue. */
  function queue(userId, theme = "") {
    const id = String(userId || "");
    if (!id || !isCurrent(id)) return Promise.resolve(null);

    // Bind to the token this tab's session owns. If another tab has switched
    // the stored token, it differs from currentToken() and nothing is sent.
    if (!inflight.has(id)) boundTokens.set(id, String(sessionToken() || ""));

    if (theme) {
      try {
        rememberPending(id, theme);
      } catch {
        // Storage refused it: saveOnce() below still sends the choice.
      }
      if (getPending(id) !== theme && !inflight.has(id)) return saveOnce(id, theme);
    }
    if (!getPending(id)) return Promise.resolve(null);

    if (!inflight.has(id)) {
      const run = drain(id).finally(() => inflight.delete(id));
      inflight.set(id, run);
    }
    return inflight.get(id);
  }

  /** Drops an unsaved choice, e.g. when that account signs out. */
  function drop(userId) {
    const id = String(userId || "");
    if (id) clearPending(id);
  }

  return { queue, drop, isCurrent: (userId) => isCurrent(String(userId || "")) };
}
