# Testing the Inspections and enforcement model against real procurements

Inspections and enforcement became a core domain in December 2026. It covers the places an office must inspect, reports from the public, visits, violations and their fixes, penalties and hearings. We wrote it from federal and state rules, FDA’s standards for food programs and audits of six cities’ inspections. Then we mapped six procurements onto it, item by item, using the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product or the contract, not the work. No domain model should hold these.

The verdicts describe the model as it stood before the test, at commit adad336. We knew of Boston’s and Malibu’s requests before writing the model, and didn’t use them for it. We found the other four afterward.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| Boston Public Health Commission, electronic permit and case record system (December 2023), scope of work | 55 | 30 | 10 | 10 | 5 |
| City of Malibu, California, land management system (September 2022), code enforcement section of Attachment 2 | 79 | 51 | 15 | 7 | 6 |
| Texas Railroad Commission, inspection and enforcement tracking system, RFO 455-18-9003 (2018), Attachments 17 and 20 | 144 | 68 | 18 | 19 | 39 |
| Department of Housing and Urban Development, backlog housing inspections, 866141-26-SS-0001 (March 2026), draft statement of work | 63 | 16 | 11 | 29 | 7 |
| Food and Drug Administration, state tobacco retail inspections, 75F40125R00034 (August 2025), Section C | 54 | 14 | 13 | 22 | 5 |
| Hawaii Department of Health, food establishment inspection system (undated), specifications | 41 | 12 | 8 | 4 | 17 |
| **Total** | **436** | **191** | **75** | **91** | **79** |

A city’s own inspectors are well served. Malibu’s code officers ask for 79 things, and 51 of them fit. Reports from the public, checklists, second looks, dates to fix a violation, penalties and liens nearly all held up.

The model expected one inspector to finish one visit, alone. Texas, HUD and FDA all want a second person to accept the results before they count, and the model had no place for that. It also had one checklist for a whole address, so a building with 200 apartments couldn’t be inspected apartment by apartment.

It treated every visit as a surprise, too. HUD tells the owner 28 days ahead, offers a second date, sends two reminders and records why a visit didn’t happen.

HUD and FDA buy inspectors and not software. Much of what they ask for is about who the inspectors are: commissions, background checks, insurance and training. The model knew only about training.

## What we changed in the Inspections model

- **Accepting the results.** A new step and requirement, req.signoff, and a new Results review record let a second person accept a visit’s results, ask about them or reject them. The report is locked meanwhile. The system points out a missing photo or one used before, and a rejected visit is done again by someone else. The inspector signs that the report is true (Texas I24, I25, I26, I27, I28, I29, I30, I31; HUD 18, 19, 20, 41, 42, 53, 54, 59, 60; FDA 21, 23, 44, 46).
- **Homes and other parts of a place.** A new requirement, req.parts, and a new Part inspected record cover places with many homes, rooms or machines. The system picks them at random, with spares. Each violation says which part it was in (HUD 12, 21, 29, 37, 58).
- **Agreeing on a date.** A new requirement, req.setdate, and a new Visit date record cover visits that aren’t a surprise: how early to tell the owner, a second date, reminders, and whether tenants were told. In req.entry, a visit that couldn’t go ahead gets a reason (HUD 17, 23, 25, 26, 27, 30, 31, 32, 50, 51, 52; Texas I22).
- **Who may inspect.** A new requirement, req.credentials, and a new Inspector’s credential record keep each commission, license, background check and proof of insurance with its dates. Nobody is offered a visit with one missing. The file also shows what someone returned when they left, and how to reach them later (HUD 1, 2, 4, 5, 9; FDA 1, 2, 3, 4, 8).
- **Cases sent elsewhere.** A new requirement, req.refer, and a new Case sent elsewhere record follow a case that goes to a lawyer, a court or another agency until it ends (Malibu 61, 64; Texas C29, C45; FDA 48, 51).
- **People in a case, and joined cases.** A new Person in a case record holds tenants, contractors, lawyers and staff, with whom each lawyer speaks for. In req.case, two cases can be joined, taken apart again or linked (Boston 5.14; Texas C8, C9, C24, C25, C26).
- **The day’s money.** A new requirement, req.money, uses the Daily closeout record from Permits. Each fine names its account, and each payment gets a receipt. In req.debt, the program says when statements and reminders go out. Where the law allows, an unpaid fine can stop a permit’s renewal (Boston 5.9; Malibu 51, 75, 79; Hawaii 3m, 3n, 3r, 3u).
- **Notes.** A new requirement, req.notes, uses the Staff note record from Permits. A correction is a new note, so the first one stays (Boston 5.18; Malibu 30, 37, 38).
- **Teaching the rules.** A new requirement, req.outreach, and a new Outreach event record cover classes, meetings, events and visits to help a business. Asking for help never starts an inspection, unless there is an immediate danger. FDA’s own standards ask food programs to do this (Boston 3.1, 5.21, 5.22, 5.23, 5.24).
- **What the public sees.** In req.lookup, the page shows the colored sign on the door, final decisions and hearings that anyone can attend. In req.goover, the inspector leaves the right sign (Hawaii 2d, 3a, 3o, 3x; Texas C65, C67).
- **Better reports of problems.** Staff can make a report too. A report can name several kinds of problem, or a landmark when there is no address. A place outside the area is caught at the start, and the person hears when an address is corrected (Boston 5.8, 5.12; Malibu 9, 10, 15, 50; Texas I6).
- **How often to visit.** A new record holds one line for each level of risk, with the most and the fewest days between visits. A program can have as many levels as it needs. It replaces three fixed fields (Hawaii 3f; FDA 39).
- **The list of places.** Each place says where it came from, and a place where the program has no authority stays off the plan. One that still runs after its permit ended goes to the supervisor (FDA 25, 26; Boston 5.2).
- **Smaller fixes.** A visit can use more than one checklist (Boston 5.17), or be asked for by another agency (FDA 29). An item can require a photo, which goes in the notice and leaves out people and private papers (HUD 14, 38; Malibu 70). On a long visit, the owner hears about serious violations each day (HUD 39). Permits and visits show each other’s results (Boston 5.1; Malibu 42). A hold can only warn (Malibu 39). Reports can be monthly, and say where violations are and how many reports proved true (Boston 5.20, 5.29; Malibu 77). An operator can add documents and sign an agreement online (Texas C59, C64).

## What we left out

- **Undercover buys by people under age.** FDA hires buyers aged 16 to 20. Their consent, safety, pay and privacy need rules of their own, and we would rather design that with care than add a few fields. The model now says that it leaves this out (FDA 9, 10, 11, 12, 13, 14, 15, 24, 33, 34, 35, 36, 37, 42).
- **Making everyone give a name.** Boston and Malibu want one. The model lets people leave it out, and the form says so when the law needs one (Boston 5.34; Malibu 8).
- **Miles and hours.** These belong to Time, attendance and travel, a domain we plan to add. An office that charges staff time to an owner can use the Time charge record from Permits (Boston 5.16, 5.28; Malibu 19, 58; HUD 61).
- **Class certificates.** The model counts who came to a class. A certificate for each person needs a list of people, and only Boston asks for it (Boston 5.25).
- **Dockets, agendas and votes.** A hearing in this model stands alone. Calendars and rooms belong to the court and appeals models. A commission’s meeting belongs to the plan for boards and commissions (Texas C37, C38, C39, C40, C42, C46, C47, C48, C75).
- **Each settlement offer.** The case keeps the agreement, and the letters keep the offers. A record for each offer can wait until a second office asks (Texas C35).
- **Access to one case or one document.** The model limits access by role, by tie to the place and for the people who report. A finer rule is for the system to set (Texas C15, C16, C79).
- **Moving a violation to another case, and deleting a case.** Joining and linking cases covers most of the first. A case is destroyed only when its time is up (Texas C27, C31).
- **Hearings that a neighbor asks for.** The model gives this right only to the person who has to answer the notice (Texas C66).
- **Finding witnesses.** Req.credentials keeps former inspectors reachable, but nobody plans who has to testify (FDA 7, 49).
- **Asking whether there is a conflict.** The model stops a visit by someone with a tie. The question and its answer belong to the shared conflicts pattern, which other domains need too (HUD 6; FDA 17).
- **Redrawing areas, routes and maps.** Someone can cover another area for a while. Redrawing every area at once, driving routes and maps of nearby activity are for the mapping tool (Hawaii 3h; Malibu 44, 47).
- **One letter from several departments.** Each office answers for its own violations and dates (Malibu 35).
- **Someone to call at night.** The form sends an emergency to 911, and the first priority is set that day. An on-call list is each office’s own (Boston 5.13).
- **Disease investigators.** Tracing how a disease spreads is outside this model (Hawaii 3s, 3t).
- **Running a contract for inspectors.** Conduct, pay for accepted visits, numbers of visits, surveys for residents and counting the evidence at the end belong to the contract (HUD 10, 13, 22, 43, 55; FDA 6, 40, 53).
- **The product and the contract.** Hosting, sign-in, exports, training and moving old data describe the product or the contract, not the work.
- **Documents we didn’t score.** Clark County, Washington lists about 180 items for its health inspectors and code enforcement, and is the best next test. Berkeley’s housing inspection request keeps its requirements in exhibits that we don’t have. We couldn’t open several others.

One thing the scores don’t show: Permits and Inspections now both have Daily closeout and Staff note, under the same names. They are the next records to share.

## Boston Public Health Commission, electronic permit and case record system

The city issued this request for proposals on December 20, 2023, for its health commission’s permits, complaints and inspections. We scored its scope of work, except the steps for issuing a permit, which Permits covers. The numbers are ours, in the order of the document.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 2.1 | Move the old records and documents to the new system | Platform | |  |
| 2.2 | Train staff and write user guides | Platform | |  |
| 2.3 | Host the system, on the agency’s servers or in the cloud | Platform | |  |
| 3.1 | Record outreach, with where staff went, why and their notes | Nowhere | |  |
| 3.2 | Let the public search selected data | Fits | req.lookup, control.public | |
| 3.3 | Give work to staff, and move it to someone else | Fits | req.assign, req.caseload | |
| 3.4 | Keep a history of each record’s changes and status | Fits | control.history | |
| 3.5 | Keep and archive records on schedule | Fits | req.retain | |
| 3.6 | Search by address, person or document | Fits | req.sites, component.workspace | |
| 3.7 | Give managers status reports and dashboards | Fits | req.caseload, req.yearly | |
| 3.8 | Enter and read data on phones and tablets | Fits | component.fieldapp | |
| 3.9 | Let staff add record types, fields and steps | Platform | |  |
| 3.10 | Show what has been done and what comes next | Fits | req.task | |
| 3.11 | Change a status when a date passes | Fits | req.nextstep, component.schedule | |
| 5.1 | Inspect a business before its yearly permit | Awkward | inspectionId | Permits books its own inspections, and nothing sends this visit’s result back. |
| 5.2 | Flag a business for a visit when its permit runs out | Awkward | req.sites | The lists are compared, but an expired permit doesn’t lead to a visit. |
| 5.3 | Take in a complaint with its address, contacts and files | Fits | req.report, req.intake | |
| 5.4 | Show other complaints at the same address | Fits | req.intake, req.prepare | |
| 5.5 | Use the city’s property records | Fits | component.land | |
| 5.6 | Tie several visits to one complaint | Fits | inspectionId | |
| 5.7 | Follow a complaint from arrival to the end | Fits | req.tellreporter, lifecycle of a report | |
| 5.8 | Let an inspector open a case for something seen while driving by | Awkward | req.report | A report comes from someone outside the office. |
| 5.9 | Keep a business from renewing until its fines are paid | Awkward | req.stopoperating | A hold follows a closing or a decision, not an unpaid fine. |
| 5.10 | Open a case from a violation at a routine visit, tied to that visit | Fits | req.notice, req.case | |
| 5.11 | Keep who complained, or that they gave no name | Fits | req.hide | |
| 5.12 | Record more than one kind of hazard for each complaint | Nowhere | |  |
| 5.13 | Mark a complaint as an emergency or after hours | Awkward | req.priority | Nothing says who answers at night. |
| 5.14 | Keep several contacts with their part in the case, such as a tenant or a contractor | Awkward | siteOperatorId | It holds only people who own or run the place. |
| 5.15 | Record each visit’s time, type, result, notes and inspector | Fits | inspectionId | |
| 5.16 | Record whether the inspector used their own car | Nowhere | |  |
| 5.17 | Use more than one checklist on a visit | Awkward | req.checklist | A visit has one inspection type, with one checklist. |
| 5.18 | Keep notes about the progress of a case | Nowhere | |  |
| 5.19 | Show whether a complaint is waiting, not confirmed or now a case | Fits | lifecycles | |
| 5.20 | Report the share of complaints that proved true | Awkward | req.yearly | Confirmed reports count toward a place’s risk, and nowhere else. |
| 5.21 | Record meetings with groups and businesses, and what was covered | Nowhere | |  |
| 5.22 | Send outreach staff to help a business that failed | Nowhere | |  |
| 5.23 | Record community events apart from meetings | Nowhere | |  |
| 5.24 | Record training classes and who finished | Nowhere | |  |
| 5.25 | Give a certificate to each person who finished | Nowhere | |  |
| 5.26 | Give each inspector a daily list of stops | Fits | req.task, screen.today | |
| 5.27 | Show the number of visits and the average time to close a case | Fits | req.caseload, req.yearly | |
| 5.28 | List addresses and dates so staff can be paid for miles driven | Nowhere | |  |
| 5.29 | Report to the state each month about tobacco shops | Awkward | requiredReportId | The model describes only the yearly report. |
| 5.30 | Leave a standard report at the end of a visit | Fits | req.goover | |
| 5.31 | Print everything about one case in order | Fits | req.case | |
| 5.32 | List businesses by whether they were inspected, are in violation or owe money | Fits | req.overdue, req.debt | |
| 5.33 | List work by staff member, date and status | Fits | req.caseload | |
| 5.34 | Take a complaint online without an account, but require a name and a phone number | Awkward | req.report | The model lets everyone leave their name out. |
| 5.35 | Let the public ask about past cases at an address | Fits | req.newowner, req.recordsearch | |
| 5.36 | Hide private addresses from public lists | Fits | control.public | |
| 5.37 | Take a request for more detailed information | Fits | req.contact, req.recordsearch | |
| 6.1 | Take payment of fines online | Fits | req.debt, component.payments | |
| 6.2 | Work with no connection and send later | Fits | req.checklist, control.recovery | |
| 6.3 | Connect to maps and the finance system | Fits | component.land, component.finance | |
| 6.4 | Two-step sign-in, single sign-on and federal security standards | Platform | |  |

## City of Malibu, California, land management system

The city issued this request for proposals on September 23, 2022. Attachment 2 is a long list for several departments, and we scored its code enforcement section. The [Permits test](rfi-analysis-permits.md) scored its Planning section. The numbers are ours, in the order of the list.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 1 | Limit who can see complaints and violations | Fits | control.reporter, control.public | |
| 2 | Copy a complaint or a case to a new one | Platform | |  |
| 3 | Set the usual visits, reviews and fees for each type of case | Fits | req.programrules | |
| 4 | Follow complaints apart from cases | Fits | regulatoryComplaintId, enforcementCaseId | |
| 5 | See related parcels and owners | Fits | component.land | |
| 6 | Send complaints and photos online | Fits | req.report | |
| 7 | Take in how, when and where a complaint came, with guided questions | Fits | req.report | |
| 8 | Require a name and a way to reach the person | Awkward | req.report | The model lets everyone leave their name out. |
| 9 | Take a complaint with no address, such as near a landmark | Awkward | req.intake | The assistant finds a place or adds one, and a landmark isn’t a place. |
| 10 | Turn back a complaint about an address outside the city | Nowhere | |  |
| 11 | Answer automatically when a complaint arrives | Fits | req.report | |
| 12 | Hold a complaint until the city checks it | Fits | req.priority, req.firststep | |
| 13 | Give a new complaint to an officer and tell them | Fits | req.assign, req.task | |
| 14 | Put complaints in order of danger, with the city’s own list | Fits | req.priority, req.programrules | |
| 15 | Correct an address, and tell the person who complained | Awkward | req.intake | The address can change, but nobody is told. |
| 16 | Move a complaint to another officer or department | Fits | req.firststep, req.caseload | |
| 17 | Define the steps for each type of complaint | Fits | req.programrules | |
| 18 | Follow every call, letter and visit about a complaint | Fits | contactId, messageId | |
| 19 | Record staff time spent on a complaint | Nowhere | |  |
| 20 | Follow response times by priority | Fits | measure.responded | |
| 21 | Find a case by any name, address or number | Fits | component.workspace | |
| 22 | Turn a complaint into a case with its own number | Fits | req.case | |
| 23 | Follow every call, letter and visit about a case | Fits | req.case, messageId | |
| 24 | Tie each violation to the words of the code | Fits | req.notice | |
| 25 | Add several items to a case at once | Platform | |  |
| 26 | Give each violation in a case its own date | Fits | req.fixdate | |
| 27 | Attach photos from the city’s shared drive | Platform | |  |
| 28 | See a case’s photos by date | Fits | req.evidence, component.evidencestore | |
| 29 | Follow each violation’s status | Fits | violationId | |
| 30 | Correct an earlier note without harming the record | Nowhere | |  |
| 31 | Put the code’s words into notices and citations | Fits | req.notice | |
| 32 | Change many cases at once | Platform | |  |
| 33 | Hear when a parcel or its owner changes | Fits | req.owner, req.newowner | |
| 34 | Add a violation to an open case | Fits | req.case | |
| 35 | Put violations from several departments into one letter | Awkward | req.notice | A notice comes from one office. |
| 36 | Send email from a case, and see all of it | Fits | req.correspond | |
| 37 | Write dated notes on a case, a violation or a visit | Nowhere | |  |
| 38 | Read the notes in the order they were written | Nowhere | |  |
| 39 | Warn other departments about a parcel with violations | Awkward | regulatoryHoldId | A hold stops something. Nothing only warns. |
| 40 | Plan the second look when a notice goes out | Fits | req.checkfix | |
| 41 | Place a hold on a property until it is cleared | Fits | req.stopoperating | |
| 42 | Show a permit issued to fix a violation on the case | Awkward | component.permitlink | The interface sends holds and checks lists. It brings back no permits. |
| 43 | Work from anywhere on a mobile device | Fits | component.fieldapp | |
| 44 | Plan a route and change its order on the road | Awkward | req.assign | The driving is weighed, but there is no route to change. |
| 45 | Add photos, video and recordings with their time and place | Fits | req.evidence | |
| 46 | Download them | Fits | component.evidencestore | |
| 47 | See permits and activity near a place on a map | Awkward | req.prepare | The inspector sees one place’s history, and nothing nearby. |
| 48 | Check the owner’s and tenant’s names during a visit | Fits | req.owner | |
| 49 | Turn speech into text | Platform | |  |
| 50 | Open a new case in the field, even at another address | Awkward | req.report | A report comes from someone outside the office. |
| 51 | Issue a citation, send it to finance, and send statements each month | Awkward | req.debt | There is a bill, but no statement. |
| 52 | Raise the fine after a failed second look, as state law allows | Fits | req.propose | |
| 53 | Bill for taking down a sign | Fits | req.cityrepair | |
| 54 | Take a payment online and give a receipt | Fits | req.debt, component.payments | |
| 55 | List unpaid citations | Fits | req.debt, screen.money | |
| 56 | Keep each property’s and person’s past citations | Fits | req.repeat, req.owner | |
| 57 | Add the cost of a cleanup to a case | Fits | req.cityrepair | |
| 58 | Stop work on a case during an appeal, and charge staff time for it | Awkward | req.appeal | The order can be on hold, but staff time has no place. |
| 59 | Follow liens and their release | Fits | req.lien | |
| 60 | Carry the violations from the first notice to the next | Fits | req.notice | |
| 61 | Follow cases sent to the city attorney | Nowhere | | Legal matters, a domain added since, follows them. |
| 62 | Let the city define how a complaint can end | Fits | req.firststep, req.programrules | |
| 63 | Follow agreements and send reminders | Fits | req.settle, req.task | |
| 64 | Follow the status of lawsuits | Nowhere | | Legal matters, a domain added since, follows them. |
| 65 | Send a courtesy notice, then a notice of violation, then a citation, two weeks apart | Fits | req.nextstep | |
| 66 | Use Microsoft Word templates that staff can change | Platform | |  |
| 67 | Leave fixed items out of the next letter | Fits | req.notice, violationId | |
| 68 | List each officer’s visits for the day with the history | Fits | req.prepare, req.task | |
| 69 | Use templates that name the code and the fix | Fits | req.correspond | |
| 70 | Put photos in notices and citations | Awkward | req.notice | Photos stay in the evidence. |
| 71 | Send a follow-up when a correction date is near | Fits | req.task | |
| 72 | List complaints due for a second notice | Fits | req.caseload, req.nextstep | |
| 73 | Tell the owner and the person who complained when a case closes | Fits | req.tellreporter, req.correspond | |
| 74 | Print the full history of a case with its photos | Fits | req.case | |
| 75 | Send monthly statements with a yearly 5 percent charge | Awkward | req.debt | A late charge fits, but a statement doesn’t. |
| 76 | Count cases by type, district, officer and time open | Fits | req.yearly, component.figures | |
| 77 | Show problem areas on a map | Awkward | req.yearly | The report counts by type of violation, not by place. |
| 78 | List open and closed cases by officer | Fits | req.caseload | |
| 79 | Bill late citations at 14, 30, 60 and 90 days | Awkward | req.debt | What isn’t paid goes to the next legal step, with no reminders before it. |

## Texas Railroad Commission, inspection and enforcement tracking system, RFO 455-18-9003

The commission oversees oil, gas, pipelines and mines. The attachments are dated April 2018. Items that start with I are inspection features, from Attachment 20, and those that start with C are case features, from Attachment 17. The numbers are ours.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| I1 | Pick places to inspect by risk and priority | Fits | req.risk, req.schedule | |
| I2 | List the places to inspect | Fits | req.sites, req.overdue | |
| I3 | Build schedules from a day to a year, and combine visits on a day | Fits | req.assign, screen.plan | |
| I4 | Mark a visit as routine, after an incident or after a complaint | Fits | inspectionId | |
| I5 | Let the public and companies report a problem or an accident | Fits | req.report | |
| I6 | Let staff report a problem | Awkward | req.report | A report comes from someone outside the office. |
| I7 | Give visits to inspectors | Fits | req.assign | |
| I8 | See past results | Fits | req.prepare | |
| I9 | Fit checklists to the type of place and visit | Fits | checklistItemId, req.programrules | |
| I10 | Get directions to a place | Fits | screen.prepare | |
| I11 | Follow the right checklist during a visit | Fits | req.checklist | |
| I12 | Answer each item: meets the rule, doesn’t, or doesn’t apply | Fits | req.checklist | |
| I13 | Update a company’s details during a visit | Fits | req.owner | |
| I14 | Attach photos, video and files to a result | Fits | req.evidence | |
| I15 | View attached files | Platform | |  |
| I16 | Print attached files | Platform | |  |
| I17 | Fill in what is already known | Fits | req.prepare | |
| I18 | Let a company fix something on the spot, before a formal notice | Fits | req.checklist | |
| I19 | Record findings and what supports them | Fits | req.checklist, req.evidence | |
| I20 | Print a finished report | Fits | req.goover | |
| I21 | Save a report that isn’t done | Fits | req.checklist | |
| I22 | Cancel or withdraw a report, with the reason | Nowhere | |  |
| I23 | Change a saved report | Fits | control.history | |
| I24 | Have the inspector sign and certify the report | Awkward | req.goover | The operator signs. The inspector doesn’t. |
| I25 | Send finished results to a reviewer | Nowhere | |  |
| I26 | Route results to the right reviewer by rule | Nowhere | |  |
| I27 | Give a result to one or more reviewers | Nowhere | |  |
| I28 | Follow where each result is in review | Nowhere | |  |
| I29 | Give reviewers a list of what waits for them | Nowhere | |  |
| I30 | Lock a report while someone reviews it | Nowhere | |  |
| I31 | Let an administrator unlock it | Nowhere | |  |
| I32 | Create forms and notices | Fits | req.correspond | |
| I33 | Start an enforcement case from a visit | Fits | req.nextstep, req.case | |
| I34 | Set steps by type of violation | Fits | req.programrules | |
| I35 | Work with a company over time to fix a violation, and keep the record | Fits | req.proof, req.moretime, req.checkfix | |
| I36 | Search companies, incidents and results | Fits | component.workspace | |
| I37 | Sort and filter a search | Platform | |  |
| I38 | Download a search | Platform | |  |
| I39 | Print a search | Platform | |  |
| I40 | Report on the program | Fits | req.yearly, component.figures | |
| I41 | Export to PDF, Word or Excel | Platform | |  |
| I42 | Show managers a live dashboard | Fits | req.caseload | |
| I43 | Let administrators manage lists | Fits | req.programrules | |
| I44 | Let administrators set checks on data entry | Platform | |  |
| I45 | Let administrators manage business rules | Fits | req.programrules | |
| I46 | Log every change | Fits | control.history | |
| I47 | Give access by role | Platform | |  |
| I48 | Send data securely | Platform | |  |
| I49 | Adapt to new rules with little outside help | Platform | |  |
| I50 | Let staff who don’t program set up the system | Platform | |  |
| I51 | Meet accessibility rules | Platform | |  |
| I52 | Show the agency’s logo | Platform | |  |
| I53 | Work with no connection | Fits | req.checklist, control.recovery | |
| I54 | Work on phones, tablets and computers | Platform | |  |
| I55 | Connect to Oracle applications | Platform | |  |
| I56 | Connect to Outlook | Platform | |  |
| I57 | Connect to the agency’s mapping software | Platform | |  |
| I58 | Connect to a mainframe | Platform | |  |
| C1 | Create a case | Fits | req.case | |
| C2 | Fill in the organization’s details from its number | Fits | component.permitlink | |
| C3 | Name the places or filings a case is about | Fits | enforcementCaseId, siteId | |
| C4 | Fill in the place’s details from its number | Fits | req.sites | |
| C5 | Fill in a filing’s details from its number | Platform | |  |
| C6 | Build a case’s title from its parts | Platform | |  |
| C7 | Give a case to staff | Fits | enforcementCaseId | |
| C8 | Record the parties and who represents them | Awkward | siteOperatorId | A case has one operator. |
| C9 | Show when a staff member is a party | Awkward | siteOperatorId | A case has one operator. |
| C10 | Change who works on a case | Fits | req.caseload | |
| C11 | See everyone who worked on a case | Fits | control.history, req.separate | |
| C12 | Give staff a list of their work | Fits | req.task, screen.cases | |
| C13 | Attach documents to a case | Fits | req.case | |
| C14 | Accept audio and video | Fits | req.evidence | |
| C15 | Limit who can see a case document | Awkward | control.separate | Access follows the role, not the document. |
| C16 | Limit who can see a remark | Nowhere | |  |
| C17 | View and print case documents | Platform | |  |
| C18 | Define templates | Fits | req.correspond | |
| C19 | Create documents from them | Fits | req.correspond | |
| C20 | Follow a case’s status | Fits | enforcementCaseId, lifecycles | |
| C21 | Follow what was done, with dates | Fits | screen.casefile | |
| C22 | Follow deadlines | Fits | req.citeby, req.task | |
| C23 | Send email notices | Fits | req.correspond | |
| C24 | Join two or more cases into one | Nowhere | |  |
| C25 | Split a joined case | Nowhere | |  |
| C26 | Link related cases | Nowhere | |  |
| C27 | Take an item out of a case | Awkward | req.case | A violation can be withdrawn, but not moved to another case. |
| C28 | Follow payments of fees and penalties | Fits | req.debt, req.fee | |
| C29 | Follow referrals and appeals | Awkward | req.appeal | Appeals fit. Referrals have no place. |
| C30 | Place or lift a hold on an organization or a person | Fits | req.stopoperating, regulatoryHoldId | |
| C31 | Delete a case in some situations | Awkward | req.retain | A case is destroyed only on schedule. |
| C32 | Trade data with the inspection system | Fits | component.casefile | |
| C33 | Follow each kind of enforcement in a case | Fits | sanctionId | |
| C34 | Follow what the company does to comply | Fits | req.proof, req.settle | |
| C35 | Follow settlement offers | Awkward | req.settle | The agreement has a place. The offers before it don’t. |
| C36 | Record what the state spends on a case | Fits | req.cityrepair | |
| C37 | Create a docket | Awkward | req.hearing | Each hearing stands alone. |
| C38 | Put cases on a docket | Awkward | req.hearing | Each hearing stands alone. |
| C39 | Change a docket | Awkward | req.hearing | Each hearing stands alone. |
| C40 | Follow a docket’s status | Awkward | req.hearing | Each hearing stands alone. |
| C41 | Use Outlook to plan hearings | Platform | |  |
| C42 | Find hearing dates when people and rooms are free | Awkward | req.hearing | The assistant sets a date, with no help. |
| C43 | Follow what happens in a hearing, with dates | Fits | req.hearing | |
| C44 | Follow hearing deadlines | Fits | regulatoryDeadlineId, req.task | |
| C45 | Follow referrals and appeals from a docket | Awkward | req.appeal | Appeals fit. Referrals have no place. |
| C46 | Create the agenda for the commissioners’ meeting | Nowhere | |  |
| C47 | Record what the commissioners decided about a case | Nowhere | |  |
| C48 | Keep past agendas and documents | Nowhere | |  |
| C49 | Search cases | Fits | component.casedesk | |
| C50 | Sort and filter a search | Platform | |  |
| C51 | Download a search | Platform | |  |
| C52 | Print a search | Platform | |  |
| C53 | Print case details | Platform | |  |
| C54 | Report on cases and performance | Fits | req.yearly, req.caseload | |
| C55 | Export a report | Platform | |  |
| C56 | Search by one’s own terms | Platform | |  |
| C57 | Give parties a secure portal | Fits | component.portal | |
| C58 | Let parties see where a case stands | Fits | component.portal, screen.casefile | |
| C59 | Let parties file documents | Nowhere | |  |
| C60 | Let parties read case documents | Fits | req.hearing, screen.answernotice | |
| C61 | Let a party report what it did to comply | Fits | req.proof | |
| C62 | Let a party ask for a hearing | Fits | req.answer | |
| C63 | Let a party pay online | Fits | req.debt | |
| C64 | Let a party sign a case document online | Nowhere | |  |
| C65 | Let the public look up cases without signing in | Awkward | req.lookup | The public sees visits, not decisions. |
| C66 | Let a member of the public ask for a hearing | Awkward | req.answer | Only the operator can ask. |
| C67 | Show the public a calendar of hearings | Nowhere | |  |
| C68 | Let the public search | Fits | req.lookup | |
| C69 | Let the public sort and filter | Platform | |  |
| C70 | Let the public download results | Fits | req.lookup | |
| C71 | Let the public print results | Platform | |  |
| C72 | Let administrators manage lists | Fits | req.programrules | |
| C73 | Let administrators set checks on data entry | Platform | |  |
| C74 | Let administrators manage business rules | Fits | req.programrules | |
| C75 | Keep the deadlines for the commissioners’ meetings | Nowhere | |  |
| C76 | Log every change | Fits | control.history | |
| C77 | Let administrators grant rights | Platform | |  |
| C78 | Give access by role | Platform | |  |
| C79 | Limit access to a single case | Awkward | control.separate | Access follows the role, not the case. |
| C80 | Send data securely | Platform | |  |
| C81 | Adapt to new rules with little outside help | Platform | |  |
| C82 | Let staff who don’t program set up the system | Platform | |  |
| C83 | Meet accessibility rules | Platform | |  |
| C84 | Show the agency’s logo | Platform | |  |
| C85 | Work on phones, tablets and computers | Platform | |  |
| C86 | Work with no connection | Fits | control.recovery | |

## Department of Housing and Urban Development, backlog housing inspections, 866141-26-SS-0001

HUD posted this draft on March 17, 2026, to buy inspections of housing that are overdue. The numbers are ours, and section numbers are in brackets where a group begins.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 1 | Keep proof of insurance for each inspector (1.3.1.2) | Nowhere | |  |
| 2 | Clear each inspector through a background check (1.3.1.3) | Nowhere | |  |
| 3 | Keep out inspectors with a conflict of interest | Fits | control.separate | |
| 4 | Have each inspector sign a promise to keep information private | Nowhere | |  |
| 5 | Check that each inspector has the training and 25 past inspections | Nowhere | |  |
| 6 | Keep out anyone who worked for the property in the past 12 months | Awkward | control.separate | A tie has no end date. |
| 7 | Renew training on lead paint every two years | Fits | inspectorAssignmentId | |
| 8 | Finish the agency’s training before inspecting | Fits | inspectorAssignmentId, req.assign | |
| 9 | Keep a profile of each inspector with these documents | Nowhere | |  |
| 10 | Hold inspectors to rules of conduct (1.3.1.4) | Nowhere | |  |
| 11 | Show identification during the visit | Fits | req.entry | |
| 12 | Leave a closed door in a home for the owner’s representative to open | Awkward | req.entry | How the inspector got into the property is recorded, not into each home. |
| 13 | Keep people out who have no reason to be there | Nowhere | |  |
| 14 | Take no photos that show people or their private information | Nowhere | |  |
| 15 | Use the data for nothing else (1.3.3) | Platform | |  |
| 16 | Work in four regions (1.6) | Platform | |  |
| 17 | Enter homes only between 9 and 5 (1.7) | Nowhere | |  |
| 18 | Tell the inspector whether each visit was approved, held or rejected, and why (3.5) | Nowhere | |  |
| 19 | Make sure no visit reuses an earlier one’s results (4.5) | Nowhere | |  |
| 20 | Allow no edits after a visit goes to review | Nowhere | |  |
| 21 | Inspect a set number of homes, by the size of the property (5.2) | Nowhere | |  |
| 22 | Follow each visit from assignment to payment | Awkward | req.caseload | The work fits. Paying an outside inspector doesn’t. |
| 23 | Explain each change to a planned visit | Nowhere | |  |
| 24 | Schedule a tenth of the visits within 30 days (5.2.1) | Platform | |  |
| 25 | Tell the owner by phone and in writing 28 days ahead | Awkward | req.tellahead | A visit can be told ahead, but there is no set number of days. |
| 26 | Agree on a date, and offer a second one within 7 days | Nowhere | |  |
| 27 | Record a visit as unsuccessful after two refusals | Nowhere | |  |
| 28 | Keep who was called, when, and what they said | Fits | contactId, messageId | |
| 29 | Confirm the number of buildings and homes before going | Nowhere | |  |
| 30 | Remind the owner 14 and 2 days ahead, and ask if residents were told | Nowhere | |  |
| 31 | Leave out a property with an approved delay | Nowhere | |  |
| 32 | Follow local laws on telling residents | Awkward | req.tellahead | The rule covers the operator, not the residents. |
| 33 | Go to overdue properties first | Fits | req.overdue | |
| 34 | Inspect with the owner’s representative there (5.2.2) | Fits | req.tellahead | |
| 35 | Use changed standards within 15 days | Fits | req.programrules | |
| 36 | Record each problem as it is | Fits | req.checklist, req.notice | |
| 37 | Inspect homes, shared areas and the outside | Nowhere | |  |
| 38 | Take a clear photo of every problem | Awkward | req.evidence | A photo is allowed, not required. |
| 39 | Give the owner the dangerous problems at the end of each day | Awkward | req.goover | The model expects a visit to end the same day. |
| 40 | Write nothing down to copy in later | Fits | req.checklist | |
| 41 | Send the results within 24 hours | Awkward | req.latereport | The limit is for the operator’s report, not the office’s copy. |
| 42 | Send the visit to review within 72 hours | Nowhere | |  |
| 43 | Leave each resident a survey about the visit | Nowhere | |  |
| 44 | Say which standards could be clearer | Fits | req.joint | |
| 45 | Let the agency watch inspections without warning | Fits | req.joint | |
| 46 | Have the owner’s representative sign for the report (5.2.3) | Fits | req.goover | |
| 47 | Report life-threatening dangers at once | Fits | req.danger | |
| 48 | Count a visit as late by three rules (5.3) | Platform | |  |
| 49 | Take a property off the list when it no longer qualifies | Fits | req.sites | |
| 50 | Record why a visit couldn’t go ahead, such as police activity | Awkward | req.entry | It knows a refusal and an empty place, and nothing else. |
| 51 | Record a visit that the agency cancels | Nowhere | |  |
| 52 | Approve a request to put a visit off | Nowhere | |  |
| 53 | Reject a visit with a reason, and inspect again within 60 days | Nowhere | |  |
| 54 | Keep the first inspector from doing it again | Nowhere | |  |
| 55 | Pay only for visits that are accepted | Nowhere | |  |
| 56 | Write a quality control plan (5.4) | Platform | |  |
| 57 | Inspect the right property (6.2.1) | Fits | req.prepare | |
| 58 | Pick another home when one can’t be inspected | Nowhere | |  |
| 59 | Check that each comment and photo matches the standard | Awkward | req.sample | Only a sample is checked. |
| 60 | Retrain an inspector whose visits are often rejected | Awkward | req.sample | Errors go into training, but not for one person. |
| 61 | Count the time spent in each area | Nowhere | |  |
| 62 | Send a performance report every month (5.1.2) | Platform | |  |
| 63 | Write a project plan and a staffing plan (5.1.1) | Platform | |  |

## Food and Drug Administration, state tobacco retail inspections, 75F40125R00034

FDA issued this solicitation in August 2025, for states that inspect tobacco shops on its behalf. The numbers are ours, and section numbers are in brackets where a group begins.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 1 | Let only commissioned inspectors inspect (C.2.1) | Nowhere | |  |
| 2 | Clear each person through a background check | Nowhere | |  |
| 3 | Report staff changes, and return credentials | Nowhere | |  |
| 4 | End a commission for listed reasons | Nowhere | |  |
| 5 | Name a coordinator and a backup | Platform | |  |
| 6 | Keep an inspector active only with ten visits a month | Nowhere | |  |
| 7 | Have inspectors testify at hearings | Awkward | req.hearing | Witnesses can speak, but nobody plans who is needed. |
| 8 | Keep contact details for five years after someone leaves | Nowhere | |  |
| 9 | Recruit buyers aged 16 to 20 | Nowhere | |  |
| 10 | Keep proof of age, and a parent’s consent for a minor | Nowhere | |  |
| 11 | Protect who the buyers are with a number | Nowhere | |  |
| 12 | Tell buyers that they may have to testify | Nowhere | |  |
| 13 | Carry a parent’s medical release for each minor | Nowhere | |  |
| 14 | Get legal protection for buyers who are under age | Nowhere | |  |
| 15 | Insure the buyers | Nowhere | |  |
| 16 | Keep out anyone with a financial interest | Fits | control.separate | |
| 17 | Report a possible conflict, and look into it within 30 days | Awkward | control.separate | It stops the visit, but keeps no record of the question. |
| 18 | Keep a list of the agency’s equipment (C.2.2) | Platform | |  |
| 19 | Work with the agency on questions from the press | Platform | |  |
| 20 | Keep a record of who held each piece of evidence | Fits | req.evidence, evidenceHandoffId | |
| 21 | Review the results that inspectors send in | Awkward | req.sample | Only a sample is checked. |
| 22 | Pass a refresher course twice a year to keep inspecting (C.2.3) | Fits | inspectorAssignmentId | |
| 23 | Write a plan when an inspector repeats errors | Awkward | req.sample | Errors go into training, but not for one person. |
| 24 | Train buyers, and let them watch someone with experience | Nowhere | |  |
| 25 | Keep a list of stores with where each entry came from (C.2.4) | Awkward | req.sites | Lists are compared, but a place doesn’t say where it came from. |
| 26 | Leave out places on tribal land | Nowhere | |  |
| 27 | Add a new store after checking that it is open and not listed | Fits | req.sites, req.intake | |
| 28 | Do two kinds of check: buying, and advertising (C.2.6) | Fits | inspectionTypeId | |
| 29 | Go to the stores that the agency names | Awkward | inspectionId | A visit is routine, after a report or a second look. |
| 30 | Record findings and photos on the device | Fits | req.checklist, component.fieldapp | |
| 31 | Send each visit’s results before the next one starts | Fits | integration.results | |
| 32 | Seal, label and store evidence | Fits | req.evidence, component.evidencestore | |
| 33 | Keep the names of those who took part private | Nowhere | |  |
| 34 | Send a young buyer with an inspector who can see them | Nowhere | |  |
| 35 | Have the inspector and the buyer each write what happened | Awkward | evidenceId | A statement fits, but nothing asks for one. |
| 36 | Never pair a buyer with a relative | Nowhere | |  |
| 37 | Issue no citation until the buyer is away and safe | Nowhere | |  |
| 38 | Finish some checks within 5 days and the rest within 90 | Fits | regulatoryDeadlineId, inspectionId | |
| 39 | Leave a store alone for 365 days after a check | Awkward | req.schedule | The program sets the longest time between visits, not the shortest. |
| 40 | Spread the checks across areas and kinds of store | Awkward | req.overdue | The order follows risk. Nothing spreads out the visits. |
| 41 | Show credentials when the check isn’t undercover | Fits | req.entry | |
| 42 | Buy a product as evidence | Awkward | evidenceId | The product fits. What was paid doesn’t. |
| 43 | Deliver papers to a store by hand | Fits | req.deliver | |
| 44 | Review each result within two days and recommend a finding (C.2.7) | Nowhere | |  |
| 45 | Publish the results | Fits | req.lookup | |
| 46 | Clear up a result or collect more evidence within two days | Nowhere | |  |
| 47 | Send a warning letter, a penalty or an order to stop selling | Fits | req.nextstep, sanctionId | |
| 48 | Ask a court for a seizure or an injunction, or send a case for prosecution | Nowhere | |  |
| 49 | Help find witnesses for a hearing | Awkward | req.hearing | Witnesses can speak, but nobody plans who is needed. |
| 50 | Keep the originals, and hand them over at the end | Fits | component.evidencestore, req.retain | |
| 51 | Tell the agency what the state did under its own law | Awkward | req.firststep | A report can go to another office, but a result can’t. |
| 52 | Return credentials and equipment (C.2.8) | Platform | |  |
| 53 | List all evidence when the contract ends | Awkward | component.evidencestore | Each item is stored, but nobody counts them. |
| 54 | Report hours and costs every month (C.2.9) | Platform | |  |

## Hawaii Department of Health, food establishment inspection system

The state’s request for a quote has no date. It names Windows 8.1 and tablets from 2014, so it is probably about ten years old. The numbers are the document’s sections, and the letters are its own.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 2c | Let permit holders see their inspections and results | Fits | component.portal, screen.myplace | |
| 2d | Show the public current and past visits and legal action | Awkward | req.lookup | The public sees visits, not decisions. |
| 2e | Show managers each inspector’s workload | Fits | req.caseload, screen.plan | |
| 2f | Send results straight from the field | Fits | integration.results | |
| 2g | Work with no connection, with only the inspector’s own places | Fits | control.recovery, control.device | |
| 2h | Give access by role | Platform | |  |
| 2i | Train the trainers | Platform | |  |
| 2j | Provide data models and manuals | Platform | |  |
| 2k | Start on one island, then add the others | Platform | |  |
| 2l | List other governments that use the system | Platform | |  |
| 2m | Use a Microsoft SQL Server database | Platform | |  |
| 2n | Run on Windows tablets | Platform | |  |
| 2o | Install easily on many tablets | Platform | |  |
| 2p | Offer a two-week trial | Platform | |  |
| 2q | Document the security model | Platform | |  |
| 2r | Document how work goes on after a failure | Platform | |  |
| 2s | Plan for recovery at another site | Platform | |  |
| 3a | Show the public each violation, its date and the color of the sign on the door | Awkward | req.lookup | There is a score, but no posted sign. |
| 3b | Make the public site work for people with disabilities, and on phones | Platform | |  |
| 3c | Hide remarks, times and who complained | Fits | control.public, control.reporter | |
| 3d | Count visits and violations by area and inspector, and the share corrected | Fits | req.yearly, measure.fixed | |
| 3e | List every place with its owner, address and area | Fits | req.sites, req.owner | |
| 3f | Set how often to visit for four levels, and change it at will | Awkward | req.schedule | The program has three levels. |
| 3g | Store documents, photos and video for each place | Fits | component.evidencestore | |
| 3h | Redraw the inspectors’ areas when staff numbers change | Nowhere | |  |
| 3i | Let an inspector cover another’s area for a while | Fits | inspectorAssignmentId, req.caseload | |
| 3k | Add other programs, such as pools and tattoo shops | Fits | inspectionProgramId | |
| 3m | Split money by account code, make refunds and match each day’s payments | Nowhere | |  |
| 3n | Give a receipt with its number, account code and permit | Awkward | paymentReceivedId | A payment has no receipt number or account. |
| 3o | Sign on the screen, print the report and fill in the sign for the door | Awkward | req.goover | There is no posted sign. |
| 3p | Export the data to a file | Platform | |  |
| 3q | Change the rules and the forms | Fits | req.programrules | |
| 3r | Report on every money transaction | Awkward | control.money | Unusual entries are listed, but there is no full list. |
| 3s | Connect to the disease investigators’ system | Nowhere | |  |
| 3t | Send them copies of the visits they asked for | Nowhere | |  |
| 3u | Print a statement of what a place owes at any time | Awkward | req.debt | There is a bill, but no statement. |
| 3v | Show who created and who changed a record | Fits | control.history | |
| 3w | List names in order of the alphabet | Platform | |  |
| 3x | Show the sign’s color on the public page | Awkward | req.lookup | There is a score, but no posted sign. |
| 3y | Bring in the old data | Platform | |  |
| 3z | Follow web standards and send data files each day | Platform | |  |

## Sources

- [Boston Public Health Commission, Electronic Permit and Case Record System](https://boston.gov/sites/default/files/file/2024/01/Electronic%20Permit%20and%20Case%20Record%20System_0.pdf)
- [City of Malibu, Land Management System request, Attachment 2](https://www.malibucity.org/DocumentCenter/View/30673)
- [Texas Railroad Commission, RFO 455-18-9003](https://www.rrc.texas.gov/media/3bknjckv/455-18-9003_solicitation.pdf)
- [HUD, 866141-26-SS-0001](https://sam.gov/opp/036baca14afb4451a60ecfc3d7cedcf4/view)
- [FDA, 75F40125R00034](https://sam.gov/opp/49549d52c8554ad180efeab0b195efae/view)
- [Hawaii Department of Health, food establishment inspection system](https://hiepro.ehawaii.gov/resources/6621/Specifications-RFQ%20Inspection%20System-SANfinal2nbpo%20(3).pdf)
- [21 U.S.C. 372, who may inspect for the FDA](https://www.govinfo.gov/content/pkg/USCODE-2023-title21/html/USCODE-2023-title21-chap9-subchapVII-partA-sec372.htm)
- [24 CFR 5.705](https://www.govinfo.gov/content/pkg/CFR-2025-title24-vol1/xml/CFR-2025-title24-vol1-sec5-705.xml) and [5.711](https://www.govinfo.gov/content/pkg/CFR-2025-title24-vol1/xml/CFR-2025-title24-vol1-sec5-711.xml), housing inspections and their results
- [FDA, retail food program standard 7](https://www.fda.gov/media/86853/download)
