import assert from "node:assert/strict";
import { test } from "node:test";
import { contrast } from "./contrast.ts";

const BLACK = "oklch(0% 0 0)";
const WHITE = "oklch(100% 0 0)";
const CORAL = "oklch(67.66% 0.216 37)";
const CREAM = "oklch(96.27% 0.015 68)";

test("black on white is the maximum", () => {
  assert.equal(contrast(BLACK, WHITE).toFixed(3), "21.000");
});

test("a colour on itself has no contrast", () => {
  assert.equal(contrast(CORAL, CORAL), 1);
});

test("the order does not matter", () => {
  assert.equal(contrast(CORAL, CREAM), contrast(CREAM, CORAL));
});

test("the known grey limit on white, #767676, is 4.54", () => {
  assert.equal(contrast("oklch(56.584% 0 0)", WHITE).toFixed(2), "4.54");
});

test("another notation is refused", () => {
  assert.throws(() => contrast("#000000", WHITE), /not an oklch colour/);
});
