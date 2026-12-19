# Testing benefit claims against real procurements

The [Federal benefit claims](../data/federal-claims.json) model follows a claim for a benefit from filing through evidence gathering, medical exams, rating, the award and the decision letter, and on to a review. It was written from VA's disability compensation law. This test reads three state procurements for claims systems and a federal request for information item by item:

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product, not the work. No domain model should hold these.

The verdicts describe the model as it stood before each document was read. None of them was read before the model was written, Social Security's RFI was read after the changes from the two states, and Tennessee's after Social Security's.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| [New Jersey Department of Labor, Temporary Disability and Family Leave Insurance Claims Management System, RFQ version 3.0](https://www.nj.gov/labor/assets/PDFs/rfq/TDI-FLI%20MOD%20Revised%20RFQ%20Version%203.0%20dated%2001142021.pdf) (January 14, 2021) | 58 | 16 | 12 | 11 | 19 |
| [Hawaii Department of Labor and Industrial Relations, Disability Compensation Division case management system, RFP-17-002-DCD](https://hiepro.ehawaii.gov/resources/98666/RFP_17_002_DCD%2004122018%20FINAL.pdf), section 2.8.2.1 (April 12, 2018) | 17 | 10 | 3 | 0 | 4 |
| [Social Security Administration, AI-Powered Solution to Enhance Disability Benefits Applications, RFI 28321324RI0000044](https://sam.gov/opp/1a1ebbb894534ce4bd8b8089fb5ac375/view) (July 22, 2024) | 40 | 6 | 10 | 2 | 22 |
| [Tennessee Department of Veterans Services, Veteran Services Coordination and Claims Management System, RFI 32300-01001](https://www.tn.gov/content/dam/tn/veteranservices/learning/vetraspec-24-1-update/rfi-claims-management-system/RFI_32300-01001.pdf) (July 5, 2023) | 33 | 8 | 11 | 8 | 6 |
| **Total** | **148** | **40** | **36** | **21** | **51** |

The two states run disability benefits in different ways. New Jersey pays temporary disability and family leave benefits itself, much as VA or Social Security does. Its RFQ describes the current work in detail: scanned and online applications, a doctor who certifies part of each claim, examiners who decide eligibility, a reconsiderations unit and a call center. Hawaii mostly oversees benefits that employers and insurers pay, and it decides disputes. Its general requirements apply to its workers' compensation, temporary disability and prepaid health care programs alike.

The core of the model held. Both states file, establish, assign, request information, decide, notify and pay in the order the model has them, and every Hawaii item that describes the work found a place. The misses come from what happens after a benefit starts, which the model had treated as one decision followed by monthly payments. New Jersey extends about 90 percent of its approved claims, offsets other benefits, withholds child support and collects overpayments. VA and Social Security do the same kinds of things: they examine disabilities again, reduce payments with 60 days' notice and offset retired pay and debts. So these changes fit the federal model as well.

Social Security's RFI looks at the federal side from another angle. It asks how software and AI could take in a disability application, gather medical evidence from health information networks, summarize it and support the five-step decision. Most of its items are about health data standards and the platform. Its work items landed on the evidence and AI parts of the model, which stretched in four ways. Records came only from custodians the claimant named, while Social Security wants health networks to find them and report new visits. The evidence assistant sorted pages by issue but built no medical history. The rating side knew only VA's schedule. And nothing checked the agents for bias. Its document sits on FedConnect, not SAM.gov, whose notice holds a single sentence.

Tennessee's RFI looks at VA's process from the other side. The state's Department of Veterans Services prepares and files VA claims for veterans as their accredited representative, from 14 field offices, and follows each claim through VA's decision and any appeal. Its claims steps match the model's from filing to the Board appeal. What the model lacked was the representative's own part: drafting a claim with the claimant, filing it from their own system and hearing of every change. Much of the RFI covers the state's five veterans cemeteries, which isn't claims work and isn't scored. Its 2024 RFP, 32300-72501, has been taken down from tn.gov, so this test reads the 2023 RFI. VA's services platform RFQ (36C10B19Q0176) buys platform administration and has no claims work in it.

## What we changed

- **Continuing a benefit.** A new requirement, req.continue, tells the claimant and representative ahead of a benefit's end date or a scheduled exam, with the evidence that would continue it. The claimant asks to continue online. A request that meets the rules goes straight to authorization, and no payment is reduced or stopped until the claimant has had notice and 60 days to send evidence (New Jersey 1.3, extensions). The review process gained the step "Ask to continue a benefit" and is now "Review a decision or continue a benefit". The award records when it ends or is reviewed.
- **Deductions and withholding.** req.award now checks other payments that reduce or bar a benefit for the same months, such as another program's disability benefit, retired pay or a public pension, and court-ordered withholding such as child support. Each deduction shows its reason and names the law or order behind it (New Jersey 1.4 and 3.2.5, Hawaii m).
- **Overpayments.** When a correction reduces benefits already paid, req.award records the overpayment, sends a letter explaining it and how to ask for a waiver, and hands the debt to the agency's collection office. Collecting it stays out of the model (New Jersey 1.4 and 3.2.5).
- **The rules an award used.** Each award keeps the rates and rules it was worked out with, so a later correction for the same months uses them (New Jersey 3.2.5).
- **Parts someone else completes.** req.claim lets the claimant send a form to their doctor or employer, linked to the claim by its form number, to complete and certify. The claim shows which parts are still missing (New Jersey 1.3, online applications).
- **Identity check.** req.establish checks the claimant's name, date of birth and Social Security number with the Social Security Administration before routing. Social Security's verification service is a new system component, reached from establishment, with its own node in the deployment (New Jersey 1.4).
- **Diagnostic codes.** Each issue records a diagnostic code next to its standard name (New Jersey 1.5, medical standards).
- **Misfiled documents.** req.submit lets intake staff move a document filed to the wrong claim. The move is logged, and the wrong claimant stops seeing it (New Jersey 1.5, data capture).
- **Questions by phone, chat, mail and email.** A new shared pattern, Public contact, adopted first by Claims, records each contact with its channel, its kind, how the caller's identity was checked and how it ended. A contact center agent persona answers in a new contact center workspace, with the claim, its letters, payments and earlier contacts on one screen, and passes problems on as tasks. In the portal a help assistant, a public guide agent, answers general questions and, after sign-in, questions about the claimant's own claim, and the claimant changes their address, payment account and dependents themselves. A measure counts contacts resolved the first time, and a benefit calculator counts the calls self-service saves (New Jersey 1.3, customer service).
- **Transfers.** req.route transfers a claim that belongs to another office or program, with the reason, and keeps its date of receipt (New Jersey 1.3, initial determinations).
- **Reports.** req.caseload counts decisions by outcome, reason for denial, condition and claimant group, and the amounts paid (New Jersey 3.2.4 and 3.2.5).
- **Health information networks (Social Security).** req.records asks the networks where the claimant has been treated and what they take, requests the records electronically under the claimant's authorization, and is told of new visits while the claim is pending (TR 4). Health information networks are a new system component, with a node in the deployment.
- **A medical history summary (Social Security).** The evidence review assistant removes duplicate pages and builds one summary of every record in date order, linked to its pages. Staff correct it and note and bookmark pages, and the evidence folder keeps statements from people who know the claimant (TR 10 to 12).
- **Each program's way of deciding (Social Security).** req.rate decides by the program's own method, VA's rating schedule or Social Security's five steps, and the rating assistant knows both (TR 14).
- **Checking agents for bias (Social Security).** req.assist compares a sample of each agent's suggestions across groups of claimants before it is used and each quarter, and documents the data each agent relies on (TR 3).
- **Quick decisions and a fuller form (Social Security).** The intake assistant spots claims that will almost certainly be granted, and req.claim asks for doctors, medications, daily limits and work history where the benefit needs them (TR 2 and 3). Evidence reports count requests by custodian and outcome (TR 28 and 29).
- **Electronic evidence measured (after Social Security).** A driver measure counts the share of medical records received electronically, which req.records now moves, and a benefit calculator counts the scanning and indexing time it saves.
- **The representative's side (Tennessee).** A new step, Prepare a claim with the claimant, and requirement, req.prepare, let an appointed representative draft a claim in the portal or in their own case system, have the claimant review and sign it, and file it. A new representative filing interface takes claims and evidence from representatives' systems and sends back confirmations, status changes, evidence requests and letters. Representatives' case management systems are a new system component, with a node in the deployment. A new portal screen, Your claimants, lists the claimants a representative is appointed for, with their open requests, deadlines and the amounts awarded (steps 2, 3, 7 and 10, A2 and 2.3.1 to 2.3.3).
- **A reference library (Tennessee).** A new requirement, req.reference, and a reference library hold the statutes, regulations, procedures manual sections, precedent decisions and fact sheets claims work relies on, with the dates each version was in effect. The rating and review screens show the entries for the issue's condition at the version in effect on the claim's date, each decision records the entries it applied, and the rating assistant consults the same entries. Representatives see everything except internal guidance (2.3.5).
- **Board appeals continue in Appeals (Tennessee).** Choosing a Board appeal now leads into the Board of Appeals domain's first step, whose page shows where the appeal came from (A4).
- **Smaller changes.** A claimant reports a new address or dependent in the portal (Hawaii c). An informal conference is set for a time the representative offered (Hawaii n). A senior reviewer who suspects fraud holds the award and refers the claim to the Inspector General (New Jersey 1.3). The recovery control keeps each claim for its records schedule (New Jersey 3.2).

## New Jersey, item by item

Sections 1.3 to 1.5 describe the current work and its problems, and section 3.2 lists the required features.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 1.3 Claims intake | Paper and faxed applications scanned, read and indexed to the claimant | Fits | req.claim, req.establish and the claim intake assistant |
| 1.3 Claims intake | Online applications that the claimant certifies, with a form ID the doctor uses to complete and certify their part | Awkward | Evidence came from records requests or the claimant. Now req.claim sends a form to the doctor or employer |
| 1.3 Initial determinations | Claims assigned to examiners, with online and paper claims sent to the right workload | Fits | req.route |
| 1.3 Initial determinations | Claims moved to another jurisdiction, such as private plans or workers' compensation | Awkward | Routing stayed inside one program. Now req.route transfers a claim with its date |
| 1.3 Initial determinations | Forms and calls to the claimant, doctor or employer for missing information, each form tracked by its ID | Fits | req.correspond, req.records and req.task |
| 1.3 Initial determinations | Returned forms checked to see whether the gap is closed | Fits | req.submit and req.ready |
| 1.3 Initial determinations | A decision of ineligibility that names what would resolve it | Fits | req.decision |
| 1.3 Reconsiderations | Information after the determination: redetermine, or adjust the rate and duration | Fits | req.submit and req.options |
| 1.3 Reconsiderations | Extensions, which about 90 percent of approved claims get, processed automatically when nothing conflicts | Nowhere | New req.continue |
| 1.3 Reconsiderations | Potential fraud | Nowhere | req.authorize now refers suspected fraud to the Inspector General |
| 1.3 Reconsiderations | Escalation to an independent medical examiner | Fits | req.exam |
| 1.3 Customer service | A call center and phone system that answer claim status questions | Awkward | Status was in the portal only. Now req.contact gives contact center agents the same status, by phone or chat |
| 1.3 Customer service | A correspondence unit that answers mail and email from 200 letters rewritten by hand | Awkward | Letters were outgoing only. Now req.contact records and answers each question |
| 1.3 Private plan | Approving employers' private plans and reviewing their denials | Nowhere | Left out |
| 1.4 Benefit Payment Control | Payments processed with the payment control bureau | Fits | component.payments |
| 1.4 Benefit Payment Control | Overpayments when a claimant returns to work early, with refunds and reimbursement checks | Nowhere | req.award records the overpayment. Collecting it is left out |
| 1.4 Bank of America | Benefits paid on a debit card or by direct deposit | Fits | req.pay and component.treasury |
| 1.4 Unemployment Insurance | Conflicts with unemployment benefits for the same weeks | Nowhere | req.award now checks other payments |
| 1.4 Employer Accounts | Wage reporting and misclassification problems referred for audit | Nowhere | Left out |
| 1.4 Workers' Compensation | Liens, and carrier payments that bar or reduce the benefit | Nowhere | req.award holds the reduction. Liens are left out |
| 1.4 Appeals Tribunal | Appeals sent to the tribunal, with the agency represented at the hearing | Fits | req.options hands a Board appeal to the Board of Appeals domain |
| 1.4 Child Support Services | Court-ordered child support withheld, up to 65 percent of the weekly benefit | Nowhere | req.award now withholds it |
| 1.4 Pensions and Benefits | A state pension that reduces the benefit dollar for dollar | Nowhere | req.award now checks other payments |
| 1.4 Social Security Administration | Social Security number verification | Awkward | req.establish matched the claimant to a record but didn't check it. Now it checks with Social Security |
| 1.5 Data capture | Pages filed under the wrong Social Security number or claim | Awkward | Nothing moved a misfiled document. Now req.submit does |
| 1.5 Medical standards | ICD-10 diagnosis codes and longer medical license numbers | Awkward | An issue had a condition name only. Now it has a diagnostic code |
| 1.5 Legislative inflexibility | Rules changed for new legislation without reprogramming | Platform | |
| 1.5 Web application | Online data re-keyed and cut short in the mainframe | Platform | |
| 3.2 | A context-based help utility | Platform | |
| 3.2 | Letter and form templates filled with system data | Fits | req.correspond |
| 3.2 | A document management solution | Fits | component.evidence |
| 3.2 | Current and new interfaces, APIs and web services | Platform | |
| 3.2 | Available to the public 24 hours a day | Platform | |
| 3.2 | Data kept on a schedule the state sets | Awkward | The recovery control kept dates only. Now it keeps each claim for its records schedule |
| 3.2 | Import and export by secure file transfer | Platform | |
| 3.2.1 | Security, test and production environments, sizing, performance, scalability, availability, disaster recovery, network vulnerability, and devices with accessibility (nine items) | Platform | |
| 3.2.2 | Cleansing and converting four legacy databases | Platform | |
| 3.2.3 | Role-based access, with the public limited to their own data | Fits | control.access |
| 3.2.3 | Administrators create IDs, change permissions and track usage | Platform | |
| 3.2.3 | Single sign-on through myNJ with SAML 2.0 | Platform | |
| 3.2.4 | Workload, staff performance, aging claims and user audit reports | Fits | req.caseload and control.audit |
| 3.2.4 | Standard reports of dispositions, time to decision, reasons for denial, morbidity and demographics | Awkward | Reports counted workload and accuracy only. Now req.caseload counts decisions by outcome, reason and condition |
| 3.2.5 | Create and change payments and refunds, automatically or by hand | Awkward | req.award set the first award only. Now it handles deductions and overpayments |
| 3.2.5 | Adjustments, deductions, garnishments and offsets for each claim | Nowhere | req.award now shows each deduction |
| 3.2.5 | Payments calculated from the state's formulas | Fits | req.award and component.awards |
| 3.2.5 | Each claim's original rates and rules kept indefinitely | Awkward | The award showed how it was worked out but not which rules. Now it keeps them |
| 3.2.5 | Real-time, historical and ad hoc fiscal reports | Awkward | Same as 3.2.4: req.caseload now counts amounts paid |
| 3.2.5 | Repayments accepted through common payment services | Nowhere | Left out, with collection |
| 3.2.5 | Direct deposit created or changed only by the claimant | Fits | control.payment |
| 3.2.6 | Faster interfaces with 39 systems in place of nightly batches | Platform | |

## Hawaii, item by item

Section 2.8.2.1 lists the functions every program needs.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| a | A unique number for each entry, required fields checked and a confirmation of each action | Fits | req.claim |
| b | Who each case is assigned to, its status and what it awaits, its time in each status, a history and statutory deadlines | Fits | req.route, req.task and the claim's stage history |
| c | Information by role and status, and changes to addresses, names, decedents and dependents | Awkward | Dependents were on the claimant record but had no way to change. Now req.award takes changes from the portal |
| d | Workflow tasks assigned to users | Fits | req.task |
| e | Required fields entered and formats checked before a form is accepted | Fits | req.claim |
| f | The date and time of every action | Fits | control.audit |
| g | Configurable business rules for fields, documents, reminders, timing and decision criteria | Platform | |
| h | Outside information received securely and attached to the case | Fits | req.records and req.submit |
| i | Notices and letters to the parties, with forms they can fill in | Fits | req.correspond |
| j | Reports for staff and for outside parties such as adjusters | Fits | req.caseload |
| k | One person editing a file at a time | Platform | |
| l | Saving work before it is submitted | Platform | |
| m | Payment calculations with waiting periods, dependents, concurrent benefits, credits, overpayments and penalties | Awkward | req.award had no deductions or overpayments. Now it has both |
| n | Calendars for staff, hearing rooms, attorneys and interpreters, without double booking | Awkward | Only exams were scheduled. Now req.hlr sets informal conferences at a time the representative offered. Hearing rooms belong to the Board of Appeals domain |
| o | Employer DOL numbers | Platform | |
| p | The law and rules cited in each decision | Fits | req.decision |
| q | Data limited by role, people authenticated and data encrypted | Fits | control.access |

## Social Security, item by item

The RFI lists its technical requirements without numbers. We number them TR 1 to TR 34 in order, with TR 4a to 4e for the medical evidence items under TR 4. Its questions to vendors ask about the product, not the work, and aren't scored.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| TR 1 | An internet and mobile-friendly interface for claimants to file initial claims | Fits | req.claim and component.portal |
| TR 2 | Social Security's forms, such as SSA-3368: medical providers, allegations, conditions, symptoms, test results, limits on function, medications, daily activities and work history | Awkward | The form asked for conditions and their cause. Now req.claim asks for doctors, medications, daily limits and work history where the benefit needs them |
| TR 3 | AI in the claimant's application that evaluates allegations, medications and evidence so the claim can move while evidence is awaited, shown to be unbiased and transparent, with its training data described | Awkward | The intake assistant suggested issues and priority. Now it spots claims for a quick decision, and req.assist compares each agent's suggestions across groups of claimants and documents its data |
| TR 4 | Medical evidence from health information networks and record locator services, to lighten the claimant's and the state office's load | Awkward | Records were requested from each custodian. Now req.records goes through the networks where the claimant's doctors take part |
| TR 4a | The claimant's authorization to release records (SSA-827) | Fits | req.records, which requests private records with the claimant's authorization |
| TR 4b | Where and when a patient was treated, with providers, record numbers and conditions | Awkward | The claimant listed their providers. Now the network also finds them |
| TR 4c | The patient's active medications, with the prescriber | Awkward | Same as TR 4b |
| TR 4d | The electronic address of a patient's record on each network | Platform |  |
| TR 4e | A notice when a patient with a pending claim is seen again | Nowhere | req.records now asks the network to say when the claimant is seen again |
| TR 5 | Health data standards such as HL7, IHE profiles and SMART on FHIR | Platform |  |
| TR 6 | Connectors to DirectTrust, Carequality, copy services and individual providers | Platform |  |
| TR 7 | Keeping current with new protocols | Platform |  |
| TR 8 | Document types such as C-CDA, CCD, PDF, TIFF, USCDI and FHIR | Platform |  |
| TR 9 | AI that summarizes incoming evidence and suggests options to case technicians | Fits | The evidence review and rating assistants |
| TR 10 | AI that reads all evidence, from doctors and therapists to parents and teachers, without duplicates, with summaries, notes, bookmarks and clinical concepts | Awkward | The evidence assistant sorted evidence by issue. Now it removes duplicates, the evidence folder keeps statements from people who know the claimant, and staff note and bookmark pages |
| TR 11 | Structured and scanned data put in one format, with duplicate labs, medications and problems removed | Awkward | Same as TR 10 |
| TR 12 | One longitudinal medical history summary that staff can correct | Nowhere | The evidence assistant now builds it, and req.ready logs staff corrections |
| TR 13 | The summary converted into one PDF for Social Security's systems | Platform |  |
| TR 14 | AI that follows the Social Security Act, its regulations and rulings through the five-step sequential evaluation, and records every finding | Awkward | req.rate decided by VA's rating schedule. Now each program decides by its own method, and the rating assistant knows Social Security's five steps |
| TR 15 | PIV cards, single sign-on and multi-factor authentication | Platform |  |
| TR 16 | FedRAMP authorization, NIST and FISMA | Platform |  |
| TR 17 | Scaling, failover and disaster recovery | Platform |  |
| TR 18 | Section 508 accessibility | Platform |  |
| TR 19 | IPv6 and encryption between components | Platform |  |
| TR 20 | Role-based access to functions | Fits | control.access |
| TR 21 | Tracking of user activity, claimant processing and document management | Fits | control.audit and req.caseload |
| TR 22 | Reports on user and system statistics | Platform |  |
| TR 23 | Ad hoc reports of operational, performance and integration metrics | Platform |  |
| TR 24 | A system health report | Platform |  |
| TR 25 | Error and exception reports | Platform |  |
| TR 26 | Analytics for operational, management and executive decisions | Fits | req.caseload |
| TR 27 | Dashboards with drill-down | Platform |  |
| TR 28 | Evidence requested and received from each partner, with no patient, no evidence and errors | Awkward | Measures counted days gathering evidence. Now req.caseload counts requests by custodian and outcome |
| TR 29 | Claims compared with the evidence received through the platform | Awkward | Same as TR 28: req.caseload counts the share of evidence received electronically |
| TR 30 | How much duplication was removed | Platform |  |
| TR 31 | How records from different partners were standardized | Platform |  |
| TR 32 | Identifiers that link claimants, providers, claims and evidence to Social Security's data | Platform |  |
| TR 33 | Analytics on bringing on new evidence vendors and formats | Platform |  |
| TR 34 | Data and metadata the agency can retrieve and export | Platform |  |
| Services | Setup, configuration, maintenance and implementation support | Platform |  |

## Tennessee, item by item

Tennessee numbers its sections but not the steps of its claims process in section 2.2.7. We number them Step 1 to Step 11, and the steps after filing A1 to A5. The cemetery sections (2.2.8 and 2.3.7 to 2.3.17) aren't scored. Neither are the questions on its informational forms, which repeat the sections or ask about the product.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| Step 1 | A veteran asks a field office for help preparing a disability claim | Fits | req.represent, where the claimant appoints the office's representative |
| Step 2 | Staff interview the veteran about each condition and the documents they have | Awkward | The representative had no step before filing. Now step.prepare and req.prepare, where they draft the claim with the claimant |
| Step 3 | Staff complete VA's forms in their own claims system | Awkward | Representatives could file only in the portal. Now req.prepare lets their own system file through the representative filing interface |
| Step 4 | Staff scan the veteran's documents into the claim package | Fits | req.claim, which attaches the evidence the claimant has |
| Step 5 | Staff keep asking questions to find other benefits the veteran may be owed | Awkward | The intake assistant suggests issues to the agency, not to the representative. Unchanged |
| Step 6 | Staff and the veteran find and request more evidence | Fits | req.claim, where each doctor listed becomes a records request, and req.submit |
| Step 7 | Staff and the veteran agree the package is accurate | Awkward | Nothing asked the claimant to check a claim someone else prepared. Now the claimant reviews and signs the draft |
| Step 8 | Experienced staff in the appeals office review the package before it is filed | Nowhere | The representative's own quality review. Left out |
| Step 9 | A package with problems goes back to the field office | Nowhere | The same. Left out |
| Step 10 | The package is filed electronically through VA's Digits to Digits or Direct Submit | Awkward | Representatives filed in the portal. Now the representative filing interface takes claims from their systems |
| Step 11 | VA reviews the package and sends it to its staff | Fits | req.establish and req.route |
| A1 | VA asks for more evidence, and staff help the veteran send it | Fits | req.correspond, which copies the evidence notice to the representative, and req.submit |
| A2 | Staff keep the veteran informed of the claim's progress | Awkward | The representative saw each claim's status one at a time. Now their system gets each change, and their view lists every claimant's open requests and deadlines |
| A3 | VA sends the decision and its reasons to the veteran and the office | Fits | req.decision and req.represent |
| A4 | Staff help the veteran disagree and represent them through the appeal | Fits | req.options. A Board appeal now continues in the Board of Appeals domain |
| A5 | Staff add new evidence during the appeal | Fits | req.options, through a supplemental claim, and the Board of Appeals domain |
| Notes | Staff record every contact with the claimant in their own system | Nowhere | The representative's own records. Left out |
| 2.3.1 | Preparing, filing and tracking applications and appeals | Awkward | req.prepare now covers preparing and tracking, and req.options the appeals |
| 2.3.2 | Filing claims with VA through an API | Awkward | The new representative filing interface |
| 2.3.3 | Dashboards of workload, such as applications filed, and outcomes, such as awards | Awkward | req.caseload counted the agency's work. Now the representative's view counts the claims they filed and the amounts awarded |
| 2.3.4 | Customer relationship management: appointments, outreach and one view of a veteran across benefits, appeals and cemeteries | Nowhere | Left out |
| 2.3.5 | Knowledge management: Title 38, the regulations, precedent decisions, fact sheets and job aids | Awkward | The rating assistant's knowledge held the law for the agent, but staff had no reference library. Now req.reference gives staff and agents the same entries |
| 2.3.6 | Automating email, letters, data files, surveys, Title VI tracking and remote signatures | Awkward | req.correspond covers letters and messages, and req.prepare now takes the claimant's electronic signature. Surveys and Title VI tracking stay out |
| 2.4.1 | One place for every resource and program a veteran can use | Nowhere | Left out |
| 2.4.2 | Support tailored to each veteran's profile and needs | Nowhere | Left out |
| 2.4.3 | Working with other veterans organizations, nonprofits and agencies | Nowhere | Left out |
| 2.4.4 | The coordination platform and the claims system share data | Platform |  |
| 2.4.5 | Reports on resource use, service outcomes and satisfaction | Nowhere | Left out |
| 2.4.6 | Room to grow and change | Platform |  |
| 2.5.1 | Documentation of the system | Platform |  |
| 2.5.2 | Training materials | Platform |  |
| 2.5.3 | A plan to hand the system to the state | Platform |  |
| 2.5.4 | Ongoing support | Platform |  |

## Left out

- **Private plans.** New Jersey and Hawaii approve, watch and fine the employers and insurers that provide benefits privately. That is insurance regulation, not claims work.
- **Employers' wages and coverage.** Audits of misclassified employees and checks that employers carry coverage belong to a tax or enforcement office.
- **Liens and subrogation.** Repaying benefits from a workers' compensation award is specific to state disability insurance.
- **Collecting overpayments.** The model records an overpayment and hands it to a collection office. Taking repayments, cashing checks and issuing refunds stay with that office.
- **Tax forms.** Hawaii's 1099s apply to taxable benefits, and VA disability compensation isn't taxable.
- **Health data plumbing.** Social Security's standards, connectors, document formats and record addresses belong to the product that joins the networks.
- **A representative's own office.** Tennessee's review of each claim package before it is filed, and the notes its staff keep on every contact, belong to the representative's own case system. The model gives that system what it needs from the agency.
- **Cemeteries.** Most of Tennessee's RFI covers its five state veterans cemeteries: burial scheduling, gravesites, headstones, grounds and equipment. Burial benefits and cemetery operations would be a domain of their own.
- **Coordinating other services.** Tennessee's veteran services coordination platform points veterans to resources and organizations beyond their claims. That is case management of another kind.
- **Phone systems.** New Jersey's call routing and voice response menus are products. The model keeps the answers they give.

## Sources

- [New Jersey Department of Labor, TDI/FLI Claims Management System RFQ, version 3.0](https://www.nj.gov/labor/assets/PDFs/rfq/TDI-FLI%20MOD%20Revised%20RFQ%20Version%203.0%20dated%2001142021.pdf), January 14, 2021
- [Hawaii Disability Compensation Division, RFP-17-002-DCD](https://hiepro.ehawaii.gov/resources/98666/RFP_17_002_DCD%2004122018%20FINAL.pdf), April 12, 2018
- [Social Security Administration, RFI 28321324RI0000044](https://sam.gov/opp/1a1ebbb894534ce4bd8b8089fb5ac375/view), with its RFI document on [FedConnect](https://www.fedconnect.net/FedConnect/?doc=28321324RI0000044&agency=SSA), July 22, 2024
- [Tennessee Department of Veterans Services, RFI 32300-01001](https://www.tn.gov/content/dam/tn/veteranservices/learning/vetraspec-24-1-update/rfi-claims-management-system/RFI_32300-01001.pdf), July 5, 2023
- [20 CFR 404.1520](https://www.law.cornell.edu/cfr/text/20/404.1520), for Social Security's five steps
- [38 CFR 3.103](https://www.law.cornell.edu/cfr/text/38/3.103), for the 60 days' notice before a reduction
