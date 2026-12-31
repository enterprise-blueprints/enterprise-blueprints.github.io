# Testing the Legal matters model against real procurements

Legal matters became a core domain in December 2026. It covers advice, claims against the agency, lawsuits, legal holds, subpoenas, settlements and outside law firms. We wrote it from federal rules, Washington’s claims law and audits of legal offices. Then we mapped four procurements onto it, item by item, using the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product or the contract, not the work. No domain model should hold these.

The verdicts describe the model as it stood before the test, at commit af82171. **This isn’t a blind test.** We had read parts of all four documents while writing the model, and it names them as sources. We hadn’t gone through any of them line by line.

One row can cover several items. Each item still counts once.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| Santa Clara County, California, legal case management and billing, RFP-PRC-FY26-0394 (July 2025), functional and defense counsel checklists | 264 | 47 | 54 | 65 | 98 |
| Tulsa, Oklahoma, legal case management, RFP 23-934 (March 2023), Attachment A | 82 | 15 | 11 | 10 | 46 |
| San Diego County, California, legal case and document management, RFP 1284 (March 2025), statement of work, sections 1 to 5.1 | 35 | 14 | 8 | 2 | 11 |
| King County, Washington, civil matter and case management, RFP KC001265 (2025), goals, objectives and process stages | 47 | 19 | 4 | 2 | 22 |
| **Total** | **428** | **95** | **77** | **79** | **177** |

Opening a matter, conflict checks, walls, advice, claims, dates and outside firms’ bills all held up. King County’s list of stages fits best. Only five of its 12 steps for a case don’t land cleanly, and all five come after a lawsuit is filed.

That was the first gap. The model followed a lawsuit up to the day the facts went to court counsel, and then skipped to the result. Discovery, motions, witnesses and appeals had no place.

The second gap was the file. The model said that papers were kept, and not how they get there, which version is final or who wrote a note about them. All four offices ask for this.

The third gap was money coming in. Santa Clara County’s lawyers charge the offices they work for. The model had one sentence about that, and 39 of the county’s items about money didn’t fit.

The smallest gap may matter most. The conflict check promised to search each lawyer’s past work, and nothing recorded any.

Four in ten items describe the product. Most of those are search screens, report tools and work inside Microsoft Office.

## What we changed in the Legal matters model

- **Past jobs.** A new step and requirement, req.pastjobs, and a new Past job record. Each lawyer lists earlier firms, clients and major cases, and every conflict check searches the lists (Santa Clara CONT01).
- **The case in court.** A new step and requirement, req.followcase, and a new Court filing record show the stage of a lawsuit, each motion and each ruling. An appeal stays on the same matter (Santa Clara MAT23; King Case 7, 8, 9, 10).
- **Discovery.** Two new steps, two requirements and two records. Req.discovery splits what the other side asks for into parts, each with someone to answer it. Req.handover lists each set of papers that went out, and what was held back (Tulsa 11a, 11b, 11d; King Case 6).
- **Witnesses.** A new step and requirement, req.witnesses, cover what each one knows, who talked to them and when they can’t come (Tulsa 12a; King Case 9).
- **Papers.** A new step and requirement, req.papers, and a new Legal document record cover folders, versions, final copies and templates. Email finds its matter by the number on it (Santa Clara MAT13, MAT24, MAT25, MAT26, MAT29, MAT30, ADMN15, GEN06, GEN09, GEN10, GEN11, GEN12, GEN13, GEN25, GEN51, ADMN26, ADMN27; Tulsa 10b, 16a, 16b, 16c, 18a; San Diego 1-a, 3.3.2.2.1).
- **Notes.** A new step and requirement, req.notes, use the shared Staff note record, and a writer can keep a note private (Santa Clara MAT14, CONT12, IDO18; Tulsa 10f, 14e).
- **One entry for each person.** A new step and requirement, req.onelist, and a new Known person or firm record. Doubles are joined, and an entry never gives away a private matter (Santa Clara MAT09, CONT03, CONT04, CONT05, CONT06, CONT07, CONT11, CONT13, CONT14, ADMN41; Tulsa 13a, 13b).
- **Date rules.** A new requirement, req.daterules, and a new Date rule record. An office types in its own rules or loads a set that it buys, and a weekend or a holiday moves the date. An attorney still confirms each one (Santa Clara CALSCH01, CALSCH02, CALSCH09, CALSCH12, MAT33, ADMN33, ADMN34, ADMN35, ADMN36, ADMN37, ADMN38; Tulsa 14d).
- **Charging offices.** A new process with four steps and four requirements: req.ourrates, req.draftstatement, req.officestatement and req.questioncharge. Two new records, Our rate and Office statement, go with them. Attorneys check their lines before an office sees them, and a mistake is fixed with a credit (Santa Clara MAT39, ADMN18, ADMN19, ADMN20, ADMN21, ADMN22, ADMN42, ADMN43, ADMN44, DBR20, FIS03, FIS04, FIS05, FIS08, FIS09, FIS10, FIS11, FIS12, FIS14, FIS15, FIS16, FIS17, FIS18, TMKPG05, TMKPG10, TMKPG11, TMKPG12, TMKPG13, TMKPG15, TMKPG18; San Diego 3.3.1.4-c).
- **Outside firms.** Three new steps and requirements, and two new records. Req.firmlist keeps each firm’s contract, limit, insurance and past work. Req.firmwork lets a firm take a matter and trade papers and news. Req.firmrequest has a firm ask before it hires an expert (Santa Clara IDO02, IDO03, IDO04, IDO07, IDO10, IDO11, IDO12, IDO14; San Diego 3.3.1.2).
- **Walls around a team.** In req.wall, a wall can keep out a whole team. Santa Clara’s defense counsel office will share the system with the county’s other lawyers, and has to be kept apart from them.
- **Matters inside matters.** In req.logmatter, a large matter can hold smaller ones, link to others and start as a copy (Santa Clara MAT01, MAT05, MAT06, MAT17).
- **Closed means closed.** In req.closematter, nobody can change a closed matter until it’s opened again, and each kind of matter has its own last steps (Santa Clara MAT15, MAT16, MAT19, MAT35, MAT38, GEN53, GEN54, GEN55).
- **Hours.** In req.loghours, someone can add hours to a private matter with only its number, people hear when their week is short, and approved hours go to the timekeeping system (Santa Clara DBR08, ADMN28, FIS02, TMKPG07, TMKPG08, TMKPG09; San Diego 3.3.2.1-a).

## What we left out

- **Collecting the money.** Posting payments, refunds, write-offs and lists of old balances belong to the finance system (Santa Clara DBR12, DBR13, FIS19, FIS20, FIS21).
- **Several billing addresses.** An office in the same government needs one place to read its statement (Santa Clara MAT11, CONT08, CONT09).
- **Numbering pages and covering private words.** The agency’s evidence tool does this. The model records what went out (Tulsa 11c, 16f).
- **Defending people accused of crimes.** Santa Clara’s Independent Defense Counsel Office shares the system. Its lawyers’ contracts and bills now fit. Complaints from the people it defends, and how each lawyer defends them, belong with public defense, which this domain leaves out (Santa Clara IDO01, IDO05, IDO08, IDO17).
- **Prosecution.** Diversion programs and grants for victims come from Tulsa’s criminal work (Tulsa 10d, 12b, 17d).
- **Child protection cases.** San Diego County’s lawyers handle many. They have hearings for years and rules of their own, so they need a study of their own (San Diego 2-c).
- **Asking others to pay.** San Diego County also claims money from people who damage its property. We’d want a second buyer before adding that (San Diego 2-e).
- **Working out interest and penalties.** One buyer asks, and only as a wish (Santa Clara MAT12).
- **An assistant that sorts papers.** San Diego County asks for one. A mistake could show a private paper to the wrong person, so a paralegal checks each one for now (San Diego 3.3.1.3).
- **Two things we do differently on purpose.** Each date has one owner and a backup, so nobody thinks that someone else has it (Santa Clara MAT31). Nobody deletes a date, even one entered by mistake (Santa Clara CALSCH11).
- **Small things that need no change.** These are documents attached to a date, a list of each lawyer’s documents, a report of who can open what, matter details sent to finance and text messages (Santa Clara CALSCH04, DBR19, ADMN04, IDO19; Tulsa 18b). They also include a library of laws, a link to an evidence tool, and measuring which strategies work (San Diego 1-b, 3.3.2.1-c; King Goal L). Contracts and property matters can use the steps for advice (Tulsa 10a).
- **A list of allegations.** A matter’s type and cause answer most questions about what keeps coming back (Santa Clara DBR10).

## What we didn’t read

- **King County’s checklists.** Its request says that the detailed requirements are in Attachments D and E, which we haven’t read. Its 47 items here are its goals, its objectives and the stages of its work.
- **San Diego County’s spreadsheets.** Its detailed requirements are in a separate workbook that we haven’t read.
- **Santa Clara County’s technical checklists.** We left out its sections on hosting, security, logs, moving data and setup.

## Santa Clara County, item by item

The numbers are the county’s own.

| Item | What it asks for | Verdict | Where it lands, or what is missing |
| --- | --- | --- | --- |
| MAT01 | Open a matter, or a matter inside a matter, by permission | Awkward | req.logmatter. A matter can start from another one, but can’t be part of one. |
| MAT02 | Give a matter its number by hand | Platform |  |
| MAT03 | Number matters from the client, the type and the year | Fits | req.logmatter |
| MAT04 | Change a matter, by permission | Fits | control.matterteam |
| MAT05, MAT06 | Start a matter, or one inside another, as a copy of an earlier one | Nowhere |  |
| MAT07 | Several matters for one client | Fits | req.logmatter |
| MAT08 | Track each matter’s area, client, number, court number, status, staff and hours | Fits | req.logmatter, req.loghours |
| MAT09 | One contact on several matters | Awkward | req.parties writes the name again on each matter |
| MAT10 | Several lawyers on a matter | Fits | req.assignmatter |
| MAT11 | Several billing contacts and addresses for a matter | Nowhere |  |
| MAT12 | Fields that work out interest and penalties | Nowhere |  |
| MAT13 | Write Word, Excel and PowerPoint files from a matter | Awkward | req.correspond covers letters and notices only |
| MAT14 | Notes on a matter | Nowhere |  |
| MAT15, MAT16, MAT19, MAT38 | Nobody can change a closed matter, or add papers or notes to it | Awkward | req.closematter closes it, and doesn’t say that it’s locked |
| MAT17 | Link a matter to several others | Awkward | req.logmatter links only the one it started from |
| MAT18 | Copy a date, a document, a note or a task within a matter | Platform |  |
| MAT20 | All of a client’s matters, open or closed | Fits | req.caseload |
| MAT21, MAT22 | Search by 13 facts, one at a time or together | Platform |  |
| MAT23 | A picture of a lawsuit from start to end: trial date, next hearing, motions, what was filed | Awkward | screen.matter shows the next dates, but no stage and no motions |
| MAT24 | Write the usual documents when a matter of one kind opens | Awkward | req.correspond |
| MAT25 | Move a document to another matter and keep its number | Nowhere |  |
| MAT26 | A log to print of all documents of one kind, with their details | Nowhere |  |
| MAT27, MAT28 | Print or download many documents at once | Platform |  |
| MAT29, MAT30 | Write a document from a template, filled in from the matter or by the user | Awkward | req.correspond covers letters and notices only |
| MAT31 | Several people for one date or document | Awkward | req.setdates names one person and a backup |
| MAT32, MAT34 | Change who has one date without changing the matter’s lead | Fits | req.setdates |
| MAT33 | Choose several sets of court rules for a matter | Nowhere |  |
| MAT35 | Tasks for each kind of matter that have to be done before it closes | Awkward | req.closematter has one list for every kind |
| MAT36 | Ask before deleting | Platform |  |
| MAT37 | Open a closed matter again, and keep when it first closed | Fits | req.closematter |
| MAT39 | A billing rate for one matter | Nowhere |  |
| CONT01 | Conflict checks that cover all former firms and major cases | Awkward | req.checknames searches what lawyers declared about past work, and no record holds it |
| CONT02 | Search contacts by seven facts | Platform |  |
| CONT03, CONT07, CONT11, CONT13 | People and companies as contacts, linked to each other | Awkward | req.parties, on one matter at a time |
| CONT04 | Warn about a second entry for the same person | Nowhere |  |
| CONT05, CONT06 | Four addresses, phones and emails for a contact, with the old ones dated | Nowhere |  |
| CONT08, CONT09 | Only some staff change a billing contact, for one matter or all of them | Nowhere |  |
| CONT10 | Kinds of contact, such as an expert or a judge | Fits | req.parties |
| CONT12 | Dated notes about a contact | Nowhere |  |
| CONT14 | A contact on several matters | Awkward | req.parties |
| CONT15, CONT16 | Mailing labels, and a service that checks addresses | Platform |  |
| CALSCH01 | Dates from local, state and federal court rules | Awkward | req.setdates suggests dates. The model says that it doesn’t know any court’s rules. |
| CALSCH02 | Dates from the office’s own rules | Awkward | req.setdates, req.rules. Days belong to a kind of matter, not to a court. |
| CALSCH03 | Rename a rule after using it | Platform |  |
| CALSCH04 | Add documents, notes and events to a date | Awkward | matterDateId |
| CALSCH05 | Add tasks and appointments later | Fits | req.task |
| CALSCH06 | Nobody changes a past event | Fits | control.lockeddates |
| CALSCH07 | The office’s own events, with dates, conferences and reminders | Fits | req.setdates |
| CALSCH08 | Mark an event as done | Fits | req.confirmdates |
| CALSCH09 | Move a date that falls on a weekend or a holiday | Nowhere |  |
| CALSCH10 | Shortcuts for typing dates | Platform |  |
| CALSCH11 | Delete several events at once | Awkward | control.lockeddates lets nobody delete one |
| CALSCH12 | Add holidays to the calendar | Nowhere |  |
| CALSCH13 | Follow workload with appointment types and reminders | Fits | req.task |
| CALSCH14, CALSCH15 | Choose which reminders to get | Platform |  |
| CALSCH16 | Warn when a task stays too long in one step | Fits | req.caseload |
| CALSCH17 | Dates and tasks show in the person’s own calendar | Fits | req.setdates |
| CALSCH18 | A changed date changes there, too | Fits | req.movedate |
| DBR01, DBR02, DBR03, DBR04, DBR05, DBR06 | Report formats, a report builder, saved and scheduled reports | Platform |  |
| DBR07 | Matters by age | Fits | req.caseload |
| DBR08 | Who hasn’t entered their hours | Awkward | req.loghours |
| DBR09 | Matters opened and closed, by person, area and date | Fits | req.caseload |
| DBR10 | Matters by what was alleged and how they ended | Awkward | req.recordresult has the result, and nothing lists the allegations |
| DBR11 | Hours and fees by matter | Fits | req.reportcosts |
| DBR12, DBR13 | How old unpaid bills and unbilled work are | Nowhere |  |
| DBR14, DBR15, DBR16, DBR17, DBR18 | Ready-made reports, personal dashboards and recent items | Platform |  |
| DBR19 | Every document assigned to a lawyer | Awkward | screen.mywork lists tasks, not documents |
| DBR20 | Hours billed by one lawyer | Awkward | req.loghours has the hours, and not which were billed |
| DBR21, DBR22 | Scheduled and emailed reports | Platform |  |
| ADMN01, ADMN02 | Permissions for functions and templates | Platform |  |
| ADMN03 | Access by area of law, client and matter | Fits | control.matterteam |
| ADMN04 | One view of who can open every matter | Awkward | control.walls lists the walls each quarter |
| ADMN05 | Copy one user’s permissions to another | Platform |  |
| ADMN06 | Some people see others’ hours | Fits | req.loghours |
| ADMN07, ADMN08 | Administrator rights, and deleting unused contacts | Platform |  |
| ADMN09 | Let someone in or keep someone out of any matter | Fits | req.wall |
| ADMN10, ADMN11, ADMN12, ADMN13, ADMN14 | User profiles and template tools | Platform |  |
| ADMN15 | One way to organize files and folders | Nowhere |  |
| ADMN16, ADMN17 | Accounts, roles, logs and settings screens | Platform |  |
| ADMN18, ADMN20, ADMN21, ADMN22 | Rates by kind of lawyer, by office, by client and by year | Nowhere |  |
| ADMN19 | Put each person in a kind, such as attorney or paralegal | Nowhere |  |
| ADMN23, ADMN24, ADMN25 | Custom fields and checks on what people type | Platform |  |
| ADMN26, ADMN27 | Lists of areas, dates, documents and notes, with the ones each area uses | Awkward | req.rules keeps kinds of matters and proof |
| ADMN28 | Remind people about missing hours | Awkward | req.loghours |
| ADMN29, ADMN30, ADMN31, ADMN32 | Screens by area, reminders on and off, search settings and error logs | Platform |  |
| ADMN33, ADMN34, ADMN35, ADMN36 | Court rule sets that the office turns on, and that the seller keeps current | Nowhere |  |
| ADMN37 | A set of dates, folders, reminders and people for each kind of matter | Awkward | req.rules has the first dates |
| ADMN38 | Count business days, and move a date off a weekend | Nowhere |  |
| ADMN39, ADMN40 | Fields that fill in, and changes to many matters at once | Platform |  |
| ADMN41 | Merge two entries for one person, and keep every link | Nowhere |  |
| ADMN42, ADMN43, ADMN44 | A rate for a matter or a client, and who can be billed | Nowhere |  |
| ADMN45 | Change a matter’s dates by hand | Platform |  |
| GEN01 | Conflict checks on clients, case names and parties | Fits | req.checknames |
| GEN02 | Keep earlier conflict checks | Fits | req.checknames |
| GEN03 | Keep the walls | Fits | req.wall |
| GEN04, GEN05 | Fields for each area, and file formats | Platform |  |
| GEN06 | Link a document to a matter or a contact | Awkward | component.documents |
| GEN07, GEN08 | Save files on a computer or a shared drive | Platform |  |
| GEN09 | Versions of a document | Awkward | component.documents keeps drafts and copies of what was sent |
| GEN10, GEN12, GEN13 | Folders for each area, made when a matter opens, with every document in one | Nowhere |  |
| GEN11 | Bring in files, email and video under a matter | Awkward | component.documents |
| GEN14, GEN15, GEN16, GEN17, GEN18, GEN19, GEN20, GEN21, GEN22, GEN23, GEN24 | File names, previews, warnings, and work inside Word, Excel and PowerPoint | Platform |  |
| GEN25 | Mark a document as final | Nowhere |  |
| GEN26, GEN27, GEN28, GEN29, GEN30, GEN31, GEN32, GEN33, GEN34, GEN35, GEN36 | Search and result lists | Platform |  |
| GEN37, GEN38 | People find and see only what they may open | Fits | control.matterteam |
| GEN39, GEN40 | Groups and roles | Platform |  |
| GEN41 | Make a matter confidential | Fits | control.matterteam |
| GEN42, GEN43 | Logs of sign-ins and accounts | Platform |  |
| GEN44, GEN45, GEN46 | A history of what changed, who did it and when | Fits | control.history |
| GEN47, GEN48 | Search the log, and email files | Platform |  |
| GEN49 | Bring in data from finance | Fits | component.paylink |
| GEN50 | Compare two documents | Platform |  |
| GEN51 | Email goes to the matter whose number is on it | Nowhere |  |
| GEN52 | Send documents to other users | Platform |  |
| GEN53, GEN54, GEN55 | Checks for each area that stop a matter from closing | Awkward | req.closematter has one list for every kind |
| GEN56 | Open a matter on a phone | Platform |  |
| GEN57 | Tell someone that work is waiting | Fits | req.task |
| GEN58, GEN59, GEN60 | Abbreviations, fields that fill in, and emailing documents | Platform |  |
| GEN61 | Email a date to the people on a matter | Fits | req.movedate |
| GEN62 | Email a link to a document | Platform |  |
| GEN63 | Take electronic signatures | Fits | component.releasesign |
| FIS01 | Search billing entries by 11 facts | Platform |  |
| FIS02 | Work out who is short on hours | Awkward | req.loghours |
| FIS03, FIS04 | A draft statement for each client, with and without charges | Awkward | req.loghours says only that an office can be sent a bill |
| FIS05 | The lawyers check the draft | Nowhere |  |
| FIS06, FIS07 | Layouts and printing | Platform |  |
| FIS08 | Lock hours at each stage: draft, checked and billed | Awkward | req.loghours corrects approved hours with a second entry |
| FIS09 | Only some people can change locked hours | Nowhere |  |
| FIS10 | Bills every month or quarter | Nowhere |  |
| FIS11 | Hours that haven’t been billed | Nowhere |  |
| FIS12 | Bills by the hour, by a flat rate or for costs | Nowhere |  |
| FIS13 | Save and print bills | Platform |  |
| FIS14 | Move hours to another matter | Awkward | req.loghours |
| FIS15 | Split an entry between matters | Nowhere |  |
| FIS16 | Send what offices owe to the finance system | Nowhere |  |
| FIS17, FIS18 | Take back a bill, or credit part of it | Nowhere |  |
| FIS19, FIS20, FIS21 | Post payments, refund them and write off a balance | Nowhere |  |
| TMKPG01 | Record the day, the person, the time and the work | Fits | req.loghours |
| TMKPG02, TMKPG03 | Six-minute units, and a timer | Platform |  |
| TMKPG04 | A list of a person’s matters to enter hours against | Fits | req.loghours |
| TMKPG05 | Change hours until the draft statement | Awkward | req.loghours |
| TMKPG06 | Find and replace words in entries | Platform |  |
| TMKPG07 | Tell someone who is short on hours | Awkward | req.loghours |
| TMKPG08 | Enter hours on a matter the person can’t open | Nowhere |  |
| TMKPG09 | Hours only for the period that’s open | Nowhere |  |
| TMKPG10, TMKPG11 | Some people correct hours after the draft or the bill | Nowhere |  |
| TMKPG12, TMKPG13 | Hold an entry off a statement, and release it | Nowhere |  |
| TMKPG14 | Check spelling | Platform |  |
| TMKPG15, TMKPG18 | Hours that can be charged and hours that can’t, by day and month | Awkward | req.loghours has categories, and doesn’t say which are charged |
| TMKPG16 | Several matters on one page | Fits | req.loghours |
| TMKPG17 | Hours in a calendar | Platform |  |
| TMKPG19 | A manager sees others’ totals | Fits | req.loghours |
| IDO01 | Follow referrals and workload in criminal and juvenile cases | Awkward | req.caseload, for the agency’s own matters |
| IDO02 | Keep the contracts of outside defense lawyers | Nowhere |  |
| IDO03 | The limit on each contract | Awkward | req.approvefirm has a limit for one matter |
| IDO04 | Check insurance and payment details for each contract | Nowhere |  |
| IDO05 | Reports on progress, workload and results | Awkward | req.caseload, for the agency’s own matters |
| IDO06 | Spending by case, kind, lawyer and vendor | Fits | req.reportcosts |
| IDO07 | How each contract lawyer is doing | Nowhere |  |
| IDO08, IDO17 | Complaints and requests from the people being defended | Nowhere |  |
| IDO09 | A page where outside lawyers sign in | Fits | component.firmpage |
| IDO10 | Send a referral and its papers, and get papers back | Awkward | component.firmpage shows the work, without papers |
| IDO11, IDO12 | Outside lawyers update a matter and add documents | Nowhere |  |
| IDO13 | Outside lawyers record their hours | Fits | req.sendbill |
| IDO14 | Outside lawyers send bills and ask for money first | Awkward | req.sendbill has no way to ask first |
| IDO15 | Tell staff what came in | Fits | req.task |
| IDO16 | Check and approve what came in | Fits | req.checkbill, req.approvebill |
| IDO18 | Private notes, and safe sharing | Nowhere |  |
| IDO19 | Send matter details to finance to track spending | Awkward | component.paylink sends payments |
| IDO20 | Send bills to finance | Fits | req.approvebill |
| IDO21 | Save the final bill on a shared drive | Platform |  |

## Tulsa, item by item

The numbers are the city’s own.

| Item | What it asks for | Verdict | Where it lands, or what is missing |
| --- | --- | --- | --- |
| 1a, 1b, 1c, 1d, 1e, 1f, 1g, 1h | Hosting, encryption, backups, ownership of data and insurance | Platform |  |
| 2a, 2b | Bring in the old data | Platform |  |
| 3a, 3b | Work with Microsoft Office and Adobe Acrobat | Platform |  |
| 4a, 4b, 4c, 4d, 4e | Change fields, tables, titles and screens | Platform |  |
| 5a, 5b, 5c | Build workflows and notices | Platform |  |
| 6a, 6b, 6c, 6d, 6e, 6f, 6g | Sessions, lists, views, required fields and user types | Platform |  |
| 6h | Lock someone out of one case or one name | Fits | req.wall |
| 6i | Ask for fields that are blank | Platform |  |
| 6j | Lock private fields | Fits | control.hiddenamounts |
| 7a, 7b | Archive closed files, and follow the records schedule | Fits | req.retain |
| 8a, 8b, 8c, 8d, 8e, 8f | Training, support and updates | Platform |  |
| 9a, 9b, 9c | Searches, queries and custom reports | Platform |  |
| 10a | Every kind of matter: lawsuits, claims, contracts, real property and administration | Awkward | legalMatterTypeId can hold them. Contracts and property are only questions here. |
| 10b | A file with no paper | Awkward | component.documents |
| 10c | People and witnesses in a case | Fits | req.parties |
| 10d | Follow diversion and specialty court conditions | Nowhere |  |
| 10e | Number files automatically | Fits | req.logmatter |
| 10f | General and private notes | Nowhere |  |
| 10g | Less double entry | Platform |  |
| 11a, 11b | A place for discovery, with each request received and worked on | Nowhere |  |
| 11c | Stamp, redact and index evidence | Nowhere |  |
| 11d | Hand over evidence, with proof that it arrived | Nowhere |  |
| 12a | A place for witnesses | Awkward | req.parties lists them, and nothing more |
| 12b | Figures for victim grants | Nowhere |  |
| 13a | One number for each person, with other names attached | Awkward | req.parties has other names, on each matter |
| 13b | Warn about duplicates, and merge them | Nowhere |  |
| 14a | Contacts, documents, notes, tasks, email and events together | Platform |  |
| 14b, 14c | A calendar for several people and cases | Fits | req.setdates, screen.calendar |
| 14d | Filing deadlines worked out | Awkward | req.setdates suggests them, with no rules behind them |
| 14e | Calendar views, and notes from court | Awkward | screen.calendar has no notes |
| 14f | Court events apart from others | Fits | matterDateId |
| 15a | Tasks with priorities, alerts and progress | Fits | req.task |
| 15b | Tasks that come from events | Fits | req.task |
| 16a | Documents managed without paper | Awkward | component.documents |
| 16b | Kinds of documents, with search and previews | Awkward | component.documents |
| 16c | Redact, keep versions and save originals | Awkward | component.documents keeps drafts and originals |
| 16d, 16e | Turn files into PDFs and searchable text | Platform |  |
| 16f | Number each page of a document | Nowhere |  |
| 16g | Custom stamps | Platform |  |
| 16h | Letters and forms in batches, filled in from the file | Fits | req.correspond |
| 17a, 17h | Reports by kind of matter, and financial reports on claims | Fits | req.reportcosts |
| 17b, 17c, 17f, 17g | Standard, custom and interactive reports | Platform |  |
| 17d | Figures for grant reports | Nowhere |  |
| 17e | Pending cases | Fits | req.caseload |
| 18a | Email linked to the file, with calendars and court dates in step | Awkward | messageId holds what the office sends. Email that arrives has no way in. |
| 18b | Text messages from the file | Awkward | messageId |

## San Diego County, item by item

The numbers are the sections of the statement of work. We added the letters, because one section can ask for several things.

| Item | What it asks for | Verdict | Where it lands, or what is missing |
| --- | --- | --- | --- |
| 1-a | Keep briefs, case records, evidence, contracts and email in order | Awkward | component.documents |
| 1-b | A library of legal sources | Awkward | component.advicelibrary keeps the office’s own answers |
| 1-c | Track time and expenses | Fits | req.loghours, req.reportcosts |
| 1-d | A calendar | Fits | req.setdates |
| 1-e | Manage claims, with vouchers for payment | Fits | req.decideclaim, req.paydeal |
| 2-a | Defend the county, its boards and its employees in civil cases | Fits | req.logsuit |
| 2-b | Legal services for the board, departments and special districts | Fits | req.asklegal |
| 2-c | Represent the county in juvenile dependency cases | Awkward | req.logsuit, for a case with no claim, no answer and many hearings |
| 2-d | Decide liability claims from the public | Fits | req.decideclaim |
| 2-e | The county’s own claims against others | Awkward | A matter can be one. Nothing covers asking for the money. |
| 2-f | Claims for employees’ lost or damaged property | Fits | req.fileclaim |
| 3.2.1, 3.2.2, 3.2.3, 3.2.4, 3.2.5 | Automation, security, analytics, remote access and growth | Platform |  |
| 3.3.1.1-a | Assign, follow and finish cases | Fits | req.assignmatter, req.caseload |
| 3.3.1.1-b | One way to take in new work, with priorities | Fits | req.asklegal, req.logmatter |
| 3.3.1.2 | Share documents with people inside and outside, by role | Awkward | req.briefcounsel sends a copy. Nobody outside can share work. |
| 3.3.1.3 | An assistant that sorts documents | Nowhere |  |
| 3.3.1.4-a | Automatic tasks, notices and approvals | Fits | req.task |
| 3.3.1.4-b | Follow bills and expenses | Fits | req.checkbill, req.reportcosts |
| 3.3.1.4-c | Hours that can be charged and hours that can’t | Awkward | req.loghours |
| 3.3.1.4-d | One place for claims and what they cost | Fits | req.reserve, req.reportcosts |
| 3.3.2.1-a | Send hours to the timekeeping system | Nowhere |  |
| 3.3.2.1-b | Work with the financial system | Fits | component.paylink |
| 3.3.2.1-c | Work with the county’s own tool for searching evidence | Awkward | component.evidence is told to keep files |
| 3.3.2.1-d | Work with Microsoft 365 | Platform |  |
| 3.3.2.2.1 | Tags, versions and records schedules | Awkward | req.retain covers the schedule, and nothing covers the first two |
| 3.3.2.3.1 | See trends, and move people where they’re needed | Fits | req.caseload, req.reportcosts |
| 5.1.1, 5.1.2, 5.1.3, 5.1.4, 5.1.5 | Hosting, uptime, sign-in, old data and support | Platform |  |

## King County, item by item

The letters for the goals are the county’s own. We numbered its objectives, and its stages for advice and for cases.

| Item | What it asks for | Verdict | Where it lands, or what is missing |
| --- | --- | --- | --- |
| Goal A, Goal B, Goal C, Goal D, Goal E, Goal F, Goal G, Goal H, Goal I, Goal J | Replace the old systems, move the data, and cut paper and double entry | Platform |  |
| Goal K | Accurate figures and a dashboard | Fits | req.caseload |
| Goal L | See which strategies work | Awkward | req.reportcosts shows cost and cause |
| Goal M, Goal N | Meet legal requirements, and work across years | Platform |  |
| Goal O | A history of every action | Fits | control.history |
| Goal P | Share data with partners | Fits | req.briefcounsel |
| Goal Q, Goal R, Goal S, Goal T | Accessible pages, a smooth start and training | Platform |  |
| Objective 1, Objective 2, Objective 3 | Work with other systems, run fast and report | Platform |  |
| Objective 4 | Track lawyers’ time | Fits | req.loghours |
| Objective 5, Objective 6 | Easy screens, security and search | Platform |  |
| Objective 7 | Tell people about tasks | Fits | req.task |
| Objective 8 | Backups | Platform |  |
| Advice 1 | Identify the client’s matter | Fits | req.logmatter |
| Advice 2 | Assign it | Fits | req.assignmatter |
| Advice 3 | The attorney answers | Fits | req.writeadvice |
| Advice 4 | Open a case from it | Fits | req.logmatter |
| Advice 5 | Put it in a general category | Fits | legalMatterTypeId |
| Advice 6 | Finish the advice | Fits | req.giveadvice |
| Advice 7 | Close it | Fits | req.closematter |
| Case 1 | A possible case comes in | Fits | req.fileclaim |
| Case 2 | The office looks into it | Fits | req.findfacts |
| Case 3 | Open the case | Fits | req.logmatter |
| Case 4 | No settlement, and a lawsuit is filed | Fits | req.logsuit |
| Case 5 | Assign it | Fits | req.assignmatter |
| Case 6 | Discovery | Nowhere |  |
| Case 7 | Motions | Nowhere |  |
| Case 8 | Mediation and settlement talks | Awkward | matterDateId has the day, and req.recommend has the result |
| Case 9 | Trial | Awkward | matterDateId has the day, and nothing covers getting ready |
| Case 10 | Appeals | Awkward | req.recordresult asks whether anyone will appeal |
| Case 11 | Close the case | Fits | req.closematter |
| Case 12 | Archive it | Fits | req.retain |

## Sources

- [Santa Clara County, RFP-PRC-FY26-0394, Legal Case Management and Billing System](https://media.governmentnavigator.com/media/bid/1753293461_2025-07-23_RFP-PRC-FY26-0394.pdf), read on a bidding site
- [Tulsa, RFP 23-934, Legal Case Management Software System, with addenda](https://www.cityoftulsa.org/media/21665/rfp-23-934-plus-addendum-2.pdf)
- [San Diego County, RFP 1284, Legal Case and Document Management System](https://media.governmentnavigator.com/media/bid/1742325349_RFP_1284_-_Legal_Case_and_Document_Management_System.pdf), read on a bidding site
- [King County, RFP KC001265, Civil Matter and Case Management Systems](https://cdn.kingcounty.gov/-/media/king-county/depts/pao/documents/rfp-use-cases/kc001265/kc001265-rfp.pdf?rev=52802680350742ee99245be632605870&hash=07395A5EBEA49A358D08C2A6C098FE1A)
