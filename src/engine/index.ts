/**
 * Public API of the Feedback Pulse domain rules engine.
 *
 * Pure and framework-free: no imports of React/Next, databases, `process.env`
 * or network access anywhere under `src/engine/`. The UI and the store depend
 * on this module; this module depends on nothing but plain records.
 */

export * from "./records";
export { DEFAULT_SETTINGS, type ProgrammeSettings } from "./settings/defaults";
export { canView } from "./scope/visibility";
export { computeCsat, type CsatResult } from "./metrics/csat";
export { computeNps, type NpsResult } from "./metrics/nps";
