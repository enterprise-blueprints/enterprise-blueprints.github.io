# Testing Civil rights complaints against real procurements

The [Federal civil rights complaints and compliance](../data/federal-civilrights.json) model follows a complaint that a recipient of the agency’s funds discriminated, from filing and evaluation through investigation, the agreement and its monitoring, to enforcement. This test reads six procurements item by item and asks where each item would land in the model.

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product or the contract, not the work. No domain model should hold these.

The verdicts describe the model as it stood before the test. None of the procurements was read before the model was written.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| [Washington Office of Superintendent of Public Instruction, Civil Rights Investigator, RFQ 2025-04](https://ospi.k12.wa.us/sites/default/files/2024-09/rfq_2025-04_investigator_final.pdf), scope of work (September 2024), with its [answers to bidders](https://ospi.k12.wa.us/sites/default/files/2024-10/rfp_2025-04_addendum_01_qa.pdf) | 25 | 14 | 6 | 1 | 4 |
| [Washington Office of Superintendent of Public Instruction, nondiscrimination compliance reviews, RFQQ 2025-11](https://ospi.k12.wa.us/sites/default/files/2024-09/rfqq_2025-11_complaint_reviewer.pdf), scope of work (September 2024) | 16 | 4 | 6 | 3 | 3 |
| [Federal Transit Administration, Title VI, EEO and DBE Compliance Reviews, solicitation 69319521R000004](https://sam.gov/opp/c0964ef819c64c0fbd2efd9514d4e803/view), statement of work (August 2021) | 28 | 6 | 8 | 9 | 5 |
| [U.S. Department of Agriculture, Processing of Program Complaints, RFQ 12314421Q0091](https://sam.gov/opp/bddf82c78fa443eab7d985c4b4ce773d/view), performance work statement (as amended July 14, 2021) | 15 | 6 | 3 | 2 | 4 |
| [FEMA Office of Equal Rights, Civil Rights Case Management System, RFI 70FA3123I00000001](https://sam.gov/opp/f5398c21ba2d441b9ef550ec6b63bda3/view) (October 27, 2022), with its answers to vendors | 28 | 13 | 5 | 4 | 6 |
| [Alaska State Commission for Human Rights, Case Management Software System, IRFP 260000299](https://aws.state.ak.us/OnlinePublicNotices/Notices/Attachment.aspx?id=159337), scope of work (January 23, 2026), with [Amendment 2](https://aws.state.ak.us/OnlinePublicNotices/Notices/Attachment.aspx?id=159659) | 33 | 15 | 6 | 1 | 11 |
| **Total** | **145** | **58** | **34** | **20** | **33** |

We chose these six because each shows a different side of the work. Washington’s education office, which the tables call OSPI, is a state buyer of people: one statement of work for an investigator of complaints, and one for staff to review every school district. The Federal Transit Administration buys compliance reviews of the transit agencies it funds. USDA buys attorneys to decide complaints about its own programs. FEMA and Alaska’s human rights commission are buying software.

The steps of a complaint fit the four documents that describe one. Privacy, conflicts of interest, letters, deadlines, legal review, mediation and retention fit wherever they come up. The software buyers’ misses were small: a party’s representative, a hearing file and reports on the cases.

The two review contracts found the largest gap. The model had one step for a compliance review, choosing it, and then sent it down the path of a complaint. That path decides allegations, and a review has none. Both buyers check each recipient against a set list of requirements, and then follow each corrective action until it is done. The Federal Transit Administration also lets the recipient correct the facts before the report is final.

The second gap came from USDA. The model covered only the recipients of an agency’s funds. A complaint about a loan office that USDA runs has no recipient to make an agreement with and no outside funding to end. The agency has to decide it. An earlier test, of USDA’s software for EEO complaints, scored one line about these complaints as Fits because this domain existed. That was too generous: nothing here could decide one.

The third gap is the view from above. Every document asks in some way how the work as a whole is going, and the model’s only report was the Title VI log for the Department of Justice.

## What we changed

- **Compliance reviews from start to finish.** The process is now four steps. Under req.review, the investigator checks each recipient against one review guide, starts from its website, last review and complaints, and opens and closes a visit with a meeting. Each requirement gets a Review finding of met, not met or undecided. req.reviewcomment sends the draft to the recipient to correct the facts, and req.reviewreport gives each finding a corrective action and a date. 28 CFR 42.407 and 40 CFR 7.115 support this (OSPI reviews A.4.i.b, A.4.i.c, A.4.ii.d and A.4.ii.g; FTA 1.3, 2.A1, 2.B1 to 2.B5, 2.C1 to 2.C3 and 3.1).
- **Reviews on a cycle.** req.select chose reviews only where complaints or data pointed to a problem. Now it can also schedule every recipient of a kind, so one that no one complains about is checked too (OSPI reviews A.4.i.a).
- **Findings closed one at a time.** req.monitor and req.verify now cover corrective actions as well as an agreement’s terms, and a finding still open after its date goes to negotiation. A new measure counts findings corrected on time. The rule on reviews also says to tell the Department of Justice promptly of probable noncompliance, which req.justicenotice now does (OSPI reviews A.4.ii.h; FTA 4.B).
- **Complaints about the agency’s own programs.** A new process ends these in a decision. req.decide sends findings, conclusions, a remedy for each violation and the right to appeal within 180 days, and req.decisionappeal takes an appeal to the agency head. req.file and req.evaluate let a complaint name one of the agency’s own programs, whose rules can cover more, such as marital status. Education’s rule for disability complaints sets the time limits, and USDA’s rule covers the rest (USDA 1.0, 2.0b, 2.0d and 9.0.A2; FEMA 2 and Q28a).
- **The caseload.** A new requirement, req.caseload, shows the regional director every open case by stage, age and owner, moves a case when its owner is away, and counts complaints, outcomes and review findings for the office’s reports. Reports that leave the office name no complainant (OSPI investigator A.4.ii.i and Q11e; OSPI reviews A.3 and A.4.ii.i; FTA 4.C2; USDA 2.0e; FEMA 2-8, Q28c, Q28e and Q28h; Alaska A1, E.b2 and H.a).
- **Cases that end early.** The model could dismiss a complaint only at evaluation. A new requirement, req.closeearly, ends an open case when the complainant withdraws, sues or can’t be reached, or moves it into a compliance review, and tells both parties why. It follows EPA’s manual (OSPI investigator Q2; FTA 4.A1).
- **Incomplete answers.** Under req.datarequest the investigator sends back an answer that leaves something out, with a list of what is missing, and the request stays open (OSPI investigator A.4.ii.f and Q11c; OSPI reviews A.4.ii.f).
- **What the recipient already decided.** req.file asks whether the complainant used the recipient’s own grievance process, and req.evaluate reads its answer before deciding (OSPI investigator Q11a).
- **Who is speaking, and for whom.** A case now records a party’s representative, and an allegation records whichever characteristic it turns on and no others. req.contact says staff explain the process but give neither side legal advice (OSPI investigator A.4.ii.b; Alaska D.e and D.g).
- **A hearing file.** Under req.enforce the attorney builds the file for a hearing from the approved statement of the case, its evidence and its witnesses (Alaska D.a2).

## What we left out

- **Employment complaints.** Complaints by an agency’s own employees belong to [EEO complaints](rfi-analysis-eeo.md), and the model sends those about a recipient to the EEOC (FEMA 2-3 and 2-6b). Most of Alaska’s inquiries are about private employers, which a state commission covers under its own law (Alaska Q42).
- **Contracting and employment programs.** The Federal Transit Administration also reviews recipients’ disadvantaged business and equal employment programs. Each has its own rules (FTA C.1b and C.1c).
- **Technical assistance.** The model already leaves it out, along with policy guidance (FTA 4.C1).
- **Civil liberties.** Homeland Security’s office for complaints about privacy, due process and similar rights works under a separate law (FEMA 2-2).
- **Contract terms.** Qualifications, travel, invoices, hosting and data conversion describe the purchase.

## OSPI complaint investigator, item by item

The scope of work has an objective (A.4.i) and a lettered list (A.4.ii). The paragraph on conflicts after the list has no letter, so we call it A.4.ii.k. Items that start with Q are answers to bidders. We scored the ones that describe the work, and split answer 11, which outlines the office’s process, into Q11a to Q11f.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| A.4.i.a | Conduct one to four complaint investigations or compliance reviews a month, with a memo and a written decision | Fits | process.investigate, req.determine |
| A.4.i.b | Comply with state and federal nondiscrimination law | Platform | |
| A.4.ii.a | Keep student information confidential | Fits | control.access, control.privacy |
| A.4.ii.b | Give neither party legal advice | Nowhere | Nothing said so. Now req.contact does |
| A.4.ii.c | Stay neutral between the parties | Fits | req.conflict, and the neutral fact-finder in the Business model |
| A.4.ii.d | Summarize a new complaint and evaluate it for investigation or dismissal | Fits | req.evaluate, req.open |
| A.4.ii.e | Review the allegations and the issues the office identified | Fits | req.evaluate, Allegation record |
| A.4.ii.f | Review the district’s documents and decide whether more is needed from the complainant, the district or others | Awkward | A data request was sent, due and received, with no place to say an answer was incomplete. Now req.datarequest returns it with a list of what is missing |
| A.4.ii.g | A draft memo within 60 days, with the history, standards, facts, analysis, conclusions and corrective actions | Fits | req.determine, with its due date in the case plan’s milestones |
| A.4.ii.h | Draft decision letters and voluntary resolution agreements | Fits | req.letter, req.negotiate |
| A.4.ii.i | Meet weekly or every two weeks on the status of each investigation | Awkward | A supervisor saw only the late tasks. Now req.caseload shows every open case by stage and age |
| A.4.ii.j | Return all documents when the work ends | Platform | |
| A.4.ii.k | Name any conflict of interest before taking an assignment | Fits | req.conflict |
| A.5 | Bidder qualifications | Platform | |
| Q2 | A district may offer its own mediation, and a complainant may sue at any time | Awkward | A matter already in court could be dismissed only at evaluation. Now req.closeearly ends an open case too |
| Q3 | Templates for letters | Fits | req.correspond |
| Q9 | What an invoice includes | Platform | |
| Q10 | The investigator suggests a remedy, and the managing attorney decides | Fits | req.determine |
| Q11a | At evaluation, review the district’s own investigation and its answer to the complainant’s appeal | Awkward | The office’s evaluation never asked whether the recipient had already decided the grievance. Now req.file and req.evaluate do |
| Q11b | Send the data request with the opening letter | Fits | req.correspond, req.datarequest |
| Q11c | Summarize what the district sent and say what is still needed | Awkward | Same as A.4.ii.f |
| Q11d | Decide whether the evidence shows compliance, noncompliance or a gap, and what remedy fits | Fits | req.determine |
| Q11e | A status memo with the options for the next step | Awkward | Same as A.4.ii.i |
| Q11f | Finish with a closing letter or a resolution agreement | Fits | req.letter, req.agreement |
| Q12 | Evaluate a complaint before an investigator gets it | Fits | step.evaluate |

## OSPI compliance reviews, item by item

The legislature paid for a one-time review of all 295 school districts, 18 charter schools and 8 tribal compact schools. A.3 is the background section, which sets the report to the legislature. A.4.ii.k is the paragraph on conflicts.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| A.3 | Report to the legislature on the findings and the corrective actions taken | Nowhere | The only report was the Title VI log. Now req.caseload reports the reviews’ findings and what was corrected |
| A.4.i.a | Review every one of 321 districts and schools | Awkward | req.select chose reviews only where data or complaints pointed. Now it can also schedule every recipient of a kind on a cycle |
| A.4.i.b | Check each one’s policies, its notices to students and families, and its staff and coordinator training | Nowhere | Nothing said what a review checks. Now the office’s review guide does, under req.review |
| A.4.i.c | Draft determinations against the office’s monitoring standards | Awkward | A determination decided an allegation, and a review has none. Now each requirement gets a Review finding |
| A.4.ii.a | Keep student and review information confidential | Fits | control.access, control.privacy |
| A.4.ii.b | Stay neutral and objective | Fits | req.conflict |
| A.4.ii.c | Attend the office’s training on the review | Platform | |
| A.4.ii.d | Follow the office’s procedures, checklists and monitoring standards | Nowhere | The model had no checklist or standard for a review. Now req.review works from one guide for every recipient |
| A.4.ii.e | Read each district’s documents in an online tool and save them to the office’s folder | Fits | req.provide, component.casefile |
| A.4.ii.f | Check that each response is complete, and say when more is needed | Awkward | Same as A.4.ii.f in the investigator’s statement of work |
| A.4.ii.g | Draft each district’s determinations and note inconsistencies, for a report with corrective actions | Awkward | The letter of findings covers allegations, and corrective actions lived only in an agreement. Now req.reviewreport states each finding with its corrective action and date |
| A.4.ii.h | Review each district’s follow-up and draft a second set of determinations | Awkward | A monitoring report answered an agreement’s term. Now req.monitor and req.verify also close each finding |
| A.4.ii.i | Report on status, trends and questions about the standards | Awkward | Same as A.3, but the log gave part of it |
| A.4.ii.j | Return all documents when the work ends | Platform | |
| A.4.ii.k | Name any conflict of interest with a district before taking an assignment | Fits | req.conflict |
| A.5 | Bidder qualifications | Platform | |

## Federal Transit Administration, item by item

Items follow the contract line numbers without their zeros, so 2.B1 is task 1 of part B of line 0002. C.1a to C.1c are the three programs the reviews cover. Line 0004’s general support is split into 4.A1 and 4.A2, and its technical assistance into 4.C1 and 4.C2.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| C.1a | Review recipients’ compliance with Title VI | Fits | req.select |
| C.1b | Review their disadvantaged business enterprise programs | Nowhere | Left out: a contracting program with its own rules |
| C.1c | Review their equal employment opportunity programs | Nowhere | Left out: the model sends employment matters to the EEOC |
| 1.1 | A yearly meeting on the coming reviews, new rules and priorities | Fits | req.select, Review priority record |
| 1.2 | A kickoff for each review, with the reason the recipient was chosen and what to look at | Fits | req.select, req.plan |
| 1.3 | A workplan, with dates agreed with the recipient and sent before the opening meeting | Awkward | The case plan had milestones, but the recipient never saw the dates. Now the notification letter gives the schedule |
| 1.4 | Attend workshops and conferences | Platform | |
| 1.5 | Monthly progress reports with hours and costs | Platform | |
| 2.A1 | Research the recipient first: its website, the last review and the complaints about it | Awkward | Choosing a review used complaints, but nothing put the recipient’s history in front of the reviewer. Now req.review starts from it |
| 2.A2 | Settle the questions and the scope before writing to the recipient | Fits | req.plan |
| 2.A3 | A notification letter with the request for information | Fits | req.select, req.datarequest |
| 2.B1 | An entrance conference on the purpose, the process and the schedule | Nowhere | Now req.review opens each visit with one |
| 2.B2 | Three to five days of interviews, file checks and observations, following the assessment guide | Awkward | Evidence held interviews and visits, but each had to name an allegation. Now it can name the requirement checked |
| 2.B3 | A summary of observations for the recipient before the team leaves | Nowhere | Now part of the closing meeting in req.review |
| 2.B4 | An exit conference | Nowhere | Now in req.review |
| 2.B5 | Minutes of both conferences | Nowhere | Now kept as evidence under req.review |
| 2.C1 | A draft report within 45 days, checked by headquarters, the regional office and the recipient for factual errors | Nowhere | The recipient never saw a finding before it was final. Now req.reviewcomment lets it correct the facts |
| 2.C2 | A final report that takes in the comments | Awkward | A statement of the case is internal and covers allegations. Now req.reviewreport is the review’s report |
| 2.C3 | A transmittal letter with the corrective actions and their deadline | Awkward | Corrective actions lived only in a negotiated agreement. Now each finding has its own, with a date |
| 3.1 | Record each stage and finding within three days | Awkward | The case had stages, but a finding wasn’t a record. Now there is a Review finding record |
| 3.2 | Keep the notes and data until the final report, then hand them over | Fits | component.casefile, req.retain |
| 4.A1 | Weigh a rider’s complaint together with a review of the same agency | Awkward | A complaint and a review were separate cases with no link. Now req.closeearly can move a complaint into a review |
| 4.A2 | Enter review data, and build and test review tools | Platform | |
| 4.B | Check corrective action material, ask for more and recommend closing each finding | Awkward | req.verify checked an agreement and closed the whole case. Now it closes findings one at a time |
| 4.C1 | Technical assistance to recipients, with materials and checklists | Nowhere | Left out: the model excludes technical assistance |
| 4.C2 | Compare findings across reviews to show trends | Nowhere | Now part of req.caseload |
| 5 | Travel | Platform | |
| C.4 | Performance standards for the contractor’s work | Platform | |

## USDA, item by item

Items follow the sections of the work statement as amended, which raised the number of attorneys from two to four. Section 2.0 is split into its five kinds of work, and section 7.0 into its terms.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 1.0 | Process complaints by people who apply for or take part in USDA’s own programs | Awkward | The steps fit, but the model covered only recipients of funds. Now a complaint can name a program the agency runs itself |
| 2.0a | Review reports of investigation for legal sufficiency | Fits | req.determine |
| 2.0b | Draft final agency decisions on the merits | Nowhere | The only endings were a letter of findings or an agreement with a recipient. Now req.decide issues the agency’s decision |
| 2.0c | Letters that accept or dismiss a complaint | Fits | req.open, req.correspond |
| 2.0d | Appeal documents | Nowhere | Now req.decisionappeal |
| 2.0e | Complaint status memorandums | Awkward | Cases had a status, but no one could report on them together. Now req.caseload does |
| 4–6 | Deliverables, period and place of performance | Platform | |
| 7.0a | The team lead and division director check each draft, and return what falls short within five days | Fits | req.determine returns a draft with what is missing |
| 7.0b | Assignments due in three to four weeks, tracked electronically | Fits | req.task |
| 7.0c | Deductions for late or poor work | Platform | |
| 8.0–10.0 | Contract type, qualifications and invoices | Platform | |
| 9.0.A2 | Know Title VI, Title VII, Section 504 and the Equal Credit Opportunity Act | Awkward | An allegation names its law, but nothing allowed for the laws on an agency’s own loans and benefits. Now req.evaluate does. Title VII belongs to EEO complaints |
| 11.0 | Nondisclosure, training, and no case files taken away | Fits | control.access, control.privacy |
| 12.0 | Stop work on a case when there is a conflict of interest | Fits | req.conflict |
| 13.0–15.0 | Key personnel, hours and points of contact | Platform | |

## FEMA, item by item

Item 2 is the opening of section 2, and 2-1 to 2-13 are its bullets in order. RFI 2 is the second question to vendors. Items that start with Q are the numbered answers of November 2022, and Q28 is split into the tasks it lists.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 2 | Complaints under Sections 308 and 309 of the Stafford Act, Title VI, Section 504, Title IX and the Age Discrimination Act | Awkward | The laws on recipients fit. The Stafford Act also reaches FEMA’s own disaster aid. Same as USDA 1.0 |
| 2-1a | The public files complaints online | Fits | req.file |
| 2-1b | Cloud delivery and Section 508 | Platform | |
| 2-2 | Fields for complaints about violations of civil liberties | Nowhere | Left out: a separate office’s work under its own law |
| 2-3 | Reports to the EEOC, such as the EEO-1 | Nowhere | Left out: the EEO complaints domain reports on employees |
| 2-4 | Drop-down menus and data checks | Platform | |
| 2-5 | Conversion of existing data | Platform | |
| 2-6a | Access by role | Fits | control.access |
| 2-6b | Track employment complaints under Title VII, the Rehabilitation Act and the genetic information law | Nowhere | Left out: the EEO complaints domain covers these |
| 2-6c | Track every kind of alternative dispute resolution | Fits | req.mediate, req.agemediation |
| 2-7 | A unique case number | Fits | req.file |
| 2-8 | Custom reports, by region, state, disaster and kind of case | Awkward | Only the Title VI log came from the cases. Now req.caseload counts them by region, state, basis and program |
| 2-9 | Archive records under approved schedules | Fits | req.retain |
| 2-10 | Attach documents to a case | Fits | component.casefile |
| 2-11 | Form letters filled from the case | Fits | req.correspond |
| 2-12 | Send part of a record by encrypted email | Platform | |
| 2-13 | Security levels, and accounts switched on and off | Platform | |
| RFI 2 | Handle surges in disaster season | Platform | |
| Q13 | Link to the disaster and grants systems for information | Fits | component.referrals checks who gets the agency’s funds |
| Q21 | Keep files three or seven years under the general records schedule | Fits | req.retain |
| Q28a | Take in and respond to allegations that the agency itself broke the law | Nowhere | Same as USDA 2.0b |
| Q28b | Hold preliminary meetings and screen reports of discrimination | Fits | req.evaluate |
| Q28c | Keep a log of all active cases | Awkward | Same as USDA 2.0e |
| Q28d | Tell both parties regularly where the case stands | Fits | screen.mycase, req.correspond |
| Q28e | Prepare annual reports | Awkward | Same as 2-8 |
| Q28f | Oversee the retention of case files | Fits | req.retain |
| Q28g | Executives see that deadlines are met | Fits | req.task |
| Q28h | Cover an absent case manager’s cases | Awkward | Nothing moved a case from one person to another. Now req.caseload does |

## Alaska State Commission for Human Rights, item by item

Items follow the letters in section 3.01. A, D.a and E.b are split because each holds work of different kinds. Q42 and Q43 are answers in Amendment 2.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 3.01 | Track a case from inquiry through investigation and conciliation, with its status | Fits | life.case, req.negotiate |
| A1 | Track hearings and staff’s work | Awkward | An enforcement action kept a hearing’s dates, and no view showed who had what. Now req.caseload shows each person’s cases |
| A2 | Watch time limits and reschedule | Fits | req.task |
| A3 | Let the agency change fields, screens and reports | Platform | |
| B | On-premises hosting | Platform | |
| C | Bring in inquiries filed online, with their data and the signed form | Fits | req.file |
| D.a1 | Handle a case from intake through investigation and evidence | Fits | process.evaluate, process.investigate |
| D.a2 | Build the case file for a hearing before an administrative court | Awkward | Enforcement recorded the hearing’s dates, but not what goes to it. Now req.enforce does |
| D.b | Attach files of any type | Fits | component.casefile |
| D.c | Several events for each case | Fits | req.task |
| D.d | Track every kind of correspondence | Fits | req.correspond, Message record |
| D.e | Contacts for the complainant, the respondent, witnesses and each side’s representative | Awkward | No record held a representative. Now the case does, and req.file asks for one |
| D.f | Choose who gets each document | Fits | req.correspond |
| D.g | Date of birth, gender, race and national origin | Awkward | An allegation held only race or origin. Now it holds whichever characteristic it turns on, and no more |
| D.h | Reuse contacts across cases | Fits | Recipient record |
| D.i | Track a paper file’s location | Platform | The amendment dropped it |
| D.j | Electronic signatures through DocuSign | Platform | |
| E.a | Remote access | Platform | |
| E.b1 | Each person sees their own cases, with their status | Fits | screen.cases |
| E.b2 | A supervisor sees what each member of staff has | Awkward | Same as A1 |
| E.b3 | Resizing, chat, and drag and drop | Platform | |
| E.c | Rights by role, from the executive director to the secretary | Fits | control.access |
| E.d | Screens that follow the work process | Platform | |
| E.e | Keep the history of someone who has left | Fits | control.history |
| E.f | A log of every change to a case | Fits | control.history |
| F | A calendar linked to Outlook | Platform | |
| G | Create documents from templates and file them with the case | Fits | req.correspond |
| H.a | Reports on cases and statistics for managers | Awkward | Same as FEMA 2-8 |
| H.b | Save reports, and limit them by role | Platform | |
| I | Conversion of 16,000 cases | Platform | |
| J–M | Stability, servers, cost and timeline | Platform | |
| Q42 | About 100 inquiries a month, most about private employment | Nowhere | Left out: the model covers recipients and the agency’s own programs |
| Q43 | Keep a file for the current year and three more, and one that went to a hearing forever | Fits | req.retain |

## Read but not scored

| Document | Why |
| --- | --- |
| City of Charlottesville, Human Rights Investigation Services, RFP 26-42 (December 10, 2025) | A city buyer, but its scope of work is behind a login. |
| Maine Human Rights Commission, Mediation and Conciliation Services, RFP 202303055 | The site blocks automated downloads. |
| Maryland Attorney General, Civil Rights Division, case management system | The link now leads to the office’s home page. |
| [USDA, EEO Case Tracking System, RFI 1023850](https://sam.gov/opp/1aa2ff59993b430db779d2d54ca3d64a/view) (March 3, 2021) | It mentions program complaints in one line, and the [EEO test](rfi-analysis-eeo.md) had already scored it. RFQ 12314421Q0091 describes that work in full. |

## Sources

- [OSPI, Civil Rights Investigator, RFQ 2025-04](https://ospi.k12.wa.us/sites/default/files/2024-09/rfq_2025-04_investigator_final.pdf), September 2024, and [Addendum 1, questions and answers](https://ospi.k12.wa.us/sites/default/files/2024-10/rfp_2025-04_addendum_01_qa.pdf), October 2024.
- [OSPI, nondiscrimination compliance reviews, RFQQ 2025-11](https://ospi.k12.wa.us/sites/default/files/2024-09/rfqq_2025-11_complaint_reviewer.pdf), September 2024, and [Addendum 1](https://ospi.k12.wa.us/sites/default/files/2024-10/rfqq_2025-11_addendum_01.pdf), October 2024.
- [Federal Transit Administration, solicitation 69319521R000004](https://sam.gov/opp/c0964ef819c64c0fbd2efd9514d4e803/view), August 2021.
- [USDA, Processing of Program Complaints, RFQ 12314421Q0091](https://sam.gov/opp/bddf82c78fa443eab7d985c4b4ce773d/view), amended July 14, 2021.
- [FEMA, Civil Rights Case Management System, RFI 70FA3123I00000001](https://sam.gov/opp/f5398c21ba2d441b9ef550ec6b63bda3/view), October 27, 2022, with answers posted November 2, 2022.
- [Alaska State Commission for Human Rights, IRFP 260000299](https://aws.state.ak.us/OnlinePublicNotices/Notices/Attachment.aspx?id=159337), January 23, 2026, and [Amendment 2](https://aws.state.ak.us/OnlinePublicNotices/Notices/Attachment.aspx?id=159659), February 5, 2026.
- [28 CFR 42.407](https://www.ecfr.gov/current/title-28/section-42.407) and [40 CFR 7.115](https://www.ecfr.gov/current/title-40/section-7.115), on compliance reviews.
- [34 CFR 105.41](https://www.ecfr.gov/current/title-34/section-105.41) and [7 CFR part 15d](https://www.ecfr.gov/current/title-7/part-15d), on an agency’s own programs.
- [EPA, Case Resolution Manual](https://www.epa.gov/external-civil-rights/case-resolution-manual), January 2025.
