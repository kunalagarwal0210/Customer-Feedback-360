# Feedback Pulse — Pilot PRD

**Status:** Draft for product review

**Date:** 18 December 2026

**Purpose:** Build a working pilot from the simplified prototype in this repository.

**Scope rule:** This document defines the pilot. The broader [v2 PRD](Feedback%20Pulse%20PRD%20v2.0.md) and [change record](docs/CHANGE-REQUESTS-2026-12-18.md) remain the source for later phases. Where they ask for more than this pilot, the pilot scope below takes precedence for this build. This document does not claim that prototype simulations are working services.

## 1. Goal and pilot boundary

The pilot must let a small internal team create and send a survey, collect one response per invited person, act on low ratings, and see trustworthy results. It should test the full path with controlled Group-company contacts and test delivery settings. It is not a company-wide rollout.

The pilot has four management pages: **Dashboard, Surveys, Responses and Cases**. Dashboard has **Overview** and **Text insights** tabs. Survey creation, audience selection and scheduling use short popups. The respondent form is opened from a preview or personal link, not from management navigation. Admin setup may use a restricted utility screen; it is not a fifth daily-work page.

The standalone HTML prototype is the interaction and visual reference. It currently uses seeded contacts, simulated sends, deterministic text for “Draft with AI”, in-memory responses and older single-department reporting/case examples. These are implementation gaps, not acceptable pilot substitutes.

### Proposed pilot assumptions to confirm before delivery

1. The pilot uses **survey creator, pilot admin and read-only leadership** access. CEO-only survey privacy, the five-role organisation model and employee login are next-phase work. Do not invite a CEO-private survey or use sensitive real respondents until its access policy is implemented.
2. Only test contacts approved for the pilot are loaded. Email is the minimum live delivery channel. WhatsApp is enabled only when an approved test provider and sender are configured; otherwise its control is visibly unavailable. A unique personal link can be copied by an authorised creator.
3. AI creation and follow-up use a configured provider in the pilot. If unavailable, a creator can use a template and a respondent can finish without probes. “Draft with AI” must never silently claim a model result when it is a local fallback.
4. The pilot's Cases page is driven by **numeric department scores**. Automatic case creation from sentiment or ambiguous comment attribution, and full case governance, are next phase. Comments remain visible for human review.

These are scope recommendations, not previously confirmed product decisions. They keep the pilot buildable while the earlier, wider programme remains documented.

## 2. Pilot users and permissions

| User | Pilot capability |
| --- | --- |
| Survey creator | Create/edit own drafts, select audience, send or schedule, see assigned survey results and cases, update assigned cases. |
| Pilot admin | Manage pilot users, allowed contacts, templates, themes, AI/provider settings and all pilot surveys. |
| Leadership viewer | Read permitted dashboard, responses and case status; no editing or sending. |
| Respondent | Open their own invitation link, answer and submit once; no management login. |

Management access is enforced on the server for every record, query, export and action. Removing scope badges from the screen must not remove access checks. Use pilot identities and roles rather than the prototype's role switcher as security. Preserve creator, engagement, respondent department, rated department and contact context at submission so later edits do not rewrite history. No respondent-selected confidentiality or contact-consent checkbox is shown for internal pilot contacts.

## 3. Survey creation and builder

| ID | Requirement | Source alignment |
| --- | --- | --- |
| PIL-01 | Create survey shows only two large choices: **Create with AI** and **From a template**. | v2 “Survey creation and delivery”; prototype Create page |
| PIL-02 | AI path uses three popups: context and engagement with multi-select department checkboxes; multi-select theme checkboxes plus optional department NPS and/or CSAT; then a free-text prompt. Require at least one department and one theme. | v2 survey creation; CR-03/CR-04 |
| PIL-03 | Template path offers a small, centrally supplied pilot set. Selecting a template opens the same fixed builder structure. Template administration can be a pilot-admin configuration task rather than a public library page. | v2 templates; prototype |
| PIL-04 | Each selected theme has exactly one editable question, a separate 1–5/N/A rating for **each selected department**, and one optional theme comment box. No word, multiple-choice, extra text-question or conditional-branch type is offered. | v2 survey creation; CR-04 |
| PIL-05 | NPS (0–10/N/A) and overall CSAT (1–5/N/A), when selected, are asked **per department after all themes**. NPS is never a theme question. | v2 metrics; CR-08 |
| PIL-06 | Builder keeps **Assistant** and **Question** tabs. A creator can edit theme-question wording and configure an optional AI follow-up trigger, limit, objective/guidance and preview. The assistant suggests; the creator applies changes. The fixed question structure is preserved. | v2 AI probes; prototype builder |
| PIL-07 | Preview shows the respondent form before sending. Saving a draft preserves selected departments, themes, wording, measures and probe settings. Sending requires an explicit human action. | v2 survey creation |

Edits to wording copied from a centrally governed template must be stored on the survey version. They must not silently change the template or historical responses. The pilot does not need an open theme/question-library management page. Use the approved theme list and a small template set; expanding library governance is next phase.

## 4. Audience, delivery and schedule

| ID | Requirement | Source alignment |
| --- | --- | --- |
| PIL-08 | Audience filters pilot contacts by Business, Location and Department. Show the resulting people and count before continuing. A zero-match audience cannot be sent. Deduplicate a contact within one send. | prototype Audience; v2 organisation |
| PIL-09 | Schedule uses three popups: **When**, **Channels**, **Preview**. When offers Now, Once later or Recurring; recurring asks only Daily/Weekly/Monthly frequency and a first date/time. Channels offers Email, WhatsApp and Unique link. Preview shows audience count, timing and selected channels, then a single Send/Schedule action. | prototype Schedule; CR-06 |
| PIL-10 | Scheduled sends use the organisation time zone (pilot default Asia/Kolkata). A recurring send gets a new invitation for each occurrence. The sender can pause or stop the schedule. A sent occurrence retains its survey version and recipient snapshot. No wave editor appears. | v2 scheduling, reduced UI |
| PIL-11 | Personal links are unguessable, time-limited and single-submit. Opening a form does not consume the link; submitting does. Duplicate and expired submissions fail clearly. One email/WhatsApp send to one person shares one logical invitation. | v2 link lifecycle |
| PIL-12 | Record queued, delivered, failed, opened where available, and submitted states. Failed or suppressed deliveries are excluded from the delivered denominator. Do not claim a channel was sent if no provider is connected. | v2 delivery and metrics |

The pilot schedule has **no reminders section or reminder controls**. Automatic reminders, fatigue throttling, cross-survey recipient checks, wave-sharing screens and advanced delivery recovery are next phase. The fixed WhatsApp message in the v2 PRD remains the proposed message when that channel is configured; it is not a reason to claim WhatsApp is connected.

## 5. Respondent form, comments and probes

| ID | Requirement | Source alignment |
| --- | --- | --- |
| PIL-13 | Show one theme per screen with its question, all selected department ratings, optional comment, progress and Back/Next. Require a 1–5 or N/A choice for each department. All-N/A is a valid completed theme. | v2 respondent flow; CR-04 |
| PIL-14 | Under Comments, **Draft with AI** may propose text based on that theme's selected ratings. It must identify what scores it used, avoid inventing specific incidents, and place text in an editable field. Existing user text must not be overwritten silently. The respondent may edit, add to or delete the draft. | latest prototype direction |
| PIL-15 | If enabled, an optional probe follows a qualifying low theme rating after the theme's department ratings are complete. Name the department, use display order, respect a survey-wide cap of two probes, provide a safe fallback and allow Skip. N/A never triggers. | v2 AI probes; CR-08 |
| PIL-16 | After themes, show selected per-department NPS and/or CSAT. Submit once; save only the completed response, not unfinished answers. Keep original comments, edited draft text, ratings and answered probe text. | v2 response handling |

Pilot AI calls must mask personal data before sending text to a model, treat responses as untrusted input, and use neutral prompts. When the model is unavailable, show an honest unavailable state; manual comments and submission still work. The current prototype's deterministic comment suggestion and probe templates are only interaction examples. The pilot may use a safe deterministic fallback, but must label it accurately and must not fabricate an AI success event.

## 6. Responses, Cases and Dashboard

| ID | Requirement | Source alignment |
| --- | --- | --- |
| PIL-17 | Responses lists submitted surveys within access scope with filters for survey/engagement, score, theme and sentiment where those data exist. Opening a response shows rated departments, theme comments, optional **AI followups** and linked case IDs. Do not flatten a multi-department response into one department. | v2 responses; prototype |
| PIL-18 | For each submitted response, create at most **one case per department** when that department has a theme rating 1–2, NPS 0–6 or CSAT 1–2. Combine multiple numeric triggers for that department. A 3 or N/A alone does not open a case. Cases show owner, trigger, department, status and due date; assigned users can acknowledge, update and close with an outcome. | v2 case/metric decisions, reduced pilot trigger set |
| PIL-19 | Dashboard Overview shows scoped NPS, CSAT, response count, sentiment if available, open cases, department-by-theme scores, NPS trend and **Cut by**. Text insights is a Dashboard tab with theme/sentiment filters and source comments. Remove the Executive summary, Accounts needing attention, AI summary and Coming next sections. | prototype Dashboard; latest UI decisions |
| PIL-20 | Four main page headers show a title and relevant actions only. No eyebrow label, descriptive subheader or scope badge. Access remains enforced. Remove sidebar entries for Templates, Theme library, Accounts/Segments, Survey calendar, Respondent view and Collapse. | latest UI decisions |
| PIL-21 | Export, if offered in the pilot UI, contains only authorised data and records the active filters and export time. A button must not imply an export exists when it is only a toast. | v2 reporting; implementation integrity |

### Metric rules

- Theme mean: pool every valid 1–5 rating for the selected theme, with department breakdown, valid-answer count and distinct-respondent count. Exclude N/A. Do not average survey-level percentages or department means.
- Department NPS: percentage of 9–10 answers minus percentage of 0–6 answers on the 0–10 scale. Leadership period reporting uses the latest valid answer per contact **per department**. NPS is separate from themes.
- Department CSAT: percentage of valid 1–5 CSAT answers scored 4 or 5; show its mean separately. Count every valid response.
- Response rate: submitted logical invitations divided by delivered logical invitations in the selected scope. The same send delivered through email and WhatsApp counts once.
- Show a **Small sample** label below five relevant answers or respondents. Suppress period comparisons unless both periods have at least five relevant values. Display counts, N/A exclusions and denominator choices clearly.

The current prototype dashboard, response list and cases use older single-department sample records in places. The pilot build must reconcile them to the multi-department survey model before results are trusted. A visually correct dashboard with inconsistent numbers does not meet PIL-17–PIL-19.

### Prototype-to-build assessment

| Current prototype | Pilot build needed |
| --- | --- |
| Seeded audience rows and simulated send feedback | Stored pilot contacts, deduplication, provider results and a durable invitation state. |
| Draft/comment “AI” examples generated locally | Configured model calls or clearly labelled fallback; editable result, masking, limits and failure handling. |
| Responses held in browser memory | Durable, versioned responses with each rated department and N/A preserved. |
| Dashboard, response list and cases partly based on older single-department fixtures | Shared multi-department calculations and case triggers, independently reconciled against test data. |
| Role switcher for demonstration | Authenticated users and server-enforced pilot scope. |

## 7. Design, reliability and security

Use [the design system](design/DESIGN_SYSTEM.md) and [tokens](design/tokens.css): Manrope, violet accent, rounded surfaces, soft shadows, deliberate light/dark palettes and responsive layouts. Keep the reduced, text-light page headers and avoid empty dashboard columns. Preserve visible keyboard focus, labelled fields and controls, mobile usability, readable contrast and reduced-motion support.

The pilot needs persistent storage for surveys, versions, contacts, invitations, schedules, responses and cases; background execution for scheduled sends; provider credentials held server-side; and audit records for sends and case changes. It must never expose invitation tokens, AI keys or delivery credentials in the browser or Git. Errors in AI or a delivery channel must not erase completed responses or corrupt metrics. Use dummy/test data until access, links and metric checks pass.

## 8. Acceptance checks for the pilot

| Check | Pass condition | Requirement IDs |
| --- | --- | --- |
| Create from both routes | AI and template paths produce the same fixed structure; two selected departments and two themes yield four separate theme ratings plus one comment box per theme; optional NPS/CSAT work in all four combinations. | PIL-01–PIL-07 |
| Edit and preview | Wording and probe settings survive save/reopen; preview matches the published survey version; no extra question type can be added. | PIL-04–PIL-07 |
| Audience and delivery | Filters show the right contacts; zero audience blocks sending; duplicate contact is invited once; Now/Once/Recurring create correct sends; no reminder or wave controls appear. | PIL-08–PIL-12 |
| Link lifecycle | A test recipient can reopen an unfinished form, submit once, and cannot submit an expired or used link; two selected channels share one logical invitation. | PIL-11–PIL-12, PIL-16 |
| Respondent flow | One theme per screen; all department rows answered or N/A; draft comment is editable and never invents an incident; optional probe can be skipped and never exceeds two per response. | PIL-13–PIL-16 |
| Cases | One response with low scores for two departments creates two cases; several low scores in one department create one case; 3/N/A creates none; case links and status changes work. | PIL-17–PIL-18 |
| Metrics | Independently reconcile pooled theme means, per-department NPS/CSAT, latest-per-contact NPS, logical response rate, N/A handling and small-sample comparisons against raw test responses. | PIL-17–PIL-19 |
| Access and UI | A creator cannot access another creator's restricted records by URL/API/export; leadership cannot edit; the four-page navigation, nested Text insights, compact headers and gap-free dashboard hold at desktop/mobile widths, keyboard use and both themes. | PIL-19–PIL-21 |

No application framework, backend, database or automated test suite is present in this checkout today. These checks are **acceptance criteria for the build**, not results already achieved. Before implementation tickets are started, choose and document the actual stack, install/test commands, data model and provider interfaces. Keep user-facing pilot features behind default-off flags until verified.

Build in dependency order: (1) stack, identity, storage and domain rules; (2) survey/template builder and versioning; (3) contacts, invitations and scheduler; (4) respondent form and AI assistance; (5) responses, numeric cases and metrics; (6) Dashboard and exports; (7) end-to-end pilot verification. Each slice must cite the PIL IDs above and have its own checks. The existing GitHub tickets describe the broader v2 plan and should be rewritten or superseded before use.

## 9. Next phase, outside this pilot

The earlier v2 PRD and change record remain the backlog for: five-role organisational access and CEO-created-survey isolation; employee login and Talk to Waani voice/text flow; full contact import/classification governance and theme/template administration; automatic sentiment-based department attribution, Needs review and negative-comment case creation; configurable case SLAs, holidays, notifications and transfer; reminders, fatigue rules, cross-survey checks, advanced recurring/wave management and sharing; enterprise SSO, WelPRO/WELPRO/WAANI, Outlook/Teams and inbound email integrations; broader exports and audit/admin tooling; and the separate CEO dashboard with Customer health and Process health formulas. These must not quietly enter the pilot tickets because they appeared in the older P1 plan.

The old v2 PRD, PDF, reconciliation map and GitHub specification/tickets still describe a wider P1. They need a separate scope update before they can be used as the pilot implementation plan. This PRD does not change or close those records by itself.

## 10. Delivery decisions still needed

Confirm the pilot users and their access scopes; test contact source and retention; email and optional WhatsApp providers/senders; AI provider, budget and fallback wording; link expiry; case due-date target; schedule pause/stop permissions; and whether export is needed for pilot review. Until then, implementation can proceed on the UI, domain model and testable rules, but live sending and access approval remain gated by those decisions.
