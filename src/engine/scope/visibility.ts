import type { OrgScope, Viewer } from "../records";

/**
 * Whether a viewer may see a record, per PRD v2: named responses are visible
 * within the viewer's assigned role and organisational scope.
 *
 * Rule: the record's organisation must match the viewer's. For each narrower
 * level the viewer's scope sets (account, then engagement), the record must
 * match it; a viewer with no narrowing at a level sees every record in the
 * broader scope.
 *
 * Scope only: this enforces organisational scope, not `viewer.role`. Role-based
 * filtering (what each role may see within its scope) is a later slice — do not
 * assume role gating exists here.
 */
export function canView(viewer: Viewer, record: { scope: OrgScope }): boolean {
  const v = viewer.scope;
  const r = record.scope;

  if (v.organisationId !== r.organisationId) return false;
  if (v.accountId !== undefined && v.accountId !== r.accountId) return false;
  if (v.engagementId !== undefined && v.engagementId !== r.engagementId) return false;

  return true;
}
