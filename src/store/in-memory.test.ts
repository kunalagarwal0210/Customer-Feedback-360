import { describe, it, expect } from "vitest";
import { createInMemoryRepository } from "./in-memory";
import { computeCsat } from "../engine";

describe("in-memory repository", () => {
  it("exposes PRD-default settings to the engine", () => {
    expect(createInMemoryRepository().getSettings().smallSampleThreshold).toBe(5);
  });

  it("seeds responses the engine can aggregate deterministically", () => {
    const repo = createInMemoryRepository();
    const answers = repo.listResponses().flatMap((r) => r.csatAnswers ?? []);
    const result = computeCsat(answers, repo.getSettings());
    expect(result.count).toBeGreaterThanOrEqual(5);
    expect(result.satisfiedPct).not.toBeNull();
  });

  it("returns copies so callers cannot mutate the seed", () => {
    const repo = createInMemoryRepository();
    const first = repo.listResponses();
    first.pop();
    expect(repo.listResponses().length).toBeGreaterThan(first.length);
  });

  it("accepts a seed override", () => {
    const repo = createInMemoryRepository({ surveys: [] });
    expect(repo.listSurveys()).toHaveLength(0);
    // other collections fall back to the default seed
    expect(repo.listResponses().length).toBeGreaterThan(0);
  });
});
