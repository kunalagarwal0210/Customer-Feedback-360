# Project handoff — 18 December 2026

## Latest change-request review

The editable `Feedback Pulse PRD v2.0.md` now includes confirmed 18 December
changes recorded in [the CR draft](CHANGE-REQUESTS-2026-12-18.md): revised staff
scopes and CEO-profile-only management visibility for CEO-created surveys (respondent
confidentiality was removed in grill-me round 1); theme-only
library; theme-by-department 1–5/N/A ratings; optional department NPS/CSAT; current-phase
recurrence with wave-sharing/sent-survey validation deferred; simplified navigation
and modal flows; Talk to Waani and Phase 2 integration boundaries. The user requested
the project-local grill-me review; all five question rounds are answered. The last assistant message asked
for final confirmation that the full plan matches the user’s intent; that
confirmation has not yet been given. Do not repeat the answered questions. Round 2 confirms one case per department per response, triggered by
department ratings 1–2 or attributed negative feedback; CEO survey isolation
extends to all derived views. Recurrence refreshes list membership and content
with historical send snapshots retained internally. CEO Office provisions contacts;
Talk to Waani supports typed/structured fallback and stores no raw audio.
Round 3 makes NPS/CSAT department-level too. Confirmed defaults are seven-day
survey expiry, one reminder after three days, and two/five working days for case
acknowledgement/closure. Overlapping invitations remain valid to their own expiry;
all-N/A submissions count for participation only. Employees can track their own
Talk to Waani cases. Disabled CEO accounts retain restricted data pending explicit
transfer to a replacement CEO and have future sends paused.
Round 4 confirms department NPS/CSAT at the end, latest-per-person-per-department
leadership NPS, one logical invitation across email/WhatsApp, one theme per screen
and consistent Waani spelling. AI assigns comment departments from the survey
list; unknown departments go to CEO Office triage. Round 5 confirms the creating
CEO handles those comments for CEO-private surveys. Unassigned negative comments
wait in Needs review without a department-less case; assignment creates or reuses
that response's department case. Mixed comments get department-specific sentiment,
so praise for one department does not become its case merely because another
department is criticised in the same comment.
Cases are grouped by department rather than question/theme; templates
are five centrally managed choices; theme rating pooling and the two-probe cap
are confirmed. Cross-survey recipient validation is deferred, allowing respondents
to receive multiple surveys. Unresolved policies remain marked open.

The PDF is still the 17 December snapshot. The prototype, reconciliation and GitHub
specification/tickets have not yet been revised for these changes. Product-decision
bullets below describe the earlier baseline where they conflict with the revised
editable PRD. Do not implement or merge new CR behavior until review decisions are
settled; the existing foundation also needs reassessment against the new roles.

## Start here

Read [`AGENTS.md`](../AGENTS.md) first, including its instructions to read
[`BUILD_WORKFLOW.md`](BUILD_WORKFLOW.md) and
[`git-worktrees.md`](git-worktrees.md). Then read the current
[`Feedback Pulse PRD v2.0.md`](../Feedback%20Pulse%20PRD%20v2.0.md) and inspect
the current working tree before changing anything. The editable Markdown PRD
contains the latest decisions. The PDF is an older 17 December snapshot with
a historical v1 appendix; it does not include the 18 December changes.

## Current state

The `main` branch remains a requirements, design-system and prototype starter. There is
no application package, backend, database, installed application stack or
automated project test suite yet. The standalone
[`Feedback Pulse prototype.html`](../Feedback%20Pulse%20prototype.html) uses
illustrative in-browser data and simulated interactions; it is not a production
application or a connected pilot.

The user wants a new project using the design already loaded in `design/`. Leave
the separate `D:\Builders Folder\feedback-pulse` application as it is; no v1
application migration is in P1. The product review used the project-local
`grill-me` skill. The agreed product decisions were captured in the v2 PRD.

**The prototype has been reconciled to v2 (merged to `main`, PR #2).** It remains
illustrative, not production: use the v2 PRD as the source of truth and the
reconciliation doc for ID/behaviour mapping. Live browser verification of the
reconciled prototype has still not been run (Next work item 4).

A full P1 specification and a dependency-ordered ticket plan are now published to
this repository's GitHub Issues (see "Specification and tickets" below);
implementation has started on `feat/foundation`, in the separate worktree
`D:\Builders Folder\Customer-Feedback-360-foundation`. Foundation ticket #4 is
implemented in [PR #16](https://github.com/kunalagarwal0210/Customer-Feedback-360/pull/16),
which is **open, not merged** as of 18 December. Its application files are not yet
on `main`; do not mistake their absence here for implementation not having started.

The user supplied the feature changes and answered five grill-me rounds. The
latest editable PRD and CR record contain the decisions. Application implementation,
prototype changes and issue updates for these CRs have not started.

## Progress completed

- Added project-specific agent instructions, local build/worktree workflow
  documents and local copies of `grill-me`, `to-spec` and `to-tickets`.
- Completed a product review with the user and produced the editable v2 PRD
  and v2 PDF. The PDF preserves v1 as a historical baseline, rather than
  rewriting all individual v1 requirement IDs.
- Partially updated the prototype: theme averages use linked 1–5 answers,
  including custom questions; the main dashboard displays averages out of five;
  NPS is separate; the respondent flow no longer requests contact consent;
  qualifying overall low scores create one case per submitted response; and
  the probe simulation has a two-probe cap.
- Updated `AGENTS.md` and the domain guide to point to the v2 PRD. The original
  design tokens, preview and v1 PDF remain in the folder.
- **17 Dec reconciliation pass (branch `feat/v2-prototype-reconciliation`)** completed
  handoff next-work items 1–3: reconciled the prototype's case flow and remaining v1
  wording/behaviour to v2, and produced
  [`docs/v2-requirement-reconciliation.md`](v2-requirement-reconciliation.md). Prototype
  changes: case states → Open/In progress/Closed with separate acknowledgement, required
  closure action+date and reopen; case triggers limited to overall NPS 0–6 / CSAT 1–2
  (combined), theme/keyword/sentiment auto-triggers removed; consent-to-contact restriction
  removed; NPS/CSAT made optional at launch; custom theme-linked questions corrected to feed
  the theme average; client-type restricted to Group company; theme bars show distinct
  respondent counts; a scope-aware respondent-level drawer added. Verified by script syntax
  check and a headless DOM run (all routes × 3 roles, case transitions, metric rules); **live
  browser verification was NOT run** — see Next work item 4.
- **17 Dec — reconciliation merged to `main`** via PR #2 (merge commit `b0c121a`); the
  feature branch was deleted. Local `main` is clean and up to date.
- **17 Dec — specification and tickets published** to GitHub Issues on
  `kunalagarwal0210/Customer-Feedback-360` via the `to-spec` and `to-tickets` skills.
  Spec #3 covers all of P1 with a single testing seam (the domain rules engine);
  eleven `ready-for-agent` tickets (#4–#14) are its sub-issues with dependency edges.
  See "Specification and tickets" below. This was the state before foundation work.
- **18 Dec — foundation status verified:** `feat/foundation` and its remote point
  to `0694085`; the foundation worktree is clean. PR #16 adds Next.js 15 App Router,
  React 19, strict TypeScript, Tailwind v4 and Vitest; stack/commands are documented
  in its README and `docs/adr/0001-stack.md`. It includes typed domain records,
  default settings, organisation-scope visibility, CSAT/NPS calculations, a
  repository port with deterministic in-memory fixtures, default-off feature
  flags, and a role-switching routing shell with theme support. PostgreSQL +
  Drizzle are selected but not wired; storage remains non-persistent and the
  role picker is not production authentication. `canView` checks organisation
  scope only, not role permissions. See verification notes below.

## Current product decisions to preserve

Use the editable PRD for complete rules. These replace the earlier baseline:

- Five roles: GCC leadership sees its created surveys; CRM sees assigned-business
  data; CEO Office has organisation-wide access and manages configuration,
  themes, templates and contacts; CEO has organisation-wide access; Customer is
  the employee-only role. All four staff roles create surveys. Everyone logged
  in can use Talk to Waani.
- No respondent confidentiality option. CEO-created surveys and all their
  responses, cases, insights, exports and dashboard contributions are visible
  only to the creating CEO profile. Invited respondents can submit their forms.
  A disabled CEO's future sends pause; restricted data transfers only explicitly
  to a replacement CEO profile.
- Theme library has themes and descriptions only, no question bank or persona
  library. Five centrally managed templates; no personal templates. Create with
  AI or templates, with Copy on the floated-surveys view.
- Both creation routes produce one question per theme with separate 1–5/N/A
  ratings for every selected department and a theme comment box. Creators can
  edit wording, reorder themes and change departments. No extra question types
  or conditional branches. Respondents see one theme per screen with Back/Next
  and progress, then optional NPS/CSAT for each department, both with N/A.
- N/A completes a row but does not affect scores or trigger cases/probes.
  All-N/A submissions count for participation. Theme means pool valid ratings
  equally with department breakdowns. Leadership NPS uses the latest valid
  answer per person per department in the period; CSAT counts every valid answer.
  Retain small-sample labels below five and comparison limits from the PRD.
- At most two optional probes per survey response across theme and department
  NPS/CSAT measures. Theme probes follow rating completion, use low ratings 1–2,
  follow display order and name the department. Preserve fallback and masking.
- One case per department per submitted response, combining theme ratings 1–2,
  department NPS 0–6, department CSAT 1–2 and attributed negative comments.
  Other departments/responses create separate cases. Ordinary cases default to
  the creator; department attribution alone grants no access. Open/In progress/
  Closed, separate acknowledgement, closure action/date and reopen remain.
- Waani classifies comments from the selected department list. Unclear negative
  comments wait under Needs review without a department-less case. CEO Office
  reviews ordinary surveys; creating CEO reviews CEO surveys. Assignment creates
  or reuses the response/department case. Mixed comments get separate sentiment
  by department. AI retries/corrections do not duplicate or silently delete cases.
- Distribution lists replace Accounts/Segments navigation. CEO Office imports
  Excel/CSV contacts and makes manual corrections until WelPRO arrives. Creators
  save filtered lists; AI uses existing classifications, with CEO Office approval
  for corrections/new values.
- Send now, Schedule once and daily/weekly/monthly recurring schedules are P1.
  Each recurrence resolves current list membership and latest saved content;
  retain historical send snapshots internally. No wave-management screens or
  cross-survey recipient/fatigue validation in P1. People can get multiple surveys.
  Earlier links stay valid to their own expiry. Defaults: seven-day expiry,
  one day-three reminder, Asia/Kolkata; configurable by creator.
- Email/WhatsApp for the same person/send share one logical invitation and one
  submission, counted once. Submitting stops reminders on both. Fixed WhatsApp
  wording is in the PRD; use Waani consistently. Standalone P1 providers are
  allowed; enterprise integrations are Phase 2.
- Talk to Waani accepts complaints, concerns and appreciation without a survey,
  supports voice/text and structured fallback, prefills editable employee details,
  and requires editable-summary review and explicit submission. Create one case
  per selected department for CEO Office triage. Store submitted text, no raw
  audio. Employees see their own feedback/status/final action, not internal notes.
- Default case targets: two working days to acknowledge, five to close, from
  submission. CEO Office configures working days/holidays and targets.
- Home: key survey insights, pending case actions and next scheduled surveys.
  Minimal text, tooltips, modal steps for creation/audience/scheduling. Text
  insights are under Dashboard; cases under Responses via case IDs, with the
  AI followups label. Preserve accessibility, mobile and light/dark design tokens.
- Phase 2: WelPRO ticketing, WELPRO, enterprise WAANI, SSO, Outlook, Teams and
  email integration/inbound feedback intake, wave sharing and sent-survey checks.
  CEO dashboard design and Customer/Process health formulas await the user.

## Resume in the next session

1. Read AGENTS.md, this handoff, the editable PRD and the CR record, including
   rounds 1–5. Use simple, fifth-grade English with the user.
2. The main feature questions are answered. Obtain the final shared-understanding
   confirmation required by `.claude/skills/grill-me/SKILL.md`; do not restart
   the questionnaire. Pending setup: providers/sender credentials, AI budget,
   submitted-text retention, operational support, approved Waani image and the
   user-supplied CEO dashboard design/formulas. These are not invented decisions.
3. Preserve the local documentation edits on `docs/cr-prd-update`. They have not
   been committed or pushed. Do not overwrite untracked `docs/superpowers/`.
4. After confirmation, reconcile affected requirement IDs and acceptance checks,
   then update the PDF/prototype and specification/ticket plan as authorised.
   Existing GitHub #3 and #4–#14 describe the earlier product; do not build from
   them unchanged. Read local to-spec/to-tickets instructions if invoked.
5. Reassess foundation PR #16 against the revised roles/metrics before merging.
   Last checked it was open; recheck GitHub rather than assuming that is current.
   Do not merge it just because documentation changed.
6. Live browser verification of both the earlier reconciled prototype and the
   foundation shell remains pending: desktop/mobile, keyboard and both themes.

## Specification and tickets

Published to GitHub Issues on `kunalagarwal0210/Customer-Feedback-360`, all labelled
`ready-for-agent`:

- **Spec #3** — Feedback Pulse P1 product specification (PRD v2). Scope: all of P1.
  Single testing seam: the pure **domain rules engine** (metric aggregation, case
  lifecycle, audience/segment, probe policy), with the UI as a thin renderer.
- **Tickets #4–#14** — tracer-bullet vertical slices, sub-issues of #3, in
  dependency order:
  - #4 Foundation — stack, domain-engine seam & shell *(no blockers)*
  - #5 Theme & question library *(#4)*
  - #6 Survey builder core *(#4, #5)*
  - #7 Create routes — AI draft, templates, copy *(#5, #6)*
  - #8 Audience & segments *(#4)*
  - #9 Scheduling, delivery & link lifecycle *(#6, #8)*
  - #10 Respondent experience & AI probes *(#6, #9)*
  - #11 Follow-up cases (closed loop) *(#10)*
  - #12 Responses & text insights *(#10)*
  - #13 Metrics & dashboards *(#10, #11)*
  - #14 Admin settings, audit log & staff auth *(#4)*

Current frontier: **#4 implemented, awaiting completion/merge of PR #16**, then
**{#5, #8, #14}** become unblocked. The selected stack is documented in the
foundation branch's `README.md` and `docs/adr/0001-stack.md`; those files have not
yet landed on `main` at the last check. The user has now supplied the changes;
revise this earlier dependency plan before downstream work.

## Verification and repository status at handoff

The v2 PDF's five new pages were rendered and visually inspected; the 58-page
v1 appendix is labelled historical. The prototype's JavaScript passed a syntax
check. A browser check confirmed the main dashboard loaded and displayed theme
averages out of five. Focused temporary checks passed for theme mean and counts,
latest-response NPS and overall-only low-score case triggering. These checks
do **not** establish that all prototype flows are complete or correct. Temporary
test and rendering files were removed.

Foundation verification is **reported by PR #16, not rerun in this handoff update**:
19 Vitest tests passed and the production build compiled with five prerendered
routes (a non-blocking Manrope font-link warning was reported). The PR description
reports an independent cold review and a follow-up clarification of `canView`.
GitHub has no submitted PR reviews; its Vercel status and Vercel Preview Comments
check both show success. These checks do not replace the pending live browser
verification of either the shell or the reconciled prototype.

Current local session state: branch `docs/cr-prd-update`, based on `origin/main`.
Modified tracked files: `Feedback Pulse PRD v2.0.md` and `docs/HANDOFF.md`.
New untracked decision record: `docs/CHANGE-REQUESTS-2026-12-18.md` (preserve and
include with the documentation when committing). Existing untracked
`docs/superpowers/` is unrelated and must be preserved/excluded from this change.
No CR documentation changes have been committed, pushed or merged. The earlier
handoff-only PR #17 was merged to main at `d9ba4de` before these CR edits.

Foundation was last checked at `0694085` in the separate worktree, clean and
synced to its remote. No application build or tests were run for this Markdown
update. `git diff --check` passes. The editable PRD and this handoff include all
five rounds; PDF/prototype/reconciliation/GitHub issues still need revision.
Final full-plan confirmation is pending. Recheck branch/worktree/PR status on
resume; historical verification above does not establish current readiness.
