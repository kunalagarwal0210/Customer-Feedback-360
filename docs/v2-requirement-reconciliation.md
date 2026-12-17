# v2 ↔ v1 requirement reconciliation

**Date:** 17 December 2026
**Status:** Working reconciliation for implementation planning — review before tickets are written.
**Sources:** `Feedback Pulse PRD v2.0.md` (agreed v2 decisions, source of truth), the v1
catalogue in `Feedback Pulse PRD v1.0.pdf` / the v2 PDF historical appendix, and
`Feedback Pulse prototype.html`. The v1 IDs are retained as historical references per
`AGENTS.md`; v2 takes precedence on every conflict.

## How to use this

The v2 PRD's *Revision mapping to v1* section names the affected modules and the IDs it
explicitly supersedes. This document turns that into an ID-level and module-level table so
each future ticket can cite a traceable requirement. Each row carries a **status**:

- **Unchanged** — v1 requirement still applies as written (keep the ID).
- **Amended** — v1 requirement survives but its behaviour changed in v2 (keep the ID, apply
  v2 behaviour; write the ticket against v2).
- **Superseded** — v1 requirement is withdrawn for P1 (keep the ID as a historical marker only;
  do **not** build it).
- **Deferred** — out of P1 scope in v2 (P2/P3).
- **Open** — v2 leaves a threshold/value to confirm before build.

"Prototype" notes whether `Feedback Pulse prototype.html` already reflects the v2 decision
after the 17 Dec reconciliation pass (see the summary at the end).

> Note on IDs cited inside the prototype: several `data-*` labels and modal captions quote v1
> IDs illustratively and a few are mis-cited (e.g. the pre-publish validation modal is tagged
> `SB-020`, but v1 `SB-020` is actually *status badges*; validation lives in the SB builder
> block around SB-018/019). Treat the prototype's inline IDs as indicative only; this document
> and the real v1 catalogue are authoritative. Re-citing them precisely is a documentation
> ticket, not a behaviour change.

---

## 1. Module-level reconciliation (v2 PRD *Revision mapping*)

| v1 module | Area | v2 disposition |
|---|---|---|
| 8.1 | Theme & question library | **Amended** — custom 1–5 questions linked to a theme now contribute to that theme's average (see rule A2). Governance unchanged. |
| 8.2 | Survey builder | **Amended** — NPS/CSAT optional (both/either/neither); only genuinely invalid configs block launch; "at least one answerable question + eligible audience" to send. |
| 8.3 | AI survey creation | **Unchanged** — AI drafts, human publishes/sends; AI never sends autonomously. |
| 8.4 | AI follow-up probes | **Amended** — survey-wide probe cap is **two** across the response (was default 3); fallback/optionality/kill switch unchanged. |
| 8.5–8.6 | Contacts & segments | **Amended** — P1 is internal Group-company stakeholders only; external client type deferred. Snapshot-at-send and dedup unchanged. |
| 8.7 | Templates | **Unchanged** — org vs personal templates; admin approval for org-wide. |
| 8.8–8.10 | Delivery / scheduling / fatigue | **Amended** — personal links: open/revisit does not consume, only submission does; no unsubmitted answers persisted (reverses v1 save/resume). Throttling/reminders/waves unchanged. |
| 8.11 | Respondent experience | **Amended** — no contact-consent checkbox for internal respondents; start-again (no page-by-page save). |
| 8.12 | Responses | **Unchanged** — one response per submission; AI theme+sentiment tags, human correction; a comment may carry several themes but counts once. |
| 8.13–8.14 | Cases & alerts | **Amended** — see §2 (CLM-001/004/013). One case per response on overall NPS 0–6 / CSAT 1–2, combined; **Open→In progress→Closed**, separate acknowledgement, required closure action+date, reopen. |
| 8.15–8.16 | Analytics & dashboards | **Amended** — small samples are **shown and labelled**, not suppressed (reverses v1 below-threshold hiding); theme score = mean/5 with answer **and distinct respondent** counts; leadership NPS = latest per contact. |
| 8.17–8.20 | Roles / admin / privacy | **Amended** — no consent-based contact restriction for internal pilot; staff email+password, SSO deferred. Privacy notice, masking, audit, data-residency-to-confirm retained. |
| 7 | Metric rules | **Amended** — see §3 (rules A1–A8). |
| 15 | Release plan | **Amended** — P1 pilot first, then a separate company-wide readiness decision. |
| 17 | Assumptions | **Amended** — internal-only pilot; personal sender domain + AI key; no v1-app migration. |
| 18 | Acceptance criteria | **Superseded** by the v2 PRD's 9 P1 acceptance scenarios (reconcile remaining v1 scenarios against them). |

---

## 2. Affected requirement IDs

| v1 ID | v1 intent (abridged) | v2 decision | Status | Prototype |
|---|---|---|---|---|
| **AIF-003** | 1–2 follow-ups per question, **survey-level cap default 3** | Cap probes at **two across the entire response**; use first qualifying low scores in order | **Amended** | ✔ enforced (global 2-probe cap) |
| **AIF-017** | After a low score, show **contact-consent question** driving case-owner actions | No contact-consent for internal respondents | **Superseded** | ✔ removed |
| AIF-001 | Per-question AI follow-up toggle | Keep | Unchanged | ✔ |
| AIF-007 | Time-budget + library fallback probe | Keep | Unchanged | ✔ (timeout simulation shows fallback) |
| AIF-008 | Follow-ups always optional | Keep | Unchanged | ✔ |
| AIF-015 | Admin kill switch for AI follow-ups | Keep | Unchanged | ✔ |
| **CLM-001** | Auto-case rules incl. **any theme rating 1, negative-sentiment/urgency, keywords** | **Only** overall NPS 0–6 or CSAT 1–2; one case per response, combine both; low theme → optional probe only; owners may flag theme feedback manually | **Amended** | ✔ theme/keyword/sentiment auto-triggers removed; keyword case repurposed to owner-flagged |
| **CLM-004** | Statuses New/Acknowledged/In progress/Awaiting client/Resolved/Closed + Reopened + Won't fix | **Open → In progress → Closed**, with reopen; acknowledgement recorded **separately**; closure requires action/outcome **and closure date** | **Amended** | ✔ states, separate ack, close-requires-action+date, reopen implemented |
| **CLM-013** | Consent enforcement: without consent, internal actions only | No consent-based restriction for internal respondents | **Superseded** | ✔ "no consent to contact" gating removed |
| CLM-002 | Assignment: owner by default, reassignable | Keep (owner default, reassign) | Unchanged | ✔ |
| CLM-005 | SLA: ack ≤2, resolve ≤10 business days (proposed) | Keep; measured from submission; admin-configurable | Open (values) | ✔ (configurable) |
| CLM-009 | Win-back check after closure | Keep | Deferred (P2) | ✔ marked P2 |
| CLM-012 | Link case to Power Apps escalation tool | Keep | Deferred (P3) | ✔ marked P3 |
| **RX-003** | Optional contact-consent checkbox in respondent flow | Removed for internal respondents | **Superseded** | ✔ not shown |
| **RX-005** | **Save and resume via the link; partial answers saved page by page** | Opening/revisiting does **not** consume the link; **no unsubmitted answers persisted**; returning starts again | **Amended** (reversed) | ✔ respondent restarts; no partial save |
| **SB-020 (validation)** | Pre-publish validation / required core question | Only genuinely invalid configs block; NPS/CSAT optional; require ≥1 answerable question + eligible audience | **Amended** | ✔ core-required blocker replaced with answerable-question check (verify real SB validation ID) |
| **RPT-007** | Minimum/small-sample rules — **hide any group below threshold** | **Show** results for small samples with a *Small sample* label; hide only period comparisons when either period has <5 | **Amended** (reversed) | ✔ scores shown + labelled; comparisons hidden |
| RPT-004 | Drill-down Group→…→response subject to permissions | Keep; add respondent-level view within scope | Unchanged/extended | ✔ respondent drawer added |
| RPT-008 | Data-scope enforcement by role/hierarchy | Keep | Unchanged | ✔ (owner=dept scope; lead identity-hidden) |
| RPT-019 | Methodology transparency | Keep | Unchanged | ✔ methodology modal matches v2 |
| CON-001 | Account type **Group company or external client** | External outside P1 | **Amended** (defer external) | ✔ client-type filter now Group-company-only |
| SEG-004 | Recipient snapshot stored per wave | Keep | Unchanged | ✔ referenced |
| PRV-001 | Versioned privacy notice on every invitation/page | Keep | Unchanged | ✔ |
| PRV-002 | Purpose limitation; AI barred from training on data | Keep; security/privacy review still applies | Unchanged (verify) | n/a (policy) |
| TXT-016 | Mask personal data before external AI calls | Keep | Unchanged | ✔ (masking shown in event log) |
| DIS-007 | Open link/QR excluded from account scores unless matched | Keep | Unchanged | ✔ referenced |

---

## 3. Metric-rule reconciliation (v1 section 7 rules → v2)

| Rule | v2 decision | Status | Prototype |
|---|---|---|---|
| A1 Aggregation | Pool underlying responses; never average survey-level percentages | Unchanged | ✔ metrics engine pools |
| A2 Theme score | Mean of **all** valid 1–5 answers mapped to the theme, **including custom questions**; show average/5, answer count **and distinct respondent count**; NPS never a theme | **Amended** (v1 excluded custom from roll-ups) | ✔ engine includes custom; builder labels corrected; respondent counts shown |
| A3 Leadership NPS | Latest NPS answer per contact in the period; transactional CSAT counts every response | Unchanged | ✔ `calcNps` dedups to latest per contact |
| CSAT | % of 4–5 on the 5-point scale (top-2-box); show mean separately; exclude skipped/N/A | Unchanged | ✔ |
| NPS | %(9–10) − %(0–6) on 0–10; show respondent count | Unchanged | ✔ |
| A5/A7 Small sample | **Show** scores <5 with *Small sample* label; hide period comparison if either period <5; never treat skipped as low | **Amended** (v1 suppressed below threshold) | ✔ |
| Context snapshot | Preserve org, account, engagement, owner, stakeholder at submission; reorganisations don't rewrite history | Unchanged | ✔ snapshot stored on each response |
| A8 Wording versions | CX admin decides whether a reworded library question continues the trend or starts a new series | Unchanged | ✔ library history modal |

---

## 4. Open items to confirm before tickets (v2 PRD *Open implementation decisions*)

Pilot email provider & approved sender; AI provider/model & budget; hosting; exact theme
taxonomy; NPS wording & 1–5 labels; fatigue defaults; SLA values & business-day calendar;
roles & scopes; retention; operational support. Security & privacy review still applies to the
chosen environment/provider even though contact consent is not a product requirement for the
internal pilot. v2's competitor research is **not** freshly verified evidence and must not be
cited as such in tickets.

---

## 5. Prototype alignment pass (17 Dec 2026)

Changes made to `Feedback Pulse prototype.html` so it reflects the v2 decisions above
(items 1 & 2 of the handoff):

1. **Cases** — states reduced to **Open / In progress / Closed**; acknowledgement is a
   separate flag with its own SLA; closing requires a recorded action/outcome and sets a
   closure date; cases can be reopened. Board, cards, SLA logic, open-case counts, and the
   respondent-submission and manual-case paths updated. Seeded cases remapped; the former
   keyword-triggered case is now owner-flagged.
2. **Case triggers** — removed the theme-rating/keyword/sentiment auto-triggers; a submitted
   response creates one case on overall NPS 0–6 or CSAT 1–2, combining both when present.
3. **Consent** — removed the "No consent to contact" restriction on case cards; respondent
   flow already carries no consent checkbox.
4. **Optional NPS/CSAT** — removed the hard launch blocker and quality penalty that required a
   core question; launch now needs at least one answerable question.
5. **Custom questions** — builder/labels corrected: a custom 1–5 question linked to a theme
   **feeds that theme's average** (it is not "excluded from roll-ups"); NPS/CSAT stay overall.
6. **Internal-only audience** — client-type filter offers Group company only; dead
   anonymous-mode handler removed.
7. **Theme counts** — survey report and drill-down theme bars now show distinct respondent
   counts alongside answer counts and the average/5.
8. **Respondent-level view** — added a respondent drawer (submitted surveys, scores, comments,
   related cases) scoped to the viewer; leadership name leak in the dashboard respondent cut
   fixed.

### Verification done
- Both inline scripts parse (Node syntax check).
- Headless run with stubbed DOM: `render()` and **all routes × 3 roles** execute with no
  errors; case close/reopen/ack transitions, small-sample labelling, theme calc (incl. custom
  + distinct respondents), optional-core quality, and the respondent drawer behave as specified.

### Known limitations / mock-only
- **Live browser verification (desktop + mobile, keyboard, both themes) was not run** — the
  Claude-in-Chrome extension was not connected in this session. This is handoff item 4 and
  should be completed before the prototype is treated as reviewed.
- The prototype's inline requirement-ID citations are illustrative and some are mis-cited;
  reconcile them to the real catalogue when tickets are written (documentation ticket).
- All data and AI behaviour in the prototype are simulated; no live email, AI, or storage.
