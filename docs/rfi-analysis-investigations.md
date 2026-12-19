# Testing Inspector General investigations against real procurements

The [Federal Inspector General investigations](../data/federal-investigations.json) model follows a complaint from the hotline to a closed case. This test reads two procurements for investigative case management systems item by item and asks where each item would land in the model.

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product, not the work. No domain model should hold these.

The verdicts describe the model as it was first written. Neither procurement was read before the model was written.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| [Department of Veterans Affairs Office of Inspector General, Office of Investigations Case Management Services, RFI VAOIG-RFI-26-0001](https://sam.gov/opp/4f1f04b4f3ae4f85aeaf39c663c04d58/view), Attachment 1, draft statement of work, section 1.b (March 20, 2026) | 31 | 9 | 9 | 5 | 8 |
| [South Carolina Office of the State Inspector General, Request for Bids for an Investigative Case Management System](https://oig.sc.gov/sites/oig/files/Documents/CMS_IFB_Final.pdf) (November 16, 2022) | 23 | 7 | 6 | 1 | 9 |
| **Total** | **54** | **16** | **15** | **6** | **17** |

The two documents come from opposite ends of the work. The VA OIG's Office of Investigations is staffed by special agents with full law enforcement authority who bring criminal and civil cases. Its statement of work replaces part of an older system and moves agents from paper to electronic case files, and it asks for law enforcement tools: subpoenas, evidence barcodes, grand jury protections, undercover operations and vehicles. South Carolina's State Inspector General has fifteen staff, no law enforcement authority and about 600 complaints a year. It is replacing a spreadsheet and network folders, so its list is about intake, routing, templates and keeping the file in order.

The core of the model fits both: a complaint comes in online or is entered by staff, gets a number, goes to the right person, is investigated, referred or closed, and the results are counted and published. The misses fall into four groups. Both offices want the hours spent on each case recorded, which the model left out. Both want templates for documents other than letters to complainants. Both want the case file organized as documents, not only as records of interviews and evidence. And the VA wants work requested from its own support units, such as forensics, tracked with its volume.

## What we changed

- **Letters and memoranda beyond the complainant.** req.correspond now drafts referral letters to agencies and each case's opening and closing memoranda from the same templates, filled from the complaint or case, which staff can sign, save as PDF and email. A Message now records its case and recipient (VA b.v, South Carolina 12).
- **Support requests and notes.** A request for help from a support unit, such as a forensic examination or data analysis, is now a task owned by someone in that unit, with the volume of work it involves. Closing a task records what it found as a note in the case. Task gains unit, volume and result (VA b.viii, b.x, b.xxvii and b.xxviii).
- **One name, found everywhere.** req.screen's check for related complaints now also runs whenever an agent adds a person to a case, allows for misspellings, and fills an employee's office, title and grade from the agency's personnel records (VA b.xxv and b.xxix).
- **Hours on each case.** The new req.time has every agent and support specialist record their weekly hours by case and activity, with time off cases recorded against its own category. The quarterly review shows a case's hours, and the statistics count hours by kind of case and field office. It adds a Time entry record, a form on the Case plan screen and a metric on the review (VA b.vii and b.xvi, South Carolina 10).
- **The case file as documents.** The new req.casefile keeps every document in the case file, filed by purpose: planning and supervision, interview notes and recordings, draft and final reports, administrative papers and confidential documents that only named people can open. Documents keep their original file with a hash, and scanned paper becomes searchable. It adds a Case document record and a Case file list to the Evidence and case file screen (South Carolina 14, VA b.xxii).
- **Discovery and original formats.** The agent can export the whole case file or selected documents and exhibits for discovery, in their original formats with an index, and the copies of an approved report carry exhibits such as video in their original formats (VA b.xxi, South Carolina 15).
- **Evidence barcodes.** req.evidence now prints a barcode label for each item, and scanning it with an agency phone records each transfer and inventory check in any office (VA b.xix).
- **Whole reports in public.** req.release now covers publishing the report itself, as South Carolina does, as well as a summary (South Carolina 21).
- **Time to the draft report.** The new measure "Business days from opening to the draft report" now guides req.findings, and a report records when it was drafted (South Carolina 11).
- **Counts by field office.** req.semiannual can now draw its counts, hours and cases opened by kind for any period, broken down by field office (VA b.vii).

## VA OIG, item by item

Section 1.b of the draft statement of work lists 31 core capabilities. The surrounding sections cover configuration, migration, security and support, which are platform matters.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| b.i | Role-based access that protects internal affairs cases, undercover and confidential sources and grand jury material | Fits | control.access, control.grandjury |
| b.ii | Open investigations, make referrals, conduct case reviews, close and track results | Fits | req.open, req.disposition, req.prosecution, req.progress, req.close |
| b.iii | Configurable workflows and approval levels | Fits | req.disposition sets the approving level, component.workflow routes approvals |
| b.iv | Audit trails of searches, case access and changes, by user | Fits | control.history |
| b.v | Templated letters and emails filled from any field, signed, saved as PDF and emailed | Awkward | req.correspond covered only letters to complainants. Now covers referral letters and case memoranda |
| b.vi | Keep an employee's role in a case after they transfer or retire | Platform | |
| b.vii | Reports the IG Act, Attorney General guidelines and CIGIE require, and counts of cases, hours, prosecutions and operations by unit | Awkward | req.semiannual had the IG Act counts but no hours or units. Now adds both |
| b.viii | Sub-modules where support groups receive and track requests, linked to the main case | Awkward | Only as tasks. req.task now covers requests to support units |
| b.ix | Advanced search of new and legacy files with sound-alike matching | Platform | |
| b.x | Internal support tickets for analysis, technical operations, subpoenas and desk support | Awkward | Same as b.viii |
| b.xi | Reports filled from case data, with exhibits attached and linked | Fits | req.findings links each fact to its interview or exhibit |
| b.xii | Manage techniques: subpoenas, overt and covert operations planning, consensual monitoring | Nowhere | req.subpoena holds subpoenas. Operations and monitoring are left out on purpose |
| b.xiii | Undercover and confidential source records, kept apart from other contacts | Nowhere | Left out with undercover operations. req.casefile now restricts a confidential document to named readers |
| b.xiv | Subpoena generator that builds, prints, links to the case and tracks, with a list of frequent recipients | Fits | req.subpoena |
| b.xv | Addresses that open a record without PII and never bypass access controls | Platform | |
| b.xvi | Track case hours, availability pay, training and fitness hours | Nowhere | Now req.time records case hours and other categories. Availability pay and fitness are left out |
| b.xvii | Certifications, training records and assigned equipment | Nowhere | Left out: these are about managing the agents, not the cases |
| b.xviii | Government vehicles, mileage and maintenance | Nowhere | Left out, as for b.xvii |
| b.xix | Evidence management with barcodes, several sites and phone scanning | Fits | req.evidence, which now names the barcode |
| b.xx | Integration with OIG, VA and outside systems through APIs | Platform | |
| b.xxi | Print, export and download whole cases for discovery and archiving | Awkward | req.prosecution gave prosecutors the report and evidence, not an export. Now exports the file for discovery |
| b.xxii | Upload media up to 10 GB, tag it and hash it | Fits | req.evidence hashes electronic evidence. req.casefile now does the same for documents |
| b.xxiii | Scan documents with optical character recognition | Platform | |
| b.xxiv | Mobile app for search and uploads | Platform | |
| b.xxv | Check names for duplicates on search and entry | Awkward | req.screen matched complaints to cases, not people entered in a case. Now checks every person added |
| b.xxvi | Link analysis, maps, alerts, timelines and dashboards | Platform | Alerts land on req.task's reminders |
| b.xxvii | Track forensic, eDiscovery and technical support work and its volume | Awkward | Same as b.viii. Task now records volume |
| b.xxviii | Investigative notes | Awkward | Notes lived only in interview memoranda. A closed task now records what it found |
| b.xxix | Fill fields from VA records such as the employee master file | Awkward | Person had an employee flag only. req.screen now fills an employee's details from personnel records |
| b.xxx | Licenses for outside reviewers | Fits | component.partners, for prosecutors and agency officials |
| b.xxxi | Room for artificial intelligence | Fits | Rechecked in format 0.39.0: the model now has four agents, for complaint intake, fraud patterns, interviews and evidence, and report drafting. |

## South Carolina, item by item

Section III lists the specifications and other requirements, and section II and the bid alternative describe the office's work. The training, installation and support services are left out.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 1 | A perpetual license for 15 concurrent users | Platform | |
| 2 | Installed on the office's own network, because the data is classed as restricted | Platform | |
| 3 | Processes of an inspector general without law enforcement that does administrative investigations | Fits | The case's kind can be administrative, and the variation describes such offices |
| 4 | Configurable to the office's processes | Platform | |
| 5 | Encryption at rest to FIPS 140-2 | Platform | |
| 6 | Convert the historical complaint spreadsheet | Platform | |
| 7 | Automatic case numbers for complaints from the website | Fits | req.report, integration.web |
| 8 | Manual entry with case numbers for hotline, email, walk-in and leadership referrals | Fits | req.report, where staff enter calls and mail on the same form |
| 9 | Route complaints to designated staff for disposition, referral or investigation | Fits | req.screen, req.disposition |
| 10 | Track complaint and investigative activity, with time tracking and progress notices to management | Awkward | Progress landed on req.task and req.progress, time nowhere. Now req.time |
| 11 | Days from receipt to disposition, and business days from opening to the draft report | Awkward | measure.disposed covered the first. The second is now measure.draft |
| 12 | Templates for opening and closing documents, reports and referral letters | Awkward | Same as VA b.v |
| 13 | Many file formats in the case file | Platform | |
| 14 | Organize documents by purpose, such as drafts, interview notes, recordings and confidential documents | Awkward | The file held records, not documents. Now req.casefile |
| 15 | Send documents to agencies in their original formats | Awkward | Same as VA b.xxi. req.approve now sends exhibits in their original formats |
| 16 | Rename fields and add custom fields | Platform | |
| 17 | Search every field and the text of documents | Platform | |
| 18 | Standard and ad hoc reports | Platform | |
| 19 | A hosted complaint form that sends complaints in with a number and routes them | Fits | component.portal, req.report |
| 20 | Some referrals to agencies need feedback on what they did | Fits | req.refer, req.inquiry, req.sufficiency |
| 21 | Publish investigative reports on the website | Awkward | req.release published summaries. It now covers whole reports |
| 22 | Report results to the Governor and legislative leaders | Fits | req.semiannual, with the legislature in place of Congress |
| 23 | Proactive risk assessments and program reviews | Nowhere | Left out with audits, inspections and evaluations |

## Left out

| Item | Why |
| --- | --- |
| Undercover operations, consensual monitoring and confidential source files (VA b.xii, b.xiii) | These are law enforcement techniques with their own approvals under the Attorney General's guidelines. They would make a pack for offices with law enforcement authority, not part of the core every office shares. |
| Agents' availability pay, fitness hours, certifications, equipment and vehicles (VA b.xvi, b.xvii, b.xviii) | These manage the agents, not the cases. They belong with personnel and asset management. |
| Risk assessments and program reviews (South Carolina 23) | These are reviews like audits and evaluations, which the model leaves out. |
| Background investigations, which the VA's Office of Investigations also runs | They are a domain of their own, listed in the backlog. |

A third procurement, the Department of Energy OIG's sources sought notice for a case management system covering investigations and the hotline (89303026NIG000059, April 2026), is posted publicly on SAM.gov, but its attachments are marked Controlled Unclassified Information, so we didn't use them.

## After the test

Later in December 2026 we compared the model with the Inspector General mission in Enterprise Blueprints, the earlier project this library replaces. That added several things neither procurement asked for:

- reprisal complaints from employees of contractors and grantees, with their 180-day findings and the agency head's decision on relief, and a whistleblower protection coordinator
- an outcome for findings that hold up, measured by challenged findings upheld, reports approved the first time and the peer review of closed case files
- the seven-day letter for a serious problem, and the report to the agency head when the agency refuses or delays records
- proactive cases opened from leads in the agency's payment, contract and grant data
- a caseload view of each agent's open cases and the cases that have stalled
- smaller points: consulting a prosecutor early, keeping the closed file under the records schedule, marking privileged documents and keeping hotline text out of web analytics

No verdict above changes. VA b.vii, the reports CIGIE requires, now also lands on req.peerreview, and VA b.xxvi's alerts and dashboards on req.caseload's view of stalled cases. South Carolina 23 stays left out: its risk assessments review programs, as audits do, while the new leads look for fraud in payment data. A procurement that tracks whistleblower reprisal investigations would test the new process.

## Reprisal, against the Defense Department's manual

No public procurement covers reprisal investigations. Searches in December 2026 found none with readable requirements, and the Homeland Security Inspector General's 2022 RFI turned out to be for an audit tool. So we tested the reprisal process against the Defense Department Inspector General's [Administrative Investigations Manual](https://www.dodig.mil/Portals/48/Documents/Components/AI/AI%20Manuals/AI%20Manual%20ALL%20-%20Final%2012-06-2024.pdf) instead. This is a manual, not a procurement: it describes how one office does the work, not what a system must do. Its Whistleblower Reprisal Investigations directorate handles reprisal against employees of Defense contractors and grantees under 10 U.S.C. 4701, the Defense twin of 41 U.S.C. 4712, which the model follows.

We read the parts that bear on reprisal: intake (chapter 2), planning (3), the elements of every investigation (4.3), reports and tentative conclusions (6), closure (7) and oversight (8). The 26 items split into 14 fits, 9 awkward and 3 with nowhere to go. We fixed every awkward item and two of the misses.

**What fit.** The 180-day deadline and the reminder at 150 days, the extension, confidentiality, recusals, interviews, evidence, the case file and the closure letters all landed where they were.

**What we changed.**

- **Intake.** The coordinator now talks with the employee to clarify the complaint, asks for their documents and records whom the disclosure was made to. req.rights lists the recipients the law protects and flags a disclosure made to anyone else. The Reprisal complaint record gains disclosedTo.
- **The test for reprisal.** req.reprisal now weighs how soon the harm followed the disclosure, the knowledge and motive of the people who acted, how the employer treated others, and the employer's evidence. Its rule states the standards of proof that 41 U.S.C. 4712(c)(6) applies, and forbids referring a reprisal complaint to the agency.
- **Relief.** The Inspector General follows up on an order until the employer complies.
- **Every investigation.** The special agent in charge approves the investigative plan before the first interview, and the Investigation record gains planApprovedAt. Counsel reviews every reprisal report. In an administrative case, the subject of a substantiated allegation sees the tentative conclusions and has two weeks to respond.

**One difference remains.** The manual counts the three years to file from when the employee learned of the action. 41 U.S.C. 4712 counts them from the reprisal itself, so the model keeps that.

**Still untested.** The manual says nothing about proactive leads from agency data or the seven-day letter. Its peer review is a colleague reading a draft report, not CIGIE's review of a whole office, so it doesn't test the model's peer review either.

| Section | What the manual requires | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 2.4.4.1 | Covers employees of contractors, subcontractors, grantees, subgrantees and personal services contractors | Fits | req.rights, record: Reprisal complaint |  |
| 2.4.4.2 | A complaint is filed within three years | Fits | req.rights | The model follows 41 U.S.C. 4712, which counts three years from the reprisal. The Defense Department counts from when the employee learned of it. |
| 2.3.2 | A supervisor assigns each complaint to an investigator | Fits | req.disposition, req.open | A decision on a reprisal complaint goes to the Assistant Inspector General. |
| 2.3.2 | Check the complainant is covered, and review each disclosure, whom it went to and when, and each action taken | Awkward, fixed | req.rights, record: Reprisal complaint | The coordinator recorded the disclosure but not whom it was made to. The record gains disclosedTo. |
| 2.3.2 | Acknowledge the complaint and hold a clarification interview | Awkward, fixed | req.rights | The complaint was acknowledged like any other, but no one talked with the employee to clarify it. The coordinator now does. |
| 2.3.2 | Ask the complainant for any documents they hold | Awkward, fixed | req.rights | Same change. |
| 2.4.4.3 | A prima facie allegation: a protected disclosure, real or perceived, an action that would dissuade a reasonable employee, and a contributing factor | Fits | req.reprisal |  |
| Table 2.4.4.a | The kinds of disclosure the law protects, and the people it must be made to | Awkward, fixed | req.rights | req.rights now lists the recipients the law protects, and flags a disclosure made to anyone else. |
| 2.4.4.3 | Causation: timing, knowledge and motive, how others were treated, and the employer's evidence | Awkward, fixed | req.reprisal | The agent now weighs each one. |
| 2.3.2, 8.1 | The standards of proof: a preponderance of the evidence for a contributing factor, and clear and convincing evidence for the employer's defense | Nowhere, fixed | req.reprisal | 41 U.S.C. 4712(c)(6) applies the same burdens, from 5 U.S.C. 1221(e). The rule now states them. |
| 2.5 | A contractor reprisal complaint is never referred outside the Inspector General, and dismissing it needs management approval | Awkward, fixed | req.reprisal, req.disposition | Approval fit. The rule now forbids referring a reprisal complaint to the agency. |
| 2.6 | Tell the chain of supervision about high-interest matters, such as senior officials | Fits | req.screen, req.disposition |  |
| 2.7.3 | Notify people of the investigation without naming the complainant or witnesses | Fits | req.confidential, req.correspond, control.identity |  |
| 3.1 | An investigative plan, approved before fieldwork: subjects, allegations, standards and their elements, evidence, witnesses and milestones | Awkward, fixed | req.task, record: Investigation | The plan was there as the case's focus, violations, elements and tasks, but no one approved it. The special agent in charge now does, before the first interview. |
| 1.6 | Recusals | Fits | req.conflict |  |
| 4.3.2 | Confidentiality for complainants and sources | Fits | control.identity, req.confidential |  |
| 4.3.4–4.3.6 | Interview the complainant first and the subject always, with sworn, recorded testimony | Fits | req.interview |  |
| 4.3.7–4.3.8 | Support every finding with evidence, referenced to its source | Fits | req.findings | The drafting assistant links each fact to its interview or exhibit. |
| 4.3.9 | A legal sufficiency review of every final report | Awkward, fixed | req.approve | Counsel reviewed only reports that might go to court. Counsel now also reviews every reprisal report. |
| 4.3.10, 6.6 | Send the subject the tentative conclusions, with two weeks to respond, and answer the response in the report | Nowhere, fixed | req.findings | Added for administrative cases. |
| 6.4 | Peer, supervisor, editor and quality reviews of each draft report | Fits | req.approve | Each return is recorded and counted. |
| 7.3 | Closure letters: the redacted report to the complainant, a memorandum to officials | Fits | req.reprisal, req.approve |  |
| 7.6.1.6, 8.4.2 | 180-day letters, with a reminder at 150 days | Fits | req.reprisal |  |
| 8.4.3 | Follow up on remedies and corrective actions until they are done | Awkward, fixed | req.relief | The decision was recorded, but no one followed up. The Inspector General now follows up until the employer complies. |
| 7.6 | A case file organized in folders by purpose | Fits | req.casefile |  |
| 8 | Oversee other Inspectors General's reprisal investigations | Nowhere |  | Left out: a department Inspector General overseeing its components' offices is a role most offices don't have. |

## Sources

- [VA OIG, Office of Investigations Case Management Services, RFI VAOIG-RFI-26-0001](https://sam.gov/opp/4f1f04b4f3ae4f85aeaf39c663c04d58/view), with Attachment 1, the draft statement of work dated March 20, 2026.
- [South Carolina Office of the State Inspector General, Request for Bids for an Investigative Case Management System](https://oig.sc.gov/sites/oig/files/Documents/CMS_IFB_Final.pdf), issued November 16, 2022.
- [Defense Department Office of Inspector General, Administrative Investigations Manual](https://www.dodig.mil/Portals/48/Documents/Components/AI/AI%20Manuals/AI%20Manual%20ALL%20-%20Final%2012-06-2024.pdf), September 23, 2022, revised December 6, 2024. A manual, not a procurement.
- [41 U.S.C. 4712](https://www.law.cornell.edu/uscode/text/41/4712), enhancement of contractor protection from reprisal for disclosure of certain information.
