// src/lib/themeSaveQueue.js
//
// Saves explicit theme choices to the signed-in account, with retries, bound
// to the session that made them. The API call reads the auth token when it
// is sent, so a retry that outlived a sign-out could otherwise write one
// person's theme to the next person's account. Before every attempt (and
// before the caller applies the result) the queue checks that the account
// that queued the save is still the one signed in; if not, it stops.
//
// Pure (all I/O injected) so it can be unit tested with `node --test`.

export function createThemeSaveQueue({
  save, // (theme) => Promise<{ user? }>, sends with the current session
  currentUserId, // () => id of the account signed in right now, or ""
  getPending, // (userId) => pending theme for that user, or ""
  rememberPending, // (userId, theme) => void
  clearPending, // (userId, theme?) => void
  wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  maxAttempts = 3,
}) {
  const inflight = new Map();
  const isCurrent = (userId) => String(currentUserId() || "") === userId;

  async function drain(userId) {
    let latest = null;

    while (getPending(userId)) {
      const requested = getPending(userId);
      let lastError = null;

      for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
        // Never send a save once a different session (or none) is active.
        if (!isCurrent(userId)) return null;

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
      if (!isCurrent(userId)) return null;
      if (getPending(userId) === requested) clearPending(userId, requested);
    }

    return latest;
  }

  /** Queues `theme` (when given) for `userId` and drains the queue. */
  function queue(userId, theme = "") {
    const id = String(userId || "");
    if (!id || !isCurrent(id)) return Promise.resolve(null);

    if (theme) rememberPending(id, theme);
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
