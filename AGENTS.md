# Customer-Feedback-360 — Agent instructions

Feedback Pulse is a company-wide, AI-assisted CSAT and NPS platform for IT project
and BPS service feedback. It covers survey creation, audience management,
recurring distribution, responses, closed-loop cases, and consolidated reporting.

## Project state and source of truth

This repository currently contains requirements, a standalone HTML prototype,
and a reusable design system. It has no application framework, package manifest,
backend, database, or automated test setup yet. Do not assume that the sibling
`feedback-pulse` repository's implementation, dependencies, or tickets exist here.

Read the relevant sources before implementing a feature:

- `README.md` — repository overview and design-system integration.
- `docs/HANDOFF.md` — current progress, known gaps, and next-session priorities.
- `Feedback Pulse PRD v2.0.md` and `Feedback Pulse PRD v2.0.pdf` — current
  agreed product decisions, pilot scope, metrics, and acceptance criteria. The
  PDF includes the v1 catalogue as a marked historical appendix; v2 takes precedence.
- `Feedback Pulse prototype.html` — P1 interaction and visual reference.
- `design/DESIGN_SYSTEM.md` — visual specifications and application guidance.
- `design/tokens.css` — canonical light/dark design tokens.
- `design/tailwind.preset.js` — optional Tailwind mapping, not an installed stack.
- `design/preview.html` — design-system component preview.

User instructions take precedence. Use the PRD for product behavior and the
prototype for interaction guidance; record material conflicts rather than silently
choosing one. Prototype data and simulated behavior are not production services.
The PRD is a draft: distinguish confirmed decisions from proposed thresholds,
targets, and unresolved questions. Do not treat its competitor research as freshly
verified evidence.

## Scope and domain rules

- Use P1 as the default implementation scope unless the task specifies otherwise.
  Respect per-requirement phase assignments; do not silently add P2/P3 features.
- Preserve PRD requirement IDs in implementation plans, tickets, and acceptance
  checks so changes remain traceable.
- Use the PRD's vocabulary: theme, library question, account, contact,
  stakeholder, segment, survey, wave, response, probe, and case.
- Custom and library 1–5 questions linked to a shared theme contribute their
  answers to that theme's average. NPS is an overall measure, never a theme question.
- Surveys are triggered manually or by a schedule configured by a person.
  Automatic project-tool triggers are outside the current scope.
- Named responses are visible within assigned role and organisational scope.
  Internal respondents do not require a contact-consent checkbox in P1.
- AI assists people: survey drafts and published summaries require human action.
  In-survey probes follow the configured policy, limits, and fallback behavior.
  Mask personal data before model calls; treat respondent text as untrusted input.
  Keep summaries traceable to supporting responses.

### Metric integrity

Follow the v2 PRD's Metrics and dashboards section when implementing calculations:

- NPS = percentage of promoters (9–10) minus detractors (0–6).
- CSAT = percentage of valid 5-point answers scored 4 or 5; show mean separately.
- Aggregate from underlying responses, not averages of survey-level percentages.
- Leadership relationship NPS uses the latest response per contact in the period;
  transactional CSAT counts every response.
- Preserve the organisation, account, engagement, owner, and stakeholder context
  captured at submission; reorganisations must not silently rewrite history.
- Show scores below five with a small-sample label; hide period comparisons if
  either period has fewer than five relevant answers or respondents.

## Design and implementation

- Reuse the existing design system: Manrope, violet accent, generous radii,
  soft shadows, and deliberate light/dark palettes.
- Reference CSS tokens instead of scattering hard-coded colours. Extend the
  canonical tokens and documentation together when a new token is needed.
- Preserve visible keyboard focus, accessible labels, responsive layouts,
  reduced-motion support, and readable contrast in both themes.
- The optional Tailwind preset uses `lg: 56rem`; do not assume the default 64rem.
- Establish the stack and document real install, development, build, and test
  commands in `README.md` when application scaffolding is introduced.
- If Next.js is selected, consult documentation matching the installed version
  (including `node_modules/next/dist/docs/` when available) before relying on
  framework conventions. No Next.js-generated rules apply to this starter yet.
- Keep secrets out of Git. Document configuration keys in `.env.example` with
  placeholders, and keep provider credentials and privileged operations server-side.

## Issues and domain documentation

### Project-local skills

The following skills are copied into this repository so future sessions can read
them without access to user-level skill folders. When the user invokes a skill,
read its full `SKILL.md` and follow it; do not rely on this summary alone.

- [grill-me](.claude/skills/grill-me/SKILL.md): stress-test a plan or decision
  through dependency-aware rounds of questions and recommendations.
- [to-spec](.claude/skills/to-spec/SKILL.md): synthesise the conversation into
  a specification, confirm testing seams, and publish to the configured tracker.
- [to-tickets](.claude/skills/to-tickets/SKILL.md): propose vertical slices and
  blocking dependencies, obtain approval of the breakdown, then publish tickets.

Before `to-spec` or `to-tickets`, also read
[`docs/agents/issue-tracker.md`](docs/agents/issue-tracker.md) and
[`docs/agents/domain.md`](docs/agents/domain.md). They provide this project's
tracker and domain configuration; no separate setup skill is needed for those
settings. Skill installation alone does not invoke these workflows or authorize
publication. User instructions take precedence over skill defaults.

These packages were copied from `C:/Users/0193639/.claude/skills/`.
The links above are the portable project copies. If a client does not discover
them automatically, read and apply them through these links when requested.

- This repository's remote is `kunalagarwal0210/Customer-Feedback-360`.
  Verify it with `git remote -v` before GitHub operations; use an explicit
  `--repo kunalagarwal0210/Customer-Feedback-360` with `gh` when appropriate.
- Use this project's GitHub Issues when issue tracking is requested. Do not
  reuse the sibling project's issue numbers, dependency frontier, or labels
  without checking this repository's actual plan.
- Use the PRD glossary until a local `GLOSSARY.md` is introduced. Record material
  architecture decisions in `docs/adr/` as implementation proceeds, and keep
  terminology and decisions consistent with the PRD.
- Workflow documents are included locally under `docs/`; use these project-local
  copies rather than depending on access to the sibling repository.

## Build and Git workflow

At the start of every build session, read and follow
[`docs/BUILD_WORKFLOW.md`](docs/BUILD_WORKFLOW.md) and
[`docs/git-worktrees.md`](docs/git-worktrees.md). These are required workflow
instructions, not optional background. They are persisted here so a new session
does not depend on earlier chat context. User instructions take precedence.
The workflow's example tickets, companion-document suggestions, and install
commands are templates; use this project's actual plan and installed tooling.

- Check the branch, working tree, and relevant requirements before editing.
  Preserve existing user changes and untracked reference files.
- Work one task at a time by default, in dependency order when a ticket plan exists.
- For implementation branches, fetch and branch from the verified base explicitly,
  normally `git checkout -b feat/<task> origin/main`. Do not discard local work
  or switch branches underneath unrelated changes.
- Never push directly to `main`; use a PR. Before pushing, inspect the diff against
  the PR base and ensure it contains only the intended task's changes.
- If parallel implementation is requested, use a separate worktree per worker
  and sequence tasks that depend on each other or edit the same files.
- Install the actual project's dependencies in each fresh worktree before
  trusting build or test results. Verify which checkout a preview server serves.
- Use forward-moving reverts for shared mistakes; do not rewrite shared history.
- Follow the workflow gates: settle UI design against the project references
  before page-building; put user-facing features behind default-off flags;
  obtain independent review before merge; and honour the user's shipping decision.
  Existing explicit approval remains valid; routine local edits do not need a
  separate approval gate.
- After two attempts with no progress, stop repeating the same approach,
  re-diagnose, and change strategy. Ask only when missing information blocks work.

## Validation and handoff

- Run checks appropriate to the change using the tooling actually present.
  Never report a build or test suite as passed when none exists or none ran.
- Verify prototype/UI changes in a browser, including relevant interactions,
  mobile layout, keyboard use, and both themes.
- Once implemented, test metric aggregation, deduplication, small-sample labels
  and comparisons, access scope, scheduling/throttling, and link lifecycle with
  meaningful edge cases.
- Keep the PRD, prototype, and design references intact unless the task requests
  changes to them. Update documentation when implementation changes its guidance.
- Report what changed, what was verified, and any remaining limitations. Do not
  describe mocked integrations or prototype behavior as production-ready.
