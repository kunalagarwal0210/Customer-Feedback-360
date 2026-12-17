# Project handoff — 17 December 2026

## Start here

Read [`AGENTS.md`](../AGENTS.md) first, including its instructions to read
[`BUILD_WORKFLOW.md`](BUILD_WORKFLOW.md) and
[`git-worktrees.md`](git-worktrees.md). Then read the current
[`Feedback Pulse PRD v2.0.md`](../Feedback%20Pulse%20PRD%20v2.0.md) and inspect
the current working tree before changing anything. The v2 PDF contains the same
agreed v2 decisions followed by the original v1 PRD as a clearly marked
historical appendix. V2 takes precedence over conflicting v1 material.

## Current state

The repository is a requirements, design-system and prototype starter. There is
no application package, backend, database, installed application stack or
automated project test suite yet. The standalone
[`Feedback Pulse prototype.html`](../Feedback%20Pulse%20prototype.html) uses
illustrative in-browser data and simulated interactions; it is not a production
application or a connected pilot.

The user wants a new project using the design already loaded in `design/`. Leave
the separate `D:\Builders Folder\feedback-pulse` application as it is; no v1
application migration is in P1. The product review used the project-local
`grill-me` skill. The agreed product decisions were captured in the v2 PRD.

**The prototype update is not yet complete: some older screens and case-status
interactions still reflect the v1 workflow. The PRD is the current source of
truth while those screens receive a further pass.** Do not use the prototype as
the sole specification or assume all v2 requirements are implemented in it.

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

## Product decisions to preserve

- P1 is largely required and serves internal Group-company stakeholders. Run a
  complete pilot before the company-wide rollout decision. The user will provide
  a personal email/domain, dummy contacts and respondent data, and a personal AI
  key for a separate pilot environment; do not request or store credentials in Git.
- Staff use email and password initially; corporate SSO is deferred. Respondents
  use unique links that can be reopened until expiry or submission and become
  single-use only upon submission. Unsubmitted answers are not saved or acted on.
- A person belongs to one company and department at a time and may participate
  in multiple projects. Capture the response's organisational context so later
  moves do not rewrite history. Named responses are visible within assigned role
  and organisational scope; no internal contact-consent checkbox is required.
- Owners may use templates or create surveys from scratch, add custom questions,
  and choose NPS, CSAT, both or neither. CX admins govern shared themes and
  organisation-wide templates. Owners can save personal templates.
- Leadership theme scores are pooled averages of all valid linked 1–5 answers,
  including custom questions, with answer and distinct respondent counts. NPS
  is an overall service measure and is never linked to a theme. Overall CSAT is
  the percentage of valid answers scored 4–5, with its mean also displayed.
- Show scores with fewer than five relevant answers/respondents and label them
  as a small sample; hide period comparisons if either period has fewer than five.
- Low overall NPS (0–6) or overall CSAT (1–2) creates one case per submitted
  response, combining both triggers if applicable. Low theme scores may prompt
  an optional in-survey probe but do not automatically create a case. Cases
  default to the survey owner; closing requires an action/outcome and closure date.
- Support individual and segment selection, recipient deduplication, global
  fatigue controls, email invitations/reminders, one-time and recurring waves,
  and preserved historical wave versions. AI assists; it does not publish or
  send surveys. Core workflows must remain usable if AI is unavailable.

## Next work

1. ~~Perform the unfinished prototype pass against the complete v2 PRD… reconcile the
   case inbox/detail status flow with **Open → In progress → Closed**, separate
   acknowledgement, required closure outcome/date, and reopening.~~ **Done 17 Dec**
   (branch `feat/v2-prototype-reconciliation`).
2. ~~Check remaining v1 wording and behaviour throughout the prototype: consent
   restrictions, confidentiality claims, small-sample suppression/comparisons,
   theme-score formatting/counts, internal-only audience, optional NPS/CSAT,
   per-response case creation, survey-wide probe cap, link/partial-response
   behaviour, respondent-level navigation and access scope.~~ **Done 17 Dec.**
   Treat the reconciliation doc's defect list as thorough but not exhaustive — a
   fresh screen-by-screen review in a browser is still worthwhile.
3. ~~Review and reconcile affected v1 requirement IDs and acceptance criteria
   against v2 before implementation tickets are written.~~ **Done 17 Dec** —
   see [`docs/v2-requirement-reconciliation.md`](v2-requirement-reconciliation.md).
   Still TODO before tickets: re-cite the prototype's illustrative inline
   requirement IDs precisely, and reconcile the remaining non-affected v1 IDs.
4. **(Pending — not yet done.)** Verify prototype changes in a browser, including relevant interactions,
   desktop and mobile layouts, keyboard use and both themes. Be explicit about
   which capabilities remain mock-only or have not been verified.
5. When implementation is requested, follow the local workflow documents,
   establish and document the actual stack, and use the v2 PRD and design system.

## Verification and repository status at handoff

The v2 PDF's five new pages were rendered and visually inspected; the 58-page
v1 appendix is labelled historical. The prototype's JavaScript passed a syntax
check. A browser check confirmed the main dashboard loaded and displayed theme
averages out of five. Focused temporary checks passed for theme mean and counts,
latest-response NPS and overall-only low-score case triggering. These checks
do **not** establish that all prototype flows are complete or correct. Temporary
test and rendering files were removed.

At handoff, the new `AGENTS.md`, local skills, `docs/`, both PRD files and the
HTML prototype were untracked. The original v1 PDF was also untracked. Preserve
all of them; no commit or push was made during this work. Recheck `git status`
at the start of the next session because the working tree may have changed.
