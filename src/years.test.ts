import { describe, expect, test } from "bun:test";
import { FALLBACK_YEAR, SEASONS, getSeason, parseSeasonYear } from "./years";
import { legacyRedirectTarget } from "./router";

describe("season registry", () => {
  test("currently exposes only the 2027 published CSV sheet", () => {
    expect(SEASONS.map((season) => season.year)).toEqual([2027]);
    expect(getSeason(2027)?.label).toBe("Season 2");
    expect(getSeason(2027)?.csvUrl).toContain("/pub?");
    expect(getSeason(2027)?.csvUrl).toContain("output=csv");
    expect(getSeason(2026)).toBeUndefined();
  });

  test("the legacy fallback points to a registered season", () => {
    expect(FALLBACK_YEAR).toBe(2027);
    expect(getSeason(FALLBACK_YEAR)).toBeDefined();
  });

  test("parses only registered four-digit years", () => {
    expect(parseSeasonYear("2027")?.year).toBe(2027);
    expect(parseSeasonYear("2026")).toBeUndefined();
    expect(parseSeasonYear("2028")).toBeUndefined();
    expect(parseSeasonYear("202")).toBeUndefined();
    expect(parseSeasonYear("abcd")).toBeUndefined();
    expect(parseSeasonYear(undefined)).toBeUndefined();
  });
});

describe("legacy redirect targets", () => {
  test("preserves query strings", () => {
    expect(legacyRedirectTarget("/2027", "?filter=answered&sort=oldest")).toBe(
      "/2027?filter=answered&sort=oldest",
    );
    expect(legacyRedirectTarget("/2027/questions/2", "?filter=unanswered")).toBe(
      "/2027/questions/2?filter=unanswered",
    );
  });

  test("drops empty query strings", () => {
    expect(legacyRedirectTarget("/2027", "")).toBe("/2027");
    expect(legacyRedirectTarget("/2027/questions/2", "?")).toBe("/2027/questions/2");
  });
});
