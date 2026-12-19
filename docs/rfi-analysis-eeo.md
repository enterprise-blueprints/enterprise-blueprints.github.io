# Testing EEO complaints against real procurements

The [Federal EEO complaints](../data/federal-eeo.json) model follows an employee’s or applicant’s claim of discrimination from the first question to the EEO office, through resolution, the complaint, the investigation and the decision, to the relief and any appeal. This test reads five procurements item by item and asks where each item would land in the model.

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product or the contract, not the work. No domain model should hold these.

The verdicts describe the model as it stood before the test. None of the procurements was read before the model was written.

The model follows the EEOC’s rule of December 9, 2026, which covers matters started on or after April 8, 2027. The four federal documents were written under the rules before it, with an EEO counselor, class complaints and a hearing on request. An item that only uses the old names, such as counseling for the resolution period, isn’t marked down for that.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| [American Battle Monuments Commission, EEO Case Management Development Platform, solicitation 74330224R0001](https://sam.gov/opp/d8a7271e25e94c608af2e852988c907e/view), performance work statement (October 27, 2023) | 30 | 13 | 10 | 1 | 6 |
| [U.S. Department of Agriculture, EEO Case Tracking System, RFI 1023850](https://sam.gov/opp/1aa2ff59993b430db779d2d54ca3d64a/view), draft performance work statement (March 3, 2021) | 41 | 24 | 11 | 2 | 4 |
| [Nuclear Regulatory Commission, EEO multi-services, contract 31310022C0009](https://www.nrc.gov/docs/ML2209/ML22098A159.pdf), statement of work (2022) | 36 | 16 | 11 | 9 | 0 |
| [U.S. Government Publishing Office, EEO Services, solicitation 040ADV-27-Q-0002](https://sam.gov/opp/fbbf54dd637b41e89c022ab9a019acc7/view), statement of work (October 28, 2026, amended December 7) | 51 | 24 | 15 | 11 | 1 |
| [Los Angeles Community College District, Case Management Software System, RFP 26-04](https://media.governmentnavigator.com/media/bid/1772644774_RFP_26-04_Case_Management_Software_System_.pdf), scope of services (March 2, 2026) | 27 | 14 | 4 | 2 | 7 |
| **Total** | **185** | **91** | **51** | **25** | **18** |

The documents look at the work from two sides. The American Battle Monuments Commission, with two people handling cases, and USDA, with a whole department’s, are buying software to track complaints. The NRC and the Government Publishing Office are buying people: contract counselors, investigators, mediators and decision writers, so their work statements say how each job is done, timed and checked. The Los Angeles Community College District is the one buyer outside the federal government. It wants one system for discrimination, harassment and retaliation cases that involve employees or students.

The stages of a complaint fit all five. So do the deadlines, ADR, letters, settlements, relief, the final decision and the required reports. The software buyers’ misses are mostly facts the records left out: which office, which official, which law and why a case ended.

The two service contracts found the larger gap. The model’s investigation had one step for gathering evidence and one for sending the file. Both agencies have the investigator write a plan that is approved before anyone is contacted, let the employee answer management’s statement, and check the draft file before it goes out. Management Directive 110 supports most of this, so it belongs in the model whoever does the investigating.

The other gaps are work the office does around a complaint: checking that investigators are trained, taking a withdrawal, acting on a case the EEOC sends back, looking into a notice of intent to sue for age discrimination, and seeing its own caseload.

## What we changed

- **A planned investigation.** A trained investigator is assigned on a new step, then writes a plan with the claims, witnesses, questions and documents on another. Under req.plan, no one is contacted until the EEO specialist approves it. Approval sends the agency one request for information and produces the letter of authorization that each witness gets. A witness who isn’t interviewed stays in the plan with the reason (NRC 1.1, 2.1, 2.2, 3.2 and 3.7; GPO C14, V2, V3 and V4).
- **Statements both sides can answer.** req.investigate now starts with the employee and gives them the managers’ explanations to rebut. req.testify lets witnesses correct a statement, with both versions kept, asks for a characteristic the claim turns on without requiring anyone to disclose a disability, and lets someone who has left federal service decline (NRC 3.1, 3.3, 3.4 and 3.6; GPO V5, V7 and V10).
- **A checked file.** A new requirement, req.file, on a new step, sets out what the file holds, removes personal details that don’t matter, and has the EEO specialist check the draft against the plan. Both parties can name gaps before it is final (NRC 3.14, 3.15 and 3.16; GPO V11, V17 and V18).
- **Trained investigators.** A new requirement, req.qualified, and an EEO practitioner record hold each investigator’s training and clearance. No one is assigned without 32 hours before their first case and 8 hours each fiscal year (NRC 6.1; GPO Q7).
- **A summary of the resolution period.** The revised rule ends the counselor’s report, but the directive still gives it a section of the complaint file. A new requirement, req.summary, has the EEO specialist make a limited inquiry and write up what they learned, including why a request was late (ABMC A.1.8; USDA I2; NRC 1.10; GPO C3, C8 and C11).
- **Rights, names and needs.** req.request asks whether the office may use the person’s name before a complaint, how they are connected to the agency, and whether they need an accommodation or an interpreter. req.resolve lists what the rights letter covers, and req.complaint keeps the reason for any refusal of official time (ABMC A.1.4; NRC 1.3 and 3.18; GPO C1, C12 and C13; LACCD 1b).
- **Withdrawals and lawsuits.** A new requirement, req.withdraw, on a new step, takes a withdrawal in writing at any stage, records the court and date when the employee sues, tells the investigator the same day, and gives every matter one reason it ended (ABMC B.1.2, B.1.3 and G.1d; NRC 3.8; GPO C10 and Q4).
- **Cases the EEOC sends back.** A new requirement, req.remand, on a new step, gives each order an owner and a date and reopens the complaint at the stage the EEOC names. The complaint’s lifecycle has both routes back. req.transmit now covers the hearing that complaints under the former rules can still have (USDA S4, C2 and C3; NRC 3.11; GPO V14).
- **The caseload.** A new requirement, req.caseload, on a new step, shows the EEO Director open cases by stage and age, how matters ended, and complaints by office, basis, issue and official. Reports that leave the office name no one. Checking this against the rule also showed that each component with 1,000 or more employees needs its own No FEAR Act figures, which req.report now says (ABMC G.1b; USDA S9 and R2; NRC 7.1; LACCD 7 and B2).
- **What a claim names.** Each claim now names the office, the responsible official and the law, and a search finds every claim about an official. req.joint shows the same person’s earlier cases, req.mixed lets the office split off claims the Merit Systems Protection Board can’t hear, and an investigation records its cost (ABMC A.1.3, A.1.6 and A.1.7; USDA S1, S2, P4 and P6; LACCD 3b).
- **Age discrimination notices.** Someone who alleges age discrimination can skip the complaint process and sue after 30 days’ notice to the EEOC. A new requirement, req.agenotice, has the office look into each notice while there is still time to resolve it (GPO D3).
- **ADR and settlements.** req.technical can arrange early mediation that isn’t counted as a complaint and doesn’t stop the 45 days. req.adr allows methods other than mediation and records which was used, and req.settle requires both signatures on a change to the terms (USDA A2 and C1; GPO M4).
- **Letters.** req.correspond now lists the extension, the offer of ADR, the acknowledgment of a complaint, the witness’s letter and the letter that goes with the file (ABMC C.1).

## What we left out

- **Codes in place of comparators’ names.** The NRC wants each comparator’s name replaced with a code, with the key kept apart (NRC 3.13). Chapter 6 of Management Directive 110 says the names of managers and comparators shouldn’t be redacted, and that both parties get the same file.
- **Class complaints.** The revised rule ends them. The model records a claim raised for a group and tells the complainant it won’t be decided as one (USDA C7). Class complaints started under the former rules aren’t modeled.
- **The affirmative program.** EEO policies, workforce training, climate assessments and the annual MD-715 report are a separate line of work (GPO E1, E2 and E3).
- **College law.** Students’ Title IX cases and Clery Act reports belong to a college, not to an agency’s EEO office (LACCD 6a and B3).
- **Staff hours and counseling plans.** The first is the office’s own accounting (ABMC G.1e). The second would add paperwork to a 45-day period (GPO C6).
- **Contract terms.** Penalties, payment schedules, hosting and support describe the purchase.

## American Battle Monuments Commission, item by item

Section XV of the work statement numbers its criteria. Sections E, F, H and I describe the product, so each counts as one item. Item G.1 lists sixteen reports, which we grouped as G.1a to G.1e.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| A.1 | File a new complaint | Fits | req.complaint |
| A.1.2 | Save an unfinished complaint and come back to it | Platform | |
| A.1.3 | Choose the office the complaint is against | Awkward | No record named the office. Now the request, the complaint and each claim do |
| A.1.4 | Personal details and current employment status | Awkward | The request held only the person. Now req.request asks whether they are a current or former employee, an applicant or a contract worker |
| A.1.5 | The complainant’s contact details | Fits | req.complaint |
| A.1.6 | A case number, and a search for the person’s earlier complaints | Awkward | req.joint looked for complaints about the same decision only. Now it shows the same person’s earlier ones too |
| A.1.7 | The responsible management officials and how to reach them | Awkward | The official appeared only as a witness. Now each claim names them |
| A.1.8 | A counseling report, with a choice to stay anonymous and between ADR and counseling | Awkward | ADR fit, but nothing held a report or the choice about the name. Now req.summary and req.request do |
| A.1.9 | Choose the claim, such as non-selection or harassment | Fits | req.complaint, Claim record |
| A.1.10 | Choose the basis and the date of the incident | Fits | req.complaint, Claim record |
| A.1.11 | Review, edit, remove or add a claim | Fits | req.accept, req.amend |
| B.1 | Turn a contact into an informal case | Fits | req.technical, then req.request |
| B.1.1 | Turn an informal case into a formal one | Fits | req.complaint |
| B.1.2 | Close a case with a reason from a list | Awkward | The complaint had a closing date and no reason. Now req.withdraw records one |
| B.1.3 | Withdraw a case | Awkward | A measure counted withdrawals, but no requirement covered one. Now req.withdraw does |
| C.1 | Eight letter templates, from the counseling extension to the final decision | Awkward | Three were missing: the extension, the offer to mediate and the acknowledgment. Now req.correspond lists them |
| D.1.1 | Documents from the agency | Fits | component.eeofile |
| D.1.2 | Documents from the investigation | Fits | req.investigate |
| D.1.3 | Documents to and from the EEOC | Fits | req.defend |
| D.2.1 | Entries for each kind of event | Fits | control.history |
| E | User interface | Platform | |
| F | Query | Platform | |
| G.1a | Form 462 and No FEAR reports | Fits | req.report |
| G.1b | Nine caseload reports: contacts, informal, open, new and closed cases, inventory, closure analysis, ADR and appeals | Awkward | Each record was there, but nothing reported on them. Now req.caseload does |
| G.1c | Reports on settlement breaches, corrective actions and fees | Fits | req.noncompliance, req.implement and the relief screen |
| G.1d | Civil action report | Awkward | A lawsuit was only a reason to hold the file. Now req.withdraw records the court and the date |
| G.1e | Hours report | Nowhere | Left out: staff time is the office’s own accounting |
| G.1.1 and G.1.2 | Change a report and save it | Platform | |
| H | Import, export and other technical needs | Platform | |
| I | System administration, security and backup | Platform | |

## USDA, item by item

The draft’s requirements have no numbers, and several appear twice. We numbered each one once, under general requirements (G), system design (S), inquiries and complaints (I), ADR (A), modules after the complaint (C), case processing (P) and reporting (R).

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| G1 | Access by role, with limits on certain complaints | Fits | control.access |
| G2 | An audit log of every change | Fits | control.history |
| G3 | Digital signatures | Fits | req.complaint, req.testify, req.settle |
| G4 | Complaints that a USDA program discriminated | Fits | The Civil rights complaints domain |
| G5 | Hosting, backup, sign-on, scanning, licensing, surveys and help desk | Platform | |
| S1 | Search by any field, especially the responsible official and the basis | Awkward | Same as ABMC A.1.7 |
| S2 | Mixed cases, added to or split from a pending complaint | Awkward | req.mixed marked a whole complaint. Now claims the Board can’t hear can be split off |
| S3 | Consolidate complaints by person or by claim | Fits | req.joint |
| S4 | Reactivate a canceled case | Awkward | Nothing reopened a closed case. Now req.remand does when the EEOC sends one back |
| S5 | Attach documents to a case | Fits | component.eeofile |
| S6 | Standard form letters | Fits | req.correspond |
| S7 | Send all or part of a case to someone | Fits | req.transmit, req.correspond |
| S8 | Tell staff when a case is reassigned | Fits | req.task |
| S9 | Track and report at each level of the department | Awkward | Same as ABMC A.1.3. Now req.caseload and req.report also count by office |
| S10 | A dated list of events and documents | Fits | control.history |
| S11 | Adjust the time frames and the age of a complaint | Fits | req.count |
| S12 | Warn the case manager before a deadline | Fits | req.task |
| S13 | Form 462, No FEAR reports and FedSEP | Fits | req.report, component.eeocportal |
| S14 | Outlook calendars and mobile devices | Platform | |
| I1 | Track inquiries before a complaint, and turn one into an informal case | Fits | req.technical, then req.request |
| I2 | A standard counselor’s report with fields, attachments and signatures | Nowhere | Now req.summary |
| I3 | Turn an informal case into a formal one | Fits | req.complaint |
| I4 | Assign and track work by specialist | Fits | req.task |
| A1 | Track ADR activity | Fits | req.adr |
| A2 | Early intervention kept out of the complaint counts, which can become a complaint | Nowhere | Now req.technical can arrange early mediation |
| C1 | Requests to modify a closed case, received, approved or denied | Awkward | Nothing changed a signed agreement. Now req.settle takes a signed change to its terms |
| C2 | The EEOC sends a case back to accept or dismiss, investigate more or decide again | Awkward | An appeal had an outcome and nothing after it. Now req.remand, on its own step |
| C3 | Hearings, and cases an administrative judge sends back | Awkward | Only the former rules have these. Now req.transmit covers the choice of a hearing and the final order |
| C4 | Track compliance with each decision, its dates, actions and owner | Fits | req.implement |
| C5 | Allegations of noncompliance | Fits | req.noncompliance |
| C6 | Track settlement agreements and their terms | Fits | req.settle, req.implement |
| C7 | Class complaints | Awkward | req.groupclaim records a group claim but doesn’t decide it. Left out: the revised rule ends class complaints |
| P1 | Configure business rules | Platform | |
| P2 | A calendar of events for each case | Fits | req.task |
| P3 | The complaint’s stage and its events | Fits | life.complaint |
| P4 | The laws that apply to a case | Awkward | Only a finding named its law. Now each claim does |
| P5 | Issues, bases and contacts | Fits | Claim and Complaint records |
| P6 | Fees and costs of a case | Awkward | Relief held the fees, but nothing held the cost of investigating. Now the Investigation record does |
| R1 | Messages about events that are coming, late or missed | Fits | req.task |
| R2 | A standard set of internal reports | Awkward | Same as ABMC G.1b |
| R3 | Design new reports, view and print them, and send monthly audit reports | Platform | |

## Nuclear Regulatory Commission, item by item

The first number is the statement of work’s task. We numbered the items within each task, and used 6 for staff qualifications and 7 for reporting.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 1.1 | Tell everyone involved what the counselor is authorized to do | Awkward | Witnesses got requests with no authority attached. Now each gets a letter of authorization |
| 1.2 | Explain the process, and get a signed notice of rights and responsibilities | Fits | req.resolve, req.correspond |
| 1.3 | A signed choice about anonymity, and protection if the person keeps it | Awkward | The name was protected, but nothing recorded the choice. Now req.request asks and records it |
| 1.4 | Hand a case to ADR, and take it back if the agency declines | Fits | req.adr, req.resolve |
| 1.5 | Report new claims within a day | Fits | req.task |
| 1.6 | Agree in writing to extend the period | Fits | req.resolve |
| 1.7 | Collect supporting documents | Fits | component.eeofile |
| 1.8 | A final interview and the notice of the right to file, with proof of delivery | Fits | req.notice |
| 1.9 | Put a settlement’s terms in writing | Fits | req.settle |
| 1.10 | A counselor’s report in nine parts | Nowhere | Now req.summary |
| 2.1 | An investigative plan with the claims, theories, witnesses, questions and documents | Nowhere | Now req.plan, on its own step |
| 2.2 | Approve the plan before any witness is contacted | Nowhere | Same as 2.1 |
| 3.1 | Take the complainant’s statement first | Awkward | req.investigate set no order. Now it does |
| 3.2 | Letters of authorization and letters to witnesses | Awkward | Same as 1.1 |
| 3.3 | Witnesses review and correct their statements | Awkward | A statement was sworn once. Now a corrected one joins it and both stay |
| 3.4 | Ask for a witness’s protected characteristics, with a disability voluntary | Nowhere | Now req.testify |
| 3.5 | Each witness receives only their own statement | Fits | control.access, req.testify |
| 3.6 | The complainant rebuts management’s statement | Nowhere | Now req.investigate |
| 3.7 | Explain why a witness wasn’t interviewed | Nowhere | Now req.plan keeps the reason |
| 3.8 | Suspend the work during ADR | Awkward | Nothing told the investigator to stop. Now req.withdraw covers pausing and stopping |
| 3.9 | Amendments and consolidations | Fits | req.amend, req.joint |
| 3.10 | Mixed cases within 50 days | Fits | req.mixed |
| 3.11 | Supplemental investigations when a case is sent back | Awkward | Same as USDA C2 |
| 3.12 | Expedited investigations | Fits | req.task |
| 3.13 | Replace comparators’ names with codes, with a separate key | Nowhere | Left out: the EEOC’s directive says to keep those names in the file |
| 3.14 | A copy with personal details removed and one without | Awkward | Only classified information was covered. Now req.file removes what isn’t relevant, and both parties get one version |
| 3.15 | A report in set sections, searchable, bookmarked and numbered | Awkward | The file’s contents weren’t set out. Now req.file does that |
| 3.16 | Corrections when the draft report falls short | Awkward | The decision writer could return a file, but only after the parties had it. Now req.file checks it first |
| 3.17 | No recommendation on the merits | Fits | The investigator and the decision writer are separate |
| 3.18 | Record disputes over official time | Nowhere | Now req.resolve explains official time and req.complaint keeps the reason for a refusal |
| 4.1 | Mediation by a certified mediator | Fits | req.adr |
| 4.2 | A mediation report with the parties, date, purpose and outcome | Fits | ADR session record, which now holds who attended and the method |
| 5.1 | Draft the acceptance or dismissal letter within 14 days | Fits | req.accept, req.task |
| 5.2 | Draft the final agency decision, with a shorter time when expedited | Fits | req.liability, req.task |
| 6.1 | Proof that counselors and investigators are trained, with yearly refreshers | Nowhere | Now req.qualified, with an EEO practitioner record |
| 7.1 | Weekly and monthly status reports on assigned cases | Awkward | Same as ABMC G.1b |

## Government Publishing Office, item by item

The work statement’s items aren’t numbered consistently. We numbered them under affirmative employment (E), counseling (C), investigations (V), decisions and inquiries (D), ADR (M), anti-harassment (H) and quality and delay (Q).

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| E1 | Draft EEO policies | Nowhere | Left out: part of the affirmative program |
| E2 | Develop EEO training for the workforce | Nowhere | Left out, as E1 |
| E3 | EEO reports, climate assessments and site questionnaires | Nowhere | Left out, as E1 |
| C1 | Counsel employees, applicants and contract workers | Awkward | Same as ABMC A.1.4 |
| C2 | Refer ADR requests to the EEO office | Fits | req.adr |
| C3 | A counseling report within 15 days of the notice of the right to file | Nowhere | Now req.summary, with the same 15 days |
| C4 | Pass a case with a conflict to another agency | Fits | req.conflict |
| C5 | Counsel several people at once, with a report for each | Fits | req.joint |
| C6 | A counseling plan | Nowhere | Left out: 45 days is too short to need one |
| C7 | Define the issues and their bases | Fits | req.request, req.accept |
| C8 | Interview the people involved, review records and check the dates | Awkward | req.resolve worked toward an agreement and gathered nothing. Now req.summary has a limited inquiry |
| C9 | Try to resolve it, with the EEO director’s approval before signing | Fits | req.resolve, req.settle |
| C10 | Withdraw in writing | Awkward | Same as ABMC B.1.3 |
| C11 | Explain any delay in coming forward | Awkward | The request was marked late with no reason. Now it holds the reason |
| C12 | Written advice on eight rights and duties, such as anonymity, mitigation and a current address | Awkward | The rights letter had no contents. Now req.resolve lists them |
| C13 | Accommodations for people who take part | Nowhere | Now req.request asks what the person needs |
| C14 | A letter of authorization, and the duty to cooperate | Awkward | Same as NRC 1.1 |
| V1 | Any suitable way to gather evidence: statements, questions or a conference | Fits | req.investigate |
| V2 | An investigative plan within 5 days, approved within 5 | Nowhere | Same as NRC 2.1 |
| V3 | One approved request for information, answered within 10 days | Awkward | Investigators sent requests one at a time. Now approving the plan sends one request |
| V4 | Contact no one until the plan is approved | Nowhere | Same as NRC 2.2 |
| V5 | The complainant rebuts management’s statement | Nowhere | Same as NRC 3.6 |
| V6 | Testimony under oath, with no promise of confidence | Fits | req.testify |
| V7 | Witnesses correct their statements, and the file keeps both versions | Awkward | Same as NRC 3.3 |
| V8 | Report new claims at once | Fits | req.amend, req.task |
| V9 | Record each failed attempt to get evidence | Fits | req.investigate |
| V10 | Witnesses who have left the agency or federal service | Awkward | The rule covered current employees. Now req.testify says a former employee can decline |
| V11 | A draft report within 45 days, reviewed, then corrected | Awkward | Same as NRC 3.16 |
| V12 | Amendments and consolidations, each with more time | Fits | req.amend, req.joint |
| V13 | Mixed cases within 40 days | Fits | req.mixed |
| V14 | Supplemental investigations when a case is sent back | Awkward | Same as USDA C2 |
| V15 | Extensions and expedited investigations | Fits | req.investigate, req.task |
| V16 | Evidence of compensatory damages | Fits | req.reliefinvestigation |
| V17 | A report in tabbed sections, searchable, bookmarked and numbered | Awkward | Same as NRC 3.15 |
| V18 | Remove home addresses, Social Security numbers and full birth dates | Awkward | Same as NRC 3.14 |
| D1 | Draft the final agency decision on every claim within 20 days, then revise it | Fits | req.liability |
| D2 | Look into a claim that a settlement was broken | Fits | req.noncompliance |
| D3 | Look into a notice of intent to sue for age discrimination | Nowhere | Now req.agenotice, on its own step |
| M1 | An ADR plan that names the neutral and their experience | Fits | req.adr |
| M2 | Signed agreement before ADR, in person or online | Fits | req.adr |
| M3 | Close ADR without a settlement, and keep it confidential | Fits | req.adr |
| M4 | Other methods: facilitation, neutral evaluation and conciliation | Awkward | The model described mediation only. Now req.adr allows other methods and records which |
| H1 | Harassment inquiries outside the EEO process, with a report | Fits | The Workplace misconduct domain |
| H2 | ADR for workplace conflict | Fits | The Workplace misconduct domain |
| Q1 | Go on without evidence after three failed requests, and say so | Fits | req.investigate |
| Q2 | A report a reader can decide from with nothing else | Fits | req.investigate |
| Q3 | Penalties for late or poor work, and payment by stage | Platform | |
| Q4 | Pause or stop when the parties try ADR, the person withdraws or they sue | Awkward | Same as NRC 3.8 |
| Q5 | Replace an investigator who is biased | Fits | req.conflict |
| Q6 | Prepare every letter, with the agency’s approval | Fits | req.correspond |
| Q7 | Proof of 32 hours of training and 8 hours a year | Nowhere | Same as NRC 6.1 |

## Los Angeles Community College District, item by item

Appendix A numbers its functions 1 to 19. We split an item with letters where its parts scored differently, and numbered three points from the appendix’s introduction and its section B as B1 to B3.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 1a | Report online, by email or by phone | Fits | req.request, req.technical |
| 1b | Report anonymously | Awkward | Same as NRC 1.3. A request still needs a name the EEO office knows |
| 1c | Guided intake, so nothing is missed | Fits | screen.request |
| 2 | Case statuses, assignments, alerts and progress | Fits | req.task, life.complaint |
| 3a | One place for every case, with search | Fits | component.eeofile |
| 3b | Link related incidents or people | Awkward | Same as ABMC A.1.6 |
| 4 | Store, tag and find evidence | Fits | component.eeofile, req.investigate |
| 5 | Messages among staff, investigators and the parties, with a dated log | Fits | req.correspond, Message record |
| 6a | Reports for the Clery Act, Title IX and the Office for Civil Rights | Nowhere | Left out: these are laws on colleges |
| 6b | Audit logs that meet recordkeeping rules | Fits | control.history |
| 7 | Trends by campus, kind of allegation and time taken | Awkward | Same as ABMC G.1b |
| 8 | Views for administrators, investigators, advisors and reviewers | Fits | The EEO case, agency party and EEO portal workspaces |
| 9 | Accessibility | Platform | |
| 10 | Encryption, multi-factor sign-in and role-based access | Platform | |
| 11a | Limits on who sees sensitive data | Fits | control.access, control.firewall |
| 11b | Retention that follows the law | Fits | req.retain |
| 12 | Connections to student, HR, calendar and sign-on systems | Platform | |
| 13 | Several campuses and high volume | Platform | |
| 14 | Training in the software | Platform | |
| 15 | Vendor support | Platform | |
| 16 | Mobile access | Platform | |
| 17 | Deadline reminders, and escalation of late work | Fits | req.task |
| 18 | Templates and rules | Fits | req.correspond, req.count |
| 19 | A record of every action, for legal review | Fits | control.history |
| B1 | Regular status updates for both sides | Fits | screen.mycase, screen.party |
| B2 | Patterns by repeat subject, department or population | Awkward | Nothing joined complaints by the person accused. Now req.caseload does |
| B3 | Students’ sexual harassment cases under Title IX | Nowhere | Left out: the model is for an agency’s employees and applicants |

## Read but not scored

| Document | Why |
| --- | --- |
| [Covered California, EEO Investigations, RFP 2021-29](https://hbex.coveredca.com/solicitations/2021-29/RFP%202022%20EEO%20Investigations%20_Final.pdf) | A state buyer, but its scope of work is in a model contract that isn’t in the public file. |
| Defense Contract Audit Agency, EEO software RFI, posted by the Defense Logistics Agency (September 2021) | Its draft work statement is only an upgrade to a product the agency already has. |

## Sources

- [American Battle Monuments Commission, EEO Case Management Development Platform, solicitation 74330224R0001](https://sam.gov/opp/d8a7271e25e94c608af2e852988c907e/view), October 27, 2023.
- [USDA, EEO Case Tracking System, RFI 1023850](https://sam.gov/opp/1aa2ff59993b430db779d2d54ca3d64a/view), March 3, 2021.
- [NRC, EEO multi-services, contract 31310022C0009](https://www.nrc.gov/docs/ML2209/ML22098A159.pdf), 2022.
- [GPO, EEO Services, solicitation 040ADV-27-Q-0002](https://sam.gov/opp/fbbf54dd637b41e89c022ab9a019acc7/view), October 28, 2026, amended December 7, 2026.
- [Los Angeles Community College District, Case Management Software System, RFP 26-04](https://media.governmentnavigator.com/media/bid/1772644774_RFP_26-04_Case_Management_Software_System_.pdf), March 2, 2026.
- [EEOC, Federal Sector Equal Employment Opportunity, final rule, 91 FR 80624](https://www.federalregister.gov/documents/2026/12/09/2026-24991/federal-sector-equal-employment-opportunity), December 9, 2026.
- EEOC, Management Directive 110, [Chapter 2](https://www.eeoc.gov/federal-sector/management-directive/chapter-2), [Chapter 4](https://www.eeoc.gov/federal-sector/management-directive/chapter-4-procedures-related-processes) and [Chapter 6](https://www.eeoc.gov/federal-sector/management-directive/chapter-6-development-impartial-and-appropriate-factual-records), as revised August 5, 2015.
