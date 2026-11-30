import assert from "node:assert/strict";
import { test } from "node:test";
import { readTokens } from "./tokens.ts";

const THEME = `
@theme {
  --color-*: initial;
  /* --color-old: red; */
  --color-cream: oklch(96% 0.015 68);
  --color-rule: color-mix(
    in oklch,
    var(--color-cream) 18%,
    transparent
  );
  --text-sm: 0.9375rem;
  --text-sm--line-height: 1.55;
}
`;

test("reads one namespace, on one line each", () => {
  assert.deepEqual(readTokens(THEME, "color"), [
    { name: "cream", value: "oklch(96% 0.015 68)" },
    {
      name: "rule",
      value: "color-mix( in oklch, var(--color-cream) 18%, transparent )",
    },
  ]);
});

test("leaves out companions, resets and comments", () => {
  assert.deepEqual(readTokens(THEME, "text"), [
    { name: "sm", value: "0.9375rem" },
  ]);
});
