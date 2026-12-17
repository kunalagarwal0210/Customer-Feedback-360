import { describe, it, expect } from "vitest";
import { isEnabled } from "./flags";

describe("isEnabled", () => {
  it("is off when the env var is unset", () => {
    expect(isEnabled("FEATURE_SURVEY_BUILDER", {})).toBe(false);
  });

  it("is on only for an explicit truthy value", () => {
    expect(isEnabled("FEATURE_SURVEY_BUILDER", { FEATURE_SURVEY_BUILDER: "true" })).toBe(true);
    expect(isEnabled("FEATURE_SURVEY_BUILDER", { FEATURE_SURVEY_BUILDER: "1" })).toBe(true);
    expect(isEnabled("FEATURE_SURVEY_BUILDER", { FEATURE_SURVEY_BUILDER: "TRUE" })).toBe(true);
  });

  it("is off for any other value", () => {
    expect(isEnabled("FEATURE_SURVEY_BUILDER", { FEATURE_SURVEY_BUILDER: "0" })).toBe(false);
    expect(isEnabled("FEATURE_SURVEY_BUILDER", { FEATURE_SURVEY_BUILDER: "false" })).toBe(false);
    expect(isEnabled("FEATURE_SURVEY_BUILDER", { FEATURE_SURVEY_BUILDER: "" })).toBe(false);
  });
});
