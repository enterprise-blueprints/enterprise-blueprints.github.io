# Testing the Separations and reductions in force model against real procurements

Separations and reductions in force became a core domain in December 2026. It covers an employee’s departure from federal service: giving notice, the separation case, clearance and the return of property, ending the PIV card and accounts, final pay and lump-sum leave, the SF-8 and the SF-50, the exit survey and the accounts of an employee who dies in service. It also covers reductions in force under 5 U.S.C. 3502 and 5 CFR Part 351: competitive areas and levels, retention registers, specific notices, offers, appeals to MSPB, career transition help, priority placement and severance pay. We wrote it from the law, OPM’s rules, NIST’s standard for PIV cards, the records schedule and GAO’s reports, then mapped three procurements onto it, item by item, using the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product or the contract, not the work. No domain model should hold these.

The verdicts describe the model as it stood before the test, at commit 64553ba. We found the documents after writing the model, so this test checks prediction as well as coverage.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| Tarrant County, Texas, Professional Services: SAP Onboarding and Offboarding, RFP 2022-127 (May 2022), offboarding items | 19 | 10 | 2 | 0 | 7 |
| U.S. Embassy San Salvador, Workforce Transition and Job Search Preparation, RFQ 19ES6025Q0025 (June 2025) | 13 | 0 | 9 | 2 | 2 |
| National Geospatial-Intelligence Agency, Human Resources Management II, draft Performance Work Statement (2022 to 2023), separation items | 12 | 5 | 2 | 2 | 3 |
| **Total** | **44** | **15** | **13** | **4** | **12** |

Tarrant County wants its paper separation form, the CS-3, to become an electronic form with workflow that ends in the separation action in SAP. With it, the county wants a checklist of the items each employee holds, access ended automatically, benefits notices and an electronic exit survey. That is the separation case the model describes, and almost all of it fits. The one miss was the notice about continuing health coverage. The model told the employee what happens to their insurance, but it didn’t name the federal version of COBRA, temporary continuation of coverage, or its deadline.

The embassy in San Salvador reduced its locally employed staff and bought help for about 94 of them to find new work: workshops on job search, résumés, interviews and starting a business, one-on-one coaching, a database of their skills, and a search for openings with employers. Local staff are separated under local law, not 5 CFR Part 351, but the help is the kind a federal career transition plan offers. This document found the biggest gap. The model told a displaced employee that help existed, but it had no record of the help given, who came or whether it helped, and the placement record held no skills.

NGA’s draft work statement buys a team to run most of the agency’s HR services. Its separation section asks the team to process separation actions, answer the exit process mailbox, help employees, contractors and supervisors finish their actions, and check each case within five business days of the separation date. The core fit. The misses were questions from departing employees, the transfer of the Official Personnel Folder after an employee leaves and a check that nothing is left open after the last day.

## What we changed in the Separations and reductions in force model

- **Continued health coverage.** req.papers now says the benefits notice explains the free 31-day extension of health coverage and the right to convert, and the right to elect temporary continuation of coverage for up to 18 months, within 60 days, by paying the whole premium and an administrative charge. The notice goes no later than 30 days after the free extension ends (5 CFR Part 890, subpart K). The separation case records when it went and any election (Tarrant County II.D-4, IV.C-5).
- **The personnel folder.** A new requirement, req.folder, on the step Give the separation papers, keeps the former employee’s Official Personnel Folder for 30 working days after the last day, and up to 90 more for an appeal, a discrimination complaint, a retirement or a death in service. It then sends the folder to the National Personnel Records Center, or to the new agency after a transfer (5 CFR 293.307). The separation case records when and where it went (NGA 1A.4-f).
- **A check after the last day.** req.opencase now has the specialist review each case within 5 working days after the last day, and follow up each clearance item, paper or payment still open until it is done or recorded as missing (NGA PS-21).
- **Transition help.** A new step of Help displaced employees find work, Give transition help, has the specialist offer each employee given a notice the services the agency’s career transition plan names, from agency staff or a contractor. These are an orientation, workshops on job search, résumés, interviews and starting a business, one-on-one help with a résumé or an interview, career counseling and retraining. The employee books them in My separation, with excused absence as the plan allows. The specialist records who attended and asks whether it helped. The new requirement req.transitionhelp, the Transition service record and the measure “Displaced employees find the help useful” hold it (San Salvador 1 to 6, 8, 9 and 11).
- **Skills.** req.placementhelp now lets the employee list their skills, qualifications and certifications, and the Placement eligibility record keeps them, so the specialist can match them to vacancies (San Salvador 7 and 11).
- **Questions from departing employees.** The domain now adopts the shared public contact pattern. In a new process, Answer separation questions, a departing or former employee, or a survivor, asks about their final pay, benefits, papers or a reduction in force. The HR specialist answers from the separation case after checking who is asking, and records how the contact ended. The agency’s contact center passes on what only the separations office can answer, so its Pass it to the program office step now leads here too. The domain adds the shared contact center system, its Contact record and the measure of contacts resolved the first time (NGA 1A.6-b).

## What we left out

- **Contractors leaving.** NGA asks the team to help contractors and their contracting officer’s representatives finish the exit process as well as employees. A contractor’s card and accounts end under the same rules, but the contractor’s employer and the representative run the departure, under the contract, so the domain keeps to employees (NGA 1A.6-c).
- **Another country’s business law.** The embassy’s session on taxes and business registration in El Salvador teaches local law that no federal domain describes (San Salvador 10).
- **Holding back the final pay.** Tarrant County would optionally hold the final paycheck until every item comes back. The model instead shows an item not returned to the supervisor, and turns it into a debt that the shared debt pattern collects with notice, including from the final pay. We scored this Fits and changed nothing (Tarrant County IV.C-3).
- **Onboarding.** Tarrant County’s RFP also covers onboarding, items IV.B-1 to IV.B-11, which belong to Hiring and aren’t scored here.
- **Two documents we didn’t score.** The Georgia Army National Guard’s work statement for G1 administrative support covers military members’ transitions and retirements, which the domain leaves out. An attachment to Interior’s request for information about HR management systems has a page marked Controlled Unclassified Information, so we didn’t use it.
- **The product and the contract.** Configuration environments, change management, training, the project plan, staffing, the help with policies and process improvement, the contractor’s qualifications and the payment schedule describe the product and the contract, not the work.

## Tarrant County, Professional Services: SAP Onboarding and Offboarding

Tarrant County’s Purchasing Department issued RFP 2022-127 in May 2022, with proposals due June 2, 2022. The county has about 4,500 employees and runs SAP ERP Central Component with SuccessFactors. We scored the five manual offboarding tasks in background paragraph II.D as II.D-1 to II.D-5, paragraph II.E, the eight offboarding items of scope paragraph IV.C as IV.C-1 to IV.C-8, and scope paragraphs IV.D to IV.H. Attachment B, the CS-3 form itself, isn’t in the published file.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| II.D-1 | Recover county assets assigned to employees | Fits | req.property |  |
| II.D-2 | Tell the right people when to end access to information systems | Fits | req.opencase, req.revoke |  |
| II.D-3 | Tell the right people when to end building access | Fits | req.revoke, req.property | A PIV card is the building credential, and keys come back as property. |
| II.D-4 | A third party tells former employees about COBRA and benefits | Awkward | req.papers | The benefits notice was general, with no word on continuing health coverage or its deadline. |
| II.D-5 | Paper exit surveys and interviews | Fits | req.exitsurvey |  |
| II.E | Electronic CS-5 and CS-3 forms with workflow, validation and integration with SAP | Fits | req.givenotice, req.opencase, component.hrinterface |  |
| IV.C-1 | An electronic Report of Employee Separation form | Fits | req.givenotice, req.startseparation |  |
| IV.C-2 | Route the form for approvals, with status updates, ending in the separation action | Fits | req.opencase, component.hrinterface |  |
| IV.C-3 | A checklist of items issued to the employee, optionally returned before the final paycheck | Fits | req.property, req.debt | An item not returned becomes a debt collected with notice, rather than a hold on the pay. |
| IV.C-4 | Automate ending access | Fits | req.revoke, component.accessif, control.deprovision |  |
| IV.C-5 | Automated benefits notices, such as COBRA, from third-party providers | Awkward | req.papers | As II.D-4. |
| IV.C-6 | An electronic exit survey with analytics | Fits | req.exitsurvey, req.exitreport |  |
| IV.C-7 | Help write HR policies and procedures for the solution | Platform | — |  |
| IV.C-8 | A project plan, staffing model and rough order of magnitude | Platform | — |  |
| IV.D | The county’s IT department governs changes | Platform | — |  |
| IV.E | Requirements sessions and risks | Platform | — |  |
| IV.F | Configuration in development and test environments | Platform | — |  |
| IV.G | Change management and training | Platform | — |  |
| IV.H | Hand over support at the end | Platform | — |  |

## U.S. Embassy San Salvador, Workforce Transition and Job Search Preparation

The embassy posted request for quotations 19ES6025Q0025 on SAM.gov on June 3, 2025. Its Attachment A, a Performance Work Statement, has eleven numbered work items, which we score with their own numbers. Its contractor requirements, labeled CR, and its general terms on language, place, timeline and payment, labeled G, are scored as one item each.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 1 | A presentation on job search trends and practices | Awkward | req.placementhelp | The model said help existed but had no record of help given. |
| 2 | A workshop on writing a résumé | Awkward | req.placementhelp | As 1. |
| 3 | One-on-one help with each résumé, cover letter and online profile | Awkward | req.placementhelp | As 1. |
| 4 | A presentation on interview techniques | Awkward | req.placementhelp | As 1. |
| 5 | One-on-one interview coaching and mock interviews | Awkward | req.placementhelp | As 1. |
| 6 | Outplacement services, career coaching and options for further education | Awkward | req.placementhelp | As 1. |
| 7 | A database of the employees’ skills, matched to openings, tracking who finds work | Awkward | placementId | The placement record held the commuting area and grades but no skills. |
| 8 | Progress reports, employees’ feedback and changes made because of it | Nowhere | — | Nothing recorded whether the help helped. |
| 9 | A workshop on starting a business | Awkward | req.placementhelp | As 1. |
| 10 | A session on taxes and registering a business in El Salvador | Nowhere | — | Another country’s law. |
| 11 | Search for openings with employers and match the employees to them | Awkward | req.priority | Priority placement matched federal vacancies only, without skills. |
| CR | The contractor’s experience and network of recruiters | Platform | — |  |
| G | Languages, online and in-person delivery, timeline and payments | Platform | — |  |

## National Geospatial-Intelligence Agency, Human Resources Management II

NGA posted a request for information for Human Resources Management II on SAM.gov on July 28, 2022, with a draft Performance Work Statement. The revision table of the copy we read dates the base version March 2, 2023. The work statement covers most of NGA’s HR services in 118 pages. We scored the items that touch separations: two bullets of 1A.2 on personnel actions, labeled 1A.2-c and 1A.2-d, the bullet of 1A.4 on folders of employees who leave, labeled 1A.4-f, the seven bullets of 1A.6, the separation process, labeled 1A.6-a to 1A.6-g, performance standard 21 in the standards table, labeled PS-21, and 1A.14.3, which names the separation and exit process among the programs to improve. The document is marked unclassified, and its security section only describes how contractors handle Controlled Unclassified Information.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 1A.2-c | Process employees transferring to other agencies | Fits | req.givenotice, req.settlepay | A transfer is a kind of departure, and its leave goes to the new agency. |
| 1A.2-d | Apply veterans’ preference in a reduction in force | Fits | req.registers |  |
| 1A.4-f | Dispose of folders as employees leave the agency | Nowhere | — | Nothing sent the Official Personnel Folder on. |
| 1A.6-a | Process separation actions and resolve issues | Fits | req.opencase |  |
| 1A.6-b | Answer the exit process mailbox | Nowhere | — | A departing employee had no way to ask a question. |
| 1A.6-c | Help the employee, contractor, supervisor, COR or program owner finish their actions | Awkward | req.property, req.handover | The model covers employees only. |
| 1A.6-d | Coordinate and track separation documents | Fits | req.opencase, req.papers |  |
| 1A.6-e | Document processes and find efficiencies | Platform | — |  |
| 1A.6-f | Keep the separation checklist up to date | Fits | req.opencase | The case builds the checklist from what the employee holds. |
| 1A.6-g | Help put process changes in place | Platform | — |  |
| PS-21 | Review every separation for completion within 5 business days of the separation date | Awkward | req.opencase | Nothing checked the case after the last day. |
| 1A.14.3 | Improve the goals, measures and procedures of the separation and exit process | Platform | — |  |

## Sources

- [Professional Services: SAP Onboarding and Offboarding, RFP 2022-127](https://www.tarrantcountytx.gov/content/dam/main/purchasing/Bids%20and%20RFPs/2022-bid-rfps-/2022-127%20RFB.pdf): Tarrant County, Texas, Purchasing Department, proposals due June 2, 2022.
- [Comprehensive services to assist employees in preparing for new job opportunities following a reduction in force (RIF), RFQ 19ES6025Q0025](https://sam.gov/opp/92adb03acd9e43cc91216bffe27949b2/view): U.S. Embassy San Salvador, posted June 3, 2025.
- [RFI, Human Resources Management II (HRM II)](https://sam.gov/opp/17c748b6404b4585ad8cd85df7f290d6/view): National Geospatial-Intelligence Agency, posted July 28, 2022, with the draft Performance Work Statement.
- [5 CFR Part 890, Subpart K](https://www.ecfr.gov/current/title-5/chapter-I/subchapter-B/part-890/subpart-K), temporary continuation of coverage, read December 18, 2026.
- [5 CFR 293.307](https://www.ecfr.gov/current/title-5/chapter-I/subchapter-B/part-293/subpart-C/section-293.307), disposition of folders of former federal employees, read December 18, 2026.
