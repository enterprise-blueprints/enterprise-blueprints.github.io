# Testing the Grants model against real procurements

The Grants model is the smallest of the four core domains. It started with four requirements: check that an application is complete, assess it against the criteria, compare results with the award and check each payment request. We mapped two grantor-side procurements onto it, item by item, using the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product, not the work. No domain model should hold these.

The verdicts describe the model before this test. A note says where a change fixed an item. Neither procurement was read before the model was written, so unlike the FOIA test, this one checks prediction.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| [Idaho State Controller’s Office, RFP 2023-01](https://www.sco.idaho.gov/LivePages/rfp-grant-management-system-software-solution.aspx), Attachment 1 | 105 | 37 | 18 | 19 | 31 |
| [Delta Regional Authority, Grant Management System RFP](https://dra.gov/wp-content/uploads/2026/02/RFP-Grants-Management-System.pdf) (February 2026) | 24 | 10 | 5 | 1 | 8 |

Idaho is the better test. Its spreadsheet follows the grant’s life in order (preparation, notification, intake, evaluation, contracting, administration, closeout), and its first rollout is the Idaho Council on Domestic Violence and Victim Assistance, which passes about $12 million a year in federal victim-services grants on to about 50 local organizations. The state is a grantor to them and a grantee of the federal agencies, so some of its items are about reporting upward.

The model held up well from the call to the award: of the 39 items in preparation, notification, intake and evaluation, 20 fit and only 5 have nowhere to go. The misses cluster after the award, where the first draft had only one requirement:

1. **Award changes** (Idaho 419, 503; DRA “amendments and extensions”). Both procurements ask to change an award’s budget, period or terms. The Port of Tacoma asked too, and the [Appeals test](rfi-analysis-appeals.md) left it out to keep Grants small. Three procurements is enough.
2. **Risk before the award** (Idaho 601). The federal grant rules require a grantor to review each applicant’s risk before the award and to set specific conditions for a risky one. The draft had no step for it.
3. **Late reports and remedies** (Idaho 807, 616). Notify a recipient when a report is late, and hold or withdraw funds when it doesn’t comply. The draft’s officer compared results only at closeout.
4. **Matching funds** (Idaho 605). Track the recipient’s required match quarter by quarter.

The other misses are specific to one program or to the state as a grantee: the federal victim-services reports (901 to 903), funded positions and dependency on grants (603, 604), tracking the state’s own federal awards (606), and staff writing narratives for the state’s own federal applications (104).

The Awkward items repeat one pattern from the FOIA test: **correspondence**. Idaho asks for inbound and outbound correspondence, reminders to likely applicants and closeout letters (202, 307, 308, 706). The Grants model has a Correspondence capability but no requirement or record for letters.

Delta Regional Authority’s list is short and fits well. Its one miss is award amendments and extensions, the same as Idaho’s.

## What we changed in the Grants model

- **Risk review before the award.** A new step at the start of the award process, “Review the applicant’s risk”, and a requirement, req.risk. The specialist records the applicant’s registration and exclusion status, past performance and audit findings. The review sets the monitoring level and any specific conditions, such as more frequent reports or payment only by reimbursement. An application can’t be selected until its risk review is complete, so the lifecycle’s Select transition now names req.risk. It adds a Risk review record, a driver measure for awards with a risk review and a Risk reviews table on the award selection screen.
- **Late reports and noncompliance.** A new requirement, req.overdue, on the officer’s Review results step. Each report has a due date from the award’s reporting schedule. The recipient gets a reminder before it, and a late report appears on the officer’s list. The officer can hold payments, but only after the recipient receives a written notice. It adds a Progress report record, a driver measure for reports received on time and a new challenge, “Problems with a recipient surface too late”, which also holds req.risk.
- **Award changes.** A new step in monitoring, “Change the award”, and a requirement, req.amend, using Version history, a capability shared with the Budget model. Each approved change becomes a new version of the award, and payments and reports are checked against the version in force on their date. It adds an Award change record and an Award changes screen in the officer’s workspace.
- **Matching funds.** req.payment now shows the match the recipient has reported beside what the terms require.
- **Eligibility checks.** req.receive now records the checks the announcement requires, such as an active SAM.gov registration (Idaho 311).
- **Letters.** Correspondence was the most common Awkward item (Idaho 202, 307, 308, 706). A follow-up change added req.correspond on the Issue the award step, written to match FOIA’s: each letter is drafted from a template when its event happens, sent by the applicant’s chosen method and kept with the application. A decline letter states the main reasons from the review. It adds a Message record with the same fields as FOIA’s, a driver measure for the time to notify applicants, a challenge, a Decision letters screen and a Letters timeline on the applicant’s status page. The Notices component now covers all letters, not only review alerts. The [backlog](backlog.md) records when the two copies should become one shared definition.
- **Conflicts of interest.** Idaho 401 asks for panel assignment that identifies conflicts. A follow-up change added a first step to the review process, “Declare conflicts”, and req.conflict: the reviewer sees each applicant’s key staff and partners and signs a declaration before opening any application, and the officer can’t assign an application to a reviewer with a conflict. A conflict found after scoring sets that reviewer’s scores aside. It adds a Conflict declaration record, a driver measure for reviews with a signed declaration and a cause under “Scores and results are hard to defend”, and gives the existing Conflict declaration and Reviewer assignments screens a requirement.
- **Pass-through agencies.** The model’s variation note now says that a state agency passing federal funds on to local organizations does the same work as a grantor and also reports to the federal agency. The glossary defines a pass-through entity, a risk review, an award amendment and matching funds.

## Idaho, item by item

Idaho’s spreadsheet has 105 items, numbered by phase. Each asks the system to “provide the ability to” do something.

| Items | Phase | Verdicts |
| --- | --- | --- |
| 101–105 | Preparation | Program goals (101) and eligibility and criteria (102) fit Define the goals. Program plan documents (103) and the program budget forecast (105) are awkward: the step exists, but the model has no plan record and leaves budgets to the Budget model. Narrative collaboration for the state’s own federal applications (104) is nowhere: it is grantee work. |
| 201–202 | Notification | Publishing the notice (201) fits. Reminders to likely applicants (202) is awkward: correspondence. |
| 301–313 | Intake | Self-service (302), capturing the application (303), attachments (305), validation (306) and the final eligibility check (311) fit req.receive. Budget validation (304), certifications and assurances (313), and inbound and outbound correspondence (307, 308) are awkward. Forums and draft review before submission (309) are nowhere. Form design, registration and accessibility (301, 310, 312) are platform. |
| 401–419 | Evaluation and decision | Reviewer assignment, scoring, collating scores, ranking, the decision and the award letter fit (403–407, 409, 411, 412, 415–418). Panel assignment with conflicts of interest (401), panel meetings (408) and negotiation (414) are awkward. The evaluation report for the next cycle (410), appeals of a decline (413) and subaward amendments (419) are nowhere. Assigning staff roles (402) is platform. Fixed: 419 by req.amend. |
| 501–504 | Contracting | Preparing and signing the agreement (501, 502) fit. Amendments to one grant (503) and to a whole program (504) are nowhere. Fixed: 503 by req.amend. |
| 601–620 | Administration | Report intake and assessment (609, 610) and the payment items (613, 617–620) fit req.payment and the monitoring steps. A spending dashboard (602), feeding agency reports (611) and documents with a draw request (614, 615) are awkward. Risk assessment (601), funded positions (603), dependency (604), match (605), federal award tracking (606), reports to oversight committees (612) and withdrawing funds (616) are nowhere. A sandbox and integration (607, 608) are platform. Fixed: 601 by req.risk, 605 by req.payment and 616 by req.overdue. |
| 701–706 | Closeout | Payment, the final report, reconciliation, closure and payment approval with its timing (701–705) fit. Closeout letters (706) are awkward: correspondence. |
| 801–812 | Common services | Case management (801) and records with retention (803) fit. Collecting program data (805) and analytics with fraud and duplicate detection (809) are awkward. Late notices (807) and maps (810) are nowhere. Workflow rules, data services, export, a warehouse, search and security (802, 804, 806, 808, 811, 812) are platform. Fixed: 807 by req.overdue. |
| 901–905 | Data collection | The victim-services federal reports (901–903) are nowhere: they belong to those programs. Other data staff define (904) is awkward. Custom reports (905) are platform. |
| 1001–1305 | Integration and architecture | Integration with the finance system and Grants.gov (1001) fits. The other 18 items, covering languages, sign-in, directory sync, the state’s finance product, monitoring, storage, security standards, hosting, support, updates, status reports and training, are platform. |

## Delta Regional Authority, item by item

The Delta Regional Authority is a federal-state partnership that awards grants across the Mississippi River Delta region. Its RFP lists 24 bullets in five groups.

| Group | Items | Verdicts |
| --- | --- | --- |
| Applicant and grantee portal | 6 | Online applications and submission with certifications fit. Budget forms with calculations are awkward. Sign-in, reusing an organization’s data and versioned uploads are platform. |
| Grant lifecycle | 4 | Review and scoring, monitoring and compliance, and closeout with retention fit. Amendments and extensions were nowhere. Fixed by req.amend. |
| Financial management | 4 | Budget-to-actual tracking and integration with the finance system fit. Multiple funding sources with cost categories, and carryforward, are awkward: an award has budget lines but no funding source. |
| Reporting and dashboards | 6 | Status, obligations and outcomes, and the pay request view with balances fit. Dashboards with timelines and customizable impact metrics are awkward. Ad hoc reports and export are platform. |
| Data ownership and security | 4 | Permissions and audit logs fit the controls. Security standards, data ownership and migration are platform. |

## Left out

- **The state as a grantee.** Writing the state’s own federal applications, tracking its federal awards by funding stream and filing program reports with federal agencies (Idaho 104, 606, 901–903). These belong to the recipient’s side of a grant, which is a different model.
- **Program-specific measures.** Funded positions, dependency on grants and maps (603, 604, 810). An agency adds these as measures for its own programs.
- **Appeals of a decline** (413). The Appeals model covers this kind of dispute.
- **Program amendments** (504) and evaluation reports for the next cycle (410). Both are about the program, not an award, and the Grants model starts at the announcement.
