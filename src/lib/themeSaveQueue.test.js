import test from "node:test";
import assert from "node:assert/strict";

import { createThemeSaveQueue } from "./themeSaveQueue.js";

// A fake browser session: one pending slot (like localStorage), a signed-in
// account, and an API whose saves land on whichever account is signed in
// when the request is sent (as the real token-at-send-time API does).
function harness({ failFirst = 0, storageBroken = false } = {}) {
  const state = { signedIn: "A", token: "token-A", sessionToken: "token-A", pending: null, accounts: { A: "dark", B: "dark" }, sends: [] };
  let failures = failFirst;
  const queue = createThemeSaveQueue({
    save: async (theme) => {
      state.sends.push({ to: state.signedIn, token: state.token, theme });
      if (failures > 0) {
        failures -= 1;
        throw new Error("network");
      }
      state.accounts[state.signedIn] = theme;
      return { user: { _id: state.signedIn, themePreference: theme } };
    },
    currentUserId: () => state.signedIn,
    currentToken: () => state.token,
    sessionToken: () => state.sessionToken,
    getPending: (id) => (state.pending?.userId === id ? state.pending.theme : ""),
    rememberPending: (id, theme) => {
      if (storageBroken) throw new Error("QuotaExceededError");
      state.pending = { userId: id, theme };
    },
    clearPending: (id, theme) => {
      if (state.pending?.userId === id && (!theme || state.pending.theme === theme)) state.pending = null;
    },
    wait: async () => {},
  });
  return { state, queue };
}

test("a choice is saved to the account that made it", async () => {
  const { state, queue } = harness();
  const result = await queue.queue("A", "light");
  assert.equal(result.user._id, "A");
  assert.equal(state.accounts.A, "light");
  assert.equal(state.pending, null);
});

test("failed saves retry, then keep the pending choice for a later retry", async () => {
  const { state, queue } = harness({ failFirst: 5 });
  await assert.rejects(queue.queue("A", "light"));
  assert.equal(state.sends.length, 3);
  assert.deepEqual(state.pending, { userId: "A", theme: "light" });
});

test("a retry never writes A's theme to B's account after A signs out and B signs in", async () => {
  const { state, queue } = harness({ failFirst: 1 });
  const pending = queue.queue("A", "light");
  // Between A's first (failed) attempt and the retry, A signs out, B signs in.
  state.signedIn = "B";
  queue.drop("A");
  const result = await pending;
  assert.equal(result, null, "the caller gets nothing to apply");
  assert.equal(state.accounts.B, "dark", "B's account is untouched");
  assert.deepEqual(state.sends.map((send) => send.to), ["A"], "nothing was sent under B's session");
  assert.equal(state.pending, null, "A's unsaved choice was dropped");
});

test("a save queued for an account that is no longer signed in is never sent", async () => {
  const { state, queue } = harness();
  state.signedIn = "";
  assert.equal(await queue.queue("A", "light"), null);
  assert.equal(state.sends.length, 0);
  state.signedIn = "B";
  assert.equal(await queue.queue("A"), null);
  assert.equal(state.sends.length, 0);
});

test("a result that arrives after the session changed is reported as not current", async () => {
  const { state, queue } = harness();
  const pending = queue.queue("A", "light");
  state.signedIn = "B";
  await pending;
  assert.equal(queue.isCurrent("A"), false, "callers must not apply A's result to B");
  assert.equal(queue.isCurrent("B"), true);
});

test("several quick choices end with the latest one saved", async () => {
  const { state, queue } = harness();
  const first = queue.queue("A", "light");
  const second = queue.queue("A", "dark");
  assert.equal(first, second, "one drain per account");
  await second;
  assert.equal(state.accounts.A, "dark");
  assert.equal(state.pending, null);
});

test("a save queued under token A is never sent once the token becomes B (another tab)", async () => {
  const { state, queue } = harness({ failFirst: 1 });
  const pending = queue.queue("A", "light");
  // Another tab signs out and signs in as B: this tab's React state still
  // says A, but the token the API client would send is now B's.
  state.token = "token-B";
  const result = await pending;
  assert.equal(result, null);
  assert.deepEqual(state.sends.map((send) => send.token), ["token-A"], "the retry was not sent with token B");
  assert.equal(state.accounts.B, "dark");
  assert.equal(state.pending, null, "the stale save was dropped");
});

test("a save queued after another tab switched the token sends nothing", async () => {
  const { state, queue } = harness();
  // Another tab signed in as B before this tab (still showing A) saved.
  state.token = "token-B"; // what the API client would send now
  // this tab's session keeps token-A (accountTheme.js freezes it)
  const result = await queue.queue("A", "light");
  assert.equal(result, null);
  assert.equal(state.sends.length, 0, "nothing sent under B's token");
  assert.equal(state.accounts.B, "dark");
  assert.equal(state.pending, null, "the save was dropped");
});

test("when storage refuses the pending entry, the save is still attempted once", async () => {
  const { state, queue } = harness({ storageBroken: true });
  const result = await queue.queue("A", "light");
  assert.equal(result.user.themePreference, "light");
  assert.equal(state.sends.length, 1);
  assert.equal(state.accounts.A, "light");
});

test("with broken storage a failed save rejects once (no raw storage error, no retries)", async () => {
  const { state, queue } = harness({ storageBroken: true, failFirst: 5 });
  await assert.rejects(queue.queue("A", "light"), /network/);
  assert.equal(state.sends.length, 1);
});
