import type { Repository, SeedData } from "./repository";
import { SEED } from "../fixtures/seed";

/**
 * In-memory repository seeded from deterministic fixtures. Non-persistent: data
 * lives only for the life of the process. Each read returns a deep copy so
 * callers cannot mutate the seed. Postgres/Drizzle replaces this later per
 * ADR 0001, behind the same {@link Repository} port.
 */
export function createInMemoryRepository(seed: Partial<SeedData> = {}): Repository {
  const data: SeedData = { ...SEED, ...seed };
  const copy = <T>(rows: T[]): T[] => rows.map((row) => structuredClone(row));

  return {
    getSettings: () => structuredClone(data.settings),
    listSurveys: () => copy(data.surveys),
    listResponses: () => copy(data.responses),
    listCases: () => copy(data.cases),
    listContacts: () => copy(data.contacts),
    listSegments: () => copy(data.segments),
  };
}
