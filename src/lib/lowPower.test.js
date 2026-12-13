import test from "node:test";
import assert from "node:assert/strict";
import { isLowPowerDevice } from "./lowPower.js";

test("low-power signal: Save-Data, little memory or few cores", () => {
  assert.equal(isLowPowerDevice(undefined), false);
  assert.equal(isLowPowerDevice({}), false, "unknown hardware is not treated as low-power");
  assert.equal(isLowPowerDevice({ connection: { saveData: true }, deviceMemory: 8, hardwareConcurrency: 8 }), true);
  assert.equal(isLowPowerDevice({ deviceMemory: 2, hardwareConcurrency: 8 }), true);
  assert.equal(isLowPowerDevice({ hardwareConcurrency: 2 }), true);
  assert.equal(isLowPowerDevice({ deviceMemory: 4, hardwareConcurrency: 4 }), true);
  assert.equal(isLowPowerDevice({ deviceMemory: 4, hardwareConcurrency: 8 }), false);
  assert.equal(isLowPowerDevice({ hardwareConcurrency: 4 }), false, "Safari reports cores only");
  assert.equal(isLowPowerDevice({ deviceMemory: 8, hardwareConcurrency: 8 }), false);
});
