# Testing the Appeals model against real procurements

We mapped three public procurements onto the Appeals reference model, requirement by requirement, to see whether the core models need more power. Each requirement got one of these verdicts:

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product, such as configuring screens without code, not the work. No domain model should hold these.

The documents are listed in [rfi-sources.md](rfi-sources.md). We paraphrase each requirement rather than quote it.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| North Carolina DMV administrative hearings, RFP PR14549 (2025) | 76 | 38 | 19 | 19 | — |
| West Virginia appellate courts, Exhibit 10 (2022) | 51 | 21 | 13 | 5 | 12 |
| Board of Veterans' Appeals, AI2S draft PWS section 5.2 (2026) | 327 | 124 | 65 | 15 | 123 |

**The kinds held up.** Even the requirements with nowhere to go today would land on kinds the model already has, once the content is written: a requirement, a step, a record, a component, an integration or a control. None asked for a new kind. What the model lacks is content, and most of it falls into a few themes.

**The themes, in order of size.** Each count adds up the awkward fits and the misses across all three documents.

1. **AI assistance** (22 items, all from VA). VA wants AI to sort evidence by type and issue, find duplicates, build a chronology of facts, suggest where to route an appeal and flag missing evidence. It also sets firm limits: AI never decides an appeal, a person reviews every output, each output shows its basis, reviewers can accept, reject and rate it, and the Board keeps a register of every AI function. The model has no AI in it. The limits read like a control, *Human review of automated output*, and the uses read like requirements under the review steps. Neither needs a new kind. Rechecked after format 0.39.0 added AI agents: 21 of the 22 now fit (see the end of this page).
2. **The program's own systems** (20 items: 5 in North Carolina, 15 at VA). A first-level hearing starts from an action in a program system, such as a license suspension, and ends by changing it. VA goes further: the evidence never leaves VA's claims repository, and the Board keeps only the recognized text, its notes and links back to the source. The model assumes the agency transfers a copy of its record to the board. It needs an exchange-layer component for the program's systems, and a way to say that a source document is referenced where it lives rather than copied.
3. **Fees, payments, waivers and refunds** (17 items, all from North Carolina). They are 16 of North Carolina's 19 misses. A person pays to request a hearing, may ask for the fee to be waived, can get a refund, and may owe penalties after the decision. The Appeals model has no money in it at all. Fees also come up in FOIA, licensing and permits, and payments in the Grants RFI from the Port of Tacoma, so this looks like a shared capability with its own records, used by several domains.
4. **Scheduling detail** (16 items across all three). Hearing locations and their calendars, staff calendars in Outlook, an outside video platform, a party's preferred times, reminders, hearing results such as postponed and no-show, and dockets of hearings for one judge on one day. These are requirements to add under the existing hearing steps, plus states for the Hearing record.
5. **Case types** (15 items across all three). Every body handles several kinds of case, each with its own codes, outcomes, deadlines, screens and decision sections. The model assumes one kind of appeal. A *Case type* record, holding each type's time standards and possible decisions, would cover it without a new kind.
6. **People across cases** (11 items: 4 in West Virginia, 7 at VA). A party belongs to one appeal today. The court and VA need to see every case a person has been part of, keep dated contact details, substitute a survivor for a veteran who has died, and check that an attorney is admitted to practice or accredited.
7. **Notes, recordings and minutes** (9 items across all three). The hearing officer's notes, audio recordings, courtroom minutes and notes passed between colleagues about a document. The model has transcripts and private annotations on evidence, but not case notes.
8. **Retention and sealing** (6 items). How long files are kept, including the federal records schedule GRS 4.2 that VA names, and sealed material inside an open case. Both are controls that other domains will need too.
9. **Docket order** (4 items, VA). VA hands appeals to judges in docket order, moves some ahead (advance on docket), and lets a judge ask for more cases. The model prioritizes work but has no docket order.
10. **Smaller items.** Congressional inquiries that are tracked but never docketed, documents waiting for translation, channels (phones, tablets and browsers, already on the backlog) and scheduled reports.

**The other way round.** North Carolina used 14 of the 34 Appeals requirements. The 20 it never touched are the parts of an appellate review: panels and recusal, issue lists, indexing and certifying the record, citations to pages, group appeals, petitions, publication and precedent. A first-level hearing simply doesn't do them. VA used 18, and its decision drafting is close to the model's: a disposition for each issue, citations from the decision to pages of evidence, review and signature by each judge, then dispatch and return to the agency. That matters for the next question.

## Courts or agencies: one domain or two?

The question was whether appellate courts need a domain of their own, apart from an agency running an appeal process.

**What the evidence shows:**

- **The court fit the model better than the agency did.** West Virginia's appellate court had 5 items with nowhere to go, and 4 of those were case types. North Carolina's agency had 19. Our Appeals model is already shaped like appellate review: a panel decides on the record, may hear oral argument, writes reasons, publishes decisions and tracks precedent. That is how appellate courts work too.
- **No court-specific gap survived.** Judges map to board members and clerks to clerks. The one thing West Virginia needed that North Carolina didn't was attorneys' bar details, and VA asks for the same check against its list of accredited representatives. Everything the court missed, an agency misses too.
- **The agency board sits in the middle, and fits best.** VA's Board of Veterans' Appeals reviews a regional office's decision, and the Court of Appeals for Veterans Claims reviews the Board's. VA's reports count remands from that court. Each setting's appeal is the next one's petition, which the model already has as a process.
- **The real dividing line is the kind of proceeding, not the branch of government.** North Carolina runs *first-level hearings*: one hearing officer, a fee, testimony, and a decision that changes a program record. West Virginia, VA and our model are *appellate reviews*: judges reviewing an earlier decision on its record. A state unemployment appeals office, a federal board and an appellate court all sit somewhere on that line.

**Recommendation: keep one domain.** Treat appellate courts and first-level hearings as variations of the Appeals domain rather than separate domains:

- **Say so in the domain.** Its `variation` text should name the three settings (first-level hearings, agency appeal boards and appellate courts) and say which processes each one skips. For example, first-level hearings skip record certification and panels.
- **Add the shared gaps once.** Fees and waivers, case types, a person index, notes, sealing and retention serve all three settings.
- **Revisit if processes start to differ.** A separate courts domain would be worth it only if courts needed different processes, not just different words. Briefing schedules, mandates issued to lower courts and rehearing petitions are the likeliest candidates. None of the three procurements raised them, so they are worth watching in the next court document we test.

## What we changed in the Appeals model

We acted on the recommendation and on the largest themes. Everything below uses kinds the model already had.

- **Business.** The variation text now names the three settings: first-level hearings, agency appeal boards and appellate courts. A new background paragraph explains how they chain together, using VA as the example, and cites the AI2S RFI as a source. The scope says that fees are collected by the agency's payment services, and the board records only whether a fee was paid or waived. Two environment notes cover evidence held in agency systems and automated assistance. The glossary gains Case type, Docket order and Substitution. One outcome now says "board members" rather than "panels", because many boards assign a single official.
- **Challenges, capabilities and measures.** A new challenge, "Automated suggestions are hard to check", a new capability, Assisted review, and a new measure, Checked suggestions, cover AI assistance.
- **Requirements.** Nine new requirements, each on an existing step with a screen that shows it:
  - case types;
  - checking the decision in the program's own system;
  - reviewing evidence where the agency keeps it;
  - keeping people in charge of automated suggestions;
  - substituting a party;
  - recognizing a person across cases;
  - docket order;
  - case notes;
  - inquiries, such as letters from members of Congress.

  Three requirements grew: representatives' accreditation, filing fees and waivers as preliminary questions, and hearing places, video links, reminders and outcomes.
- **Records.** Six new records: Case type, Program reference, Person, Suggestion, Note and Inquiry. Party, Source document, Hearing and Appeal gained the fields the new requirements need, such as `substitutesFor`, `custody` and `outcome`.
- **Components, integrations and controls.** A new Program systems component, in the integration layer, holds the agency's systems of record, and two integrations read from it without writing back. Both implementations build it. Two new controls: Human review of automated output and Records schedule. The Access control now covers sealed material.
- **Screens.** The case docket, jurisdiction check, intake queue, evidence reader and assignment screens show the new requirements in their mockups.

**Fees, as a shared capability.** Fees and waivers (`cap.fees`) is one capability with the same definition in every domain that uses it. The office works out what a person owes, takes payment through a payment service, decides waivers and returns money it should not keep. Each domain then describes fees in its own terms:

- **Appeals** takes the filing fee or decides a waiver when an appeal is filed (`req.fee`). A Fee record and Fee entries hold each payment, returned payment and refund, and the agency's payment service sits behind the External services component. The board keeps the service's references, never card or bank details. Waiver rulings appear on the jurisdiction check.
- **FOIA** places the requester in a fee category, sends an estimate and decides fee waivers when it acknowledges a request. It gains a measure for telling requesters their fee category before the search begins.
- **Grants** pays money out rather than collecting it. Drawdowns and reimbursements are a different capability, Award payments, described below.

## Outcomes, KPIs, capabilities and challenges from the sources

- **Appeals measures.** VA's ten throughput metrics mostly match measures the model already had: cycle time, queue aging, first-assignment accuracy, and quality and remand rates. We added the three it lacked: time standards met by case type, distributions in docket order (with advanced cases timed separately) and the hearing show rate. Queue age now also reports the median time in each stage. A waiver decision time measure covers fees.
- **Appeals capabilities and challenges.** Fees and waivers joins "Opening a case", and a new challenge, "A fee question can stall an appeal", holds the fee requirement. Docket management now names case types, party management covers the person index and substitution, priority covers docket order, and hearing management covers video sessions, reminders and outcomes.
- **Appeals outcomes.** The five outcomes held up against all three procurements, so we changed none beyond the wording fix above.
- **Grants, from the Port of Tacoma RFI.** Tacoma writes as a grant recipient, but its list of needs names three things the grantor's model lacked: drawdowns and reimbursements, award changes, and compliance with 2 CFR 200. We added an outcome, "Spend award funds as the rules allow", an Award payments capability, a challenge, "Payments are hard to check against the award", one requirement to check each payment request against its budget line, a driver measure for payments checked before release and a result measure for questioned costs. A travel request after the award period ends is held for the officer, which is how the Appeals example's dispute would begin. Award changes were left out to keep Grants a minimal core.
- **FOIA.** The FOIA sources describe portals and tracking, which the overview already covers. The only change is fees.

**Left for later.** Channels are already on the backlog. Award changes in Grants would use the shared Version history capability if a later test asks for them.

## North Carolina DMV administrative hearings

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| FDAT_001 | Keep a list of hearing types (five today, more later) | Nowhere | — | The model has one kind of appeal. A domain with several case types, each with its own codes and rules, has nowhere to say so. |
| FDAT_002 | Keep a list of possible decisions for each hearing type | Nowhere | record: Decision | Decisions exist, but not a configurable list of outcomes per case type. |
| FDAT_003 | Keep a list of reasons for denying a fee waiver | Nowhere | — |  |
| FDAT_004 | Keep a list of refund codes | Nowhere | — |  |
| RHRG_001 | A person requests a hearing for one or more types and pays the fee | Awkward | step.file-an-appeal, screen.filing | Requesting fits. Paying at the same moment has no home. |
| RHRG_002 | Staff request a hearing for someone | Fits | step.match-incoming-mail, req.match |  |
| RHRG_003 | Staff schedule, reschedule and cancel hearings | Fits | req.schedule, screen.calendar |  |
| RHRG_004 | Pay the request fee online by card | Nowhere | — |  |
| RHRG_005 | Staff take a check for the fee | Nowhere | — |  |
| RHRG_006 | Staff take cash or a money order | Nowhere | — |  |
| RHRG_007 | Staff correct a payment applied to the wrong person or case | Nowhere | — |  |
| RHRG_008 | Staff change the hearing code on a payment | Nowhere | — |  |
| RHRG_009 | Track elapsed time from the fee to the decision | Fits | req.priority, req.caseload, record: Deadline | The clock starts at payment, which the model would only know as a filing date. |
| RHRG_010 | Record whether a fee waiver was approved | Nowhere | — |  |
| RHRG_011 | Record the reasons a waiver was denied | Nowhere | — |  |
| REF_001 | Refund the fee at any point | Nowhere | — |  |
| REF_002 | Record who receives the refund and their address | Nowhere | — |  |
| CAN_001 | Staff cancel a hearing request at any point | Awkward | req.settlement, record: Resolution | The model has a party withdrawing, not staff cancelling, for example after an unpaid fee. |
| CAN_002 | A person asks to cancel their request | Fits | req.settlement, screen.settlement |  |
| SCH_001 | Open and close hearing calendars by location | Awkward | req.schedule, screen.calendar | Sessions exist; places and their calendars do not. |
| SCH_002 | Keep each hearing officer's schedule in Outlook | Awkward | req.schedule, component.delivery | An integration with staff calendars, not named in the model. |
| SCH_003 | Book hearings against hearing officers' Outlook calendars | Awkward | req.schedule, component.delivery | Same as SCH_002. |
| SCH_004 | A person gives preferred days and times | Awkward | req.schedule | The calendar shows parties' availability, but no step asks the party for it. |
| SCH_005 | Staff schedule, reschedule and cancel appointments | Fits | req.schedule |  |
| SCH_006 | Notify the person by text, email and letter when a hearing is set, moved or cancelled | Fits | req.schedule, req.send, record: Delivery | Channels are on the backlog. |
| SCH_007 | Send reminders before the hearing | Awkward | req.schedule | Notices exist; reminders on a schedule do not. |
| SCH_008 | A person checks in online | Fits | req.checkin, screen.joinhearing |  |
| CHRG_001 | Staff record and categorize hearing notes and witness comments | Awkward | record: Hearing, req.transcript | Hearings and transcripts exist, but not the officer's working notes. |
| CHRG_002 | Choose the decision and its parts: probation, conditional restoration, motions, penalties | Awkward | req.decision, record: Decision issue, record: Instruction | A decision decides issues. Program-specific results such as probation fit only as instructions. |
| CHRG_003 | Choose the fees the decision assesses | Nowhere | — |  |
| CHRG_004 | Pay assessed fees online by card | Nowhere | — |  |
| CHRG_005 | Staff take cash or checks for assessed fees | Nowhere | — |  |
| CHRG_006 | Send hearing notes to the program's system | Awkward | component.delivery | The model hands decisions to another office, not notes to the program's system. |
| CHRG_007 | Send the decision to the program's system | Fits | req.return, record: Office handoff | Making sure the decision takes effect is an outcome already. |
| CHRG_008 | Produce the forms and orders a decision needs | Fits | req.draft, record: Procedural order |  |
| CHRG_009 | Record or upload audio of the hearing | Awkward | req.transcript | The model connects a transcript; the recording itself is implied. |
| CHRG_010 | Work with the contracted transcription service | Fits | req.transcript, component.delivery |  |
| CHRG_011 | Keep audio, video and transcripts for the retention period | Nowhere | control: Recovery | No retention schedule anywhere in the model. |
| CORR_001 | Keep letter templates; a person downloads only their own documents | Fits | req.correspond, control: Access |  |
| CORR_002 | Provide templates for the letters in use today | Fits | req.correspond, record: Message | Mapped to req.draft until the shared letters pattern in 0.34.0. |
| CORR_003 | Produce letters as PDF and send by mail, online or in person | Fits | req.correspond, req.send, record: Delivery |  |
| CORR_004 | Use the agency's print and mail vendor | Fits | component.delivery |  |
| CORR_005 | Print letters locally | Fits | req.send |  |
| CORR_006 | Store letters in SharePoint | Fits | component.files | An implementation choice for the document repository. |
| CORR_007 | Open and download stored letters | Fits | component.files |  |
| CORR_008 | Pull and send the data each letter needs | Fits | req.correspond, component.delivery |  |
| CORR_009 | Resend or reprint a letter | Fits | req.send, screen.notices (Letters and delivery) |  |
| DOC_001 | A person uploads and downloads documents for their own hearings | Fits | req.exchange, screen.filing, control: Access |  |
| DOC_002 | Time-stamp every upload | Fits | req.match, record: Receipt |  |
| DOC_003 | Tell the hearing officer when the person uploads something | Fits | req.match | A measure already says every submission reaches a named person. |
| DOC_004 | Let authorized staff view and print uploads | Fits | control: Access |  |
| DOC_005 | Store every document in SharePoint | Fits | component.files |  |
| INT_001 | Connect to other systems with web services | Fits | layer: exchange |  |
| INT_002 | Exchange data with the driver license system | Awkward | component.delivery, record: Office handoff | The appeal starts from a program action and ends by changing it. The program's own systems are not in the model. |
| INT_003 | Exchange data with the law enforcement system | Awkward | component.delivery | Same as INT_002. |
| INT_004 | Exchange data with the inspection station system | Awkward | component.delivery | Same as INT_002. |
| INT_005 | Exchange data with the vehicle registration system | Awkward | component.delivery | Same as INT_002. |
| INT_006 | Let people pay by card through a payment provider | Nowhere | — |  |
| INT_007 | Use the print solution for letters | Fits | component.delivery |  |
| INT_008 | Sign in with the state identity service | Fits | control: Access |  |
| INT_009 | Receive notice of returned checks | Nowhere | — |  |
| RPT_001 | About 40 standard reports | Fits | component.reporting, req.caseload, req.balance |  |
| RPT_002 | Create and change reports as needed | Fits | component.reporting |  |
| RPT_003 | Email scheduled reports to staff | Awkward | component.reporting | A product feature more than a requirement. |
| RPT_004 | Dashboards of performance, hearing and scheduling measures | Fits | screen.workload, measures |  |
| WKF_001 | Track the progress of each case | Fits | record: Task, screen.docket |  |
| WKF_002 | Route documents for review and approval | Fits | req.review |  |
| WKF_003 | Sign documents electronically and keep the signatures | Fits | screen.signature, control: Signed record integrity |  |
| WKF_004 | Track documents through approval | Fits | req.review |  |
| UI_001 | Work on laptops, tablets and phones | Awkward | layer: experience | Channels are on the backlog. |
| UI_002 | Support current browsers | Awkward | layer: experience | A technical standard, not a requirement. |
| UI_003 | Responsive design for phones | Awkward | layer: experience |  |
| IAM_001 | Use an outside identity service for staff | Fits | control: Access |  |
| IAM_002 | Use an outside identity service for the public | Fits | control: Access |  |
| IAM_003 | Give access by role | Fits | control: Access, personas |  |
| IAM_004 | Let administrators manage access | Fits | control: Access |  |

Three security items (recovery times, incident response and the state security manual) and the project management section were left out. They describe the vendor and the contract rather than the work.

## West Virginia appellate courts

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| CT-1 | Track events and time standards | Fits | req.priority, record: Deadline |  |
| CT-2 | Track the court, docket number, judge, attorneys and law firms | Awkward | record: Representation, record: Panel assignment | Judges map to board members. Law firms and attorney bar details have no record. |
| CT-3 | Assign and reassign cases, singly or in bulk | Fits | req.task, screen.assign |  |
| CT-4 | Link related cases with a reason, without merging them | Awkward | req.group, record: Group membership | The model links cases that share a question, not companions linked for scheduling. |
| CT-5 | See everyone involved in a case on one screen | Fits | record: Party, record: Representation |  |
| CT-6 | Tag a case with several categories for reporting | Nowhere | — |  |
| CT-7 | Define case numbering rules | Awkward | req.receipt | Case numbers exist; the rules that form them are configuration. |
| CT-8 | Keep status history and reopen a closed case | Awkward | req.petition, req.return | A later review is a petition; reopening the same case is not modeled. |
| CT-9 | Track correspondence by person and case | Fits | record: Delivery |  |
| CT-10 | Format phone numbers and ZIP codes | Platform | — |  |
| CT-11 | Different timelines and time standards for each case type | Nowhere | req.priority | Deadlines exist, but not rules that vary by case type. |
| CT-12 | Copy a case or parts of it | Platform | — |  |
| CT-13 | Shared and private notes with replies | Awkward | req.cite | The model keeps private annotations on evidence, not case notes. |
| CT-14 | A personal library of notes | Platform | — |  |
| CT-15 | Add checklists to a case by its type | Awkward | screen layouts | Checklists appear in mockups, not as data tied to a case type. |
| NT-1 | Enter each person once and link them to every case | Awkward | record: Party | A party belongs to one appeal. A person index across cases is missing. |
| NT-2 | Keep dated history of addresses, phones and emails | Awkward | record: Party |  |
| NT-3 | See every case for a person, with their role in each | Awkward | record: Party |  |
| NT-4 | Fill in city and state from the ZIP code | Platform | — |  |
| CM-1 | Unlimited case types, each with its own codes, access and rules | Nowhere | — |  |
| CM-2 | Configure the system without changing code | Platform | — |  |
| CM-3 | Dashboard of each person's work queue | Fits | screen.queue |  |
| CM-4 | Supervisor view of tasks by priority and due date | Fits | screen.workload, req.caseload |  |
| CM-5 | Saved searches on the dashboard | Platform | — |  |
| CM-6 | Live search results on the dashboard | Platform | — |  |
| CM-7 | Screens, fields and alerts for each case type | Nowhere | screen layouts |  |
| CM-8 | Screens that change with earlier answers | Platform | — |  |
| CM-9 | Business rules that automate workflow, without the vendor | Platform | component.workflow |  |
| CM-10 | Rules triggered by data changes, times or arriving files | Platform | component.workflow |  |
| DC-1 | Any file type in the case file, tracked and lockable | Fits | component.files, record: Source document |  |
| DC-2 | Seal cases and documents, with graded access and dates | Nowhere | control: Access, control: Public copy review | The model separates public copies from private drafts, but not sealed material inside a case. |
| DC-3 | Search case and person data | Fits | req.search |  |
| DC-4 | Scan paper straight into the case | Fits | req.match, component.intake |  |
| DC-5 | Highlight and annotate PDFs | Fits | req.cite |  |
| DC-6 | Move or copy documents between cases | Awkward | record: Shared exhibit | The model shares exhibits within a group, not between any cases. |
| DC-7 | Unlimited document templates | Fits | req.draft |  |
| DC-8 | Generate documents on demand, on an event or in a batch | Fits | req.draft, req.send |  |
| DC-9 | Fill templates with chosen options and free text | Fits | req.draft |  |
| DC-10 | Edit documents inside the system | Platform | — |  |
| DC-11 | Apply a judge's signature automatically or by hand | Fits | screen.signature, control: Signed record integrity |  |
| DC-12 | Sign on a tablet | Platform | — |  |
| DC-13 | Print or email documents in batches | Fits | req.send |  |
| DC-14 | Reports required by federal and state law | Fits | component.reporting |  |
| DC-15 | Ad hoc reports | Fits | component.reporting |  |
| DC-16 | Analysis tools and audit reports of who viewed records | Fits | component.reporting, control: Activity log |  |
| C-1 | Personal and team calendars on the dashboard | Fits | screen.calendar |  |
| C-2 | Daily, weekly and monthly calendar views | Fits | screen.calendar |  |
| C-3 | Send calendar events to email | Awkward | component.delivery | Same as North Carolina's Outlook items. |
| C-4 | Recurring dockets by case type, with set numbers of events | Awkward | req.schedule | Sessions exist; recurring calendars of them do not. |
| C-5 | Pick dates when scheduling, and start workflow from an event's result | Fits | req.schedule |  |
| C-6 | Record courtroom minutes quickly | Awkward | record: Hearing, record: Attendance | Attendance is recorded; minutes of what happened are not. |

Five vendor reliability items and twelve cost of ownership items were left out for the same reason.

## Board of Veterans' Appeals, AI2S

VA's Appeals Innovation and Integration Services RFI (VA-27-00017929, November 2026) asks about a replacement for the Board's Caseflow and VACOLS systems. Section 5.2 of its draft performance work statement lists 327 requirements: a set of general ones, then five capabilities. They are Workflows, Document Review, Hearings, Decision and Correspondence Documents (DCD) and Business Intelligence and Reporting (BIR). We counted each requirement once, under the subsection it sits in.

| Subsection | Items | Fits | Awkward | Nowhere | Platform | Fits land mostly on | Gap themes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **General** | 60 | 12 | 3 | 3 | 42 | control: Access; control: Activity log | AI assistance, program systems |
| &nbsp;&nbsp;Overview | 9 | 1 | 0 | 0 | 8 | control: Recovery | — |
| &nbsp;&nbsp;Licensing | 8 | 0 | 0 | 0 | 8 | — | — |
| &nbsp;&nbsp;Authentication and access | 5 | 4 | 0 | 0 | 1 | control: Access | — |
| &nbsp;&nbsp;Reporting, logging and data governance | 4 | 2 | 2 | 0 | 0 | control: Activity log; data model | AI assistance |
| &nbsp;&nbsp;Domain, integration and APIs | 4 | 1 | 1 | 0 | 2 | layer: exchange | program systems |
| &nbsp;&nbsp;Security authorization and support | 9 | 4 | 0 | 0 | 5 | control: Access; control: Least data in events and reports | — |
| &nbsp;&nbsp;Performance and scalability | 13 | 0 | 0 | 0 | 13 | — | — |
| &nbsp;&nbsp;Network connectivity | 5 | 0 | 0 | 0 | 5 | — | — |
| &nbsp;&nbsp;AI-enabled capability | 3 | 0 | 0 | 3 | 0 | — | AI assistance |
| **Workflows** | 85 | 43 | 20 | 2 | 20 | req.search; component.intake, req.match | case types, people across cases, program systems, inquiries, docket order, AI assistance, notes, retention |
| &nbsp;&nbsp;Overview | 4 | 3 | 0 | 0 | 1 | component.workflow; req.caseload, record: Issue history | — |
| &nbsp;&nbsp;Intake | 16 | 10 | 4 | 1 | 1 | component.intake, req.match; req.screen | case types, people across cases, program systems, inquiries |
| &nbsp;&nbsp;Queue management | 9 | 7 | 0 | 0 | 2 | screen.queue; req.task | — |
| &nbsp;&nbsp;Routing | 7 | 2 | 5 | 0 | 0 | req.task, screen.assign; record: Task | docket order, AI assistance |
| &nbsp;&nbsp;Processing | 21 | 11 | 8 | 1 | 1 | screen.queue; record: Issue history | case types, people across cases, notes, retention |
| &nbsp;&nbsp;Search | 9 | 6 | 1 | 0 | 2 | req.search; component.reporting | case types |
| &nbsp;&nbsp;Configuration | 8 | 1 | 0 | 0 | 7 | req.task | — |
| &nbsp;&nbsp;Documents and evidence | 11 | 3 | 2 | 0 | 6 | record: Source document; req.search | program systems, notes |
| **Document Review** | 78 | 21 | 19 | 9 | 29 | req.cite; control: Access | program systems, AI assistance, translation, notes, retention |
| &nbsp;&nbsp;Overview | 8 | 4 | 4 | 0 | 0 | req.cite; control: Access | program systems, AI assistance |
| &nbsp;&nbsp;Repository integration and storage | 11 | 4 | 3 | 0 | 4 | control: Access; req.match | program systems, translation |
| &nbsp;&nbsp;Viewing and navigation | 10 | 1 | 0 | 1 | 8 | req.index | translation |
| &nbsp;&nbsp;Searchability | 20 | 4 | 3 | 0 | 13 | req.search; record: Document version | program systems |
| &nbsp;&nbsp;Analysis and annotation | 21 | 8 | 8 | 1 | 4 | req.cite; record: Issue history | notes, AI assistance, retention |
| &nbsp;&nbsp;AI-assisted categorization | 8 | 0 | 1 | 7 | 0 | — | AI assistance |
| **Hearings** | 14 | 2 | 12 | 0 | 0 | req.schedule, record: Participation event; req.schedule, req.send | scheduling, notes, docket order, people across cases |
| **DCD** | 54 | 30 | 9 | 1 | 14 | req.draft; req.send | case types, program systems, people across cases, inquiries, retention |
| &nbsp;&nbsp;Overview | 13 | 6 | 5 | 0 | 2 | req.draft; record: Panel assignment | case types, program systems, people across cases |
| &nbsp;&nbsp;Templates and snippets | 9 | 4 | 0 | 0 | 5 | req.draft | — |
| &nbsp;&nbsp;Letters | 10 | 5 | 1 | 0 | 4 | req.send; personas | inquiries |
| &nbsp;&nbsp;Document tracking | 8 | 7 | 0 | 1 | 0 | record: Document version; record: Delivery | retention |
| &nbsp;&nbsp;Review, signature and dispatch | 8 | 6 | 2 | 0 | 0 | req.review; screen.signature, control: Signed record integrity | program systems |
| &nbsp;&nbsp;VA system integration | 2 | 0 | 1 | 0 | 1 | — | program systems |
| &nbsp;&nbsp;Reporting and administration | 4 | 2 | 0 | 0 | 2 | control: Access; req.caseload | — |
| **BIR** | 36 | 16 | 2 | 0 | 18 | component.reporting, measures; screen.workload | people across cases, scheduled reports |
| &nbsp;&nbsp;Overview | 12 | 11 | 0 | 0 | 1 | component.reporting, measures | — |
| &nbsp;&nbsp;Data governance | 7 | 2 | 1 | 0 | 4 | data model; control: Least data in events and reports | people across cases |
| &nbsp;&nbsp;Data connectivity | 4 | 0 | 0 | 0 | 4 | — | — |
| &nbsp;&nbsp;Dashboards | 8 | 2 | 0 | 0 | 6 | screen.workload | — |
| &nbsp;&nbsp;Distribution and alerts | 3 | 1 | 1 | 0 | 1 | component.reporting | scheduled reports |
| &nbsp;&nbsp;Reporting migration | 2 | 0 | 0 | 0 | 2 | — | — |

**What fit well.** Intake, queues, routing, tasks and motions landed on the existing workflow. Decision drafting fit closely: a disposition for each issue decides which sections the decision has, the decision cites pages of evidence, each judge signs, and the decision goes back to the regional office. Two requirements ask for things the reference model already is: the Processes are the business process models VA wants kept, and the Data model is the data dictionary it wants delivered.

**What didn't.** AI assistance and VA's own systems make up most of the awkward fits and misses. Most of the Hearings requirements are scheduling detail. The other gaps are listed under the themes above.

**What we left out.** Sections 3 and 4, and 5.3 onward, cover the project, data migration, support, training, metrics and security authorization. They describe the contract rather than the work.

## Rechecking the AI items, December 2026

Format 0.39.0 added AI agents, the shared assistance pattern, the suggestions part, high-impact marks and agents' saved time. We rechecked VA's 22 AI items against Appeals' three agents: the filing intake assistant, the evidence research assistant and the decision drafting assistant.

**The result.** 21 of the 22 now fit, and one is the product's. Before, 12 were awkward and 10 had nowhere to go. The recheck found three gaps, which we fixed:

- **Routing.** No agent suggested where a new appeal goes. The intake assistant now suggests its docket and flags an appeal that may qualify to be advanced, naming the criterion. An authorized official still grants every advance.
- **Annotations.** The research assistant now flags and summarizes the key passages in long documents, and its chronology marks whether each date is an event's date, a document's date or inferred.
- **Ratings.** The Suggestion record, in every domain, now keeps the reviewer's rating as well as the decision, so a board can track each agent's accuracy.

**One difference remains.** VA lets AI route an appeal and people override it. The model makes each route a suggestion until a person accepts it. Both keep a log of who changed what, and the model's way keeps the rule that only a person's action changes a route.

With the recheck, VA's totals become 145 fits, 53 awkward, 5 nowhere and 124 platform, out of 327.

| Section | Requirement | Before | Now | Where it lands | Note |
| --- | --- | --- | --- | --- | --- |
| 5.2.1.5 | Reports that summarize automated and recommended actions | Awkward | Fits | record: Suggestion, component.reporting | Every suggestion is a record with its agent, status and reviewer, so a report can count them. |
| 5.2.1.5 | Log every automated or recommended action with what it decided, when and why | Awkward | Fits | record: Suggestion, control.oversight | The record keeps the basis, agent version, time, reviewer and decision. |
| 5.2.1.8 | A register of every AI function: its tier, use, data, human control point, explanation, accuracy checks and guardrails, confirming none decides an appeal | Nowhere | Fits | AI agents page | Each agent lists its requirements, records, checker, limits and tools, and its suggestions carry their basis. The tier (at go-live, optional or later) is the implementor’s release plan. |
| 5.2.1.8 | Use AI to simplify, summarize, organize, categorize and recommend, never to decide, with a person reviewing all output | Nowhere | Fits | req.assist, control.oversight | Every agent carries the assistance requirement, and the research and drafting assistants never decide an issue. |
| 5.2.1.8 | A register of AI functions with each one’s control point | Nowhere | Fits | AI agents page | Same as the register above. |
| 5.2.2.4 | AI-assisted routing to a queue, team, docket or work activity, with the basis of each logged | Awkward | Fits | component.intakeagent, req.docket | Fixed: the intake assistant suggests a new appeal’s docket and flags a possible advance with the criterion it meets. VA lets AI route and people override; the model makes each route a suggestion until a person accepts it, which gives the same log. |
| 5.2.2.4 | Override any AI routing, with the override logged | Awkward | Fits | req.assist, record: Suggestion | A change or rejection is recorded with the reviewer. |
| 5.2.4.1 | Full-text search, AI analysis, categorization, tagging, annotation, highlighting, duplicates and summaries | Awkward | Fits | req.search, component.intakeagent, component.researchagent | Fixed: the research assistant now flags and summarizes key passages. |
| 5.2.4.1 | Use AI to find and rank relevant evidence, leaving sufficiency and outcomes to people | Awkward | Fits | component.researchagent | Its limits say it never decides whether evidence is enough. |
| 5.2.4.5 | Find and tag exact and near duplicates | Awkward | Fits | component.intakeagent | Its sorting skill flags copies already in the record. |
| 5.2.4.5 | Tag documents relevant to each issue | Awkward | Fits | component.intakeagent | It tags each document with the issue it seems to address. |
| 5.2.4.5 | Clustering, concept search and similar documents, with documented inputs and limits | Awkward | Fits | req.search, component.researchagent | The technique is the product’s; the agent’s knowledge and limits document it. |
| 5.2.4.5 | Facts and timelines linked to their sources, telling event dates from document dates and inferred dates | Awkward | Fits | component.researchagent, record: Finding citation | Fixed: the chronology now marks which kind each date is. |
| 5.2.4.5 | Attribute automated tags to their rule, version, job and time, and watch for failures | Awkward | Fits | record: Suggestion, measure.assist | The record names the agent version and time, and the measure samples accepted suggestions. |
| 5.2.3.5 | AI categorization of evidence by document type, issue and relevant content | Awkward | Fits | component.intakeagent, component.researchagent |  |
| 5.2.3.5 | Technology-assisted review (TAR 2.0) trained by topic and reusable | Nowhere | Platform |  | How an agent is trained is the product’s, not the work’s. |
| 5.2.3.5 | Flag procedural and evidentiary gaps without judging the merits | Nowhere | Fits | component.researchagent | Its skill flags missing evidence, and its limits rule out judging sufficiency. |
| 5.2.3.5 | AI annotations that flag relevant passages and attach a summary | Nowhere | Fits | component.researchagent | Fixed, as above. |
| 5.2.3.5 | Accept, reject, change and rate any annotation, and use the feedback to improve accuracy | Nowhere | Fits | suggestions part, record: Suggestion | Fixed: the Suggestion record in every domain now keeps a rating. |
| 5.2.3.5 | AI output limited to categorizing, tagging, relevance and gaps, never sufficiency | Nowhere | Fits | component.researchagent, control.oversight |  |
| 5.2.3.5 | Show the basis of each categorization, tag or flag | Nowhere | Fits | suggestions part, record: Suggestion | Every suggestion shows “Why:” and its basis. |
| 5.2.3.5 | Accept, reject, change and rate any AI output, tracked by category | Nowhere | Fits | suggestions part, record: Suggestion | The record’s kind gives the category, and its rating the feedback. |
