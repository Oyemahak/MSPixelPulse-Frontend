import test from "node:test";
import assert from "node:assert/strict";

import { createThemeSaveQueue } from "./themeSaveQueue.js";

// A fake browser session: one pending slot (like localStorage), a signed-in
// account, and an API whose saves land on whichever account is signed in
// when the request is sent (as the real token-at-send-time API does).
function harness({ failFirst = 0 } = {}) {
  const state = { signedIn: "A", pending: null, accounts: { A: "dark", B: "dark" }, sends: [] };
  let failures = failFirst;
  const queue = createThemeSaveQueue({
    save: async (theme) => {
      state.sends.push({ to: state.signedIn, theme });
      if (failures > 0) {
        failures -= 1;
        throw new Error("network");
      }
      state.accounts[state.signedIn] = theme;
      return { user: { _id: state.signedIn, themePreference: theme } };
    },
    currentUserId: () => state.signedIn,
    getPending: (id) => (state.pending?.userId === id ? state.pending.theme : ""),
    rememberPending: (id, theme) => { state.pending = { userId: id, theme }; },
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
