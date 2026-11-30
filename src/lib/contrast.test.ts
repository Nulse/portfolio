import assert from "node:assert/strict";
import { test } from "node:test";
import { contrast } from "./contrast.ts";

test("black on white is the maximum", () => {
  assert.equal(contrast("#000000", "#ffffff"), 21);
});

test("a colour on itself has no contrast", () => {
  assert.equal(contrast("#ee6b3b", "#ee6b3b"), 1);
});

test("the order does not matter", () => {
  assert.equal(contrast("#112378", "#f3ede0"), contrast("#f3ede0", "#112378"));
});

test("the known grey limit on white is 4.54", () => {
  assert.equal(contrast("#767676", "#ffffff").toFixed(2), "4.54");
});
