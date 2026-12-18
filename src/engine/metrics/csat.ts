import type { RatingAnswer } from "../records";
import { DEFAULT_SETTINGS, type ProgrammeSettings } from "../settings/defaults";

export interface CsatResult {
  /** Number of valid 1-5 answers that fed the result. */
  count: number;
  /** Percentage of valid answers scored 4 or 5; null when there are none. */
  satisfiedPct: number | null;
  /** Mean of the valid answers, shown separately from CSAT; null when none. */
  mean: number | null;
  /** True when count is below the small-sample threshold. */
  smallSample: boolean;
}

function isValid(value: number): boolean {
  return Number.isInteger(value) && value >= 1 && value <= 5;
}

/**
 * CSAT aggregated from underlying answers (PRD v2): the percentage of valid
 * 5-point answers scored 4 or 5, with the mean reported separately. Aggregates
 * from the answers themselves, never from survey-level percentages.
 */
export function computeCsat(
  answers: RatingAnswer[],
  settings: ProgrammeSettings = DEFAULT_SETTINGS,
): CsatResult {
  const valid = answers.map((a) => a.value).filter(isValid);
  const count = valid.length;
  const smallSample = count < settings.smallSampleThreshold;

  if (count === 0) {
    return { count: 0, satisfiedPct: null, mean: null, smallSample };
  }

  const satisfied = valid.filter((v) => v >= 4).length;
  const sum = valid.reduce((acc, v) => acc + v, 0);

  return {
    count,
    satisfiedPct: (satisfied / count) * 100,
    mean: sum / count,
    smallSample,
  };
}
