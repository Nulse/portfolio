import assert from "node:assert/strict";
import { test } from "node:test";
import { tieLastWords } from "./text.ts";

const TIE = " ";

test("ties the last three words of each paragraph", () => {
  assert.equal(
    tieLastWords(
      "It shows what the site uses, nothing more.\nThe tokens and parts of this site.",
    ),
    `It shows what the site uses,${TIE}nothing${TIE}more.\nThe tokens and parts of${TIE}this${TIE}site.`,
  );
});

test("ties two words when three would not fit a phone line", () => {
  assert.equal(
    tieLastWords("one two three four five considering end."),
    `one two three four five considering${TIE}end.`,
  );
});

test("leaves short paragraphs as they are", () => {
  assert.equal(tieLastWords("Design system"), "Design system");
});
