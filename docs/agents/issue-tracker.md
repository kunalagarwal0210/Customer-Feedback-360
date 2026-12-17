# Issue tracker

This project's tracker is GitHub Issues on `kunalagarwal0210/Customer-Feedback-360`.
Use the `gh` CLI with an explicit `--repo` for issue commands. Verify the remote
before writing; never publish into the sibling `feedback-pulse` repository.

Read `AGENTS.md`, `docs/BUILD_WORKFLOW.md`, and `docs/agents/domain.md` before
synthesising specs or tickets. Map requirements to the PRD's stable IDs and phases.

## Skill configuration

- `to-spec` publishes a specification issue when explicitly invoked, unless the
  user requests a local draft. Follow its testing-seam confirmation step.
- `to-tickets` presents a dependency-ordered breakdown first, then publishes
  after the user approves it. Do not modify or close the parent issue.
- Installing or reading these skills does not authorize publishing issues.
- Use the `ready-for-agent` label for published specs and approved tickets.
  Check existing labels first; if missing, create it as part of an authorized
  publishing workflow, with description "Spec/issue is ready for an agent to implement".
  No labels or issues were created during skill installation.
- Publish one issue per ticket, blockers first. Use native dependency and
  sub-issue relationships where supported by the available GitHub tooling.
  Verify current CLI/API support rather than inventing commands. If native
  blocking links are unavailable, put real issue references in `Blocked by`.
- Pass multiline issue bodies through a UTF-8 file with `--body-file`.
- If the user requests local tickets, use the skill's one-file-per-ticket format
  under `.scratch/<feature-slug>/issues/` instead of publishing to GitHub.

No ticket numbers, dependency frontier, or other triage labels are preconfigured.
Discover the actual project state when the skill is invoked.
