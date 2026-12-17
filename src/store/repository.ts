import type { Case, Response, Survey, Contact, Segment } from "../engine";
import type { ProgrammeSettings } from "../engine";

/**
 * Storage-agnostic repository port. The engine and UI read through this
 * interface; implementations may be in-memory (now) or Postgres/Drizzle-backed
 * (later, per ADR 0001). No implementation detail leaks through this port.
 */
export interface Repository {
  getSettings(): ProgrammeSettings;
  listSurveys(): Survey[];
  listResponses(): Response[];
  listCases(): Case[];
  listContacts(): Contact[];
  listSegments(): Segment[];
}

/** The shape of a full seed; every collection is optional on override. */
export interface SeedData {
  settings: ProgrammeSettings;
  surveys: Survey[];
  responses: Response[];
  cases: Case[];
  contacts: Contact[];
  segments: Segment[];
}
