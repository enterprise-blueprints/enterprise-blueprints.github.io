# Testing the Court case management model against real procurements

Court case management became a core domain in December 2026, the library’s first state domain. It covers a state trial court’s civil, small claims, landlord-tenant, family, protection order and probate cases, from a self-represented person’s first forms to the closed file: electronic filing and the clerk’s review, service and defaults, caseflow tracks against the Model Time Standards, mediation, hearings with interpreters and remote appearances, orders and judgments, protection orders sent to the state registry, writs, fiduciary reports, public access and sealing, and records retention. Criminal, traffic and juvenile cases, juries and court financials are left for later domains.

We tested it against two procurements from different kinds of buyer:

- **D.C. Superior Court**, a single trial court of general jurisdiction, which listed 649 requirements for its new case management system in Appendix J.11 of RFP DCSC-19-RFP-0013 (October 2018). Each item names the division that asked for it. We scored the 335 items asked for by the Civil, Family, Probate, Mediation and Domestic Violence groups and by several divisions together, and left out the IT, Finance, criminal, tax and other groups.
- **The Judicial Council of California**, which wrote 1,073 business and functional requirements for a master agreement that any of the state’s 58 superior courts can buy from (RFP TCAS-2017-05-JU, Exhibit 1, 2017). We scored the 282 items in four of its fifteen areas: case initiation, disposition, e-filing clerk review and data exchanges. Its case management and courtroom areas cover the same ground as D.C.’s items.

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it. Items about the case types and functions the model leaves out score Nowhere and are listed under [What we left out](#what-we-left-out).
- **Platform**: it describes the product or the contract, not the work. No domain model should hold these.

The verdicts describe the model as it stood before the test, at commit e144197. We found the documents after writing the model, so this test checks prediction as well as coverage.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| D.C. Superior Court, Case Management System, RFP DCSC-19-RFP-0013 (October 2018), Appendix J.11, civil, family, probate and cross-division items | 335 | 118 | 86 | 41 | 90 |
| Judicial Council of California, Court Case Management Systems for the Superior Courts, RFP TCAS-2017-05-JU (2017), Exhibit 1, areas 2, 6, 13 and 14 | 282 | 76 | 71 | 110 | 25 |
| **Total** | **617** | **194** | **157** | **151** | **115** |

D.C.’s items confirm the shape of the model. Filing review, service, defaults with the military status check, tracks and time standards, calendar sessions, interpreters, minutes, protection orders, public access and the fiduciary reports all fit. The misses are about depth. D.C. wants a person index that holds organizations, aliases and old addresses, cases joined into groups, a motions judge apart from the trial judge, standing recusals, mediators assigned from a roster, internal notes kept out of the record, things an order tells a party to do followed to the end, probate bonds and a running sample of each clerk’s work. Of its 41 Nowhere items, 24 are out of scope, mostly court financials.

California’s items found the biggest gap. The model disposed of a whole case with one judgment. California’s courts dispose of each complaint, cross-complaint and petition as to each party, report dispositions at that level to the Judicial Council, and record a judgment as a set of awards, each saying who owes whom, so a writ asks for the right amount and a judgment is satisfied award by award. Its e-filing clerk review adds accepting or returning each document in a filing, stamping and returning the accepted documents, correcting a filer’s data, and sending proposed orders to the judge. Of its 110 Nowhere items, 102 are out of scope: criminal, traffic, juvenile, bail and the exchanges that serve them.

## What we changed in the Court case management model

- **Dispositions by claim and party.** A new record, Disposition, ends one claim, such as a complaint, cross-complaint or petition, as to one party. A new requirement, req.disposition, on the step Enter the judgment, says a case is disposed of when its last open claim is, keeps that date if a disposition’s kind changes later, and closes the case only when its type’s waiting period has passed with no motion, hearing, deadline, condition or unpaid award open. A closed case can now reopen by order, and the case keeps its disposition kind and date and its closed date and reason. req.entry now records the dispositions a judgment makes (California 2.1.77, 6.1.3, 6.1.5, 6.1.7, 6.1.18, 6.1.19, 6.1.21, 6.1.23, 6.1.24, 6.1.26, 6.1.31, 6.1.32, 6.1.33, 6.1.47, 6.1.58, 6.2.8, 6.3.1, 6.3.3, 6.3.4; D.C. 284, 298, 299, 300, 470).
- **Judgment awards.** A new record, Judgment award, says who owes whom money, possession or another thing, with any installment terms, and when it was satisfied or vacated. A new requirement, req.award, lists every award by party in the judgment index and lets an amended judgment point to the one it amends. A judgment is satisfied only when every award is (California 6.1.2, 6.1.9, 6.1.11, 6.1.12, 6.1.20, 6.1.29, 6.1.30, 6.1.35, 6.1.52, 6.1.53, 6.2.1, 6.2.2, 6.2.7, 6.2.34).
- **Enforcement.** req.enforce now enforces each award separately, renews a judgment before it expires, holds a debtor’s claim of exemption for a hearing, and issues no writ while enforcement is stayed, such as after a small claims judgment while an appeal may still be filed (California 6.2.18, 6.2.22, 6.2.24).
- **The clerk’s review of e-filings.** req.accept now accepts or returns each document in a filing, lets the clerk correct a field the court lists instead of returning the filing, stamps each accepted document and returns the endorsed copy with any correction, puts urgent filings first, flags unredacted identity numbers, and lets the filing manager return a filing on its own only for a published technical reason. req.efile now counts a filing received on a closed day as filed on the next court day, and lets only an authorized clerk set a different filing date, with the reason (California 13.1.10, 13.1.12, 13.1.26, 13.1.27, 13.1.28, 13.1.32, 13.1.38, 13.1.39; D.C. 202, 207, 209, 242, 243).
- **Proposed orders go to the judge.** A new requirement, req.route, on the step Review the filing, sends the document types the court lists, such as proposed orders and requests for emergency orders, to the judge once they pass review. The judge works from an editable copy, and the version signed is kept as a new version marked as changed. The filing lifecycle gains a state, With the judge (California 13.1.6, 13.1.15, 13.1.33, 13.1.56).
- **Fees from a schedule.** req.fee now computes each document’s fee for its filer from the fee schedule: a first paper or a later one, the amount demanded or the estate’s value, and any waiver, deferral or exemption. It never charges a fee the law exempts, and it records what each party paid and the costs a waiver covered. The Fee record gains the schedule item, the basis and the amount paid (California 2.1.13, 13.1.8, 13.1.45, 13.1.46, 13.1.47; D.C. 213, 394, 503).
- **People, organizations and case groups.** The person index now holds organizations, each with a contact person, aliases and a description, and a new Address record keeps every address a person has used, with why one stopped working. A party keeps its notice role, custody status and the date and reason it left the case. The case gains a caption, a division, the amount demanded and, for an estate, the decedent, the date of death and the estate’s value. A new Case group record joins cases an order consolidates or coordinates, and an entry or notice on the lead case reaches every case in the group (California 2.1.4, 2.1.12, 2.1.66, 2.1.83, 2.2.8, 6.1.13, 6.1.54; D.C. 5, 11, 15, 29, 30, 31, 33, 35, 36, 51, 59, 75, 120, 130, 435).
- **Judges.** req.assign now gives a case a motions judge apart from its trial judge, skips any judge with a standing recusal, kept in a new Recusal record, from a party or attorney in the case, and when judges rotate reassigns a departing judge’s cases by the same rule and moves their hearings (D.C. 79, 93, 104, 105, 331, 334, 465).
- **Motions and their papers.** A filing can now point to the motion it opposes or answers, and a motion records its judge, the filing that made it and its priority. req.submitted shows each motion with its opposition and reply (California 2.2.7; D.C. 62, 261, 275, 317, 328, 330).
- **Calendar.** req.calendar now cancels a whole session and resets its hearings with notice, sets the hearings of linked cases together, and lets the clerk set the first hearing when accepting a document type the court lists (California 13.1.9; D.C. 95, 96).
- **Internal notes and chambers.** A new Note record and requirement, req.notes, keep judges’ and staff’s notes about a case, hearing or session out of the register and public search, shown only to the audience the writer chose and destroyed with the case file. Register entries record the date they were made as well as the date the action took effect, and an entry chambers staff make for a judge records both people (California 2.2.3; D.C. 63, 112, 124, 315, 316, 318, 322, 418).
- **Appearances, recordings and verdicts.** A new Appearance record keeps whether each party appeared at each hearing and how, so failures to appear can be counted. req.minutes now records custody status, the hearing’s recording and the verdict or decision after trial with its findings as to each party (California 6.1.41; D.C. 100, 270, 273, 287).
- **What an order requires.** A new Condition record and requirement, req.conditions, on the step Issue the order, follow each class, program, payment or paper an order requires, with reminders, the provider’s report and the status shown to the judge at the next hearing. The child support agency now reports payments and arrears. A new measure counts conditions met on time (California 6.2.32; D.C. 266, 267, 272, 276, 293, 305).
- **Probate.** A new Bond record and requirement, req.bond, set each fiduciary’s bond from the estate’s value at appointment and review it with every inventory and accounting. req.fiduciary now sets a deadline at a minor ward’s eighteenth birthday (California 6.2.19, 6.2.20; D.C. 27, 42, 397).
- **Appointed counsel.** A new requirement, req.appoint, appoints counsel, guardians ad litem and fiduciaries from the court’s panels by a published rotation, records the appointing order on the representation and flags a suspended attorney (D.C. 19, 80, 82, 484).
- **Mediators.** req.mediation now assigns a mediator from the court’s roster by a published rule that skips conflicts, and can end each session with a short survey (D.C. 81, 103, 421).
- **Notices and service.** req.correspond now sends one notice to an attorney who represents several parties, follows each party’s notice role where the law names who must get notice, and sends notices and forms in the party’s language where the court has a translation. A proof of service names the person the papers were left with (D.C. 127, 132, 152, 530).
- **Masking by statute.** req.publicaccess now keeps a case type that a statute masks, such as an eviction case, hidden until the date or outcome the statute sets (California 2.1.59, 2.2.2; D.C. 410, 412).
- **Sanctions.** An order imposing a sanction records its amount and who must pay it (California 6.1.38).
- **Quality review.** The domain adopts the shared quality review pattern: each month the court administrator has a random sample of each clerk’s entries reviewed by someone who didn’t make them, and each error that affects a party is corrected in the case by a new entry (D.C. 436, 437, 439, 441).

## What we left out

- **Out of scope by design.** Criminal and traffic cases, bail, juvenile delinquency and dependency, mental health commitments, juries, and court financials such as receipting, accounts, trust deposits, collections and the exchanges with the DMV, the Department of Justice, the tax board, corrections and social services. These are later domains: Criminal case processing, Jury management and Court financials. California’s item asking for every case category (2.1.1) is here too.
- **The record on appeal.** Sending the record to the appellate court (California 14.10.1a and 14.10.1b) starts in the trial court but belongs to the Appeals domain, which already receives records.
- **A clerk applying a judge’s signature** (California 13.1.34). The model says only the judicial officer’s signature makes an order. Allowing a clerk to apply a judge’s signature stamp to the order types the judge authorizes is a policy choice we left for the maintainer.
- **Classification beyond the case type.** Legal issues and several dispute categories per case (D.C. 7, 495), the total of claims filed (D.C. 405), a family identifier across cases (D.C. 22), and roles updated automatically from the pleadings (D.C. 37).
- **Participants who aren’t parties and their availability.** Witnesses, bonding companies and others on a case, participants each case type requires, and people’s scheduling preferences (D.C. 17, 18, 20). Interpreters, mediators, attorneys and fiduciaries already have their own records.
- **Mediation scheduling.** Setting a mediation date at filing and keeping mediators’ calendars (D.C. 41, 85, 108).
- **Judge selection by caseload or track** (D.C. 76, 78). The model assigns by a published rule, which can already weigh case type and related cases.
- **Service tracking and e-service rules.** Postal tracking, notices to process servers and e-service recipients by case type (D.C. 155, 157, 187).
- **Bulk filings and several roles per filer** (D.C. 235; California 13.1.44).
- **Smaller items.** Lodged wills and tracking cases before a case exists (California 2.1.2, 2.1.3), adoption (California 2.1.78), eviction judgments against unnamed occupants and limits on a later judgment (California 6.1.6, 6.1.14), the motor vehicle accident flag the DMV needs (California 6.1.28), suspended sanctions (California 6.1.40), receiverships (D.C. 28), paper file locations (D.C. 420), bench warrants (D.C. 481), a report of every relationship among cases, judges, attorneys, parties and organizations (D.C. 499) and public wait times (D.C. 537).

## D.C. Superior Court, Case Management System, RFP DCSC-19-RFP-0013

The court listed its functional requirements in Appendix J.11 with a flat ID from 1 to 569, the theme, the division that asked for it and a priority. We scored the items asked for by the Civil, Family, Probate, Mediation and Domestic Violence groups and by several divisions together (“Multiple Courts”), in ID order. The division records who asked, not always which case type an item serves. The court’s case management plans in Appendix J.12 explain its divisions’ procedures.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 1 | Record why a case was opened, such as new filing or reopening | Fits | life.case, req.accept |  |
| 2 | Number each case uniquely, automatically or by hand | Fits | caseNumber, step.open-the-case |  |
| 4 | Route a new case to the right division by its case type | Fits | caseType, courtLocation, req.assign |  |
| 5 | Set case captions per division from the party names | Awkward | caseId | Case has no caption or title field; it would be derived from the parties. |
| 7 | Record the legal issues in a case and link similar issues | Nowhere | — | Case carries only a case type, with no legal-issue classification. |
| 8 | Classify each civil case by dispute category for reports and case management | Fits | caseType, req.track |  |
| 9 | Record party identifiers and contact details, including date of birth and Social Security number | Fits | personId, control.protected |  |
| 11 | Record aliases for a person so searches find them under other names | Awkward | personId, req.related | Person has one name; aliases would stretch identifiers. |
| 13 | Flag parties who represent themselves | Fits | selfRepresented |  |
| 14 | Flag parties whose fees are waived for poverty | Fits | req.fee, feeId |  |
| 15 | Record several addresses per party, such as home and work | Awkward | personId, partyId | Person has one address and Party one service address; no list of addresses by kind. |
| 16 | Suggest complete addresses from partial entries | Platform | — | Address autocompletion is a product feature. |
| 17 | Record parties’ scheduling preferences and availability | Nowhere | — | No record holds a participant’s availability for scheduling. |
| 18 | Add participants such as attorneys, mediators, interpreters, witnesses and bonding companies to a case | Awkward | partyId, representationId | Party holds litigants; witnesses, mediators and other non-party participants have no place. |
| 19 | Require bar numbers so probate can list attorneys eligible for fiduciary appointment | Awkward | representationId | Representation holds the bar number, but there is no roster of attorneys for appointment. |
| 20 | Require certain participants by case type, such as a mediator at filing | Awkward | partyId, mediationId | Party roles exist, but no rule sets which roles a case type requires. |
| 21 | Give each person one identifier for a view of all their court involvement | Fits | req.related, personId |  |
| 22 | Tag family members with a family ID to process family cases together | Awkward | req.related, relatedCaseId | Cases link in pairs through relatedCaseId; no family grouping across all of a family’s cases. |
| 27 | Record the value of estate property in probate cases | Nowhere | — | No estate, asset or value field; the inventory is only a fiduciary report. |
| 28 | Mark that a receiver was appointed for a property address | Nowhere | — | No property or address record links cases about the same building. |
| 29 | Warn when an organization already exists to avoid duplicates | Awkward | req.related, personId | The person index matches people; holding organizations stretches Person. |
| 30 | Give each organization one unique identifier | Awkward | personId | Person has no kind to mark an organization. |
| 31 | Record demographics and physical characteristics of participants | Awkward | personId, req.protection | Person has no demographic or descriptive fields, though the registry needs a respondent’s description. |
| 32 | Store mug shots with participant information | Nowhere | — | Out of scope: criminal (booking photos). |
| 33 | Require case-type data at filing, such as a decedent’s date of death and inventory value | Awkward | caseId, reportId | Case has no case-type-specific fields and no decedent or estate details. |
| 34 | Keep a case index with parties, roles, case number and type | Fits | component.register, screen.search, caseId, partyId |  |
| 35 | Remove parties or participants from a case | Awkward | partyId | Party has no end date or reason, and control.integrity favours ending over deleting. |
| 36 | Keep the history of parties removed from a case | Awkward | control.integrity, partyId | Integrity covers register entries; Party has no removal date or reason. |
| 37 | Update party roles automatically from pleadings such as counterclaims | Awkward | partyId | Party has a single role with no change driven by filings. |
| 39 | Notify parties by e-mail or text when a case is opened | Fits | req.correspond, messageId |  |
| 40 | Schedule first hearings automatically at filing by case type | Fits | req.summons, req.calendar, req.track |  |
| 41 | Set a mediation date automatically when the case is filed | Awkward | step.refer-to-mediation, mediationId | Referral is a caseflow decision after filing, not set by rule at initiation. |
| 42 | Keep the history of every fiduciary bond on a probate case | Nowhere | — | No bond record; fiduciary bonds are in scope but unmodelled. |
| 43 | List cases eligible for bulk updates | Platform | — | Bulk update tooling is a product feature. |
| 44 | Update case information in bulk | Platform | — | Bulk update tooling is a product feature. |
| 45 | Offer only active docket codes valid for the case type | Fits | eventId, documentType, req.accept |  |
| 46 | Show visual markers on docket codes to guide clerks | Platform | — | User interface convention. |
| 47 | Keep case details entered at filing current for the life of the case | Fits | caseId, component.register |  |
| 50 | Update case status automatically from docket entries | Fits | life.case, eventId |  |
| 51 | Docket one entry across all cases in a consolidated group | Awkward | relatedCaseId | Case links one related case; there is no consolidated group or lead case. |
| 52 | Apply one change across many dockets or cases at once | Platform | — | Bulk editing is a product feature. |
| 53 | Split cost docket entries between holding accounts and court accounts | Nowhere | — | Out of scope: court financials (accounting). |
| 54 | Create several docket entries for one or more cases from one event | Fits | req.minutes, eventId |  |
| 56 | Upload electronic documents without scanning them as images | Platform | — | Document format handling in the product. |
| 57 | Attach electronic documents to docket entries | Fits | eventId, documentId |  |
| 59 | Attach one image to several cases | Awkward | documentId, filingId | A document belongs to one filing in one case. |
| 60 | Stamp dates, watermarks and signatures onto docketed images | Platform | — | Document imaging feature. |
| 61 | Seal and unseal docket entries or their documents | Fits | req.seal, restrictionId |  |
| 62 | Link related docket entries to each other | Awkward | eventId | Register entries link only to a corrected entry, filing, hearing or order. |
| 63 | Keep staff notes apart from the official record | Awkward | messageId | Message holds notices to parties, not internal working notes. |
| 64 | Search the docket by entry type, such as orders or motions | Fits | eventId, component.register |  |
| 65 | Amend or back-date docket entries while keeping the original | Fits | control.integrity, correctsId |  |
| 66 | Require a visible reason for any change to a docket entry | Fits | control.integrity, eventId | The model forbids edits; a correction is a new entry pointing to the one it corrects. |
| 67 | Choose what docket details show to the public versus staff | Fits | req.publicaccess, control.access |  |
| 68 | Block deletion of docket entries by rule | Fits | control.integrity |  |
| 69 | Notify participants of new or changed docket entries by paper or email | Fits | req.respond, req.correspond, messageId |  |
| 70 | Export the docket to CSV, Excel or PDF | Platform | — | Export formats are a product feature. |
| 72 | Copy a case to avoid re-entering data | Platform | — | Data entry convenience. |
| 73 | Set courtroom days, times, holidays and equipment for automatic scheduling | Fits | sessionId, req.calendar |  |
| 74 | Cap events per judge, courtroom or event type | Fits | req.calendar, sessionId |  |
| 75 | Route case categories to divisions, such as landlord-tenant within Civil | Awkward | courtLocation, caseType | The model has a court location but no division or branch structure. |
| 76 | Suggest judge assignments from case type, caseload and party history | Awkward | req.assign | Assignment follows a published rule; there are no suggestions weighing caseload. |
| 77 | Assign judges automatically by case type, hearing type and caseload | Fits | req.assign, assignmentId |  |
| 78 | Assign judges to case management tracks for scheduling | Awkward | req.track, req.assign, sessionId | Sessions hold case types and assignments a rule, but no judge-to-track mapping. |
| 79 | Assign a motions judge automatically by rule | Awkward | req.assign, motionId | Assignment is per case; Motion has no judicial officer of its own. |
| 80 | Appoint counsel automatically from a panel by rule | Awkward | representationId, req.default | Representation holds an attorney but has no appointment, panel or rotation. |
| 81 | Assign mediators automatically by rule | Awkward | mediationId | Mediation records no mediator, so there is nothing to assign. |
| 82 | Track appointed counsel’s case assignments and caseloads | Awkward | representationId | Representation has dates but no appointed flag to count appointments. |
| 83 | Flag scheduling conflicts, such as a courtroom already in use | Fits | req.calendar, sessionId |  |
| 84 | Alert when a family case goes to a judge other than the family’s judge | Fits | req.related, req.assign, assignmentId |  |
| 85 | Suggest alternatives for scheduling conflicts, including mediator availability | Awkward | req.calendar, mediationId | Sessions check capacity only; no alternatives offered and mediators have no availability. |
| 86 | Override automatic judge assignments | Fits | req.assign, assignmentId |  |
| 87 | List cases with pending actions by user-chosen criteria | Fits | req.caseload, req.inactive |  |
| 88 | Show elapsed time between case events | Fits | req.caseload, req.submitted, component.statistics |  |
| 89 | Track compliance with time standards and rule deadlines | Fits | req.track, req.schedule, req.caseload, deadlineId |  |
| 90 | Change a hearing’s date, courtroom or judge without deleting it | Fits | hearingId, req.calendar |  |
| 91 | Transfer caseloads between judges singly or in bulk | Fits | req.assign, assignmentId |  |
| 92 | Record why a case is reassigned | Fits | req.assign, endReason |  |
| 93 | Move a case’s hearings automatically when it goes to a new judge | Awkward | req.assign, req.calendar | A change of judge doesn’t move the case’s hearings into the new judge’s sessions. |
| 94 | Schedule several hearings for one case at once, including consecutive days | Fits | req.calendar, hearingId |  |
| 95 | Schedule a group of related cases in one action | Awkward | req.calendar, relatedCaseId | Hearings are set one case at a time; related cases aren’t set together. |
| 96 | Reschedule all of a group’s hearings at once, such as when a judge is sick | Awkward | req.calendar, req.continuance | No step cancels a session and resets its hearings with notice. |
| 97 | Record scheduled, changed and completed hearings on the docket automatically | Fits | req.calendar, eventId, hearingId |  |
| 98 | Print schedules for parties, judges, attorneys, interpreters and mediators | Fits | screen.bench, screen.mycases, screen.interpreters, screen.mediation |  |
| 99 | Send notice of scheduled or changed hearings to all participants | Fits | req.correspond, req.calendar, messageId |  |
| 100 | Tell mediators a party is incarcerated so video or phone can be arranged | Awkward | req.remote, partyId | Party has no custody status to trigger a remote appearance. |
| 103 | Record attorney and mediator conflicts of interest for assignments | Nowhere | — | No record of mediators or their conflicts exists. |
| 104 | Record a judge’s recusal from a case or attorney with the reason | Awkward | req.assign, assignmentId | endReason holds a case recusal; no standing recusal from an attorney or party. |
| 105 | Skip recused judges automatically by party or attorney | Awkward | req.assign | The assignment rule has no recusal list to consult. |
| 106 | Show calendars for parties, judges, attorneys, interpreters and mediators | Fits | screen.bench, screen.mycases, screen.interpreters, screen.mediation |  |
| 107 | Keep judges’ calendars alongside their notes | Fits | screen.bench, component.bench |  |
| 108 | Keep mediators’ calendars with their availability | Awkward | mediationId, screen.mediation | Mediation has a session time but no mediator or availability. |
| 109 | Personalise calendar views by person, location or event | Platform | — | User interface convention. |
| 110 | Show mediators protection order conditions before a session | Fits | req.mediation, screen.mediation |  |
| 111 | Reassign a whole calendar to a new judge or courtroom | Fits | sessionId |  |
| 112 | Keep personal notes on the calendar | Nowhere | — | The model has no internal note record apart from the register. |
| 113 | Reschedule a hearing directly from the calendar | Platform | — | User interface convention. |
| 118 | Generate documents and forms by rules on case data and events | Fits | req.correspond, req.order, component.documents |  |
| 119 | Maintain document, notice and form templates with standard text | Fits | req.correspond, req.order, messageId |  |
| 120 | Generate notices for a group of related cases in one action | Awkward | req.correspond, relatedCaseId | There is no case group to treat as one case. |
| 123 | Let users edit templates for their role or division | Platform | — | Template administration in the product. |
| 124 | Write judge, case and event notes outside the official record | Nowhere | — | The model has no internal note record apart from the register. |
| 125 | Print labels on demand and in batch | Platform | — | Printing feature. |
| 126 | Keep a distribution list of parties, participants and other recipients | Fits | req.correspond, partyId, serviceAddress |  |
| 127 | Rank document recipients as required or optional | Awkward | req.correspond, partyId | Notices go to every party who appeared; no required-versus-eligible recipient tiers. |
| 128 | Pick several recipients for a document on one screen | Platform | — | User interface convention. |
| 129 | Send documents automatically to required recipients by rule | Fits | req.correspond, req.respond |  |
| 130 | Choose among several addresses for a party when sending notices | Awkward | serviceAddress | Party holds one service address. |
| 131 | Send notices and documents to participants and agencies by e-mail or text | Fits | req.correspond, messageId, component.exchange |  |
| 132 | Send one notice to an attorney representing several parties | Awkward | req.correspond, representationId | Notices go per party; there is no grouping by attorney. |
| 142 | View documents full-screen or as thumbnails | Platform | — | Viewer feature. |
| 143 | Search images by date, filer, attorney and docket description | Fits | documentId, filingId |  |
| 144 | Search the full text of documents | Platform | — | Search feature. |
| 145 | Copy and paste content from documents | Platform | — | User interface convention. |
| 146 | Open several forms at once | Platform | — | User interface convention. |
| 147 | Apply electronic signatures, stamps and seals to documents | Fits | req.order, component.documents |  |
| 148 | Stamp the case number on scanned images at filing | Platform | — | Document imaging feature. |
| 149 | Insert, reorder or delete pages in scanned documents | Platform | — | Document imaging feature. |
| 150 | Set rules for automatic electronic service | Fits | req.respond, component.efm |  |
| 151 | Record the type of service, such as e-service or certified mail | Fits | serviceId, req.proof |  |
| 152 | Record service details including the person served and their physical description | Awkward | serviceId | Service names the party, not the person actually served or their description. |
| 153 | Enter international country codes for service abroad | Fits | serviceId, serviceAddress |  |
| 154 | View the served document’s image to check service | Fits | req.proof, serviceId, documentId |  |
| 155 | Notify parties when the Postal Service posts a service status | Awkward | serviceId, component.exchange | The exchange takes sheriff’s returns, not postal tracking. |
| 156 | Track which documents were served on whom | Fits | req.respond, req.proof, serviceId |  |
| 157 | Notify the process server when a notice of service is filed | Awkward | req.correspond | Notices go to parties, not to process servers. |
| 185 | Let participants opt in to electronic service | Fits | req.respond, eServiceConsent |  |
| 187 | Set rules for who receives e-service by case type | Awkward | req.respond, eServiceConsent | E-service goes to consenting parties only; no per-case-type recipient rules. |
| 189 | Show which participants get electronic service and which get mail | Fits | req.respond, eServiceConsent |  |
| 195 | Upload many file types, including TIFF and Word | Platform | — | File format support. |
| 201 | Seal filings so only permitted people see them | Fits | req.seal, restrictionId, control.access |  |
| 202 | Redact card and Social Security numbers from filings by rule | Awkward | control.protected, component.filingagent | Protected fields are hidden from the public, but nothing redacts or checks filed documents. |
| 205 | Keep proposed orders editable until signed, then lock them | Fits | req.order, control.integrity |  |
| 206 | Lock documents automatically once a judge signs them | Fits | req.order, control.integrity |  |
| 207 | Override write protection to apply redactions | Awkward | control.integrity, control.protected, documentId | Filed documents are unchangeable; redaction has no step or version rule. |
| 209 | Flag time-sensitive filings for immediate clerk action | Awkward | req.accept, screen.filingqueue | The filing queue has no urgency or priority. |
| 210 | Mark mandatory fields by case type before e-filing submission | Platform | — | Form validation settings in the e-filing product. |
| 211 | Block e-filing submission until required information is complete | Platform | — | Form validation in the e-filing product. |
| 213 | Calculate the probate filing fee from the estate’s value | Awkward | req.fee, feeId | req.fee sets the fee, but no estate value exists to base it on. |
| 214 | Calculate itemized court costs for miscellaneous requests | Fits | req.fee, feeId |  |
| 219 | Capture electronic signatures on e-filings | Fits | req.efile, component.filingagent |  |
| 221 | Edit a filing’s contents before final submission | Platform | — | Draft editing in the e-filing product. |
| 229 | Keep filed documents so e-filers can find their past filings | Fits | component.repository, screen.casepage, req.retain |  |
| 234 | Review every submitted filing before it enters the record | Fits | req.accept |  |
| 235 | Review and accept high-volume bulk filings together | Awkward | req.accept | Each filing is reviewed singly; no batch acceptance. |
| 236 | Queue filings by division and route them to staff | Fits | req.accept, screen.filingqueue |  |
| 237 | Split e-filing queues by docket code | Fits | screen.filingqueue, documentType |  |
| 238 | Search the e-filing queue by filer, case type and division | Fits | screen.filingqueue |  |
| 239 | Keep a table of standard rejection reasons | Fits | req.accept, returnReason |  |
| 240 | Search text within rejection reasons | Platform | — | Search feature. |
| 241 | Enter free-text rejection reasons | Fits | req.accept, returnReason |  |
| 242 | Give one or more reasons when rejecting a filing | Awkward | returnReason | A return names one rule; Filing holds a single reason. |
| 243 | Reject filings automatically on technical or substantive rules | Awkward | req.assist, control.oversight | The model keeps a person deciding every return; automatic rejection runs against it. |
| 244 | Notify filers when a filing is accepted or rejected | Fits | req.accept, integration.efsp |  |
| 246 | Docket the e-filing date automatically on acceptance | Fits | integration.accepted |  |
| 247 | Link the image to the docket automatically on acceptance | Fits | integration.accepted, integration.archive |  |
| 248 | Offer only docket codes valid for the case type in manual entry | Fits | eventId, documentType |  |
| 249 | Work in several screens at once | Platform | — | User interface convention. |
| 250 | View e-filed images throughout acceptance and docketing | Platform | — | User interface convention. |
| 251 | Extract or copy portions of documents | Platform | — | Document tool. |
| 252 | Search within e-filed documents | Platform | — | Search feature. |
| 253 | Reorder pages within e-filed documents | Platform | — | Document tool. |
| 254 | Offer chat, field tips and user guides in e-filing | Platform | — | Help features of the e-filing product. |
| 256 | Give filers drop-downs, formatting and defaults | Platform | — | User interface convention. |
| 257 | Vendor training for filers | Platform | — | Vendor service. |
| 258 | Help desk support for e-filing | Platform | — | Vendor service. |
| 260 | Give every motion a unique identifier | Fits | motionId |  |
| 261 | Link oppositions, replies and orders to their motion | Awkward | motionId, orderId | Order points to its motion, but oppositions and replies (filings) don’t. |
| 262 | Alert when a motion’s ripe date approaches | Fits | deadlineId, component.workflow, req.schedule |  |
| 263 | Track every date of a hearing or event, such as scheduled and actual | Fits | hearingId, eventId |  |
| 265 | Amend charges and hearing results | Fits | hearingId, control.integrity | Charges are criminal; hearing results fit. |
| 266 | List cases with prerequisites outstanding before a hearing | Awkward | deadlineId, req.schedule | Deadlines could hold them, but there is no notion of pre-hearing prerequisites. |
| 267 | Notify participants of outstanding prerequisites before a hearing | Awkward | req.correspond, deadlineId | Notices go out on events, not for unmet prerequisites. |
| 268 | Appoint a guardian ad litem to a case | Fits | partyId |  |
| 269 | Record check-in time, appearance and hearing start and end times | Fits | req.remote, req.minutes, hearingId |  |
| 270 | Track participants’ failures to appear | Awkward | req.minutes | Appearances are written into minutes; no structured appearance per party to build a history. |
| 271 | Flag a jury demand so jurors can be scheduled | Nowhere | — | Out of scope: juries. |
| 272 | Monitor compliance with court orders in probate cases | Awkward | req.fiduciary, reportId | Fiduciary reports cover required reports only, not other ordered obligations. |
| 273 | Tag digital hearing recordings and link them to the case | Awkward | req.minutes, hearingId | Minutes are the record; no hearing recording or time-stamped tags. |
| 274 | Fill certified mail cards from case data | Fits | req.correspond, messageId |  |
| 275 | Show linked oppositions, replies and orders on the motion docket | Awkward | motionId, eventId | Filings and register entries have no link to the motion they answer. |
| 276 | Track compliance with child support terms for the judge | Awkward | integration.childsupport | The exchange sends orders to the agency but brings back no payment or arrears status. |
| 277 | Enter dispositions automatically from milestones and hearing results | Fits | req.entry, life.case |  |
| 278 | Refer crime victims to the Crime Victim Compensation Program | Nowhere | — | Out of scope: criminal (victim compensation). |
| 279 | Track time to disposition and warn as the standard nears | Fits | req.track, req.caseload, measure.disposition |  |
| 280 | Prompt staff about cases ready to be disposed | Fits | req.entry, screen.entry |  |
| 281 | Dispose of cases in batch | Platform | — | Bulk processing feature. |
| 283 | Enter disposition and sentence for each charge | Nowhere | — | Out of scope: criminal and juvenile delinquency. |
| 284 | Mark dispositions as partial or final | Awkward | judgmentId, life.case | A case disposes on its judgment; no partial disposition by party or claim. |
| 285 | Show the last final disposition | Fits | life.case, judgmentId |  |
| 286 | Record and show sentencing information | Nowhere | — | Out of scope: criminal. |
| 287 | Record participants’ incarceration status and history for scheduling | Nowhere | — | No custody or incarceration status on Person or Party, needed to produce or link in jailed parents. |
| 291 | Track participation and phases in treatment programs | Nowhere | — | Out of scope: juvenile (family treatment and drug courts). |
| 293 | Track court-ordered conditions such as required courses or probation | Nowhere | — | No record of ordered conditions and their completion; probation terms are juvenile, parenting courses are in scope. |
| 296 | Identify inactive cases for disposition | Fits | req.inactive |  |
| 297 | Prompt next actions on inactive cases, such as notice of dismissal | Fits | req.inactive |  |
| 298 | Close cases by rules from hearing results, such as after 30 days | Awkward | life.case, caseId | Case lifecycle has Closed, but no date or rule from an order sets when. |
| 299 | Notify staff of cases ready to close | Awkward | life.case | The Closed state exists but no step finds cases ready for it. |
| 300 | Warn of open motions, warrants or hearings when closing a case | Awkward | life.case | No check of pending items guards the move to Closed. |
| 301 | Record the date, time and reason for dispositions and closures | Fits | req.entry, judgmentId, life.case |  |
| 302 | Reopen a closed case on selected charges | Nowhere | — | Out of scope: criminal (charges). |
| 305 | Track referrals to services through to their outcome | Awkward | mediationId | Mediation records a referral’s result; other referrals, such as to services, are unrecorded. |
| 308 | Close a case by hand with docket entry and notices | Fits | life.case, req.correspond |  |
| 309 | Personalize judges’ dashboards | Platform | — | User interface configuration. |
| 310 | Show a party’s open matters, hearings and recent filings on one screen | Fits | component.bench, screen.bench, req.related |  |
| 311 | Show all case activity since the last hearing | Fits | component.bench, eventId |  |
| 313 | Show a diagram of a party’s roles across cases over time | Fits | req.related, personId |  |
| 314 | View all of a case’s documents together | Fits | component.repository, integration.documents |  |
| 315 | Designate chambers staff as delegates for judges | Awkward | component.bench, control.access | There is no chambers staff role or delegation. |
| 316 | Let delegates make entries on a judge’s behalf | Awkward | control.integrity, req.order | Entries record who made them but not on whose behalf. |
| 317 | Categorise matters sent to chambers by priority, such as emergencies | Awkward | req.submitted, screen.bench | Matters awaiting decision have no priority. |
| 318 | Report entries delegates made for a judge | Awkward | control.integrity | No acting-for field on entries to report on. |
| 319 | Chat privately or publicly with the judge on the bench | Platform | — | Messaging tool. |
| 320 | View courtroom clerks’ screens in real time | Platform | — | Screen sharing tool. |
| 321 | Send internal messages outside the official record | Platform | — | Messaging tool. |
| 322 | Choose who may see a shared note | Nowhere | — | The model has no internal note record to share. |
| 323 | Review and edit documents before they enter the case record | Fits | req.order, req.agreement |  |
| 324 | Approve court orders electronically | Fits | req.order |  |
| 325 | Count outstanding motions on a case | Fits | motionId, req.submitted |  |
| 326 | Alert judges to outstanding items and matters to rule on | Fits | req.submitted, screen.bench |  |
| 327 | Alert judges to outstanding items on their cases and parties | Fits | req.submitted, screen.bench |  |
| 328 | Show when an opposition has been filed to a pending motion | Awkward | motionId | Motion has no link to responses filed against it. |
| 329 | File an opposition not linked to a motion | Fits | filingId, documentType |  |
| 330 | Link a filing to its motion and record the ruling | Awkward | motionId, orderId | Motion has no filing link, though its ruling fits. |
| 331 | Track motions by case type, motions judge and case judge | Awkward | motionId, assignmentId | Motion has no judicial officer, so a motions judge apart from the case judge can’t be tracked. |
| 332 | View the documents of motions | Fits | component.repository, screen.bench |  |
| 333 | Keep the history of every judge assignment | Fits | req.assign, assignmentId |  |
| 334 | Transfer cases when judges rotate, by court rule | Awkward | req.assign, req.caseload | Assignment covers new cases and single changes, not a rotation moving a calendar of cases. |
| 343 | Accept in-person payments by card, cash, check and others | Nowhere | — | Out of scope: court financials (receipting). |
| 344 | Accept online payments by card, bank transfer and PayPal | Fits | req.fee, component.processor, integration.fees | Fits for filing fees; fines and other payments are out of scope. |
| 349 | Split one payment across several cases | Nowhere | — | Out of scope: court financials (receipting). |
| 353 | Track payments and balances owed by case | Nowhere | — | Out of scope: court financials (fines and fees accounting). |
| 356 | Record participants’ income and employment for payment plans | Nowhere | — | Out of scope: court financials (payment plans). |
| 362 | Receipt payments on behalf of the filing party by default | Nowhere | — | Out of scope: court financials (receipting). |
| 363 | Receipt payments automatically from the docket screen | Nowhere | — | Out of scope: court financials (receipting). |
| 367 | Apply one payment across several cases | Nowhere | — | Out of scope: court financials (receipting). |
| 369 | Warn when receipting in the wrong division | Nowhere | — | Out of scope: court financials (receipting). |
| 370 | Recalculate balance due after a payment | Nowhere | — | Out of scope: court financials (receipting). |
| 374 | Print and reprint receipts, including non-case receipts | Nowhere | — | Out of scope: court financials (receipting). |
| 394 | Keep tables of standard fines, fees and costs by division and case type | Awkward | req.fee, feeId | Fee holds an amount but no fee schedule by case type; fines are out of scope. |
| 396 | Track bonds deposited with the court across cases | Nowhere | — | Out of scope: court financials (bonds). |
| 397 | Total all fiduciary bonds on a probate case | Nowhere | — | No bond record; fiduciary bonds are in scope but unmodelled. |
| 402 | Issue and track refunds | Nowhere | — | Out of scope: court financials (refunds). |
| 403 | Check a refund’s validity before issuing it | Nowhere | — | Out of scope: court financials (refunds). |
| 405 | Total the amount of claims filed | Nowhere | — | No amount claimed on the case or claims against an estate. |
| 407 | List open items for accounts with a balance | Nowhere | — | Out of scope: court financials (accounts receivable). |
| 410 | Alert staff to records due for sealing or expungement under statute | Awkward | req.seal, restrictionId | Sealing happens only by order on motion; no sealing by operation of law. |
| 411 | Show case status, such as active, inactive or expunged | Fits | life.case, status |  |
| 412 | Seal and expunge case records as statutes require | Awkward | req.seal, restrictionId | Sealing is order-only; statutory sealing and expungement aren’t modelled. |
| 414 | Notify parties and agencies when a record is sealed or expunged | Fits | req.seal, req.correspond |  |
| 415 | Unseal a record on an order to unseal | Fits | req.seal, restrictionId |  |
| 416 | Set rules for archiving cases and documents | Fits | req.retain, control.retention |  |
| 417 | Include archived and sealed records in reporting data | Platform | — | Generic reporting data scope. |
| 418 | Archive notes with the case | Nowhere | — | The model has no internal note record to keep. |
| 420 | Track the location and status of physical case files | Nowhere | — | No record of a paper file’s location or checkout. |
| 421 | Keep mediation client satisfaction surveys | Awkward | measure.fairness, mediationId | The fairness survey is court-wide and yearly, not per mediation or mediator. |
| 422 | Keep the history of all activity on a case | Fits | component.register, control.integrity |  |
| 430 | Rules engine for cross-field edits | Platform | — | Data validation feature. |
| 431 | Allow required fields to be overridden by rule | Platform | — | Data validation feature. |
| 432 | Set required fields for system functions | Platform | — | Data validation feature. |
| 433 | Flag incomplete or incorrect fields before advancing | Platform | — | Data validation feature. |
| 434 | Geocode and validate entered addresses | Platform | — | Address validation feature. |
| 435 | Flag party addresses that are no longer valid | Awkward | personId, partyId | Addresses have no status, so returned mail can’t mark one invalid. |
| 436 | Review staff data entry for accuracy across functions | Awkward | measure.fileintegrity | The file integrity measure samples files yearly; no ongoing review of staff work. |
| 437 | Route a share of each staff member’s work to a quality reviewer | Awkward | measure.fileintegrity | No quality review workflow or record exists. |
| 438 | Notify reviewers of cases routed for quality review | Platform | — | Notification configuration. |
| 439 | Flag errors found in quality review for the user to fix | Awkward | measure.fileintegrity | No quality review record to hold findings. |
| 440 | Keep an audit trail of changes made in quality review | Fits | control.integrity |  |
| 441 | Query quality reviews by user, data and function | Awkward | measure.fileintegrity | No quality review record to query. |
| 450 | Notify users when an identity record changes | Platform | — | Notification configuration. |
| 460 | Define rules for processing cases | Platform | — | Workflow configuration. |
| 461 | Configure rules-based document routing | Platform | — | Workflow engine configuration. |
| 462 | Track documents through each workflow stage | Platform | — | Workflow engine tracking. |
| 465 | Alert staff to reassign cases when judges arrive or leave | Awkward | req.assign, assignmentId | No event for a judge joining or leaving that triggers reassignment. |
| 466 | Assign cases to tracks by rule on division and case type | Fits | req.track, component.workflow |  |
| 469 | Notify staff of outstanding fees, fines or restitution | Nowhere | — | Out of scope: court financials (fines and restitution). |
| 470 | Close open ticklers and alerts when a case is disposed | Awkward | deadlineId, component.workflow | No rule clears open deadlines and tasks at disposition. |
| 471 | Calculate time between case events in hours, days or years | Fits | component.workflow, req.caseload |  |
| 473 | Target alerts to particular divisions | Platform | — | Notification configuration. |
| 475 | Highlight or prioritize alerts over information messages | Platform | — | User interface convention. |
| 476 | Let staff complete open actions for another division or employee | Platform | — | Work queue configuration. |
| 477 | Alert clerks and judges to time to disposition and trial date | Fits | req.track, req.caseload, measure.trialcertainty |  |
| 478 | Configure ticklers to alert chosen participants | Platform | — | Alert configuration. |
| 480 | Clear ticklers automatically once quality review resolves them | Platform | — | Work queue behaviour. |
| 481 | Alert on bench warrants and custody orders by person | Nowhere | — | No warrant record; juvenile custody orders are out of scope, but bench warrants in support cases are not. |
| 482 | Alert on outstanding ticklers | Fits | req.schedule, deadlineId |  |
| 483 | Prompt users about tasks needing action | Platform | — | Generic task prompts. |
| 484 | Alert on disbarred or suspended attorneys | Awkward | representationId | Representation has a bar number but no bar status. |
| 487 | Let authorised users turn off alerts | Platform | — | Notification configuration. |
| 488 | Warn when a displayed case holds confidential information | Fits | control.access, Case.confidential, req.publicaccess |  |
| 491 | Schedule reports to run automatically | Platform | — | Reporting tool. |
| 492 | Report on time standards compliance | Fits | req.caseload, component.statistics, measure.disposition |  |
| 494 | Produce caseload statistics by type, judge, calendar and attorney | Fits | component.statistics, req.caseload |  |
| 495 | Report on cases by more than one dispute category | Awkward | caseType, component.statistics | Case holds one type, so a case can’t count under several categories. |
| 496 | List all events due on a date or in a range | Fits | deadlineId, hearingId, screen.tracks |  |
| 498 | Report each user’s workflow and time spent | Platform | — | Staff productivity reporting. |
| 499 | Report and edit relationships among cases, judges, attorneys, parties and organizations | Awkward | req.related, personId | The person index links parties to cases, not attorneys, organizations or mediators to each other. |
| 500 | Report scheduled events that miss time standards | Fits | req.caseload, req.track |  |
| 501 | Report operational performance metrics | Fits | component.statistics, measure.clearance |  |
| 503 | Report court costs accrued by parties with fee waivers | Awkward | req.fee, feeId | Fee records the waiver, not the costs waived afterwards. |
| 505 | Query everything in a case, such as all motions and orders | Platform | — | Search feature. |
| 507 | Keep search terms until the user clears them | Platform | — | User interface convention. |
| 510 | Drill down from reports to the underlying cases | Platform | — | Generic reporting tool. |
| 512 | Print query parameters in report captions | Platform | — | Reporting tool. |
| 515 | E-mail reports | Platform | — | Reporting tool. |
| 518 | Save reports as files | Platform | — | Reporting tool. |
| 529 | Fill and complete forms on mobile devices | Platform | — | Device support. |
| 530 | Provide forms and notices in several languages | Awkward | component.guide, language, req.correspond | The guide speaks the person’s language, but notices and forms aren’t sent in it. |
| 535 | Provide plain help guides for self-represented litigants | Fits | req.guided, component.guide, req.review |  |
| 537 | Show the public current wait times for court services | Nowhere | — | No record of service queues or waits. |
| 538 | Intuitive interface with few clicks and keyboard shortcuts | Platform | — | User interface convention. |
| 540 | Split screens to view the docket and queue together | Platform | — | User interface convention. |
| 541 | Personalised financial screen for receivables and costs | Nowhere | — | Out of scope: court financials. |
| 542 | Set user interface defaults by account and role | Platform | — | User interface configuration. |
| 547 | Hyperlink to related case and participant information | Platform | — | User interface convention. |
| 549 | Enforce formats for dates, phones, amounts and addresses | Platform | — | Data validation feature. |
| 551 | Maintain a court dictionary for spellcheck and auto-fill | Platform | — | Product text feature. |
| 552 | Allow unlimited free text in chosen fields | Platform | — | Field length setting. |
| 553 | Allow multiple spaces in name fields | Platform | — | Data entry convention. |
| 554 | Edit and undo text entries | Platform | — | User interface convention. |
| 555 | Allow periods and apostrophes in name fields | Platform | — | Data entry convention. |
| 557 | Predictive text for names and fields | Platform | — | User interface convention. |
| 558 | Make fields display-only by rule, such as file date | Platform | — | Field security feature. |
| 559 | Search with wildcards | Platform | — | Search feature. |
| 560 | Sort and reorder search results | Platform | — | Search feature. |
| 561 | Search without case sensitivity | Platform | — | Search feature. |
| 562 | Return sounds-like search matches | Platform | — | Search feature. |
| 563 | Set personal bookmarks | Platform | — | User interface convention. |
| 564 | Bold and highlight text | Platform | — | User interface convention. |
| 565 | Update the database from data entered in forms | Platform | — | Forms feature. |
| 566 | Add custom fields as needs arise | Platform | — | Configurability. |
| 568 | Keep activation and deactivation dates for codes | Platform | — | Code table maintenance. |
| 586 | Work with printers, scanners, signature pads and card readers | Platform | — | Hardware compatibility. |
| 610 | Define permission levels for system functions | Platform | — | Security roles configuration. |
| 617 | Log every system transaction with user and time | Platform | — | System audit logging. |

## Judicial Council of California, Court Case Management Systems for the Superior Courts, RFP TCAS-2017-05-JU

Exhibit 1 numbers each requirement by area, group and item. We scored every item in area 2 (Case Initiation), area 6 (Disposition), area 13 (e-filing clerk review) and area 14 (Data Exchanges). The exhibit uses 14.10.1 twice; we label the two items 14.10.1a and 14.10.1b.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 2.1.1 | File every case category the superior court hears, criminal and juvenile included | Nowhere | — | Out of scope: criminal, traffic, juvenile, mental health and appeals; the civil, family and probate categories fit Case.caseType. |
| 2.1.2 | Open tracking cases for search warrants, bail instruments and lodged wills | Nowhere | — | No tracking or lodged-document record holds a will deposited with the court; search warrants and bail are out of scope. |
| 2.1.3 | Convert a tracking case into a full case once criteria are met | Nowhere | — | The model has no tracking-case kind to convert from. |
| 2.1.4 | Capture case-type attributes at filing, such as demand amount or complex designation | Awkward | Case.track, Case.caseType | Complex designation fits the track, but the Case has no demand amount or other type-specific fields. |
| 2.1.5 | Check mandatory fields and business rules and show errors | Platform | — | Generic data-entry validation. |
| 2.1.6 | Pick common initiating documents quickly, such as a summons or letters | Platform | — | User interface convenience. |
| 2.1.7 | Enter a legacy case with its legacy case number | Platform | — | Data conversion. |
| 2.1.8 | Skip fees, ticklers and work queues when entering a legacy case | Platform | — | Data conversion. |
| 2.1.9 | Configure whether fees are receipted during initiation or later | Platform | — | Product configuration of the cashiering workflow. |
| 2.1.10 | Compute the filing fee from the case type and collect, waive or defer it | Fits | req.fee, feeId |  |
| 2.1.11 | Add the complex case fee when a case is designated complex | Fits | req.fee, feeId, Case.track |  |
| 2.1.12 | Build a case title from case type, party roles and party types | Awkward | caseId, Party.role | The Case has no title or caption field, and parties have no person-or-organization type to build it from. |
| 2.1.13 | Exempt harassment cases marked as threat of violence from filing fees | Awkward | req.fee, feeId | req.fee waives fees on the person’s showing; a statutory exemption by case type and allegation has no rule. |
| 2.1.14 | Enter counts, priors, enhancements and allegations from a violation table | Nowhere | — | Out of scope: criminal and juvenile. |
| 2.1.15 | Enter a date or date range for each count | Nowhere | — | Out of scope: criminal. |
| 2.1.16 | Enter count numbers | Nowhere | — | Out of scope: criminal. |
| 2.1.17 | Enter count details such as speed or overweight amount | Nowhere | — | Out of scope: traffic. |
| 2.1.18 | Mark counts as correctable | Nowhere | — | Out of scope: traffic. |
| 2.1.19 | Duplicate an existing count onto further counts | Nowhere | — | Out of scope: criminal. |
| 2.1.20 | Attach enhancements, allegations and priors to counts or the case | Nowhere | — | Out of scope: criminal. |
| 2.1.21 | Enter criminal case attributes such as blood alcohol level and booking | Nowhere | — | Out of scope: criminal and traffic. |
| 2.1.22 | Enter citing, arresting and filing agency details | Nowhere | — | Out of scope: criminal and traffic. |
| 2.1.23 | Enter the violation location | Nowhere | — | Out of scope: traffic. |
| 2.1.24 | Enter vehicle details such as make, VIN and licence plate | Nowhere | — | Out of scope: traffic. |
| 2.1.25 | Enter the vehicle’s registered owners and addresses | Nowhere | — | Out of scope: traffic. |
| 2.1.26 | Enter arresting or citing officers | Nowhere | — | Out of scope: criminal and traffic. |
| 2.1.27 | Capture traffic citations on a screen matching the uniform citation form | Nowhere | — | Out of scope: traffic. |
| 2.1.28 | File co-defendant, co-minor and co-sibling cases sharing data | Nowhere | — | Out of scope: criminal and juvenile. |
| 2.1.29 | Flag juvenile cases with dual status | Nowhere | — | Out of scope: juvenile. |
| 2.1.30 | Hide indicted felony cases until arraignment or service | Nowhere | — | Out of scope: criminal. |
| 2.1.31 | Keep search warrant cases confidential for ten days or until a return | Nowhere | — | Out of scope: criminal. |
| 2.1.32 | Accept a fee waiver request at filing as waived or pending a judge | Fits | req.fee, Waiver request.decision |  |
| 2.1.33 | Add interested parties at any step and name them on notices | Fits | Party.role, req.correspond |  |
| 2.1.34 | Enter case participants when opening a case | Fits | req.related, partyId, screen.newcase |  |
| 2.1.35 | Search people by unique identifier before creating a new one | Fits | req.related, Person.identifiers, Representation.barNumber |  |
| 2.1.36 | Enter each child in a family case as a participant with role Child | Fits | Party.role |  |
| 2.1.37 | Configure whether a judge is assigned at filing by court and case type | Fits | req.assign, assignmentId |  |
| 2.1.38 | Number cases automatically in a format set by case type and location | Fits | Case.caseNumber, Case.courtLocation |  |
| 2.1.39 | Give a juvenile a base life number with incident sub-identifiers | Nowhere | — | Out of scope: juvenile. |
| 2.1.40 | Define tracks whose rules set milestone due dates by case type | Fits | req.track, Case.track, component.workflow |  |
| 2.1.41 | Open cases from justice partner exchanges after clerk review, returning a case number | Fits | req.accept, req.efile, integration.childsupport, integration.efsp | Prosecutor filings are out of scope. |
| 2.1.42 | Assign or receive an identifier for each criminal defendant | Nowhere | — | Out of scope: criminal. |
| 2.1.43 | Enter local court, DMV and geographic codes | Platform | — | Local code tables are product configuration; DMV codes belong to traffic. |
| 2.1.44 | Record other participants’ identifiers and link them to the case | Fits | Person.identifiers, Representation.barNumber |  |
| 2.1.45 | Accept arrest data for DOJ reporting from jail and prosecutor exchanges | Nowhere | — | Out of scope: criminal. |
| 2.1.46 | Enter booking, charging document, bail and custody status per defendant | Nowhere | — | Out of scope: criminal and bail. |
| 2.1.47 | Keep the original charge and filing details for statistics after amendments | Fits | control.integrity, Filing.replacesId, component.statistics | Charges are out of scope. |
| 2.1.48 | Run one case through criminal and criminal mental health processing | Nowhere | — | Out of scope: criminal and mental health. |
| 2.1.49 | Identify the most serious offence among a defendant’s charges | Nowhere | — | Out of scope: criminal. |
| 2.1.50 | Maintain a local statute and bail table and validate traffic charges | Nowhere | — | Out of scope: criminal, traffic and bail. |
| 2.1.51 | File electronic citations from law enforcement | Nowhere | — | Out of scope: traffic. |
| 2.1.52 | Audit all data entry on each traffic case | Nowhere | — | Out of scope: traffic. |
| 2.1.53 | Record every field on the Notice to Appear and related traffic forms | Nowhere | — | Out of scope: traffic. |
| 2.1.54 | Keep traffic case information as the official record | Nowhere | — | Out of scope: traffic. |
| 2.1.55 | Configure bail schedules and calculations | Nowhere | — | Out of scope: bail. |
| 2.1.56 | Record bail events in the docket | Nowhere | — | Out of scope: bail. |
| 2.1.57 | Import the state uniform bail schedule | Nowhere | — | Out of scope: bail. |
| 2.1.58 | Handle owner’s responsibility citations without affecting the driver’s record | Nowhere | — | Out of scope: traffic. |
| 2.1.59 | Seal unlawful detainer cases for 60 days after filing unless the landlord wins | Awkward | req.publicaccess, restrictionId | req.publicaccess closes whole case types and req.seal needs an order; a timed statutory mask that lifts on outcome has no rule. |
| 2.1.60 | Exchange new cases and pleadings with justice partners | Fits | component.exchange, integration.childsupport | The partners named (child protection, DA, probation) are out of scope. |
| 2.1.61 | Hold justice partner referrals for review before loading selected data | Nowhere | — | Out of scope: juvenile referrals. |
| 2.1.62 | Send and receive documents and data electronically | Fits | component.efm, component.exchange |  |
| 2.1.63 | Assign referral numbers at intake | Nowhere | — | Out of scope: juvenile. |
| 2.1.64 | Receive person numbers or former case numbers from justice partners | Fits | Person.identifiers, integration.childsupport |  |
| 2.1.65 | Keep general case information: number, type, status, parties, judge, events | Fits | caseId, partyId, representationId, assignmentId, hearingId | Case title is missing and placement details are juvenile. |
| 2.1.66 | Group related cases and parties so one action applies to each | Awkward | Case.relatedCaseId | relatedCaseId links two cases; there is no group that carries one action to many. |
| 2.1.67 | Choose one case per family or one case per child | Nowhere | — | Out of scope: juvenile dependency. |
| 2.1.68 | Relate cases to case types, court types, locations and departments | Fits | Case.caseType, Case.courtLocation, Calendar session.courtroom |  |
| 2.1.69 | Relate referrals and petitions to the agencies that filed them | Nowhere | — | Out of scope: juvenile. |
| 2.1.70 | Relate courts and agencies to juveniles and other parties | Nowhere | — | Out of scope: juvenile. |
| 2.1.71 | Give juvenile cases and social data a higher security level | Nowhere | — | Out of scope: juvenile. |
| 2.1.72 | Seal information at case, person and field level, such as DV addresses | Fits | control.protected, control.access, restrictionId | Count-level sealing is out of scope. |
| 2.1.73 | Track filing and disposition per minor in a dependency case | Nowhere | — | Out of scope: juvenile dependency. |
| 2.1.74 | Support juvenile initiating filings such as WIC 300, 601 and 602 | Nowhere | — | Out of scope: juvenile. |
| 2.1.75 | Group delinquency charges into petitions and dispose of each | Nowhere | — | Out of scope: juvenile delinquency. |
| 2.1.76 | Track filings and disposition per adoptee in juvenile adoptions | Nowhere | — | Out of scope: juvenile. |
| 2.1.77 | Allow several original filings and dispositions in one family case | Awkward | caseId, judgmentId, protectionOrderId | A Case has one type and disposes as a whole; a DV petition inside a divorce, each with its own disposition, stretches it. |
| 2.1.78 | Track filings and dispositions per adoptee in a family adoption | Nowhere | — | The model has no adoption case or per-person disposition. |
| 2.1.79 | Exchange new cases and later pleadings with the child support agency | Fits | integration.childsupport, component.childsupport |  |
| 2.1.80 | Give confidential case types such as paternity a higher security level | Fits | Case.confidential, control.access, req.publicaccess |  |
| 2.1.81 | Secure fee waiver, child and social records such as medical evaluations | Fits | Document.confidential, control.access, restrictionId |  |
| 2.1.82 | Upload and show photographs filed with a new case | Fits | documentId, component.repository |  |
| 2.1.83 | Keep parties as individuals or organizations with a contact person | Awkward | personId, partyId | Person stands in for organizations, but there is no party type or primary contact. |
| 2.2.1 | Produce and print a filterable register of actions | Fits | eventId, component.register |  |
| 2.2.2 | Mask unlawful detainer cases by statutory timeline and sealed register entries | Awkward | req.publicaccess, restrictionId | Restrictions attach to cases and documents, not register entries, and no rule masks unlawful detainer cases by timeline. |
| 2.2.3 | Date each register entry by the action date, backdated but never future | Awkward | Register entry.occurredAt, control.integrity | The entry has one date; the effective date and the date recorded aren’t kept apart. |
| 2.2.4 | Seal the documents linked to a sealed register entry | Fits | req.seal, restrictionId, control.access |  |
| 2.2.5 | Hide stricken and voided entries from views but keep them in history | Fits | control.integrity, Register entry.correctsId, life.filing |  |
| 2.2.6 | Create docket entries automatically from filings, hearings and dispositions | Fits | eventId, integration.accepted, integration.notices, integration.partners, req.minutes |  |
| 2.2.7 | Link a docket entry to related entries, such as an opposition to a motion | Awkward | motionId, eventId | Motion and Register entry have no link to the filing they answer or oppose. |
| 2.2.8 | Apply one docket entry across several related cases | Awkward | Case.relatedCaseId, eventId | A Register entry belongs to one case. |
| 6.1.1 | Record court and clerk default judgments from a filing, minutes or ruling | Fits | req.entry, req.default, req.minutes, judgmentId | The clerk’s own default judgment isn’t told apart from the judge’s. |
| 6.1.2 | Record a judgment with several awards, each debtor-to-creditor amount | Awkward | judgmentId | Judgment has one amount and no debtors, creditors or award lines. |
| 6.1.3 | Record the disposition type for whole cases, hearings, parties or cross-petitions | Awkward | Judgment.kind, life.case | Disposition is case-level only; parties and cross-petitions have no disposition. |
| 6.1.4 | Amend a judgment from a filing, notice of ruling or minute order | Fits | req.order, control.integrity, Register entry.correctsId |  |
| 6.1.5 | Enter judgment on the non-dismissed parties of each open dispositive filing | Awkward | judgmentId | Judgment has no parties or filing it disposes of. |
| 6.1.6 | Extend an unlawful detainer judgment to all unnamed occupants | Nowhere | — | No landlord-tenant judgment terms; Judgment has no parties. |
| 6.1.7 | Record disposition type for cases, hearings, parties or cross-complaints | Awkward | Judgment.kind, life.case | Disposition is case-level only; cross-complaints have no disposition. |
| 6.1.8 | Record dispositions and produce documents by trial, default, dismissal, settlement or transfer | Fits | req.entry, req.order, req.agreement, req.default, req.inactive | Transfer out and consolidation have no step. |
| 6.1.9 | Record post-judgment orders with monetary and nonmonetary awards and assignees | Awkward | life.case, req.order, judgmentId | Reopen and new orders fit, but Judgment has no nonmonetary terms or assignee. |
| 6.1.10 | Distribute disposition and post-judgment documents and docket them | Fits | req.entry, req.correspond, component.notices |  |
| 6.1.11 | Keep a judgment index by case and party with dates, amounts and satisfactions | Awkward | judgmentId | Judgment carries dates, amount and satisfaction but no parties or modification history to index by. |
| 6.1.12 | Show original and later judgments for the case and each party | Awkward | judgmentId | Judgment has no parties; later judgments aren’t linked to the first. |
| 6.1.13 | Dispose of a group of cases as if it were one | Awkward | Case.relatedCaseId | No case group carries one action to many cases. |
| 6.1.14 | Block judgment on a disposed case except dismissal or UD money after possession | Awkward | life.case | Judgment enters only from Served or At issue; dismissal on a disposed case and possession-then-money have no rule. |
| 6.1.15 | Enter a judgment within the minute order or apart from it | Fits | req.minutes, req.entry |  |
| 6.1.16 | Record judgment terms in the minutes and enter the judgment later | Fits | req.minutes, req.order, req.entry |  |
| 6.1.17 | Allow motions, amended orders, vacating and sealing after disposition | Fits | life.case, req.order, req.seal |  |
| 6.1.18 | Derive a filing’s disposition from its parties by the JBSIS hierarchy | Nowhere | — | Filings and parties carry no disposition. |
| 6.1.19 | Mark a civil filing disposed once every party has judgment or dismissal | Nowhere | — | Filings and parties carry no disposition. |
| 6.1.20 | Amend or vacate single awards within a judgment, as to some parties | Awkward | req.order, judgmentId | Correction is a new order, but there are no awards or parties within a judgment. |
| 6.1.21 | Keep the disposition entry date when party dispositions change | Awkward | Judgment.enteredAt, req.entry | The entry date holds at case level; party dispositions don’t exist. |
| 6.1.22 | Set the disposed date when the case first moves to a disposed status | Fits | req.entry, life.case |  |
| 6.1.23 | Keep the disposed date when one disposition type replaces another | Awkward | life.case, Judgment.kind | The Case has no disposition type or disposed date of its own to keep. |
| 6.1.24 | Record an amended judgment on the non-dismissed parties of dispositive filings | Awkward | req.order, judgmentId | Amended judgments fit, but Judgment has no parties or filings. |
| 6.1.25 | Enter awards for thousands of parties at once without slowing down | Platform | — | Performance. |
| 6.1.26 | Dismiss a complaint or cross-complaint on request or the court’s own motion | Awkward | life.case, req.entry | Dismissal ends the whole case; a dismissal of one pleading has no record. |
| 6.1.27 | Dismiss a petition on request or the court’s own motion | Fits | life.case, req.entry, req.minutes | Mental health is out of scope. |
| 6.1.28 | Flag a judgment that arose from a motor vehicle accident | Nowhere | — | Judgment has no accident flag for DMV reporting. |
| 6.1.29 | Record installment payment terms on a judgment | Nowhere | — | Judgment has no payment terms. |
| 6.1.30 | Record nonmonetary awards on a judgment | Awkward | Judgment.kind | Judgment carries only an amount; possession or other relief would ride on kind. |
| 6.1.31 | Relate a disposition to a specific complaint or cross-complaint | Awkward | judgmentId | Judgment has no link to the pleading it decides; charges are out of scope. |
| 6.1.32 | Prompt the user to dispose of every party and claim in a case | Awkward | life.case | move.case.decide needs a judgment that resolves every claim, but parties aren’t checked one by one. |
| 6.1.33 | Strike a complaint, petition or cross-complaint in whole or part | Awkward | orderId, motionId | An order on a motion to strike fits, but nothing marks the pleading stricken. |
| 6.1.34 | Amend a filing, judgment or disposition | Fits | Filing.replacesId, req.order, control.integrity |  |
| 6.1.35 | Keep a judgment book by case and party with amounts, changes and judge | Awkward | judgmentId | Judgment has no parties or modification history to index by. |
| 6.1.36 | Record a petition granted or denied from a filing or minute order | Fits | Motion.ruling, orderId, req.order, req.minutes |  |
| 6.1.37 | Note a petition ruling in minutes and enter the formal order later | Fits | req.minutes, req.order, req.entry |  |
| 6.1.38 | Record a sanction order and a fee when payable to the court | Awkward | Order.kind, feeId | The order fits as a kind, but Fee holds filing fees only. |
| 6.1.39 | Vacate a sanction, cancel its fee and move payments to trust | Nowhere | — | Out of scope: court financials. |
| 6.1.40 | Track suspended sanctions | Awkward | Order.kind | A suspended sanction would only be an order kind, with no sanction status. |
| 6.1.41 | Record a verdict before judgment for use in minutes and judgment | Awkward | req.minutes, Hearing.outcome | Minutes record rulings; a verdict has no record of its own. |
| 6.1.42 | Record and change pleas on counts and allegations | Nowhere | — | Out of scope: criminal and juvenile. |
| 6.1.43 | View entered plea information on a screen | Nowhere | — | Out of scope: criminal. |
| 6.1.44 | Record dispositions on counts, allegations and juvenile petitions | Nowhere | — | Out of scope: criminal and juvenile. |
| 6.1.45 | Allow admissions, denials and juvenile dispositions in delinquency cases | Nowhere | — | Out of scope: juvenile delinquency. |
| 6.1.46 | View disposition information entered with the minute order | Fits | req.minutes, screen.courtroom |  |
| 6.1.47 | Record, modify, vacate or set aside family law dispositions at any level | Awkward | judgmentId, req.order | Judgments are case-level; party and filing dispositions in family cases have no place. |
| 6.1.48 | Enter sentencing at count and case level | Nowhere | — | Out of scope: criminal. |
| 6.1.49 | Enter sentence details such as fines, jail, probation and restitution | Nowhere | — | Out of scope: criminal, traffic and juvenile. |
| 6.1.50 | Record bail forfeiture as a final disposition | Nowhere | — | Out of scope: traffic and bail. |
| 6.1.51 | Distribute disposition and post-judgment documents and docket them | Fits | req.entry, req.correspond, component.notices |  |
| 6.1.52 | Keep a judgment index by case and party with dates, amounts and satisfactions | Awkward | judgmentId | Judgment has no parties or modification history to index by. |
| 6.1.53 | Show original and later judgments by case and party | Awkward | judgmentId | Judgment has no parties; later judgments aren’t linked to the first. |
| 6.1.54 | Dispose of a group of cases as if it were one | Awkward | Case.relatedCaseId | No case group carries one action to many cases. |
| 6.1.55 | Produce disposition documents after plea, bindover or bail forfeiture | Nowhere | — | Out of scope: criminal. |
| 6.1.56 | Send disposition documents to law enforcement and corrections | Nowhere | — | Out of scope: criminal. |
| 6.1.57 | Keep original and later charges, dispositions and sentences per defendant | Nowhere | — | Out of scope: criminal. |
| 6.1.58 | Show original and later dispositions by case and party | Awkward | judgmentId | Dispositions are case-level and later ones aren’t linked to the first. |
| 6.2.1 | Mark a judgment satisfied only when all its awards are | Awkward | Judgment.satisfiedAt | Satisfaction is per judgment; there are no awards. |
| 6.2.2 | Set the case to Judgment Satisfied when every judgment is satisfied | Awkward | Judgment.satisfiedAt, life.case | The case lifecycle has no satisfied state. |
| 6.2.3 | Update award status when a writ returns fully satisfied | Fits | req.enforce, Writ.collected, Judgment.satisfiedAt |  |
| 6.2.4 | Update award status when a payment of judgment to the court clears | Nowhere | — | Out of scope: court financials. |
| 6.2.5 | Update award status on an acknowledgment of full or partial satisfaction | Fits | req.enforce, Judgment.satisfiedAt | Partial satisfaction is only the payments credited. |
| 6.2.6 | Update award status when the clerk issues a certificate of satisfaction | Fits | Judgment.satisfiedAt, req.enforce |  |
| 6.2.7 | Keep judgment status at award, judgment and case level | Awkward | Judgment.satisfiedAt, life.case | Only the judgment level exists. |
| 6.2.8 | Keep dispositions at party, filing and case level, editable by privilege | Awkward | life.case, control.access | Dispositions are case-level only. |
| 6.2.9 | Record and change sentences on counts and priors | Nowhere | — | Out of scope: criminal. |
| 6.2.10 | Modify terms of probation, diversion or collaborative court | Nowhere | — | Out of scope: criminal. |
| 6.2.11 | Record possible probation or diversion violations | Nowhere | — | Out of scope: criminal. |
| 6.2.12 | Dispose of probation or diversion violations | Nowhere | — | Out of scope: criminal. |
| 6.2.13 | View sentence information entered in the minutes | Nowhere | — | Out of scope: criminal. |
| 6.2.14 | Record, update, remove and view an order | Fits | orderId, req.order |  |
| 6.2.15 | View order information entered with the minutes | Fits | req.minutes, orderId |  |
| 6.2.16 | Find probation terms about to expire and expire or queue them | Nowhere | — | Out of scope: criminal. |
| 6.2.17 | Satisfy a paid-to-court judgment after 31 days and print the certificate | Nowhere | — | Out of scope: court financials. |
| 6.2.18 | Show a small claims judgment as enforcement stayed for 30 days | Awkward | deadlineId, req.enforce | A Deadline could hold the stay’s end, but no rule stays enforcement and the case has no such status. |
| 6.2.19 | Queue estate-only guardianships when the youngest minor turns 19 | Awkward | deadlineId, Person.birthDate, component.workflow | A Deadline from the ward’s birth date stretches deadlines that run from case events. |
| 6.2.20 | Close a guardianship of the person when the minor turns 18 | Awkward | life.case, Person.birthDate | Closing is a clerk action; ending a guardianship at majority has no rule. |
| 6.2.21 | Record fully, partly and unsatisfied executions | Fits | req.enforce, Writ.returnedAt, Writ.collected |  |
| 6.2.22 | File and process a renewal of judgment | Awkward | Judgment.expiresAt, req.enforce | Expiry is checked, but renewal has no step or record. |
| 6.2.23 | Process execution requests linked to the judgment | Fits | req.enforce, Writ.judgmentId |  |
| 6.2.24 | Handle objections to writs, such as claims of exemption, with hearings | Awkward | motionId, req.enforce | A claim of exemption would be a motion, with no link to the writ. |
| 6.2.25 | Queue diversion and DEJ completions due today | Nowhere | — | Out of scope: criminal. |
| 6.2.26 | Produce post-conviction orders such as probation revocation | Nowhere | — | Out of scope: criminal. |
| 6.2.27 | Alert on upcoming or past-due compliance dates by order type | Fits | req.schedule, deadlineId, req.fiduciary |  |
| 6.2.28 | Send compliance reminders and docket the notice | Fits | req.fiduciary, req.correspond, messageId |  |
| 6.2.29 | Send post-conviction documents to law enforcement, DMV and corrections | Nowhere | — | Out of scope: criminal. |
| 6.2.30 | Query compliance and trigger civil assessments, warrants or DMV holds | Nowhere | — | Out of scope: criminal and traffic. |
| 6.2.31 | Track satisfaction of judgments and case dispositions | Fits | Judgment.satisfiedAt, life.case, req.enforce |  |
| 6.2.32 | Monitor court-ordered programs such as counseling or drug testing | Awkward | deadlineId | A Deadline could hold a due date, but there is no program or compliance record. |
| 6.2.33 | Track state prison abstracts | Nowhere | — | Out of scope: criminal. |
| 6.2.34 | Show original and later judgments per cause and party with document links | Awkward | judgmentId, documentId | Judgment has no parties or causes. |
| 6.2.35 | Refer case information electronically to mediators and the child support agency | Fits | req.mediation, integration.childsupport | Referral to child protective services is out of scope. |
| 6.2.36 | Hold financial hearings for juvenile parents’ reimbursement judgments | Nowhere | — | Out of scope: juvenile. |
| 6.2.37 | Process writs and abstracts of judgment linked to the judgment | Fits | req.enforce, Writ.kind, Writ.judgmentId |  |
| 6.2.38 | Generate the DOJ juvenile detention disposition report | Nowhere | — | Out of scope: juvenile. |
| 6.3.1 | Close cases automatically by case type, elapsed time and activity | Awkward | life.case, req.retain | Closing is a clerk action with one condition; there are no closing rules by type or waiting period. |
| 6.3.2 | Close a case, record the closed date and compute the purge date | Fits | life.case, req.retain, Retention.cutoffAt, Retention.disposeAfter |  |
| 6.3.3 | Report cases closed in a period with the reason closed | Awkward | component.statistics, Retention.cutoffAt | The Case has no closed date or closing reason of its own. |
| 6.3.4 | Reopen a closed case | Awkward | life.case | Closed is final; Reopened is reached only from Disposed. |
| 6.3.5 | Update case status when sentences, payments or programs are completed | Nowhere | — | Out of scope: criminal. |
| 6.3.6 | Show what blocks closing a case, such as an open appeal period | Fits | life.case | The appeal period isn’t among move.case.close’s conditions. |
| 6.3.7 | Close juvenile cases at the age of majority | Nowhere | — | Out of scope: juvenile. |
| 6.3.8 | Close LPS conservatorships a year after disposition | Nowhere | — | Out of scope: mental health. |
| 13.1.1 | Comply with e-filing rules, statute and Section 508 accessibility | Platform | — | Legal and accessibility conformance of the product, not a step of the court’s work. |
| 13.1.2 | Conform to the Judicial Council’s e-filing standards | Fits | integration.efsp, req.efile |  |
| 13.1.3 | Receive, review, accept and return new cases filed electronically in every case category | Fits | req.efile, req.accept, filingId, caseId |  |
| 13.1.4 | Receive, review, accept and return later filings on existing cases electronically | Fits | req.efile, req.accept, filingId |  |
| 13.1.5 | Configure e-filing work queues by case category, type and filing kind | Platform | screen.filingqueue | Queue configuration is a product feature. |
| 13.1.6 | Take a PDF and editable proposed order and route it to a judge or desk | Awkward | req.order, documentId, component.bench | req.order drafts from a party’s proposed order, but no lodged editable version or routing from clerk review to the judge exists. |
| 13.1.7 | Configure where e-filed documents are stored before and after acceptance | Platform | component.repository | Storage location is a product setting. |
| 13.1.8 | Reconcile filing fee payments by ACH from providers or by card | Awkward | integration.fees, feeId | The model keeps a payment reference but nothing reconciles amounts or provider-collected ACH payments. |
| 13.1.9 | Schedule a hearing during e-filing review and return its notice with the confirmation | Awkward | req.summons, req.calendar, integration.efsp | Hearings are set by the caseflow manager later, and the provider’s return carries only acceptance or the return reason. |
| 13.1.10 | Endorse filed documents with file stamps, automatically or by the clerk | Awkward | req.accept, documentId | Acceptance is recorded on the Filing, but no endorsed (conformed) copy of the document exists. |
| 13.1.11 | Reject a whole e-filing and send the filer a notice of rejection | Fits | req.accept, integration.efsp, life.filing |  |
| 13.1.12 | Reject one document of a multi-document filing and accept the rest | Awkward | req.accept, filingId, documentId | Status and return reason sit on the Filing, not on each Document. |
| 13.1.13 | Leave the review workflow for other screens and resume it | Platform | — | User interface navigation. |
| 13.1.14 | Configure the confirmation messages and notices returned to the filer | Platform | req.correspond | Template configuration is a product feature. |
| 13.1.15 | Let the judge edit a lodged editable order that replaces the submitted PDF | Awkward | req.order, documentId | No lodged proposed order beside the judge’s edited version, flagged as edited, is modeled. |
| 13.1.16 | Give each e-filing transaction a unique, never-repeated number | Fits | filingId |  |
| 13.1.17 | Validate incoming filings against a court policy file and auto-reject failures | Platform | integration.efsp | Court policy file and code validation are part of the filing standard’s technical contract. |
| 13.1.18 | Prefill the amount received for ACH payments with the estimated fee | Platform | — | User interface default. |
| 13.1.19 | Warn when a filing’s document type doesn’t belong to the case type | Fits | req.accept, component.filingagent |  |
| 13.1.20 | Lock a filing while one clerk reviews it, with admin unlock | Platform | — | Record locking is a product feature. |
| 13.1.21 | Show an error when opening a locked filing | Platform | — | User interface behaviour. |
| 13.1.22 | Verify the case number of a later filing and warn if missing | Fits | req.accept, Filing.caseId |  |
| 13.1.23 | Check a later filing’s case title against its number and re-point it | Fits | req.accept, Filing.caseId |  |
| 13.1.24 | Reject a later filing whose case can’t be found | Fits | req.accept |  |
| 13.1.25 | Accept later filings on cases carrying legacy case numbers | Platform | — | Concerns cases converted from the old system. |
| 13.1.26 | Let the clerk correct the court location of a new e-filed case | Awkward | req.accept, Case.courtLocation | The clerk only accepts or returns; correcting a filer’s data and recording the change isn’t modeled. |
| 13.1.27 | Let the clerk change the case type and add its specific data | Awkward | req.accept, Case.caseType, integration.efsp | No clerk correction of submitted data, and the confirmation doesn’t carry changed values. |
| 13.1.28 | Change the jurisdictional amount and recompute the fee and confirmation | Awkward | Case, Fee.amount, integration.efsp | Case has no amount demanded, and no fee is computed from it. |
| 13.1.29 | Move, resize and delete stamps on documents in Acrobat | Platform | — | Document editing tool. |
| 13.1.30 | Show default stamps in configured places in the preview pane | Platform | — | Stamp configuration and preview are product features. |
| 13.1.31 | Add selected stamps to documents by hand | Platform | — | User interface feature for endorsement. |
| 13.1.32 | Give each rejected document in a partial rejection its own reason | Awkward | req.accept, documentId | req.accept requires a reason per filing, not per document. |
| 13.1.33 | Send a configured document type for judicial officer review | Awkward | req.order, component.bench | No step routes a filing from clerk review to a judge. |
| 13.1.34 | Apply a permitted judicial officer’s signature to e-filed documents | Awkward | req.order, Order.signedBy | req.order lets only the judge sign; a clerk applying a judge’s signature stretches it. |
| 13.1.35 | Date forms generated in e-filing on the acceptance or rejection date | Fits | req.correspond, Message.sentAt |  |
| 13.1.36 | Link rejection and acceptance notices and documents to register entries | Fits | Register entry (eventId), Message, req.correspond |  |
| 13.1.37 | View all fully and partly rejected filings with their documents | Fits | life.filing, filingId, documentId |  |
| 13.1.38 | Default filing date to receipt, let the clerk change the lead document’s date | Awkward | req.efile, Filing.submittedAt | The receipt fixes the filing date, and no clerk override with a reason is modeled. |
| 13.1.39 | Deem electronic filings on a court day filed that day, else next court day | Awkward | req.efile | The court-day rule is there; the non-court-day clause is not. |
| 13.1.40 | Return the rejection notice in the asynchronous confirmation | Fits | integration.efsp, req.accept |  |
| 13.1.41 | Merge a matched participant’s submitted contact details on case opening | Fits | req.related, Person, Party.serviceAddress |  |
| 13.1.42 | Warn when a submitted ID or bar number doesn’t match the name | Fits | req.related, Person.identifiers, Representation.barNumber |  |
| 13.1.43 | Search the person index and swap a submitted participant for a match | Fits | req.related, personId |  |
| 13.1.44 | Hold several roles per party and tie each role to a document | Awkward | Party.role, Filing.partyId | Several Party rows give several roles, but a filing names one party and documents carry no filer role. |
| 13.1.45 | Refuse card payments below the fee unless partial payment is allowed | Awkward | Fee, integration.fees | No fee schedule or partial-payment rule exists. |
| 13.1.46 | Charge parties with one role different fees by first paper, waiver or government status | Awkward | req.fee, feeId | The model sets a fee and waiver but no first-paper or government-exemption rules. |
| 13.1.47 | Compute fees from the filers’ first paper, waiver and deferral status | Awkward | req.fee, feeId | Fee isn’t tied to a filer or computed from first-paper or deferral status. |
| 13.1.48 | List each document’s participants on the confirmation per the standard | Platform | integration.efsp | Confirmation content mapping is part of the technical specification. |
| 13.1.49 | Open accepted documents from register entries, stored in DMS or CMS | Fits | component.repository, integration.archive, Register entry (eventId) |  |
| 13.1.50 | Store filed documents in DMS or CMS and link scanned images to entries | Fits | component.repository, integration.archive |  |
| 13.1.51 | Generate an editable document title from the uploaded file name | Platform | Document.title | User interface default. |
| 13.1.52 | Highlight values the clerk changed from what the provider submitted | Platform | — | User interface display of changed values. |
| 13.1.53 | Send a copy of the payment receipt with a void receipt | Nowhere | — | Out of scope: court financials (receipting and voids). |
| 13.1.54 | Include all added or changed data in the asynchronous confirmation per specification | Platform | integration.efsp | Confirmation mapping is part of the technical specification. |
| 13.1.55 | Match incoming later filings to the right existing case | Fits | req.accept, Filing.caseId |  |
| 13.1.56 | Show work queue task status, including judicial review pending | Awkward | life.filing, screen.filingqueue | life.filing has no in-review or awaiting-judge states. |
| 13.1.57 | Configure the list of stamps for automatic and manual endorsement | Platform | — | Reference data configuration. |
| 14.1.1 | Exchange data with the DMV in real time both ways | Nowhere | — | Out of scope: traffic and criminal. |
| 14.1.2 | Exchange driver history with the DMV for bail calculation | Nowhere | — | Out of scope: traffic and bail. |
| 14.1.3 | Send abstracts of conviction to the DMV | Nowhere | — | Out of scope: traffic and criminal. |
| 14.1.4 | Send failure-to-appear abstracts to the DMV | Nowhere | — | Out of scope: traffic and criminal. |
| 14.1.5 | Send failure-to-appear release abstracts to the DMV | Nowhere | — | Out of scope: traffic and criminal. |
| 14.1.6 | Send failure-to-pay-fine release abstracts to the DMV | Nowhere | — | Out of scope: traffic and court financials. |
| 14.1.7 | Send failure-to-comply abstracts to the DMV | Nowhere | — | Out of scope: traffic. |
| 14.1.8 | Send amended or corrected DMV abstracts | Nowhere | — | Out of scope: traffic and criminal. |
| 14.1.9 | Process DMV confirmations and error messages | Nowhere | — | Out of scope: traffic and criminal. |
| 14.1.10 | Report DMV error messages | Nowhere | — | Out of scope: traffic and criminal. |
| 14.2.1 | Report adult and juvenile dispositions to the DOJ | Nowhere | — | Out of scope: criminal and juvenile. |
| 14.2.2 | Process DOJ confirmations and error messages | Nowhere | — | Out of scope: criminal and juvenile. |
| 14.3.1 | Exchange protective order data and forms with the state registry | Fits | req.protection, integration.registry, component.registry | The order image and reading other courts’ orders back aren’t stated, but the exchange is there. |
| 14.4.1 | Exchange court-ordered debt data with the tax board | Nowhere | — | Out of scope: court financials (delinquent debt collection). |
| 14.4.2 | Refer delinquent court-ordered debt to the tax board for collection | Nowhere | — | Out of scope: court financials (delinquent debt collection). |
| 14.4.3 | Refer debt for tax refund and lottery intercept | Nowhere | — | Out of scope: court financials (delinquent debt collection). |
| 14.4.4 | Receive the tax board’s case return notifications | Nowhere | — | Out of scope: court financials (delinquent debt collection). |
| 14.4.5 | Send collection recall notices to the tax board | Nowhere | — | Out of scope: court financials (delinquent debt collection). |
| 14.4.6 | Send collection update notices to the tax board | Nowhere | — | Out of scope: court financials (delinquent debt collection). |
| 14.5.1 | Exchange financial data with the branch’s financial system | Nowhere | — | Out of scope: court financials. |
| 14.5.2 | Send daily receipts deposit information | Nowhere | — | Out of scope: court financials. |
| 14.5.3 | Send disbursement requests | Nowhere | — | Out of scope: court financials. |
| 14.5.4 | Send monthly distribution information | Nowhere | — | Out of scope: court financials. |
| 14.5.5 | Exchange bad check information | Nowhere | — | Out of scope: court financials. |
| 14.6.1 | Take child support agency filings and return confirmations, conformed copies and hearing notices | Fits | integration.childsupport, req.efile, req.correspond |  |
| 14.7.1 | Import electronic traffic citations from highway patrol and local agencies | Nowhere | — | Out of scope: traffic. |
| 14.8.1 | Exchange dependency case filings and notices with social services | Nowhere | — | Out of scope: juvenile dependency. |
| 14.9.1 | Exchange prison sentencing information with corrections | Nowhere | — | Out of scope: criminal. |
| 14.10.1a | Exchange with the appellate court’s case management system | Nowhere | — | Out of scope: appeals (Board of Appeals domain). |
| 14.10.1b | Upload case documents to the appellate court’s document system | Nowhere | — | Out of scope: appeals (Board of Appeals domain). |

## Sources

- [D.C. Superior Court, Case Management System, RFP DCSC-19-RFP-0013](https://www.dccourts.gov/sites/default/files/solicitations/DCSC-19-RFP-0013-DC-Superior-Courts-Case-Management-System.pdf), District of Columbia Courts, October 18, 2018. The requirements are in Appendix J.11, “Functional and Technical Requirements”, in the [full solicitation package](https://www.dccourts.gov/sites/default/files/solicitations/DCSC-19-RFP-0013.zip).
- [Judicial Council of California, Court Case Management Systems for the Superior Courts of California, RFP TCAS-2017-05-JU](https://courts.ca.gov/request/rfp/court-case-management-systems-superior-courts-california-tcas-2017-05-ju), 2017, with [Exhibit 1, CMS Business and Functional Requirements](https://courts.ca.gov/documents/TCAS-2017-05-JU-Exhibit-1-CMS-Business-Functional-Requirements.xlsx).
