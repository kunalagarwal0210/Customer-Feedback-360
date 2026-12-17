import { describe, it, expect } from "vitest";
import { computeCsat } from "./csat";

describe("computeCsat", () => {
  it("scores 4-5 as satisfied and reports the mean separately", () => {
    const r = computeCsat([{ value: 5 }, { value: 4 }, { value: 3 }, { value: 2 }, { value: 1 }]);
    expect(r.count).toBe(5);
    expect(r.satisfiedPct).toBe(40); // 2 of 5 scored 4 or 5
    expect(r.mean).toBe(3);
    expect(r.smallSample).toBe(false); // threshold 5, count 5
  });

  it("returns null scores and count 0 on empty input", () => {
    const r = computeCsat([]);
    expect(r).toMatchObject({ count: 0, satisfiedPct: null, mean: null });
    expect(r.smallSample).toBe(true);
  });

  it("flags a small sample below the threshold", () => {
    expect(computeCsat([{ value: 5 }, { value: 4 }]).smallSample).toBe(true);
  });

  it("excludes out-of-range and non-integer values", () => {
    const r = computeCsat([{ value: 0 }, { value: 6 }, { value: 3.5 }, { value: 5 }]);
    expect(r.count).toBe(1); // only the 5 is a valid 1-5 answer
    expect(r.satisfiedPct).toBe(100);
    expect(r.mean).toBe(5);
  });
});
