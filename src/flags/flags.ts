/**
 * Feature flags. Every user-facing P1 slice ships behind its own flag, default
 * off, so unfinished work stays dark until deliberately flipped. Flags are read
 * from the environment; only "true"/"1" (case-insensitive) enable a flag.
 */
export type FeatureFlag =
  | "FEATURE_SURVEY_BUILDER"
  | "FEATURE_AUDIENCE"
  | "FEATURE_SCHEDULING"
  | "FEATURE_RESPONDENT"
  | "FEATURE_CASES"
  | "FEATURE_DASHBOARDS"
  | "FEATURE_ADMIN";

type Env = Record<string, string | undefined>;

export function isEnabled(flag: FeatureFlag, env: Env = process.env): boolean {
  const value = (env[flag] ?? "").trim().toLowerCase();
  return value === "true" || value === "1";
}
