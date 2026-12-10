import { test } from "node:test";
import assert from "node:assert/strict";
import { decodeEntities } from "../src/api.js";

// Regression: overnight-2026-12-09 audit (decode-entities-rangeerror) —
// a numeric reference above U+10FFFF made String.fromCodePoint throw a
// RangeError, which rejected the whole lookup.
test("decodeEntities leaves an out-of-range numeric reference as literal text", () => {
  assert.equal(decodeEntities("a &#99999999; b"), "a &#99999999; b");
  assert.equal(decodeEntities("a &#x110000; b"), "a &#x110000; b");
});

test("decodeEntities still decodes in-range numeric references", () => {
  assert.equal(decodeEntities("&#65;&#x42;&#x10FFFF;"), "AB\u{10FFFF}");
});
