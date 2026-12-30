# Testing the Ethics and financial disclosure model against real procurements

Ethics and financial disclosure became a core domain in December 2026. It covers who has to report their finances, the reports, the review, conflicts and how they are settled, recusals, advice, gifts, outside work, public copies and running the program. We wrote it from the federal rules on disclosure and conduct, an outside review of Homeland Security’s program and the reporting laws of South Carolina and Florida, then mapped eight procurements onto it, item by item, using the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product or the contract, not the work. No domain model should hold these.

The verdicts describe the model as it stood before the test, at commit b31f01d. We found the documents after writing the model, so this test checks prediction as well as coverage.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| Department of Housing and Urban Development, online filing of OGE Form 450, OGE450 (March 2021), specific tasks | 20 | 7 | 6 | 1 | 6 |
| AmeriCorps, software to process OGE Form 450, 95332A22Q00006 (July 2022) | 26 | 12 | 2 | 0 | 12 |
| Department of Justice, Confidential Financial Disclosure Report, 15JPSS24N00000060 (July 2024) | 20 | 10 | 5 | 0 | 5 |
| Office of the National Coordinator for Health IT, Ethics Program Support, 13-233-SOL-00420 (July 2013) | 10 | 7 | 2 | 1 | 0 |
| National Library of Medicine, Ethics Program Support, RFQ-NLM-2012-365-SRE (June 2012) | 13 | 5 | 4 | 3 | 1 |
| City of San Diego, Electronic Filing System, RFP 10089693-21-S (July 2020), scope of work | 24 | 6 | 7 | 5 | 6 |
| California Department of Parks and Recreation, electronic system for Form 700, C25066006 (April 2026) | 15 | 6 | 3 | 2 | 4 |
| HUD Office of Inspector General, OGE 450 filer software, 47QACA-OGE-450-Filer (July 2026) | 15 | 5 | 2 | 0 | 8 |
| **Total** | **143** | **58** | **31** | **12** | **42** |

The filing and review of a report held up well. Starting from last year’s answers, comparing two years, asking and answering, certifying, chasing late reports and keeping records all fit, in federal and California documents alike. No document asked for a way to settle a conflict or keep track of a recusal, so this test says nothing about those parts of the model.

The misses were around the edges of a report. The model couldn’t say which jobs report, who reviews which office, what the agency forbids everyone to own, or whether the office’s own work was right.

Five of the eight documents ask for a system for one form. The two from Health and Human Services ask for people to do an ethics office’s work, and they found what the systems didn’t: the yearly report on outside work and a review of the program itself. They are more than ten years old, but the rules behind them still stand.

San Diego and California State Parks tested the model against a state’s rules. Most of the state’s work fit, because dates, fees and openness were already settings. California adds two things that a federal agency doesn’t have: an adopted list of the positions that report, and reports posted online.

## What we changed in the Ethics model

- **The jobs that report.** A new requirement, req.positions, and a new Filing position record keep one list of the jobs that report. Each entry has the position number, the report, the reason and what its holder discloses, and the office checks the list every year. California requires this list, and calls it a conflict of interest code. A federal agency makes the same decision for confidential reports (State Parks 2 and c).
- **What the agency’s rules forbid.** A new requirement, req.prohibited, and a new Prohibited holding record cover interests that nobody at the agency may own, whatever their job. HUD’s own rule, 5 CFR 7501.104, gives 30 days to report one and 90 to give it up. A recusal doesn’t settle it (HUD 5.1.4.2).
- **What a holding is.** req.compare now looks up whether shares are publicly traded and whether a fund is diversified, because the rules treat each one differently. Only the names of companies and funds go to the market data service (HUD 5.1.4.1).
- **Who covers each office.** A new requirement, req.coverage, and a new Reviewer assignment record say who reviews, who certifies and who helps people file in each office. A signed report goes to the right reviewer, a reviewer opens only their own offices’ reports, and the helper sees who has filed and nothing more (HUD 5.1.3.b and 5.1.4.6; AmeriCorps 5g; Justice 17; San Diego F7 and F9).
- **The year’s outside work.** A new requirement, req.outsidereport, and a new Outside work report ask each person with an approval what the work became. 5 CFR 5502.102 requires this at Health and Human Services by February 28 (ONC C.4.3).
- **Checking the office’s own work.** Ethics now adopts the shared quality review pattern, so someone who took no part checks a random sample of finished work each quarter. A second requirement, req.selfreview, reviews the procedures and the files, and gives each problem an owner and a date (NLM 4.1.a, 4.1.b, 4.1.c, 4.2.b and 4.3.b).
- **Paper, attachments and notes.** req.fill now takes a document with the report. req.check now takes a report on paper, with the scan kept as the signed copy, and keeps a reviewer’s notes in a Review note record (NLM 4.3.a; San Diego C6 and F8; Justice 13 and 14; State Parks f.2).
- **Corrected reports.** req.question now lets a reviewer ask for a corrected report, from one person or from everyone who made the same mistake (San Diego C5b).
- **Forms, dates and letters.** In req.rules, a kind of report now has an edition of its form, and can be due more than once a year. In req.correspond, the ethics official can change a letter’s wording and timing, but can’t take out a part the rules require (HUD 5.1.3.c, 5.1.4.9 and 5.1.4.11; AmeriCorps 5m; Justice 4; HUD OIG 3.3 and 3.9; San Diego C4a).
- **Reports online.** In req.copy, a kind of report can be posted online where the law allows, with the person’s signature, address, phone number and email taken out. The public can search by name, office or year, and by an earlier name. Federal public reports are still sent on request (San Diego C2b and F11; State Parks i).
- **Events, awards and training.** req.gift now asks for the facts behind an invitation or an award that needs a written decision first. req.program now takes the training count from Learning and development (ONC C.4.6 and C.4.5).

## What we left out

- **Campaign finance and lobbying.** San Diego’s system also takes campaign and lobbyist reports, and tracks lobbyist fees. Those come from candidates and lobbyists, under other laws, and the domain leaves them out (San Diego C1, C7 and C8).
- **Sending reports to the state.** San Diego wanted reports sent on to the state commission. The commission’s [2026 fact sheet](https://www.fppc.ca.gov/siteassets/documents/tad/filing_officer/form_700/fact_sheets/sei_fo_state_fact_sheet_final.pdf) says that agencies no longer send it copies, and that people who file with it use an electronic system it runs or has certified. The model already tracks reports kept in another system (San Diego C3).
- **Deleting reports with no one looking.** Justice wants old reports deleted automatically. The model lists each one when its period ends, and a person approves it, because an investigation can need a report that no one marked (Justice 9).
- **Replies to Congress.** The model finds the records for a reply. Writing it belongs to Executive correspondence, a domain we plan to add (NLM 4.2.d).
- **Locked viewing computers.** State Parks wants computers where the public can read full reports. That is how one office sets up a room (State Parks j).
- **Disclosure for a security clearance.** The FBI’s request of January 2025 and the National Geospatial-Intelligence Agency’s of January 2020 are about the finances of people with access to classified information, under Executive Order 12968. That work belongs to Personnel vetting, so we didn’t score them here.
- **Other documents we didn’t score.** The FDA’s notice of August 2024 names five task areas and doesn’t describe them. Arkansas’s 2016 request is for campaign finance. Notices from Transportation, Veterans Affairs and the National Transportation Safety Board ask for the same kind of system as those above. The sites that hold the Maryland courts’ request and San José’s contract don’t allow automated reading.
- **The product and the contract.** Hosting, sign-in, accessibility, availability, support, user training, data migration, project management and fees describe the product or the contract, not the work.

## HUD, online filing of OGE Form 450

HUD’s Office of General Counsel posted this sources sought notice on March 24, 2021, with a draft Performance Work Statement dated March 21, 2017. About 2,800 employees file. We scored section 5, Specific Tasks. The letters under 5.1.3 and the numbers under 5.1.4 are ours, in the order of the text.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 5.1 | Keep the system available from 7:00 a.m. to 8:00 p.m. on working days | Platform | — | |
| 5.1.1 | Host it on a FedRAMP certified cloud | Platform | — | |
| 5.1.2 | Keep six years of reports under the records schedule | Fits | req.retain | |
| 5.1.3.a | Give each person their own account, with more access for reviewers | Fits | control.access | |
| 5.1.3.b | Let administrators add or remove the role of reviewer | Awkward | req.caseload | Reports could move between reviewers, but nothing recorded who the reviewers were. |
| 5.1.3.c | Let administrators change the text of automated notices | Awkward | req.correspond | There were templates, and no one could change them. |
| 5.1.4.1 | Look up publicly traded stocks and mutual funds | Awkward | req.compare | The model named the $15,000 limit for publicly traded shares, but couldn’t tell which shares are. |
| 5.1.4.2 | List prohibited holdings, to flag possible conflicts | Nowhere | — | The model looked only for conflicts with a person’s own work. HUD’s rules forbid some holdings outright. |
| 5.1.4.3 | Compare a person’s reports from year to year | Fits | req.check | |
| 5.1.4.4 | Let ethics officials review and sign online | Fits | req.certify | |
| 5.1.4.5 | Show the status of reports, to balance work between reviewers | Fits | req.caseload | |
| 5.1.4.6 | Send a signed report to the right legal office | Awkward | req.open | A report had a reviewer, but nothing said which one covers which office. |
| 5.1.4.7 | Save or print a report as a PDF | Platform | — | |
| 5.1.4.8 | Send notices when a report is due, filed and certified | Fits | req.chase, req.correspond | |
| 5.1.4.9 | Let administrators word the notices | Awkward | req.correspond | As 5.1.3.c. |
| 5.1.4.10 | Show the form’s instructions to the person | Fits | req.fill | |
| 5.1.4.11 | Update the form when the Office of Government Ethics does | Awkward | req.rules | A kind of report had dated rules, but no edition of its form. |
| 5.2 | Manage the project, with a kickoff and quarterly meetings | Platform | — | |
| 5.3 | Train administrators, reviewers and filers to use the system | Platform | — | |
| 5.4 | Hand over all the data on request | Platform | — | |

## AmeriCorps, software to process OGE Form 450

AmeriCorps posted this solicitation on July 26, 2022, for about 380 filers. We scored Attachment A, the Specifications Document: its five performance measures in section 4, its list in section 5 and the three topics in section 11. The numbers in sections 4 and 11 are ours. Section 3 says the same in one sentence.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 4.1 | Be available on working days from 7:00 a.m. to 9:00 p.m. | Platform | — | |
| 4.2 | Load pages and reports quickly | Platform | — | |
| 4.3 | Be easy to use | Platform | — | |
| 4.4 | Capture data accurately, and help people avoid bad entries | Fits | req.fill | |
| 4.5 | Answer support requests within 12 to 48 hours | Platform | — | |
| 5a | File, certify, track and report on the form | Fits | req.fill, req.certify, req.program | |
| 5b | Host it on a FedRAMP certified cloud | Platform | — | |
| 5c | Give accounts to 380 filers, 5 reviewers and 5 administrators | Platform | — | |
| 5d | Support every kind of user | Platform | — | |
| 5e | Train users every year | Platform | — | |
| 5f | Guide people at each step of filing, review and certification | Fits | req.fill, req.check | |
| 5g | Create and close accounts, change who files, and add or remove reviewers and certifiers | Awkward | req.whoreports | The model covered who files. It didn’t record who reviews and certifies. |
| 5h | Assign new and yearly reports, and track them | Fits | req.open | |
| 5i | Bring last year’s answers into this year’s report | Fits | req.fill | |
| 5j | Compare this year’s report with last year’s | Fits | req.check | |
| 5k | Lead filers and reviewers through the right steps | Fits | req.fill, req.question | |
| 5l | Search filers by name, position, status and first day | Fits | req.whoreports | |
| 5m | Let administrators write email templates, and send them by hand or on a trigger | Awkward | req.correspond | As HUD 5.1.3.c. |
| 5n.i | Give the data for the yearly questionnaire, such as days to review and to certify | Fits | req.program | |
| 5n.ii | List everyone who files | Fits | req.whoreports | |
| 5n.iii | List every report filed in a year, with its dates and reviewers | Fits | req.program | |
| 5o | Leave the agency the owner of its data | Platform | — | |
| 5p | Keep records for their schedule, and say when they can be destroyed | Fits | req.retain | |
| 11.1 | Don’t share or sell the agency’s data | Platform | — | |
| 11.2 | Meet Section 508 | Platform | — | |
| 11.3 | Protect the data and follow the agency’s security rules | Platform | — | |

## Department of Justice, Confidential Financial Disclosure Report

Justice posted this request for information on July 5, 2024. Its notice lists 20 needs for a department-wide system. The numbers are ours, in its order.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 1 | Sign in with the government identity card | Platform | — | |
| 2 | Be authorized by FedRAMP | Platform | — | |
| 3 | Comply with Section 508 | Platform | — | |
| 4 | Provide the current edition of the form | Awkward | req.rules | As HUD 5.1.4.11. |
| 5 | Work from any place with internet access | Platform | — | |
| 6 | Encrypt the data | Platform | — | |
| 7 | Tell people what to report in each section, and how | Fits | req.fill | |
| 8 | Save each version of a report | Fits | req.fill | |
| 9 | Delete reports automatically after their period, with a way to hold some | Awkward | req.retain | The model holds and lists them, but a person approves each disposal. |
| 10 | Report by date, filer, reviewer or due date | Fits | req.caseload | |
| 11 | Fill in a yearly report from the last one | Fits | req.fill | |
| 12 | Collect the answers through an interview | Fits | req.fill | |
| 13 | Let reviewers comment on a report | Awkward | req.question | They could ask the person a question, but not leave a note for the next reviewer. A screen mentioned notes that no record kept. |
| 14 | Let people attach documents to a report | Awkward | req.question, req.proof | They could attach one to an answer or as proof, but not to the report. |
| 15 | Separate the certified reports that have nothing to report | Fits | req.fill | The report says so. |
| 16 | Let reviewers change the list of filers and reports | Fits | req.whoreports, req.open | |
| 17 | Limit field ethics officials to reports from their own offices | Awkward | control.access | Access followed the assigned reviewer, but no record tied a reviewer to an office. |
| 18 | Keep records for the required time, even after a person leaves | Fits | req.whoreports, req.retain | |
| 19 | Destroy records that are no longer required | Fits | req.retain | |
| 20 | Give hints during filing and review | Fits | req.fill, req.check | |

## Office of the National Coordinator for Health IT, Ethics Program Support

This Health and Human Services office asked in July 2013 for an ethics specialist, not a system. We scored the ten tasks in section C.4 of its statement of work.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| C.4.1 | Collect, track and follow up on confidential reports | Fits | req.open, req.chase, req.check | |
| C.4.2 | Collect, track and follow up on public reports | Fits | req.open, req.chase, req.check | Their dates come from the government-wide system. |
| C.4.3 | Collect, track and follow up on yearly reports of outside activities | Nowhere | — | An approval had an end date, but no one said each year what the work had been. |
| C.4.4 | Collect, track and follow up on requests for outside activities | Fits | req.askoutside, req.decideoutside | |
| C.4.5 | Help with the yearly report on ethics training | Awkward | req.program | Learning and development assigns the training. The program’s report didn’t draw on it. |
| C.4.6 | Review official duty activities, outside activities, awards, widely attended gatherings and gifts | Awkward | req.gift, req.advice | Gifts and outside work fit. An event or an award needs a written decision before the person accepts, and the gift report didn’t ask for the facts. |
| C.4.7 | Review travel documents for ethics | Fits | req.gift | |
| C.4.8 | Answer staff’s questions | Fits | req.advice | |
| C.4.9 | Prepare other reports | Fits | req.program | |
| C.4.10 | Give presentations on ethics | Fits | step.set-filing | It leads to Learning and development, which runs the training. |

## National Library of Medicine, Ethics Program Support

The library posted this combined synopsis and solicitation on June 15, 2012, and last updated it on June 27. It asks for about 100 hours of help over a year. We scored its three task areas. The letters are ours.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 4.1.a | Review the program’s procedures, actions and files against the rules, before an outside review | Nowhere | — | The rules in the model said that the ethics official evaluates the program. No step did it. |
| 4.1.b | Evaluate the analyses, recommendations and decisions the staff made | Nowhere | — | The shared quality review pattern does this, and Ethics hadn’t adopted it. |
| 4.1.c | Write a report of the findings | Nowhere | — | As 4.1.a. |
| 4.2.a | Review disclosure reports and outside activities | Fits | req.check, req.decideoutside | |
| 4.2.b | Develop written procedures | Awkward | req.rules | The rules on dates were kept current, and the procedures had no home. |
| 4.2.c | Review other ethics documents | Fits | req.waiver, req.gift | |
| 4.2.d | Prepare responses to the Department and Congress | Awkward | req.recordsearch | The model finds the records. It doesn’t write the reply. |
| 4.2.e | Research questions from managers and employees | Fits | req.advice | |
| 4.2.f | Prepare general guidance | Fits | req.advice | An answer can become a common question. |
| 4.2.g | Develop training aids and help with sessions | Fits | step.set-filing | As ONC C.4.10. |
| 4.3.a | Enter ethics documents in the system | Awkward | req.notice, req.fill | A filer could be added by hand, but a paper report had no way in. |
| 4.3.b | Check that the data is correct | Awkward | req.check | The reviewer checks one report. No one checked the finished files. |
| 4.3.c | Help users with the system | Platform | — | |

## City of San Diego, Electronic Filing System

The city issued this request around July 22, 2020, to replace or renew the system where up to 2,500 people a year file California’s Form 700, along with campaign and lobbyist reports. We scored sections C and F of Exhibit B, the Scope of Work. C1 to C8 follow its own numbers, and the letters are ours. F2, F3, F4 and F6 repeat C and are scored there, and F5 also covers C’s analytics dashboard. Section D describes the current system. Sections G to M set technical standards and service levels.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| C1 | File campaign disclosure forms | Nowhere | — | Outside the domain. |
| C2a | File reports on taking office, each year, on moving and on leaving | Fits | req.open, req.fill | |
| C2b | Let the public see redacted reports online | Awkward | req.copy | Anyone could ask for a report. None was posted. |
| C3 | Send reports on to the state commission | Awkward | component.filing | The interface reads dates from an outside system. It doesn’t send reports to one. |
| C4a | File the local gift report, twice a year | Awkward | req.rules | A kind of report had one yearly date. |
| C4b | Carry answers from one report to the next | Fits | req.fill | |
| C5a | Track reports, work out due dates and send reminders | Fits | req.open, req.chase | |
| C5b | Send amendment letters by mass email | Awkward | req.question | A reviewer could ask one person a question, but not ask for a corrected report. |
| C6 | Scan reports that weren’t filed online | Nowhere | — | The model had no way to take a paper report. |
| C7 | File lobbyist forms | Nowhere | — | Outside the domain. |
| C8 | Track payments of lobbyist fees | Nowhere | — | Outside the domain. |
| C-a | Disclose personal information only as the law allows | Fits | control.public | |
| C-b | Move in the filings since 2004 | Platform | — | |
| F1 | Be delivered as a cloud service | Platform | — | |
| F5 | Give staff a dashboard, and reports they can export | Fits | req.caseload | |
| F7 | Let a liaison see a department’s reports, without changing anything | Nowhere | — | A supervisor heard that a report was late. No one in an office could see who still had to file. |
| F8 | Keep notes and attachments with a filer | Awkward | req.check | As Justice 13 and 14. |
| F9 | Add and change departments | Awkward | req.whoreports | A filer’s office was text, and nothing followed when an office changed. |
| F10 | Add and retire filers | Fits | req.whoreports | |
| F11 | Let the public search, even when a person has changed their name | Awkward | req.copy | The page found an official to ask about. It didn’t search reports or earlier names. |
| F12 | Provide setup, training and support | Platform | — | |
| F13 | Keep the city’s web address | Platform | — | |
| F14 | Meet accessibility standards | Platform | — | |
| F15 | Work on a phone | Platform | — | |

## California Department of Parks and Recreation, electronic system for Form 700

The department asked for quotes by April 21, 2026. We scored section 2 of Exhibit A, the Statement of Work: its opening, scored as item 2, and its list from a to k. The numbers under d and f are ours. The seven terms under k are contract terms.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 2 | Automate the tasks of the agency’s conflict of interest code | Nowhere | — | The code lists the positions that file and what each discloses. The model recorded a reason for each person, and no list of jobs. |
| a | Set up, host, support and maintain the system | Platform | — | |
| b | Keep the department’s data confidential | Platform | — | |
| c | Track filers by their position number | Awkward | req.whoreports | The model kept a position’s title. |
| d.1 | Tell people before the yearly deadline | Fits | req.chase | |
| d.2 | Write to people who didn’t file, for yearly reports and on taking or leaving office | Fits | req.chase, req.correspond | |
| d.3 | Run status reports | Fits | req.caseload | |
| e | Store, find and print reports | Fits | component.ethicsfile | |
| f.1 | Let people create, sign and file online | Fits | req.fill | |
| f.2 | Include their documents | Awkward | req.question, req.proof | As Justice 14. |
| g | Track ethics training every two years | Fits | step.set-filing | It leads to Learning and development, which tracks each completion. |
| h | Work on a phone | Platform | — | |
| i | Show redacted reports to the public, without redacting by hand | Awkward | req.copy | As San Diego C2b. |
| j | Show full reports on locked computers | Nowhere | — | |
| k | Pay the state commission’s $1,000 application fee | Platform | — | |

## HUD Office of Inspector General, OGE 450 filer software

The General Services Administration posted this sources sought notice for HUD’s Inspector General on July 27, 2026. The numbers under section 3 are ours, in the order of its one sentence. Sections 4 to 6 each count once. Sections 1, 2 and 7 describe the purpose and the contract.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 3.1 | Control access by role | Fits | control.access | |
| 3.2 | Route reports online | Fits | req.check, req.certify | |
| 3.3 | Let staff configure notices | Awkward | req.correspond | As HUD 5.1.3.c. |
| 3.4 | Give dashboards and reports | Fits | req.caseload, req.program | |
| 3.5 | Keep an audit log | Fits | control.history | |
| 3.6 | Keep records for their schedule | Fits | req.retain | |
| 3.7 | Import and export the government’s data | Platform | — | |
| 3.8 | Stay available | Platform | — | |
| 3.9 | Update the form each year | Awkward | req.rules | As HUD 5.1.4.11. |
| 3.10 | Administer users | Platform | — | |
| 3.11 | Provide a help desk | Platform | — | |
| 3.12 | Help move to the next contract | Platform | — | |
| 4 | Protect the data in an approved cloud | Platform | — | |
| 5 | Train and support users | Platform | — | |
| 6 | Manage the project | Platform | — | |

## Sources

- [Online OGE-450 filing system, OGE450](https://sam.gov/opp/9207d209953b472b97207d510344a9fd/view): Department of Housing and Urban Development, posted March 24, 2021, with the draft Performance Work Statement.
- [Software to process OGE Form 450, 95332A22Q00006](https://sam.gov/opp/2ba898746f304ac2a4d7cbc9792d1b26/view): AmeriCorps, posted July 26, 2022, and amended August 2, 2022.
- [Confidential Financial Disclosure Report (OGE Form 450), 15JPSS24N00000060](https://sam.gov/opp/73b6036c4b314e069e881c8f1a1c1892/view): Department of Justice, posted July 5, 2024.
- [Ethics Program Support, 13-233-SOL-00420](https://sam.gov/opp/d82f4c7037d10f108f4cb4c393f58bc4/view): Office of the National Coordinator for Health Information Technology, July 2013.
- [NLM Ethics Program Support, RFQ-NLM-2012-365-SRE](https://sam.gov/opp/7280a41cf984b9fab8157285438499f7/view): National Library of Medicine, posted June 15, 2012, and updated June 27, 2012.
- [Electronic Filing System for California FPPC forms, RFP 10089693-21-S](https://www.sandiego.gov/sites/default/files/57_10089693-21-s_electronic_filing_system.pdf): City of San Diego, the contract, with the scope of work from the request issued around July 22, 2020.
- [Electronic Systems to Automate Tasks (Form 700), C25066006](https://media.governmentnavigator.com/media/bid/1775668078_Request_for_Quotation_%28RFQ%29_IT_Services_-_Form700.pdf): California Department of Parks and Recreation, quotes due April 21, 2026.
- [OGE 450 Filer Software, 47QACA-OGE-450-Filer](https://sam.gov/opp/4648634e99044937b6be489ea98f3e66/view): General Services Administration for HUD’s Office of Inspector General, posted July 27, 2026.
- [5 CFR 2635.403](https://www.govinfo.gov/content/pkg/CFR-2026-title5-vol3/xml/CFR-2026-title5-vol3-sec2635-403.xml), interests an agency’s rules forbid, read December 30, 2026.
- [5 CFR 7501.104](https://www.govinfo.gov/content/pkg/CFR-2026-title5-vol3/xml/CFR-2026-title5-vol3-sec7501-104.xml), what HUD employees can’t own, read December 30, 2026.
- [5 CFR 2640.201](https://www.govinfo.gov/content/pkg/CFR-2026-title5-vol3/xml/CFR-2026-title5-vol3-sec2640-201.xml), mutual funds, read December 30, 2026.
- [5 CFR 5502.102](https://www.govinfo.gov/content/pkg/CFR-2026-title5-vol3/xml/CFR-2026-title5-vol3-sec5502-102.xml), the yearly report on outside work, read December 30, 2026.
- [Conflict of interest codes for state agencies](https://www.fppc.ca.gov/filing-officers/conflict-of-interest-code-rules/state-agencies): California Fair Political Practices Commission, read December 30, 2026.
- [Memo on posting reports online](https://www.fppc.ca.gov/content/dam/fppc/NS-Documents/AgendaDocuments/General%20Items/2025/april/Memo%20-%20Adoption%20AB1170%20Regulations.pdf): California Fair Political Practices Commission, April 2025.
- [Fact sheet for state agency filing officers](https://www.fppc.ca.gov/siteassets/documents/tad/filing_officer/form_700/fact_sheets/sei_fo_state_fact_sheet_final.pdf): California Fair Political Practices Commission, January 2026.
