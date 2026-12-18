# Feedback Pulse — Product Requirements v2.0

**Status:** Draft for product and stakeholder review

**Date:** 18 December 2026 — confirmed change-request revision

**Scope:** New, independent internal Group-company feedback application; P1 pilot first.

## How to use this version

This document records the agreed v2 product decisions and supersedes conflicting provisions in the v1.0 PRD, including its requirements, wireframes, acceptance criteria, glossary and release plan. The original v1 catalogue remains the baseline for requirements not changed below; retain its IDs and priorities where consistent. The v1 document is included as a historical appendix in the accompanying PDF, not as an overriding specification. Requirements marked proposed or subject to confirmation remain open until explicitly decided. If an old requirement depends on a superseded provision, apply the v2 behavior instead of the old dependency. Review the detailed catalogue and reconcile affected IDs during implementation planning.

The confirmed 18 December decisions below supersede conflicting earlier v2 text.
See [the CR record](docs/CHANGE-REQUESTS-2026-12-18.md) for change IDs CR-01–CR-16.
The PDF remains the 17 December snapshot and does not yet include this revision.
The prototype, reconciliation mapping and published specification/tickets also
await revision after the current grill-me review; they are not evidence that these
changes have been implemented. Existing v1 requirement IDs remain traceable;
CR IDs supplement rather than replace them.

## Product intent and outcomes

Enable IT project and BPS service teams to create and run flexible surveys, understand stakeholder feedback, and follow through on low scores. Make survey creation easy while making follow-up accountable. Give leadership a useful, drillable view of satisfaction, theme scores, survey participation and cases.

P1 is substantially required. First prove the complete workflow in a pilot, then make a separate company-wide readiness decision. Serve internal Group-company stakeholders in P1. External clients are outside P1. This is a new application that reuses the design assets in this project. Do not modify or migrate the existing Feedback Pulse application or its data in P1.

## Pilot and accounts

- Use a separate pilot environment, dummy stakeholder and respondent data, test email addresses, a personal sender domain or email service and a personal AI key supplied by the product owner. Do not put credentials in source control.
- Staff sign in using email and password for the pilot. Store password hashes, never readable passwords. Admins invite or create users, assign roles and organisational scope; users set and reset passwords through expiring links. Corporate Microsoft/Entra SSO is deferred until available.
- The pilot sends actual invitations and reminders to test addresses. Preserve pilot configuration or templates for reuse only if requested; start rollout with a clean dataset.
- The five role names are Customer Relation Manager (CRM), CEO Office, GCC leadership, CEO and Customer. CRM, CEO Office, GCC leadership and CEO can all create surveys. GCC leadership sees its own created surveys and associated data; CRM sees data for its assigned businesses; CEO Office and CEO see organisation-wide data, subject to the CEO-created-survey restriction below. CEO Office administers themes, templates and configuration. Customer is the employee-only role with Talk to Waani access.
- Remove respondent-selected confidentiality from surveys and Talk to Waani. Surveys created from the CEO profile are visible only to that creating profile in the management application, overriding CEO Office's organisation-wide access. This restriction includes responses, cases, AI insights, exports and dashboard contributions; other staff must not discover the survey through derived views. Intended recipients can open and submit their own invited form. CEO-case notifications and succession/delegation must preserve this restriction. No internal contact-consent checkbox is required.
- Talk to Waani is available to everyone who logs in. Employees without creator permissions see only this experience; creator roles retain their authorised workspace access.
- If a CEO account is disabled, pause its future scheduled sends and keep its
  surveys/cases restricted until explicit transfer to a replacement CEO profile.
  Do not automatically grant CEO Office access.

## Organisation and contacts

- A person belongs to one Group company and one department at a time and may participate in multiple projects. A service or project is selected in the survey context. Provide pre-created **Distribution lists** and let creators save custom lists from available contacts, filtering by Function, Custom Business, location, Custom Designation and other available contact attributes. Remove Accounts from audience navigation. Until Phase 2 WelPRO integration, CEO Office loads and maintains shared contacts using Excel/CSV import and manual corrections. Creators build distribution lists from those contacts without independently changing organisational classifications.
- Snapshot the company, department, project or service, owner and relevant stakeholder context on each submitted response. Later organisational moves do not rewrite historical results.
- Deduplicate selected recipients within a send, preview the audience, and explain invalid-contact exclusions. A failed delivery can be corrected and resent without counting the failed attempt as delivered. Remove cross-survey recipient validation/resting-period restrictions from the current phase: all respondents may receive multiple surveys. Validation against previously sent surveys is deferred to the next phase. This does not remove access checks, within-send deduplication or invitation validity rules.
- Capture the department being rated separately from the respondent's department. Preserve both contexts with submitted ratings; organisational changes must not rewrite either historical context.

## Survey creation and delivery

**Round 3 clarification:** NPS and CSAT are optional measures **for each selected
department**, not one combined score for the whole survey. All earlier references
to "overall" NPS/CSAT mean that department's overall measure, separate from themes.

- Two creation entry points: **Create with AI** and **Create with templates**. Move Copy survey to the floated-surveys view alongside survey summaries, active status and scores. Preserve the Surveys page except for requested changes. A separate scratch entry point is no longer part of this flow.
- The theme library contains themes and descriptions only: no linked questions or question bank. The follow-up supersedes the initially proposed persona-library replacement. CEO Office governs themes and **five centrally managed templates**, with concise AI explanations of covered areas. No personal-template saving in this phase. Templates preselect themes and wording; creators select departments. Both creation routes produce the same theme-by-department structure, including optional department NPS/CSAT.
- In AI creation, select departments, themes and other relevant context (reason, audience and service type), then enter a prompt. Generate one question per selected theme, with all selected departments listed for separate ratings within that theme. Add a comment area at the bottom of each theme section. This replaces generation of multiple independent questions per theme. AI suggests classifications from existing organisational values only; CEO Office approves corrections or new values. AI must not silently create departments, businesses or designations.
- Each department rating uses **1–5 or Not applicable**. N/A completes that row but is excluded from score calculations and valid-rating counts; it is not zero and does not trigger low-score probes. After completing a theme's department ratings, allow optional probing if enabled. Exact eligibility and limits are discussed below.
- Show respondents one theme per screen with all selected departments, its
  comment box, Back/Next controls and a progress bar. Ask department NPS/CSAT
  once at the end, after themes, according to the creator's selection. Both
  department measures include Not applicable.
- The creator can include department NPS, department CSAT, both or neither. Before sending, creators may edit theme-question wording, reorder selected themes and change departments while retaining the fixed rating structure. No additional free-form question types or conditional question branches in this phase; theme comments and optional probes remain. Retain preview and human review before publishing/sending. AI never sends autonomously.
- Send immediately, schedule once or **recur in the current phase** with daily, weekly and monthly schedules. Creators may pause or stop schedules. Each recurrence uses the latest saved content and resolves current distribution-list membership. Preserve earlier content/recipients internally and issue fresh links without wave-management screens. Earlier links remain usable until their own expiry even after another send; each can be submitted once. Default to seven-day expiry and one reminder after three days, only for non-submitters; creators can change these settings. Use the organisation timezone, initially Asia/Kolkata. Wave-based sharing and cross-survey recipient validation remain deferred.
- Personal invitation links permit one submission and expire with their configured delivery validity. Opening or revisiting does not consume a link; successful submission does. No unsubmitted survey answers are persisted or acted on, and revisiting an unfinished form starts it again. Invitation delivery/reminder state may be maintained.
- Current survey distribution channels are **WhatsApp and email**. WhatsApp message redefinition is disabled and uses the fixed preview below. Use standalone email, WhatsApp and voice/AI providers in P1, with adapters for later enterprise integrations. Specific providers remain to be selected; the Phase 2 enterprise systems must not be silently promoted into P1 dependencies.
- Email and WhatsApp delivery of the same survey send to the same person share
  one logical invitation and response. Either channel can be used to submit
  once; submission stops reminders on both. Track channel delivery separately
  without counting the recipient twice in response-rate calculations.

### Fixed WhatsApp preview

The user confirmed Waani as the single spelling, including this fixed message:

```text
Hello {{1}}
Greetings from Waani.
We'd value your feedback on our {{2}}. It takes about 2 minutes, and your responses help us improve how we work with you.
Please share your feedback here: [Form link]
Thank you for your time and support.
Regards,
Waani
```

Placeholder mappings remain to be specified; the form link is recipient-specific.

## AI probes and response handling

- Enabled theme probes follow completion of department ratings within a theme. Department ratings of 1–2 qualify; follow theme/department display order and name the department concerned. Allow at most **two optional probes across the entire survey response**, including eligible low department NPS/CSAT probes within that same cap. N/A never triggers a probe. Probes remain neutral, with a predefined fallback, admin kill switch and personal-data masking. Treat respondent text as untrusted. In-survey AI processing remains transient; do not persist partial survey answers.
- For surveys, only submission creates a response, analytics and any qualifying case. Retain original comments; suggest themes and positive, neutral or negative sentiment after submission, with authorised correction. A comment can have several themes but counts once in overall comment/sentiment totals. Standalone Talk to Waani and future email intake require their own completion rules.
- In Responses, label the relevant content **AI followups** and show any linked case ID with access to case history/status. Record response source, including Survey, Voice or Email as applicable. Do not present planned channels as connected services.
- Allow submission when every department rating is N/A. Count participation,
  but exclude N/A from scores. Evaluate actual comments or department NPS/CSAT
  normally; N/A alone creates neither probes nor cases.
- Create numeric-triggered cases even if AI comment analysis fails. Retry later
  and add findings to the relevant department case or create the missing case.
  Record corrections to AI findings rather than silently deleting a case.
- Do not require respondents to choose a department for theme comments. AI
  classifies comments using only the survey's selected department list. If it
  cannot identify the department, park the comment for CEO Office triage rather
  than guessing or inventing a department. For CEO-created surveys, only the
  creating CEO profile reviews these comments; CEO Office has no access.
- Unattributed negative comments appear under **Needs review** in Responses.
  Do not create a department-less case. Once the authorised reviewer selects
  the department from the survey list, create that response's department case
  or add the comment to its existing case. Existing submission-based case
  targets still apply; review must not silently reset their start time.
- Analyse mixed comments separately by department. For example, "IT was helpful,
  but HR did not reply" is positive for IT and negative for HR. Create only the
  HR case unless IT has another qualifying trigger, such as a low rating.
  Preserve the source comment and its department-specific findings.
- On-demand AI summaries reflect the selected filters and show supporting source comments. Label AI-generated output; a user reviews it before including it in an export or report. If AI is unavailable or exhausted, core creation, delivery, submission, reporting and cases remain usable. Mark AI work unavailable or pending and offer retry.

## Follow-up cases

- Create at most **one case per affected department per submitted response**, combining qualifying feedback across themes/questions. Different departments and different responses produce separate cases. Qualifying triggers: theme department rating **1–2**, department NPS **0–6**, department CSAT **1–2**, or negative feedback attributed to that department. Rating 3 or N/A alone does not qualify. NPS/CSAT identify their own department. AI uses only selected departments for comments; unidentified departments go to CEO Office review, or creating-CEO review for CEO-private surveys. NPS is never a theme question.
- Ordinary survey cases default to the survey creator until reassigned by an authorised user. The affected department does not itself grant access to departmental staff. Talk to Waani cases start with CEO Office triage. CEO-created-survey cases remain within the creating CEO profile's restricted scope. Show stakeholder, trigger reason, affected department, owner, status, due date and overdue indication where authorised. Use Open, In progress and Closed, with reopen and separate acknowledgement.
- CEO Office manages case targets, working days and holidays. Default to **two working days to acknowledge and five working days to close**, both measured from submission, including standalone feedback. Notify authorised owners of new/overdue cases; due-date changes require a recorded reason. Closure requires an action/outcome and closure date; root cause and notes are optional.
- Owners can record calls or meetings already held. Automatic case-related outbound messages are outside P1; invitation and reminder emails remain in scope. An admin can transfer surveys, schedules and open cases when an owner leaves. Flag inactive ownership and pause schedules with no active owner.

## Metrics and dashboards

- **Theme score:** every valid department rating contributes equally to the pooled theme mean, shown out of five with valid-rating and distinct-respondent counts and a department breakdown. Exclude N/A. Never average survey-level percentages or give department averages equal weight regardless of their underlying rating counts. NPS is not a theme question.
- **Department CSAT:** percentage of valid 1–5 CSAT answers for that department scoring 4 or 5, alongside its mean out of 5. Exclude skipped/N/A answers and count every valid response for the department.
- **Department NPS:** percentage scoring 9–10 minus percentage scoring 0–6 on recommendation of that department (0–10), with respondent counts. Leadership reporting uses the latest valid NPS answer per person **per department** in the selected period. Individual survey reports retain their own results. CSAT continues to count every valid answer.
- **Response rate:** completed logical invitations divided by delivered logical invitations for the selected reporting scope. Count the same person's email/WhatsApp delivery for one send once; at least one successful channel delivery qualifies it as delivered. Exclude invitations where all deliveries failed or were suppressed. Recurring sends remain separate invitation opportunities. Voice/inbound-email feedback must not inflate survey participation or numeric NPS/CSAT without actual valid ratings.
- Show results even for small samples. Label fewer than five answers/respondents, as appropriate to the metric, **Small sample**. Hide period-over-period changes if either period has fewer than five relevant answers/respondents. Never treat skipped values as low ratings.
- Home focuses on key survey insights, respective pending actions/cases and next scheduled surveys. Do not expand it with the earlier suggested reminder/re-release/DL-refresh cards without reconciling the user's later reduced scope.
- Dashboard provides scoped metrics and drill-downs; text insights belong under Dashboard (from the sentiment index), not a separate sidebar item. Cases belong under Responses, reached from linked case IDs, not a separate sidebar item. Filters retain company, business, respondent department, rated department, service/project, survey, owner, theme, respondent and period where applicable.
- A separate CEO dashboard is requested, including Customer health and Process health scores. The user will supply the design later; formulas and weights are not yet approved.
- Export survey responses, cases and dashboard data to Excel or CSV within access scope. Include active filters, reporting period and export time.

## Talk to Waani, design and phase boundaries

- Talk to Waani is a standalone logged-in employee experience for complaints,
  appreciation and concerns without answering a survey. AI voice listening,
  transcription and probing gather company, employee department, department
  concerned and issue details. Prefill known company/department information and
  let the employee correct it. Show an editable summary and require explicit
  submission before creating a case. There is no confidentiality option.
  CEO Office triages submissions. Employees may type instead of speaking, and
  use a structured form if AI/transcription is unavailable. All paths retain
  editable-summary review and explicit submission. Retain submitted text, not
  raw audio, in this phase; text retention duration remains open. Department
  choices must use the existing list. Do not restrict this route to negative
  feedback: appreciation also logs a case as requested.
- Employees can see their own submitted feedback, case numbers, status and final
  action taken inside Talk to Waani. Hide internal notes and others' feedback.
  Allow several concerned departments from the existing list, show the details
  for review and create one case per selected department after submission.
- Keep screens professional, minimal and text-light with visible AI assistance,
  essential tooltips and fewer clicks/less scrolling. Use short modal steps for
  creation, audience and scheduling. Preserve the existing design tokens,
  keyboard focus, accessibility, responsive layouts and both themes. Use
  **Waani** and **Talk to Waani** everywhere, replacing Wani/Wanni spellings.
  The approved assistant visual asset remains to be supplied or selected.
- Phase 2 planned integrations: WelPRO ticketing tool, SSO, WELPRO, WAANI,
  Microsoft Outlook, Teams and email. Inbound feedback-address email creating
  responses and sentiment-triggered cases is captured as future email intake;
  resolve its precise boundary separately from current email survey delivery.
- Wave-based sharing and validation against previously sent surveys are deferred;
  recurring scheduling is explicitly current phase. Do not add historical-wave
  comparison/validation merely because the old PRD described recurring sends as waves.

## P1 acceptance scenarios (revised; open policies require review)

1. Create with AI using selected themes, departments and a prompt; verify one question per theme with every selected department, 1–5/N/A ratings and theme-level comments. Verify optional department NPS/CSAT configurations: neither, either and both. Preview before sending.
2. Reopen an invitation before submission; no saved answers appear. Submit once; reject duplicate submission and expired links.
3. Submit low theme ratings, department NPS/CSAT and negative comments for IT and HR; verify one case per department per response with combined triggers. Retry failed comment analysis without duplicating cases. Rating 3/N/A alone does not trigger. No respondent confidentiality or internal contact-consent prompt appears.
4. Verify disabled probes never run; enabled theme probes wait for department-rating completion, use 1–2 ratings in display order, name the department and respect the survey-wide cap of two including department NPS/CSAT probes. N/A never triggers a probe; fallback works.
5. Verify N/A completes a row but does not enter means/counts. Preserve respondent and rated department separately. Every valid department rating contributes equally to the pooled theme mean; verify department breakdowns and distinct-respondent counts. NPS never enters theme scores.
6. Show a small-sample score with its count and label, but no comparison unless both periods meet the minimum of five. Leadership NPS uses the latest valid answer per person per department in the period; CSAT counts all valid answers.
7. Verify Send now, Schedule once and recurring schedules; resolve current list membership and saved survey content for each recurrence, preserve earlier sent snapshots and issue fresh links. Permit multiple surveys per respondent. Wave-sharing/cross-survey-validation UI is absent. Exclude failed invitations from response-rate denominators and target reminders to non-submitters.
8. Verify GCC own-survey scope, CRM assigned-business scope and CEO Office/CEO organisation scope, with CEO-created surveys visible only to the creating CEO profile across management views, responses, cases, insights, exports and dashboard contributions. Invited respondents can still submit their own forms. Verify no respondent confidentiality option exists.
9. Verify everyone logged in can access Talk to Waani, Customer users cannot access creator tabs, and complaints/appreciation/concerns require an editable-summary review and explicit submission before creating cases for CEO Office triage. Test voice, typed input and structured fallback; retain submitted text without raw audio.
10. Verify theme-description-only library, five centrally managed templates, no personal-template saving, Distribution lists, modal flows and nested insight/case navigation. Both creation routes produce the same rating structure. Exercise keyboard, mobile and both themes.
11. Run the pilot with dummy contacts and configured test delivery channels, including repeat scheduled sends. Reconcile dashboard values independently. Do not claim enterprise integrations or the pending CEO design are implemented.
12. Verify one theme per screen, Back/Next and progress, followed by enabled department NPS/CSAT with N/A. AI classifies comments from selected departments; unresolved ordinary-survey comments reach CEO Office triage.
13. Deliver one invitation on email and WhatsApp; either link permits exactly one submission, counted once, stopping reminders on both channels. A later recurring send remains a separate invitation.
14. Park an unattributed negative comment in Needs review with no new case. CEO Office reviews ordinary surveys; only creating CEO reviews CEO surveys. Assign a listed department and verify creation or reuse of the same response's department case. A mixed IT-positive/HR-negative comment creates only the HR case unless IT has an independent low-score trigger.

## Open implementation decisions

Remaining implementation decisions include current provider choices, text retention, operational setup and CEO scores/design. Respondent confidentiality is removed; multiple surveys per respondent are permitted without cross-survey validation. Round-one through round-five confirmations above must not be reopened. Confirm sender setup, AI budget, labels and operational support before launch. Stakeholder-approved decisions supersede older open questions; remaining v1 requirements apply only where consistent.

## Revision mapping to v1

Apply v2 to the affected v1 modules: theme and question library (8.1), survey builder (8.2), AI creation (8.3), follow-ups (8.4), contacts/segments (8.5–8.6), templates (8.7), delivery/scheduling/fatigue (8.8–8.10), respondent experience (8.11), responses (8.12), cases/alerts (8.13–8.14), analytics and dashboards (8.15–8.16), roles/admin/privacy (8.17–8.20), metric rules (7), release plan (15), assumptions (17) and acceptance criteria (18). In particular, supersede consent-dependent AIF-017 and CLM-013, theme-triggered automatic case variants of CLM-001, prior status/closure requirements in CLM-004, and the default three-probe survey cap in AIF-003. Keep existing IDs as historical references; reconcile all other affected individual IDs before creating implementation tickets.
