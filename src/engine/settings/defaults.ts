/**
 * Programme settings with PRD v2 defaults. Read by the engine; later tickets
 * may make these configurable per programme via the settings store.
 */
export interface ProgrammeSettings {
  /** Scores below this many relevant answers/respondents get a small-sample label. */
  smallSampleThreshold: number;
  /** Maximum number of in-survey AI probes per response. */
  probeCap: number;
  /** Thresholds that create a follow-up case from a submitted response. */
  caseTriggers: {
    /** Overall NPS at or below this value is a detractor trigger (0-6). */
    npsDetractorMax: number;
    /** Overall CSAT at or below this value is a low-CSAT trigger (1-2). */
    csatLowMax: number;
  };
}

export const DEFAULT_SETTINGS: ProgrammeSettings = {
  smallSampleThreshold: 5,
  probeCap: 2,
  caseTriggers: {
    npsDetractorMax: 6,
    csatLowMax: 2,
  },
};
