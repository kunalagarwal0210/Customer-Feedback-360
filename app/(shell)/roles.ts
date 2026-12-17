import type { Role } from "@/src/engine";
import type { FeatureFlag } from "@/src/flags/flags";

export interface RoleDef {
  role: Role;
  label: string;
  href: string;
  blurb: string;
}

/** The three P1 staff roles the shell renders. */
export const ROLES: RoleDef[] = [
  {
    role: "survey-owner",
    label: "Survey owner",
    href: "/owner",
    blurb: "Build surveys, pick audiences, schedule waves and work your cases.",
  },
  {
    role: "cx-admin",
    label: "CX admin",
    href: "/cx-admin",
    blurb: "Govern shared themes, the question library and organisation templates.",
  },
  {
    role: "leadership",
    label: "Leadership",
    href: "/leadership",
    blurb: "See relationship NPS, transactional CSAT and theme scores across the portfolio.",
  },
];

export interface AreaDef {
  title: string;
  description: string;
  /** The flag that unlocks this area; absent means planned with no flag yet. */
  flag?: FeatureFlag;
}

/** P1 areas per role, each a placeholder until its ticket lands behind its flag. */
export const AREAS: Record<Role, AreaDef[]> = {
  "survey-owner": [
    { title: "Survey builder", description: "Compose surveys from library and custom questions; choose NPS, CSAT, both or neither.", flag: "FEATURE_SURVEY_BUILDER" },
    { title: "Audience & segments", description: "Select individuals and segments with recipient de-duplication.", flag: "FEATURE_AUDIENCE" },
    { title: "Scheduling & delivery", description: "One-time and recurring waves, invitations, reminders and link lifecycle.", flag: "FEATURE_SCHEDULING" },
    { title: "Responses & insights", description: "Named and aggregate responses with AI-assisted text insights.", flag: "FEATURE_DASHBOARDS" },
    { title: "Follow-up cases", description: "Closed-loop cases from low scores: open, progress, acknowledge, close.", flag: "FEATURE_CASES" },
  ],
  "cx-admin": [
    { title: "Theme & question library", description: "Govern shared themes and library 1-5 questions linked to them.", flag: "FEATURE_SURVEY_BUILDER" },
    { title: "Organisation templates", description: "Maintain organisation-wide survey templates.", flag: "FEATURE_SURVEY_BUILDER" },
    { title: "Admin settings & audit log", description: "Programme settings, staff auth and the audit log.", flag: "FEATURE_ADMIN" },
  ],
  leadership: [
    { title: "Dashboards", description: "Relationship NPS (latest per contact) and transactional CSAT, with theme scores.", flag: "FEATURE_DASHBOARDS" },
    { title: "Responses", description: "Named responses within your organisational scope.", flag: "FEATURE_DASHBOARDS" },
  ],
};
