import type { SeedData } from "../store/repository";
import { DEFAULT_SETTINGS } from "../engine";
import type { OrgScope } from "../engine";

/**
 * Deterministic seed data for the in-memory repository: fixed IDs and values so
 * engine results are reproducible in tests and the shell. One Group-company
 * organisation with an account and an engagement.
 */

const SCOPE: OrgScope = {
  organisationId: "org-acme",
  accountId: "acc-retail",
  engagementId: "eng-erp-rollout",
};

export const SEED: SeedData = {
  settings: DEFAULT_SETTINGS,

  contacts: [
    { id: "contact-1", scope: SCOPE, name: "Priya Shah", email: "priya@example.com", stakeholder: true },
    { id: "contact-2", scope: SCOPE, name: "Daniel Ortiz", email: "daniel@example.com" },
    { id: "contact-3", scope: SCOPE, name: "Mei Lin", email: "mei@example.com" },
  ],

  segments: [{ id: "seg-sponsors", name: "Project sponsors", scope: SCOPE }],

  surveys: [
    {
      id: "survey-q4",
      scope: SCOPE,
      ownerId: "user-owner",
      name: "Q4 ERP rollout feedback",
      usesCsat: true,
      usesNps: true,
    },
  ],

  responses: [
    { id: "resp-1", scope: SCOPE, surveyId: "survey-q4", waveId: "wave-1", contactId: "contact-1", submittedAt: "2026-12-01T09:00:00Z", csatAnswers: [{ value: 5 }, { value: 4 }], npsScore: 10 },
    { id: "resp-2", scope: SCOPE, surveyId: "survey-q4", waveId: "wave-1", contactId: "contact-2", submittedAt: "2026-12-01T10:00:00Z", csatAnswers: [{ value: 4 }], npsScore: 9 },
    { id: "resp-3", scope: SCOPE, surveyId: "survey-q4", waveId: "wave-1", contactId: "contact-3", submittedAt: "2026-12-02T09:00:00Z", csatAnswers: [{ value: 3 }], npsScore: 7 },
    { id: "resp-4", scope: SCOPE, surveyId: "survey-q4", waveId: "wave-1", contactId: "contact-1", submittedAt: "2026-12-03T09:00:00Z", csatAnswers: [{ value: 2 }], npsScore: 5 },
    { id: "resp-5", scope: SCOPE, surveyId: "survey-q4", waveId: "wave-1", contactId: "contact-2", submittedAt: "2026-12-04T09:00:00Z", csatAnswers: [{ value: 1 }], npsScore: 3 },
  ],

  cases: [
    {
      id: "case-1",
      scope: SCOPE,
      responseId: "resp-5",
      ownerId: "user-owner",
      state: "open",
    },
  ],
};
