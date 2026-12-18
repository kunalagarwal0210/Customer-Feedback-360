# Feature change requests — 18 December 2026

Status: User-requested changes captured for specification and prototype revision.
This is a change-request record, not a completed implementation or a replacement
for the full PRD. Unresolved decisions below must not be silently treated as agreed.
Updated with the user's follow-up clarification on 18 December. The latest
clarification takes precedence over the initial CR wording. Initial context
collection is complete; subsequent decisions are recorded below. Remaining
parked decisions are not agreed requirements.
Existing PRD requirement IDs must be preserved when reconciling the specification;
the CR IDs here identify changes, not replacement requirement IDs.

## Requested changes

The tables and earlier clarification sections below preserve the intake history.
Where they conflict, **latest confirmed grill-me round decisions** below and the
updated editable PRD take precedence. In particular respondent confidentiality,
four/five-template ambiguity and per-response-only cases are superseded.

## Grill-me round 1 decisions

- Q1–Q4 accepted: Customer is the employee-only role; staff also have Talk to
  Wani. Templates use the same theme-by-department structure as AI creation.
  Each valid department rating has equal weight in the pooled theme mean, with
  department breakdowns and valid-rating/distinct-respondent counts. Probes use
  1–2 department ratings after theme completion, follow display order, identify
  the department and share a survey-wide cap of two with eligible overall probes.
- Q5 replaced: remove confidentiality selection from respondents. Surveys created
  from the CEO profile are visible only to that profile in management views.
  Derived-data/case routing details remain to be resolved.
- Q6 replaced: cases are by department, not question or theme. Consolidation
  boundary, attribution of overall scores and ownership need the next round.
- Q7 accepted except confidentiality: prefill known employee details, allow
  corrections, show an editable summary and require explicit submission before
  case creation. CEO Office triages complaints, concerns and appreciation.
- Q8 accepted: standalone email/WhatsApp/voice-AI providers for P1, adapters for
  later enterprise integrations. Specific providers remain to be selected.
- Q9 clarified: remove current cross-survey validation. All respondents can get
  multiple surveys; validation against previously sent surveys belongs to the
  next phase. Do not interpret this as removal of within-send recipient
  deduplication, access controls or single-use/expiring invitation links.
- Q10 accepted: five centrally managed templates, Distribution lists as the
  audience label, no personal-template saving in this phase.
- Q11 accepted: AI classifications use existing organisational values; CEO Office
  approves corrections/new values. AI does not silently create departments,
  businesses or designations.

## Original intake and earlier clarifications (superseded where noted)

## Grill-me round 2 decisions

- Q1 accepted: CEO-created survey isolation includes responses, cases, insights,
  exports and dashboard contributions; invited respondents can submit their forms.
- Q2 accepted: at most one case per affected department per submitted response.
  Combine reasons across themes/questions; other responses produce separate cases.
- Q3 accepted: department ratings 1–2 or attributed negative feedback trigger a
  case. Rating 3/N/A alone does not. This replaces the earlier probe-only rule.
- Q4 clarified: departments come only from the selected existing list; no new
  department is recommended. Attribution of an overall-only trigger remains open;
  this answer does not itself approve the previously proposed triage route.
- Q5 accepted: ordinary survey creator owns department cases until authorised
  reassignment. Department attribution grants no new access. Talk to Wani starts
  with CEO Office; CEO-created surveys preserve CEO-only scope.
- Q6 accepted: each recurrence uses the latest saved survey and resolves current
  distribution-list membership; preserve prior content/recipient snapshots and
  create fresh links without wave-management screens.
- Q7 accepted: CEO Office imports Excel/CSV and manually corrects shared contacts
  until WelPRO integration. Creators cannot independently edit classifications.
- Q8 accepted: typed Talk to Wani and structured fallback if AI/transcription
  fails; editable review plus explicit submit on all paths; retain submitted
  text but no raw audio in this phase.
- Q9 accepted: edit theme wording, reorder themes and change departments before
  send; fixed rating structure, no extra free-form types/conditional branches.
  Optional overall NPS/CSAT remain.

## Earlier intake history

## Grill-me round 3 decisions

These supersede conflicting earlier notes, especially survey-wide NPS/CSAT.

- Q1 replaced: NPS and CSAT are also **department-level**, separate from theme
  ratings. Low scores therefore identify their department directly; do not add
  the proposed overall-score department-selection question.
- Q2 accepted: create rating-triggered cases even if AI comment analysis fails;
  retry later and add findings to the department case. Record corrections rather
  than silently deleting cases.
- Q3 accepted: overlapping survey invitations remain answerable until their
  respective deadlines, each once.
- Q4 accepted: all-N/A submissions count toward participation, not scores;
  evaluate actual comments and NPS/CSAT separately.
- Q5 accepted: employees see their own Talk to Wani feedback, case numbers,
  status and final action, but no internal notes or others' feedback.
- Q6 accepted: Talk to Wani supports several existing departments, reviewed
  before submission; create one case per selected department.
- Q7 accepted: daily/weekly/monthly recurrence, configurable seven-day response
  deadline and one reminder after three days, India time initially.
- Q8 accepted: default acknowledgement within two working days and closure
  within five, measured from submission; CEO Office configures targets/calendar.
- Q9 accepted: disabled CEO account data stays restricted until explicit transfer
  to a replacement CEO. Pause future sends; no automatic CEO Office access.

## Original intake reference

## Grill-me round 4 decisions

- Q1 accepted: ask enabled department NPS/CSAT once at the end, with N/A.
- Q2 accepted: leadership NPS uses each person's latest valid answer for each
  department in the selected period; CSAT counts all valid answers. Individual
  survey results remain intact.
- Q3 replaced: AI classifies theme comments using departments from the selected
  list. Do not require respondents to select comment departments. If AI cannot
  identify the department, park the comment with CEO Office for triage. The
  exception for CEO-created private surveys is still to be decided.
- Q4 accepted: email and WhatsApp for the same recipient/send share one response;
  submission through either channel stops reminders on both and counts once.
- Q5 accepted: one theme per screen, department ratings, comment box, Back/Next
  and progress; department NPS/CSAT at the end.
- Q6 accepted: use Waani everywhere, including Talk to Waani and the fixed
  WhatsApp greeting. Earlier spellings in this historical record are superseded.

## Initial change-request history

## Grill-me round 5 decisions

- Q1 accepted: unresolved department comments in CEO-created surveys stay with
  the creating CEO for review, not CEO Office.
- Q2 accepted: unidentified negative comments wait in Needs review under
  Responses without a department-less case. On department assignment, create
  the response/department case or add the comment to its existing case.
- Q3 accepted: classify mixed comments separately by department; positive IT
  feedback and negative HR feedback create only the HR case unless IT has an
  independent qualifying low rating. Preserve source evidence for both findings.

## Historical initial requests

| ID | Area | Requested behavior | Existing tickets affected |
| --- | --- | --- | --- |
| CR-01 | Roles | CRM, CEO Office, GCC leadership and CEO can create surveys. GCC leadership sees its own surveys; CRM sees assigned-business data; CEO Office and CEO see organisation-wide data. CEO Office administers themes, templates and configuration. Respondents choose confidentiality; confidential content is CEO-only. Customer's employee-role mapping remains open. | #4, #14; scope checks across all slices |
| CR-02 | Home | Focus on key survey insights, the respective pending actions/cases and next scheduled surveys. The follow-up says to leave the rest; earlier proposals for re-release, reminder and DL-refresh suggestion cards are not confirmed additions to this reduced Home scope. | #4, #8, #9, #13 |
| CR-03 | Surveys | Keep the existing Surveys page, except the requested copy action and summarized survey information. Put Copy survey on the floated-surveys view showing active surveys, scores and summaries; hide it from the Create survey entry point. | #6, #7, #13 |
| CR-04 | Templates | Limit the selection to four or five templates, with concise content and an AI explanation of covered areas. The final count and treatment of personal templates remain parked. | #7 |
| CR-05 | Theme library | Keep themes and their descriptions only. No linked questions and no question bank. This replaces the earlier persona-library interpretation; persona creation is not part of the clarified library scope. | #5, #6, #7, #13 |
| CR-06 | AI survey creation | Two creation entry points: Create with AI and Create with templates. In AI creation, select departments, themes and other context, then enter a prompt. Produce one question per theme with every selected department available for rating under that theme, plus additional comments at the bottom of each theme section. After department ratings within a theme are filled, allow probing if enabled. AI does not generate a conventional list of multiple questions per theme. See detailed flow below. | #5, #6, #7, #8, #10, #14 |
| CR-07 | Design and Waani | Professional visual treatment with Waani as the visible AI assistant, including her face. Less text, contextual tooltips, fewer clicks and less scrolling throughout. Preserve accessible labels, focus, mobile usability and both themes. Obtain the approved Waani visual asset before implementing her likeness. | #4 and all UI slices |
| CR-08 | Scheduling | Short, stepwise modal inputs. Park wave-based distribution for later/Phase 2. Allow WhatsApp and email survey distribution for now. WhatsApp uses the fixed preview below, with message redefinition disabled. Operational delivery providers remain to be specified separately from the Phase 2 enterprise integrations. | #9 |
| CR-09 | Audience | Provide pre-created segments and allow users to save custom segments from available contacts. Filters include Function, Custom Business, location and Custom Designation, alongside relevant contact attributes. The initial request removes Accounts and calls saved audiences Distribution lists; the follow-up uses the word segments without explicitly reversing that label. WelPRO is a planned Phase 2 integration, so do not claim current contacts are already API-loaded. | #8, #9, #14 |
| CR-10 | Responses and cases | Use the label AI followups, superseding the earlier AI insights label for Responses. Link any logged case directly there, with case history and status accessible from its ID. Negative-response auto-case creation remains requested; its exact sentiment and deduplication policy is parked. | #10, #11, #12 |
| CR-11 | Navigation | Text insights belong under Dashboard, accessed through the sentiment index, with no standalone sidebar entry. Cases belong under Responses, linked from case IDs, with no standalone sidebar entry. Keep pending case actions accessible from the reduced Home view. | #4, #11, #12, #13 |
| CR-12 | Talk to Wani | Available to everyone logged in, independent of surveys; employee-only users see no creator tabs while staff retain their authorised workspaces. Capture complaints, appreciation or concerns; AI probes for company, department, department concerned and issue details, and logs a case. The initial voice/transcription request applies to this feature. | #10, #11, #12, #14; new slice likely |
| CR-13 | Ticketing | Phase 2: integrate responses and cases with the ticketing tool through WelPRO. | #11, #12; Phase 2 slice |
| CR-14 | Email feedback | Retain the requested future behavior: emails to a designated feedback address create responses; sentiment can trigger cases. Responses identify their source, such as Voice, Survey or Email. Email integration is now listed for Phase 2; final inbound-email scope, sender matching and thread handling remain parked. This is distinct from current email survey distribution. | #11, #12; new ingestion slice likely |
| CR-15 | Integrations | Explicitly planned for Phase 2: WelPRO ticketing tool, SSO, WELPRO, WAANI, Microsoft Outlook, Teams and email. Distinguish those enterprise integrations from the requested current WhatsApp/email survey delivery and Talk to Wani product experience. Do not claim any live integration is implemented. | #4, #8, #9, #10, #12, #14 |
| CR-16 | CEO dashboard | Separate CEO dashboard. The user will provide the design later. Customer health and Process health scores were requested initially; their definitions remain pending. Do not invent formulas or finalize this dashboard ahead of the supplied design. | #13, #14 |

## Earlier access and scheduling decisions (historical; later rounds override)

- GCC leadership is the lowest staff role and can access surveys they created
  and their associated data.
- CRM can access data for their assigned businesses.
- CEO Office has organisation-wide access and administers themes, templates and
  configuration. CEO has organisation-wide access, including confidential responses.
- The respondent chooses confidentiality. Confidential response content is visible
  only to CEO; broader scope does not give CEO Office, CRM or GCC leadership access.
- Talk to Wani is available to everyone who logs in. Creator roles retain their
  staff workspace access; the employee-only experience does not remove those rights.
- Recurring scheduling remains in the current phase, alongside Send now and
  Schedule once. Wave-based sharing and validation against previously sent surveys
  are outside current development and deferred. Recurrence must not be deferred
  merely because the earlier PRD described recurring deliveries as waves.
- Reconcile the exact boundary of deferred sent-survey validation in acceptance
  criteria; do not infer removal of recipient deduplication, access checks or
  invitation-link validity rules from this deferral.

## Survey flow detail

Overall NPS and CSAT remain optional: the creator may choose either, both or
neither. This was explicitly confirmed after the N/A decision.

1. Creator chooses Create with AI or Create with templates. Hide Copy from this
   entry point; retain it on the floated-surveys view.
2. For AI creation, use short modal steps to select departments, themes and other
   relevant context, then collect the creator's prompt.
3. Generate a survey organized by selected theme. Each theme has one question,
   with all selected departments listed for individual ratings under it.
4. The respondent rates the departments within a theme and can add comments at
   the bottom of that theme section. Repeat for each selected theme.
   Department ratings retain the 1–5 scale and include a Not applicable option.
   Not applicable is an explicit non-rating: exclude it from score calculations
   and valid-rating counts; never treat it as zero or a low-score probe trigger.
   Selecting it satisfies completion of that department row.
5. Once the theme's department ratings are filled, optional enabled AI probing
   can follow. Trigger thresholds, limits and skip/N/A behavior remain to be
   reconciled with the existing probe policy; do not assume they were removed.

Illustrative structure only: a survey selecting Communication and Responsiveness,
and departments IT and HR, has one Communication question with IT and HR rating
rows plus comments, and one Responsiveness question with the same rating rows
plus comments. This illustrates the requested structure, not approved theme names.

Survey creation, scheduling and audience selection should reveal limited information
step by step through modal screens, with concise labels and essential tooltips.
Minimize clicks and scrolling without hiding required information or keyboard focus.

## WhatsApp preview supplied by the user

Preserve this wording pending confirmation of the Wanni/Waani spelling difference:

```text
Hello {{1}}
Greetings from Wanni.
We'd value your feedback on our {{2}}. It takes about 2 minutes, and your responses help us improve how we work with you.
Please share your feedback here: [Form link]
Thank you for your time and support.
Regards,
Waani
```

The mappings for {{1}} and {{2}} need to be specified. The form link must use the
recipient's own invitation when connected delivery is implemented.

## Material changes from PRD v2

- Replace the current workspace roles and define a new access matrix; a role
  picker in foundation PR #16 is not authorization or authentication.
- Retain a theme-and-description library; remove the question bank and linked
  library questions. The earlier proposed persona replacement is superseded.
- Change survey answers to theme-by-department ratings. Distinguish the department
  being rated from the respondent's department, and preserve both in reporting.
  Reconcile theme aggregation, counts and historical comparison before implementation.
- Provide saved/pre-created audiences filtered from available contacts. WelPRO
  integration is Phase 2; current contact provisioning remains a parked decision.
- Move wave-based distribution to Phase 2; reconcile existing P1 recurrence,
  wave-versioning and pilot acceptance criteria rather than silently deleting them.
- Extend automatic cases beyond overall NPS/CSAT thresholds to negative feedback.
  Recommended rule, pending confirmation: one case per response, combining all
  qualifying score and sentiment reasons, with a visible trigger explanation.
- Add voice and inbound email alongside survey responses. They need their own
  completion rules; the current form-submission rule cannot simply be reused.
  Voice and email must not inflate survey response-rate denominators or count as
  numeric NPS/CSAT answers without actual valid ratings.
- Keep SSO and the other explicitly listed enterprise integrations in Phase 2;
  separately resolve providers for current email/WhatsApp distribution.
- Restrict confidential responses to CEO even though CEO Office has organisation-wide
  access. Apply that restriction to details, AI followups, linked cases, exports
  and source drill-downs; rules for de-identified aggregates remain to be defined.
- Add employee-originated cases for complaints, appreciation and concerns through
  Talk to Wani, separate from survey-triggered negative-feedback cases.
- Add CEO health scores without changing existing NPS/CSAT definitions until
  the new score formulas have been agreed.

## Original parked decisions (historical; see later round answers)

1. Customer/employee role mapping and assignment of confidential cases. Staff
   scopes, administration rights and respondent-selected confidentiality are confirmed above.
2. Phase 1 delivery/contact/voice providers while enterprise integrations remain
   Phase 2. Recurrence is confirmed in the current phase; wave-based sharing and
   validation against previously sent surveys are deferred.
3. Probe limits, template-route behavior and theme/department reporting definitions.
4. Negative-sentiment case policy, deduplication and standalone case ownership.
   Talk to Wani logs appreciation as well as complaints; do not restrict it to negatives.
5. CEO design and health-score definitions, to follow from the user.
6. Four versus five templates, final Distribution list/segment naming, availability
   of AI classification/admin consolidation from the initial request, and whether
   DL-refresh suggestions remain outside the simplified Home view.
7. Approved assistant visual and final Waani/Wani spelling. Preserve the fixed
   WhatsApp copy until the user changes it.

## Follow-through

After decisions are settled, revise the PRD and acceptance scenarios, requirement
reconciliation, prototype and affected GitHub specification/tickets consistently.
Reassess the foundation role shell before merging PR #16. Do not publish ticket
changes or describe integrations as implemented merely because they are listed here.

The editable PRD and acceptance scenarios were updated with confirmed decisions
on 18 December before starting the requested grill-me review. The PDF, prototype,
reconciliation and published issues have not yet been revised for these CRs.
