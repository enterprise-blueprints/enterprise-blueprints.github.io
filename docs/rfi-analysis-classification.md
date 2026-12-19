# Testing the Classification model against real procurements

Classification has since merged with position management into the [federal position management and classification](../data/federal-positions.json) model. Its requirement IDs didn't change, the supervisor is now the manager, and a classification request is now a classification action (`actionId`).

The Classification model follows a position from a supervisor’s request through its description, its series, title and grade, its risk designation and its certification, then keeps it current through accuracy reviews, desk audits and appeals. It became a core domain in December 2026, and this is its first test. We mapped three federal procurements and then a state one onto it, item by item, using the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product, not the work. No domain model should hold these.

The verdicts for the federal documents describe the model as it was first published. We scored New York’s RFI after making the changes the federal documents called for. None of the procurements was read before the model was written.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| [Department of Veterans Affairs, talent acquisition software, RFI 36C10B23Q0260](https://sam.gov/opp/03a8cf58c9274f40b1134545a3ff8ec3/view), Attachment A, the four classification areas (2023) | 19 | 11 | 6 | 1 | 1 |
| [Marine Corps, position description development and classification automated system, RFI M00264-23-RFI-0013](https://sam.gov/opp/c848cfa36686415a88f990bb530d2180/view) (2023) | 8 | 1 | 2 | 0 | 5 |
| [Indian Health Service, Great Plains Area, classification and position description services, RFQ-22-110](https://sam.gov/opp/ae0299ba63824efb86b1d4f3d1c6edfe/view) (2022) | 17 | 9 | 3 | 5 | 0 |
| [New York State Department of Civil Service, Job Evaluation System RFI](https://www.cs.ny.gov/JobEvaluationSystemRFI.pdf) (2022) | 19 | 3 | 3 | 4 | 9 |
| **Total** | **63** | **24** | **14** | **10** | **15** |

The three documents test the model from different sides. The VA notice describes the software a classification office uses: a description builder, a library, the OF 8 cover sheet with electronic signatures, workload and metrics. The Marine Corps notice asks mostly about the vendor and its platform, and its one functional item asks for software that develops and classifies descriptions for every General Schedule pay plan. The Indian Health Service order buys the classification work itself from a contractor, so it describes the work step by step, as a classifier would do it, with no software at all. That makes it the best test of the model’s steps and rules.

The core of the model fits all three. Every step they describe, from describing the duties through choosing the series and standard, rating the factors, certifying the cover sheet, keeping versions in the library and reporting on the program, has a home. The misses fall into two groups. Four are rules a classifier applies that the model didn’t name: **wage-grade jobs**, which the model left out; the **Fair Labor Standards Act exemption**, which every cover sheet records; **supervisory positions**, which are graded under OPM’s supervisory guide as well as the series standard; and **work that no standard covers**. The others are **position management**, such as counting positions and advising on organization, which the model leaves to workforce planning on purpose.

New York’s RFI tests the model against a state job-class system, and it shows where the federal shape stops. New York grades about 3,000 job titles rather than individual positions, on eight factors it sets itself, and it wants a quantitative system that gathers job content questionnaires from every employee in a title and scores them, then checks the grades for pay equity. The model fits the parts that work one position at a time: scoring each factor, explaining the grade and reclassifying a single position. It had no place for employees’ own answers about their work, and it graded each position alone. We added a **job content questionnaire** to the desk audit and **standard descriptions** that many positions share, which is the nearest federal match to a state title. Studies across a whole title, custom factor weights and pay equity reviews are compensation work, and we left them out.

## What we changed in the Classification model

- **Wage-grade jobs.** req.evaluate now starts by deciding whether the General Schedule or the Federal Wage System covers the position. A position whose primary duty needs trade, craft or manual-labor knowledge is a wage-grade job wherever it sits, and it is graded against its job grading standard. req.appeal adds the wage-grade route: the employee appeals to the agency first, then may appeal to OPM within 15 calendar days of the agency’s decision, under 5 CFR 532.705. Each evaluation records its pay system, and the glossary gains the Federal Wage System (VA 1, IHS 6 and 13).
- **The Fair Labor Standards Act exemption.** req.certify now records on the cover sheet whether the position is exempt, and it sends the exemption to the personnel system with the grade. Every employee is presumed nonexempt unless the classifier records the exemption the position clearly meets, under 5 CFR 551.202 (VA 2, IHS 8).
- **Supervisory positions and work no standard covers.** req.evaluate now grades a supervisory position under OPM’s supervisory guide as well as the series standard, and the position takes the higher grade. Where no standard has criteria for the work, the classifier uses the standard for the most similar kind of work and records which (VA 6, IHS 1 and 11).
- **Factor level statements.** The description builder now offers factor level statements from the library as well as duty statements, as the VA describes (VA 4).
- **Interdisciplinary positions.** req.library now lists every series an interdisciplinary position can be classified in, and the qualifications of the person selected decide which applies. Staff can search for them, and the glossary explains the term (VA 9).
- **Reports by classifier.** req.report now breaks its results down by classifier as well as by organization and series (VA 17).
- **A second review.** After the test, a new requirement, req.quality, on a new step, “Review the classification”, done by the program manager or a senior classifier they name. It checks every position at or above a grade the agency sets, every classification by a classifier in training and a sample of the rest, before certification. A returned classification goes back to its classifier with the reason, and the new Second review screen holds the check (IHS 17).
- **Changes from the personnel system.** After the test, the personnel system interface also brings back each reorganization and change of supervisor. Every position it touches is due for an accuracy review the day the move takes effect, and the supervisor sees why on My positions (Marine Corps 5).
- **Job content questionnaires.** After New York’s RFI, req.audit asks the employee to answer a job content questionnaire in the portal before a desk audit, about their duties, the share of time each takes and the guidance they follow. The supervisor comments on the answers, and the classifier compares them with the description (New York 1 and 4).
- **Standard descriptions.** req.certify now classifies a standard description that many positions share once, and certifying a new version reclassifies every position that uses it. The glossary explains the term (New York 5).

We also connected Classification to Hiring before this test. Hiring’s request now starts from the official position, with its description, series, grade and risk level, through a new Position library interface in the Hiring model. The VA asks for the same link in VA 19.

## VA, item by item

The VA notice covers a whole talent acquisition system. We scored its four classification areas from Attachment A: Position Classification, the Position Description Library, Position Classification System Administration and Records Management, and Position Classification Data Capture, Transfer and Reporting. Each area lists several outcomes, which we scored one at a time. The other twenty areas are scored against Hiring in [rfi-analysis-hiring.md](rfi-analysis-hiring.md).

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 1 | Classify each position to an occupational group, a series and a grade, band or prevailing wage | Awkward: General Schedule only, with wage-grade jobs left out. Fixed. | req.evaluate |
| 2 | An OF 8 cover sheet linked to each description as a package, with every classification determination and its history | Awkward: the cover sheet had no exemption under the Fair Labor Standards Act. Fixed. | req.certify |
| 3 | A description builder that walks the user through an introduction and duty statements from a library or written by hand | Fits | req.describe |
| 4 | Factor level statements chosen from a library or written by hand | Awkward: duty statements carried factor levels, but the builder didn’t offer factor level statements. Fixed. | req.describe |
| 5 | The system suggests the series, title and grade, and the classifier accepts or overrides them | Fits | req.evaluate |
| 6 | Factor Evaluation System, narrative and supervisory guide formats, each with its own workflow | Awkward: the model named only the Factor Evaluation System. Fixed for the supervisory guide. | req.evaluate |
| 7 | Route the cover sheet for electronic signatures by the supervisor and the classifier | Fits | req.certify, control.signature |
| 8 | A library of classified descriptions, with the cover sheet and risk designation forms attached | Fits | req.library |
| 9 | Link the descriptions of a career ladder, and link interdisciplinary positions | Awkward: career ladders only. Fixed. | req.library |
| 10 | Search by title, series, grade, organization and career ladder | Fits | req.library |
| 11 | Search by who wrote or approved a description, and by words in its text | Fits | req.library |
| 12 | Compare descriptions, and versions of one description, with the differences marked | Fits | req.library |
| 13 | Access by role and organization | Fits | control.access, req.library |
| 14 | A supervisor of classifiers manages a consolidated unit’s work from a dashboard of assignments | Fits | req.task |
| 15 | Analytics, user guides, a service desk and a chat bot | Platform | |
| 16 | Audit trails of signatures, dates and times, and case files | Fits | control.history, component.case |
| 17 | Classification metrics aligned with hiring metrics, and metrics for each user | Awkward: reports grouped by organization and series, not by classifier. Fixed. | req.report |
| 18 | Job analysis or manpower analysis | Nowhere: job analysis belongs to Hiring’s assessment plan, and manpower analysis to workforce planning. | |
| 19 | Position information filled in automatically through recruitment and onboarding | Fits | component.staffing, component.personnel |

## Marine Corps, item by item

The notice asks respondents for evidence on seven points. We split the third, which covers both integration and the pay plans, into two items.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 1 | Systems engineering experience, with fielded software that users find intuitive and that meets federal rules | Platform | |
| 2 | Support staff who help supervisors and commanders who aren’t classification experts | Platform: a service. The builder’s guidance is the model’s part of it. | |
| 3a | Classification integrated into the whole HR architecture: time and leave, scheduling, payroll, recruitment, retention, learning and performance | Awkward: the model connects to the personnel and staffing systems only. The other systems belong to other domains. | component.personnel, component.staffing |
| 3b | Artificial intelligence that develops and classifies descriptions for the GS, GM, GL, GP, GG and GR pay plans | Fits: the builder and the evaluation suggest, and the classifier confirms. Each pay plan is graded on the General Schedule. Rechecked in format 0.39.0: Position management’s description drafting assistant drafts the description, and its classification review assistant suggests the pay system, series and grade with the standard behind them. The second is presumed high-impact, because the grade sets pay. | req.describe, req.evaluate, component.descriptionagent, component.classifyagent |
| 4 | Software as a service in a government cloud, for users worldwide | Platform | |
| 5 | Interfaces in both directions with every relevant Defense system | Awkward: the model’s interfaces only send the classified position out. Fixed afterward for reorganizations. | component.personnel, req.accuracy |
| 6 | Capability Maturity Model Integration level 3 | Platform | |
| 7 | Regression testing and security patches under Defense rules | Platform | |

## Indian Health Service, item by item

The order buys classification work from a contractor for the Great Plains Area. We scored the work its scope describes and its six deliverables. The contractor does the classifier’s work, so its steps map to the classifier’s steps in the model.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 1 | Classify a full range of positions, including dissimilar groups and positions that no standard covers | Awkward: no rule for work that no standard covers. Fixed. | req.evaluate |
| 2 | Take final classification actions through GS-15 | Fits | req.certify |
| 3 | Advise managers on program plans and their effect on positions | Nowhere: position management is left out on purpose. | |
| 4 | Write the duties from what the supervisor needs, with the skills and equipment | Fits | req.describe |
| 5 | Choose the group and series, and a base title with a parenthetical title if needed | Fits | req.evaluate |
| 6 | Decide whether the General Schedule or the Federal Wage System applies, and choose its standard | Nowhere: wage-grade jobs were left out. Fixed. | req.evaluate |
| 7 | Rate nine factors under the Factor Evaluation System and record the points on an evaluation summary | Fits | req.evaluate |
| 8 | Decide whether the position is exempt from the Fair Labor Standards Act | Nowhere. Fixed. | req.certify |
| 9 | Complete the OF 8, which the supervisor signs, and give the employee a copy | Fits | req.certify, req.correspond |
| 10 | Add the position to the organization chart and the position system | Fits | component.personnel |
| 11 | Grade supervisory positions under the supervisory standard too | Awkward: the model named only the Factor Evaluation System. Fixed. | req.evaluate |
| 12 | Review and reclassify a redescribed position the same way as a new one | Fits | req.certify |
| 13 | Grade wage-grade jobs as wage grade, leader or supervisor jobs, on four factors | Nowhere. Fixed. | req.evaluate |
| 14 | Record increases and decreases in full-time positions | Nowhere: position management is left out on purpose. | |
| 15 | Deliver each classified description within five business days | Fits | req.task |
| 16 | Monthly reports of descriptions classified and the time each took | Fits | req.report |
| 17 | Review each description for accuracy and quality before it is accepted | Awkward: no second review before certifying. Audits come later. Fixed afterward. | req.quality |

## New York, item by item

The RFI lists seven functions it expects as a minimum, then asks twelve questions, most of them about the vendor and its costs. We scored the minimum functions one at a time and folded the questions that repeat them into the same rows.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 1 | Gather job content from employees in a title electronically and add up their answers (also question 3a) | Nowhere: the supervisor writes the description, and the employee only reads and appeals it. Fixed for a single position’s desk audit. | req.audit |
| 2 | Customize the factors and their weights (also question 4) | Awkward: the agency loads its standards as data, but OPM sets the federal factors and their points. | req.evaluate |
| 3 | Score each factor | Fits | req.evaluate |
| 4 | Revise an employee’s answers against their official duties | Nowhere, for the same reason as item 1. Fixed. | req.audit |
| 5 | Find the salary grade for every employee in a title from their answers | Awkward: the model graded each position alone. Fixed with standard descriptions. | req.certify |
| 6 | Keep each grade consistent with others of similar scores, and free of bias | Awkward: the library compares similar positions, but nothing checks grades across the workforce. | req.library |
| 7 | Explain how the system reached each grade | Fits | req.evaluate, measure.basis |
| 8 | Run on state systems, or a secure cloud, with the state owning the data | Platform | |
| Question 3b | Evaluate a single position for a different title or a higher grade in the same title | Fits | req.audit, req.evaluate |
| Question 9 | Review pay equity for titles held mostly by women and minorities | Nowhere: pay equity reviews are compensation work. | |
| Question 10 | Benchmark about 300 titles, then review the pay of all 3,000 | Nowhere, for the same reason. | |
| Questions 1, 2, 5 to 8, 11 and 12 | The vendor’s background and experience, costs, training, implementation, concerns and pricing | 8 Platform | |

## Left out

- **Compensation and pay equity** (New York 6, questions 9 and 10). Setting pay structures, benchmarking titles against the market and reviewing pay equity across a workforce are compensation work. They decide what a grade pays, not which grade a position gets.
- **Studies across a whole title** (New York 1 and 2). Gathering questionnaires from every employee in a title and scoring them with weights the state sets is a periodic job evaluation study, not the day-to-day classification the model covers.
- **Position management** (IHS 3 and 14, VA 18). Counting positions, advising on organization and manpower analysis decide which positions an agency needs. The model started once a supervisor asked for one. Position management was added afterward and then merged with classification, so the merged model now covers this work.
- **Job analysis** (VA 18). It turns the description into competencies for an assessment, which Hiring’s assessment plan covers.
- **Other HR systems** (Marine Corps 3a). Time and leave, payroll, learning and performance each have their own systems. The personnel system interface is the model’s link to them.
