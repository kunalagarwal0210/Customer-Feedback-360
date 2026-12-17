# Feedback Pulse — Product Requirements v2.0

**Status:** Draft for product and stakeholder review

**Date:** 17 December 2026

**Scope:** New, independent internal Group-company feedback application; P1 pilot first.

## How to use this version

This document records the agreed v2 product decisions and supersedes conflicting provisions in the v1.0 PRD, including its requirements, wireframes, acceptance criteria, glossary and release plan. The original v1 catalogue remains the baseline for requirements not changed below; retain its IDs and priorities where consistent. The v1 document is included as a historical appendix in the accompanying PDF, not as an overriding specification. Requirements marked proposed or subject to confirmation remain open until explicitly decided. If an old requirement depends on a superseded provision, apply the v2 behavior instead of the old dependency. Review the detailed catalogue and reconcile affected IDs during implementation planning.

## Product intent and outcomes

Enable IT project and BPS service teams to create and run flexible surveys, understand stakeholder feedback, and follow through on low scores. Make survey creation easy while making follow-up accountable. Give leadership a useful, drillable view of satisfaction, theme scores, survey participation and cases.

P1 is substantially required. First prove the complete workflow in a pilot, then make a separate company-wide readiness decision. Serve internal Group-company stakeholders in P1. External clients are outside P1. This is a new application that reuses the design assets in this project. Do not modify or migrate the existing Feedback Pulse application or its data in P1.

## Pilot and accounts

- Use a separate pilot environment, dummy stakeholder and respondent data, test email addresses, a personal sender domain or email service and a personal AI key supplied by the product owner. Do not put credentials in source control.
- Staff sign in using email and password for the pilot. Store password hashes, never readable passwords. Admins invite or create users, assign roles and organisational scope; users set and reset passwords through expiring links. Corporate Microsoft/Entra SSO is deferred until available.
- The pilot sends actual invitations and reminders to test addresses. Preserve pilot configuration or templates for reuse only if requested; start rollout with a clean dataset.
- Owners see their own surveys; managers see their organisational area; leadership and admins see across the organisation, subject to their assigned scope. Named responses and respondent-level drill-down are available within that scope. No contact-consent checkbox or consent-based contact restriction is required for internal respondents.

## Organisation and contacts

- A person belongs to one Group company and one department at a time and may participate in multiple projects. A service or project is selected in the survey context. Maintain contacts manually or by Excel import; admins maintain the shared organisational structure. Owners may select individual contacts and reusable segments together.
- Snapshot the company, department, project or service, owner and relevant stakeholder context on each submitted response. Later organisational moves do not rewrite historical results.
- Deduplicate selected recipients, preview the audience, and explain exclusions before sending. Apply an organisation-wide configurable resting period across surveys. CX admins may approve exceptions. A failed delivery can be corrected and resent without counting the failed attempt as delivered.

## Survey creation and delivery

- Create from a shared or personal template, copy, AI draft or scratch. CX admins govern shared themes and organisation-wide templates; owners may save personal templates and propose new shared themes. Sharing an organisation-wide template requires admin approval.
- Owners may add custom questions linked to shared themes, including multiple questions in a theme. They can reorder questions, mark questions required or optional, use basic conditional display, inspect a desktop/mobile preview and see an estimated completion time. Quality guidance is advisory; only genuinely invalid configurations block launch.
- Templates may define required questions. From scratch, the owner can choose overall NPS, overall CSAT, both or neither; a survey may contain only text or choice questions. At least one answerable question and an eligible recipient audience are required to send.
- AI may suggest title, themes, questions and answer types from a plain-language goal. Drafts are editable; an owner reviews and explicitly publishes/sends. AI never sends a survey autonomously.
- Send immediately, schedule once or recur. Owners may pause or stop schedules, close a wave early or extend expiry. Reminders target only people who have not submitted. Past waves retain their sent version, recipient list and results; edits after invitations apply to future waves and material trend breaks are flagged. Owners can edit freely before the first invitation is sent.
- Personal links are unique to an invitation and wave, expire with the wave and permit one submission. Opening or revisiting a link does not consume it; a successful submission does. No unsubmitted answers are persisted or acted on, and returning to an unfinished survey starts it again. Invitation delivery and reminder state may still be maintained.

## AI probes and response handling

- During the survey, eligible low overall or theme ratings may prompt a short, neutral, optional AI follow-up. Use the first qualifying low scores in question order and cap probes at two across the entire response. Use a predefined fallback if a compliant AI question is unavailable; respect the admin kill switch and apply personal-data masking before AI calls. In-survey AI processing is transient; do not persist partial answers.
- Only a submitted form creates a response, analytics and a case. Retain the original comments; automatically suggest theme and positive, neutral or negative sentiment tags after submission. Users with access may correct them. A comment can have several themes but counts once in overall comment and sentiment totals.
- On-demand AI summaries reflect the selected filters and show supporting source comments. Label AI-generated output; a user reviews it before including it in an export or report. If AI is unavailable or exhausted, core creation, delivery, submission, reporting and cases remain usable. Mark AI work unavailable or pending and offer retry.

## Follow-up cases

- After a successful submission, create one case per response if overall NPS is 0–6 or overall CSAT is 1–2. If both qualify, combine both reasons in that case. A low theme rating alone may trigger an in-survey probe but does not automatically create a case. Owners may flag theme feedback for follow-up. NPS is never mapped to a theme.
- Assign the case to the survey owner by default; permit reassignment. The case inbox shows survey, stakeholder, trigger scores, owner, status, due date and overdue indication. Use Open, In progress and Closed, with reopen support. The owner records acknowledgement separately.
- CX admins configure acknowledgement and closure targets in business days, measured from response submission. Notify owners of new cases and overdue acknowledgement or closure; permit authorized due-date adjustment with a recorded reason. Closure requires an action/outcome and closure date; root cause and notes are optional.
- Owners can record calls or meetings already held. Automatic case-related outbound messages are outside P1; invitation and reminder emails remain in scope. An admin can transfer surveys, schedules and open cases when an owner leaves. Flag inactive ownership and pause schedules with no active owner.

## Metrics and dashboards

- **Theme score:** arithmetic mean of all valid 1–5 rated answers mapped to a theme, including custom questions. Show the average out of 5, answer count and distinct respondent count. Multiple answers from one respondent each contribute; text, choices, skipped and N/A values do not. NPS is never a theme question. Pool eligible answers, not survey averages.
- **Overall CSAT:** percentage of valid overall 1–5 CSAT answers scoring 4 or 5, displayed alongside the mean out of 5. Exclude skipped or N/A answers.
- **NPS:** percentage scoring 9–10 minus percentage scoring 0–6 on overall service recommendation (0–10). For leadership, use the latest NPS answer per respondent in the selected period; individual survey reports show their own submissions. Display the respondent count.
- **Response rate:** completed submissions divided by delivered invitations for the wave. Exclude failed or suppressed invitations from the denominator; show selected, suppressed, failed, delivered and completed counts where available.
- Show results even for small samples. Label fewer than five answers/respondents, as appropriate to the metric, **Small sample**. Hide period-over-period changes if either period has fewer than five relevant answers/respondents. Never treat skipped values as low ratings.
- Leadership begins with overall CSAT, NPS, response rate, theme averages and open/overdue cases, with trends and paths to underlying surveys, responses and cases. Filter by Group company, business/department, IT project or BPS service, survey, owner, theme, respondent and period. Provide respondent-level view of submitted surveys, scores, comments and related cases within scope.
- Export survey responses, cases and dashboard data to Excel or CSV within access scope. Include active filters, reporting period and export time.

## P1 acceptance scenarios

1. Create a scratch survey with neither NPS nor CSAT, one custom 1–5 question linked to a shared theme and a text question; preview and send to a deduplicated, eligible test audience.
2. Reopen the invitation before submission; no saved answers appear. Submit once, then confirm the invitation cannot create a second submission and an expired or closed wave cannot accept one.
3. Submit low NPS and low CSAT together; verify exactly one case containing both triggers, assigned to the survey owner. A low theme rating alone creates no case. No contact-consent prompt appears.
4. Trigger low ratings on several questions; show no more than two optional probes, in question order, with a fallback when AI is unavailable.
5. Submit multiple 1–5 answers mapped to one theme, including a custom question; verify their pooled arithmetic mean, answer count and distinct respondent count. NPS does not enter the theme score.
6. Show a small-sample score with its count and label, but no period comparison unless both periods meet the minimum of five. Verify leadership NPS uses the latest answer per respondent in the selected period.
7. Verify failed and suppressed invitations are excluded from delivered counts; reminders target only non-submitters; future-wave edits leave past waves unchanged.
8. Verify role-scoped named response and respondent views, case notification, reassignment, business-day SLA, closure and reopen. Verify AI failure leaves core workflows available.
9. Test the pilot with dummy contacts and real test-address emails through at least two representative IT/BPS waves; independently reconcile dashboard values before deciding on rollout.

## Open implementation decisions

Confirm the pilot email provider and approved sender setup, AI provider/model and budget, hosting, exact theme taxonomy, NPS wording and 1–5 labels, fatigue defaults, SLA values and business-day calendar, roles and scopes, retention, and operational support before launch. Stakeholder-approved decisions in this document supersede the corresponding v1 open questions; remaining v1 questions apply only where still relevant. Security and privacy review still apply to the chosen environment and provider even though contact consent is not a product requirement for this internal pilot.

## Revision mapping to v1

Apply v2 to the affected v1 modules: theme and question library (8.1), survey builder (8.2), AI creation (8.3), follow-ups (8.4), contacts/segments (8.5–8.6), templates (8.7), delivery/scheduling/fatigue (8.8–8.10), respondent experience (8.11), responses (8.12), cases/alerts (8.13–8.14), analytics and dashboards (8.15–8.16), roles/admin/privacy (8.17–8.20), metric rules (7), release plan (15), assumptions (17) and acceptance criteria (18). In particular, supersede consent-dependent AIF-017 and CLM-013, theme-triggered automatic case variants of CLM-001, prior status/closure requirements in CLM-004, and the default three-probe survey cap in AIF-003. Keep existing IDs as historical references; reconcile all other affected individual IDs before creating implementation tickets.
