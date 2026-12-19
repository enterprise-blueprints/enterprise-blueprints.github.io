# Testing workplace misconduct and discipline against real procurements

The [Federal workplace misconduct and discipline](../data/federal-misconduct.json) model follows a report of harassment or misconduct to corrective action and, when that action is discipline, through the proposal, the reply, the decision and any appeal. This test reads two procurements item by item and asks where each item would land in the model.

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product, not the work. No domain model should hold these.

The verdicts describe the model as it was first written. Neither procurement was read before the model was written.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| [Defense Threat Reduction Agency, Anti-Harassment Case Management Software, sources sought HDTRA125R0032X](https://sam.gov/opp/42f7f641b49b41b395eb1b7b4cac140a/view) (September 2024) | 30 | 21 | 7 | 0 | 2 |
| [USDA Forest Service, Employee Relations and Anti-Harassment Program Support, solicitation 12318718R0001](https://sam.gov/opp/a8cf9e77e55e12e5a3b3b883d142daca/view), performance work statement (March 30, 2018) | 22 | 11 | 10 | 1 | 0 |
| **Total** | **52** | **32** | **17** | **1** | **2** |

The two documents look at the work from different sides. DTRA's EEO office is buying software for a few users to track harassment concerns from receipt to closure, so its notice lists the dates it must record, the reports it must run and the letters it must send. The Forest Service is buying people: contract inquiry officials and investigators for a triage team that handled about 1,000 harassment reports in 14 months, so its work statement says how inquiries and investigations are assigned, timed, checked and reported.

Most of both fits: several ways to report, a case number, an impartial fact-finder, findings, corrective action, letters to both employees, and reports by office and kind of harassment. One gap accounts for most of the misses. Both agencies run two depths of review: a quick management inquiry for most reports and a formal misconduct investigation, with its own investigator and deadline, for serious ones. The Forest Service's figures put it at 85% inquiries and 15% investigations. The model had only one kind of inquiry with one 30-day deadline. The other gaps are smaller: fact-finders' qualifications, a check-in with the coordinator after the first statement, the days each report spends in each stage, and a list of significant cases for leaders.

Neither document covers discipline itself, from the proposal to the appeal. That half of the model is still untested.

## What we changed

- **Two depths of review.** req.assess now chooses a management inquiry for most reports or a formal misconduct investigation for serious or complex ones, each with a due date the agency sets, such as 21 and 30 days. An inquiry that finds serious misconduct can be escalated to an investigation with an investigator assigned, and a fact-finder can ask for more time, which the coordinator approves or refuses. The Inquiry record gains its depth, escalation and extension, and the measure of finishing on time now counts against each due date (DTRA 3.1.7 to 3.1.9 and 3.1.11; Forest Service B2, 2.7, 3.1 and 3.5).
- **Qualified fact-finders.** A new Fact-finder record holds each person's employer, office, qualifications and certification, and whether they once worked for the agency. req.assess offers only fact-finders whose qualifications suit the report, such as experience with sexual harassment cases (Forest Service B4 and 2.1).
- **The first statement and a check-in.** req.interview now takes the reporting employee's full statement within three business days of assignment, then has the fact-finder meet the coordinator to confirm the allegations and the plan. Interviews may be by phone or video, with written questions only in rare cases (DTRA 3.1.5; Forest Service 2.5 and 2.6).
- **Repeat names.** req.assess shows earlier reports and inquiries that name the same accused employee, and req.program lists accused employees with repeated reports (DTRA 3.2.11).
- **Time in each stage.** req.program now counts the days each report spends in each stage, such as waiting for the reporting employee's documents, waiting for a fact-finder and under review. Each report keeps its stage history (DTRA 3.1.15).
- **Significant cases.** The coordinator marks a report as significant when it involves a senior official, sexual assault or likely public attention. Every two weeks, req.program lists those cases for leaders with a short status and, where needed, a briefing note (Forest Service 4.6 and 4.7).
- **Conflict resolution.** When findings show no misconduct but a working relationship in conflict, req.review offers both employees the agency's conflict resolution program (Forest Service B6).

## DTRA, item by item

Section 3 of the notice lists the features the software must have.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 3.1.1 | Receipt of the concern, with the date, name and demographics | Fits | req.report |
| 3.1.2 | Receipt of the employee's supporting documents | Fits | req.report |
| 3.1.3 | Assignment of the inquiry, with the date and name | Fits | req.assess |
| 3.1.4 | Dates of meetings with the employee | Fits | req.interview |
| 3.1.5 | Dates of meetings with the management official doing the inquiry | Awkward | The fact-finder reported once, at the end. Now req.interview has a check-in with the coordinator |
| 3.1.6 | Receipt of the completed inquiry documents | Fits | req.findings |
| 3.1.7 | Referral for investigation, if required | Awkward | There was one kind of inquiry. Now an inquiry can be escalated to an investigation |
| 3.1.8 | Assignment of an investigator, if required | Awkward | Same as 3.1.7 |
| 3.1.9 | Completion of the investigation, if required | Awkward | Same as 3.1.7 |
| 3.1.10 | Results of the inquiry | Fits | req.findings |
| 3.1.11 | Results of the investigation, if required | Awkward | Same as 3.1.7 |
| 3.1.12 | Corrective actions | Fits | req.action |
| 3.1.13 | Closure | Fits | The report lifecycle |
| 3.1.14 | A case number | Fits | req.report |
| 3.1.15 | Days in each stage, such as waiting for documents or an investigator | Awkward | The measures covered forwarding, starting and finishing only. Now req.program counts each stage |
| 3.2.1 | Reports for the whole agency | Fits | req.program |
| 3.2.2 | Reports by directorate or staff office | Fits | req.program |
| 3.2.3 | Reports by type of harassment | Fits | req.program |
| 3.2.4 to 3.2.7 | My open cases, my cases, all open cases and unassigned cases | Fits | The coordinator's report queue |
| 3.2.8 | Open cases with basis, status, last event and age | Fits | req.program |
| 3.2.9 | Annual report by basis, harassment type and allegations concluded | Fits | req.program, for the annual self-assessment |
| 3.2.10 | Reports by employee name | Fits | Person in a report |
| 3.2.11 | Reports by the alleged harasser's name | Awkward | Only offices with repeated reports were shown. Now req.assess and req.program show repeated names |
| 3.3.1 | Email notifications from the case | Fits | req.correspond |
| 3.3.2 | Templates filled from the case | Fits | req.correspond |
| 3.3.3 | Emails sent by hand or automatically at each phase | Fits | req.correspond |
| 3.3.4 | Configurable headers, text and variables | Platform | |
| 3.3.5 and 3.3.6 | Investigation summary and decision letters | Fits | req.correspond's outcome letters |
| Background | A portal for employees to enter concerns | Fits | component.portal |
| Background | Hosting on DTRA's Azure cloud at Impact Level 5, at all hours, for three users | Platform | |

## Forest Service, item by item

The work statement's background and Tasks 2 to 5 describe the work. Project management (Task 1), the process reviews and procedures in 4.4 and 4.5, the FAQ and mentoring in 5.6 and 5.7, and transition (Task 6) are about running the contract, and are left out.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| B1 | Managers, supervisors and witnesses must report harassment | Fits | req.forward |
| B2 | Every report gets a formal misconduct investigation or a formal inquiry | Awkward | Same as DTRA 3.1.7 |
| B3 | No inquiry official may be a former Forest Service employee, to avoid bias | Fits | req.assess and req.conflict. The Fact-finder record now notes former employment |
| B4 | Fact-finders for sexual harassment cases must have experience with them | Awkward | Fact-finders had no qualifications. Now the Fact-finder record holds them |
| B5 | A triage team decides the type of harassment and the depth of review | Fits | req.assess |
| B6 | Cases with no misconduct go quickly to the conflict management program | Awkward | Only mediation at assessment. Now req.review offers conflict resolution after findings |
| B7 | A harassment reporting hotline | Fits | req.report, which now names the hotline |
| 2.1 | Inquiry officials certified for EEO investigations or experienced in employee relations | Awkward | Same as B4 |
| 2.4 | Joint review of each inquiry report for sufficiency before approval | Fits | req.review |
| 2.5 | A case manager assigns each inquiry and hears from the inquiry official at key points | Awkward | Same as DTRA 3.1.5 |
| 2.6 | Start within three business days with the affected employee's statement, then meet the case manager | Awkward | req.interview set no order or start. Now it does |
| 2.7 | Inquiry reports within 21 days on average, with extensions approved | Awkward | The model had one 30-day deadline and no extensions. Now each depth has its own due date, and extensions are recorded |
| 2.8 | Interviews by phone or video, rarely by written questions | Fits | req.interview, which now says so |
| 3.1 | Misconduct investigations under the department's manual and handbook | Awkward | Same as B2 |
| 3.4 | The investigator checks each report of investigation before submitting it | Fits | req.review |
| 3.5 | Investigations start within three business days and finish within 30 days on average | Awkward | Same as 2.7 |
| 4.1 | Track the work and provide reports | Fits | req.program |
| 4.2 | Check anti-harassment and employee relations work for consistency | Fits | req.review for findings, req.action for corrective action |
| 4.3 | Trend reports on root causes and timeliness, weekly to annually | Fits | req.program |
| 4.6 | Case briefing papers and talking points for leaders | Awkward | Nothing held a briefing. Now a significant case can carry a briefing note |
| 4.7 | A significant case report every two weeks | Nowhere | Now req.program lists significant cases every two weeks |
| 5.1 to 5.5 | Develop and deliver training for managers and employees | Fits | req.training |

## Left out

| Item | Why |
| --- | --- |
| Running the contract: project plans, quality control plans, procedures, mentoring and transition | They describe the contractor's work, not the agency's. |
| The FAA's Labor and Employee Relations Information System solicitation, 693KA9-21-R-00014 (2022) | Its pages are marked For Official Use Only and Source Selection Sensitive, so we didn't use it. Its statement of work is mostly about hosting and support. |

## Sources

- [DTRA, Anti-Harassment Case Management Software, sources sought HDTRA125R0032X](https://sam.gov/opp/42f7f641b49b41b395eb1b7b4cac140a/view), September 2024.
- [USDA Forest Service, Employee Relations and Anti-Harassment Program Support, solicitation 12318718R0001](https://sam.gov/opp/a8cf9e77e55e12e5a3b3b883d142daca/view), with its performance work statement of March 30, 2018.
