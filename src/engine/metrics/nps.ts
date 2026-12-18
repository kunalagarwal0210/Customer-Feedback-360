import { DEFAULT_SETTINGS, type ProgrammeSettings } from "../settings/defaults";

export interface NpsResult {
  /** Number of valid 0-10 scores that fed the result. */
  count: number;
  /** NPS in percentage points (promoters% − detractors%); null when no scores. */
  nps: number | null;
  promoters: number;
  detractors: number;
  /** True when count is below the small-sample threshold. */
  smallSample: boolean;
}

function isValid(value: number): boolean {
  return Number.isInteger(value) && value >= 0 && value <= 10;
}

/**
 * NPS aggregated from underlying scores (PRD v2): the percentage of promoters
 * (9-10) minus the percentage of detractors (0-6). NPS is an overall measure,
 * never a theme question.
 */
export function computeNps(
  scores: number[],
  settings: ProgrammeSettings = DEFAULT_SETTINGS,
): NpsResult {
  const valid = scores.filter(isValid);
  const count = valid.length;
  const smallSample = count < settings.smallSampleThreshold;

  const promoters = valid.filter((v) => v >= 9).length;
  const detractors = valid.filter((v) => v <= 6).length;

  if (count === 0) {
    return { count: 0, nps: null, promoters: 0, detractors: 0, smallSample };
  }

  const nps = (promoters / count) * 100 - (detractors / count) * 100;

  return { count, nps, promoters, detractors, smallSample };
}
