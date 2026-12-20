import { expect, test } from "vitest";
import { compressGeohashes, getCombinations } from "../src";

test("compresses all 32 children into their parent when precision allows", () => {
  const children = getCombinations("ezjmu");

  expect(compressGeohashes(children, 1)).toStrictEqual(["ezjmu"]);
  // Minimum precision equal to the parent's length is allowed.
  expect(compressGeohashes(children, 5)).toStrictEqual(["ezjmu"]);
});

test("leaves an incomplete group untouched", () => {
  const children = getCombinations("ezjmu");
  const incomplete = [...children.slice(0, 31), "ezjmv"];

  expect(compressGeohashes(incomplete, 1)).toStrictEqual(incomplete);
});

test("minimum precision prevents compressing below the given level", () => {
  const children = getCombinations("ezjmu");

  // Parent has length 5, so a minimum of 6 forbids the compression.
  expect(compressGeohashes(children, 6)).toStrictEqual(children);
});

test("handles empty input and non-compressible cases without looping", () => {
  expect(compressGeohashes([], 1)).toStrictEqual([]);
  expect(compressGeohashes(["ezjmgg"], 1)).toStrictEqual(["ezjmgg"]);
});

test("cascades compression across several levels", () => {
  const grandchildren = getCombinations("ezjmu").flatMap((child) =>
    getCombinations(child),
  );

  expect(compressGeohashes(grandchildren, 1)).toStrictEqual(["ezjmu"]);
});

test("Test compression", () => {
  expect(
    compressGeohashes(
      ["ezjmgg", ...getCombinations("ezjmu"), "ezjmgu", "ezjmv"],
      1,
    ),
  ).toStrictEqual(["ezjmgg", "ezjmu", "ezjmgu", "ezjmv"]);
});

test("normalizes case and deduplicates mixed-case siblings", () => {
  const children = getCombinations("EZJMU");

  expect(compressGeohashes(children, 1)).toStrictEqual(["ezjmu"]);

  const duplicated = [
    ...getCombinations("ezjmu").slice(0, 16),
    ...getCombinations("EZJMU").slice(0, 16),
  ];

  expect(compressGeohashes(duplicated, 1)).toStrictEqual(
    getCombinations("ezjmu").slice(0, 16),
  );
});

test("rejects invalid geohash characters and empty strings", () => {
  expect(() => compressGeohashes(["ezjma"], 1)).toThrow(/Invalid geohash/);
  expect(() => compressGeohashes([""], 1)).toThrow(/Invalid geohash/);
});

test("guards non-finite or undefined minLevel", () => {
  const children = getCombinations("ezjmu");

  expect(compressGeohashes(children, Number.NaN)).toStrictEqual(["ezjmu"]);
  expect(
    compressGeohashes(children, undefined as unknown as number),
  ).toStrictEqual(["ezjmu"]);
});

test("deduplicates redundant descendants when mixed precisions are present", () => {
  expect(compressGeohashes(["u0", "u00", "u01"], 1)).toStrictEqual(["u0"]);
  expect(
    compressGeohashes(["u00", "u0", ...getCombinations("u0")], 1),
  ).toStrictEqual(["u0"]);
});
