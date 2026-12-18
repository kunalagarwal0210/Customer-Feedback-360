import { describe, it, expect } from "vitest";
import { computeNps } from "./nps";

describe("computeNps", () => {
  it("nps = %promoters(9-10) minus %detractors(0-6)", () => {
    const r = computeNps([10, 9, 8, 7, 6, 0]); // 2 promoters, 2 detractors of 6
    expect(r.count).toBe(6);
    expect(r.promoters).toBe(2);
    expect(r.detractors).toBe(2);
    expect(r.nps).toBe(0); // 33.33% - 33.33% -> 0
  });

  it("returns null nps and count 0 on empty input", () => {
    expect(computeNps([])).toMatchObject({ count: 0, nps: null });
  });

  it("excludes out-of-range and non-integer scores", () => {
    const r = computeNps([-1, 11, 9.5, 10]); // only the 10 is valid
    expect(r.count).toBe(1);
    expect(r.promoters).toBe(1);
    expect(r.nps).toBe(100);
  });

  it("flags a small sample below the threshold", () => {
    expect(computeNps([10, 9]).smallSample).toBe(true);
  });
});
