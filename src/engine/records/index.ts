/**
 * Typed domain records for the Feedback Pulse rules engine.
 *
 * Pure data shapes only — no framework, DB, env or network imports. The engine
 * and the UI both depend on these; persistence maps onto them separately.
 *
 * Vocabulary follows PRD v2: theme, library question, account, contact,
 * stakeholder, segment, survey, wave, response, probe, case.
 */

// ---- Roles & organisational scope -----------------------------------------

/** Staff roles. Respondents are link-based, not a staff role. */
export type Role = "survey-owner" | "cx-admin" | "leadership";

/**
 * Organisational context captured on a record at the time it was created, so a
 * later reorganisation never silently rewrites history (PRD v2).
 */
export interface OrgScope {
  organisationId: string;
  accountId?: string;
  engagementId?: string;
}

/** A staff viewer: their role plus the organisational scope they are assigned. */
export interface Viewer {
  role: Role;
  scope: OrgScope;
}

// ---- Answers ----------------------------------------------------------------

/** A single 1-5 rating answer (e.g. a CSAT 5-point answer). */
export interface RatingAnswer {
  value: number;
}

// ---- Core records -----------------------------------------------------------

export interface Contact {
  id: string;
  scope: OrgScope;
  name?: string;
  email?: string;
  /** Whether this contact is a leadership-relationship stakeholder. */
  stakeholder?: boolean;
}

export interface Theme {
  id: string;
  name: string;
}

export interface LibraryQuestion {
  id: string;
  text: string;
  /** 1-5 library questions may link to a shared theme; NPS never links to one. */
  themeId?: string;
}

export interface Segment {
  id: string;
  name: string;
  scope: OrgScope;
}

export interface Survey {
  id: string;
  scope: OrgScope;
  ownerId: string;
  name: string;
  /** Owners may choose NPS, CSAT, both or neither. */
  usesNps?: boolean;
  usesCsat?: boolean;
}

export interface Wave {
  id: string;
  surveyId: string;
  /** Preserved historical version label for the wave. */
  version: number;
}

export interface Response {
  id: string;
  scope: OrgScope;
  surveyId?: string;
  waveId?: string;
  contactId?: string;
  submittedAt?: string;
  /** 5-point CSAT answers carried on this response. */
  csatAnswers?: RatingAnswer[];
  /** Overall NPS score 0-10, if the survey uses NPS. */
  npsScore?: number;
}

export type CaseState = "open" | "in-progress" | "closed";

export interface Case {
  id: string;
  scope: OrgScope;
  responseId: string;
  ownerId: string;
  state: CaseState;
  acknowledgedAt?: string;
  /** Required to close a case (PRD v2). */
  closureOutcome?: string;
  closedAt?: string;
}
