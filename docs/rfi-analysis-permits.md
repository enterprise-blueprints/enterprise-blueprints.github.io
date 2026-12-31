# Testing the Permits and plan review model against real procurements

Permits and plan review became a core domain in December 2026. It covers applying for the permits a project needs, reviewing the plans, telling the neighbors, deciding, inspecting the work and keeping up permits that last for years. We wrote it from state time limits, federal rules on environmental permits, and the published guides of a few cities. Then we mapped seven procurements onto it, item by item, using the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product or the contract, not the work. No domain model should hold these.

The verdicts describe the model as it stood before the test, at commit 7cf5b40. We found the documents after writing the model, so this test checks prediction as well as coverage.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| New Jersey Department of Community Affairs, modular digital permitting platform (July 2026) | 49 | 19 | 5 | 9 | 16 |
| Kitsap County, Washington, community development permitting software, RFP 2025-005 (January 2026), Exhibit A | 140 | 52 | 29 | 25 | 34 |
| City of Malibu, California, land management system (September 2022), Planning section of Attachment 2 | 70 | 54 | 4 | 12 | 0 |
| Louisiana Department of Environmental Quality, permit processing support, RFQ 3000026542 (July 2026), statement of work | 34 | 10 | 9 | 10 | 5 |
| Department of the Interior, DOI Permit Solution, 140D0425R0114 (July 2025) | 12 | 6 | 2 | 0 | 4 |
| U.S. Army Corps of Engineers, W9127823L0022 (June 2023) | 11 | 4 | 3 | 3 | 1 |
| City of Sherwood, Oregon, on-call building plan review and inspection (April 2026), section 4 | 14 | 7 | 2 | 1 | 4 |
| **Total** | **330** | **152** | **54** | **60** | **64** |

The path of one application held up well. Applying, checking that nothing is missing, sending plans to several offices, counting the days, collecting comments, inspecting and closing the permit nearly all fit. Malibu’s planners ask for 70 things, and 54 of them fit.

The money didn’t hold up. The model could charge a fee and take a payment. It couldn’t match the day’s money with the bank, charge staff time to a deposit or say which fund a fee belongs to. Kitsap County and Malibu both spend whole sections on this.

The model was also written for one office that gives every application to a person. New Jersey wants many towns on one platform, and permits for simple work issued at once. A state law now requires that for home solar systems.

Louisiana and the Army Corps ask for people to do the work, and not for a system. They showed how thin the model was on environmental permits. It had conditions, but no draft permit with limits and reasons, no classes of change and no way to follow other agencies’ reviews.

## What we changed in the Permits model

- **Permits issued at once.** A new requirement, req.instant, lets the official mark a narrow kind of work that fixed rules can approve. It checks the contractor’s license first, and a sample is checked every month. An AI suggestion never issues a permit. Another company’s checking service can do the check (New Jersey 4.7d, 4.7e, 4.7f, 4.13).
- **Many offices on one system.** A new requirement, req.offices, and a new Office and its area record say which office covers each place. Each office can set its own fees and limits, a shared change goes to all of them, and an address outside the area is caught at the start. A town with its own system trades the same facts (New Jersey 4.4b, 4.4d, 4.4e, 4.4f, 4.4h, 4.6b; Malibu 10; Kitsap 16).
- **Matching the money.** A new requirement, req.money, and a new Daily closeout record compare each counter’s day with the bank, the card processor and the finance system. Each fee names its account, so a fee that two offices share is two charges. Unpaid fees are listed by age, with reminders. A new control keeps setting fees, taking payments and approving refunds in different hands (Kitsap 38, 42, 43, 44, 46, 47, 54, 55, 57, 63, 65, 66, 67, 68, 69, 76, 100).
- **Time charged to a deposit.** A new requirement, req.charge, and a new Time charge record take staff hours, postage and notices out of a project’s deposit. The coordinator and the applicant hear when it runs low, and get what is left at the end. A private reviewer’s time is charged the same way (Malibu 15, 16, 17, 18, 56; Kitsap 53, 110; Louisiana 5.3; Sherwood 5).
- **Fees and refunds.** In req.fee, a part of a fee can be due at a set step, and the card processor’s charge is shown on its own. In req.refund, each fee says how much comes back when an application is withdrawn, refused or runs out, and the money goes back the way it came (Kitsap 36, 51, 70, 72, 73, 74, 79).
- **Asking for anything else.** A new requirement, req.request, and a new Applicant’s request record take a request for more time, a refund, a correction, a withdrawal or an expired permit’s return. The office answers each one in writing (Kitsap 119, 135, 138, 139, 140).
- **Faster review for a price.** A new requirement, req.faster, covers offices that offer this. The applicant can cap the cost, and work starts when they accept the estimate. Every step the law asks for still happens. Louisiana’s own rule sets these terms (Louisiana 1.0 and 5.2b).
- **A draft permit with its reasons.** A new requirement, req.draftpermit, holds each limit with what is measured, the unit and how often, and a fact sheet that explains it. It also holds the plan and the cost for closing a plant, beside the bond that covers it. The public comments on this draft (Louisiana 2.1b, 2.1c, 2.1g, 2.2b, 2.2c, 2.2e, 2.3a, 2.3c, 2.4a, 2.4b).
- **Classes of change.** In req.changeplans, changes to an operating permit fall into classes, and the class sets the notice and approval. Federal rules for hazardous waste use three (Louisiana 2.4c).
- **Other agencies and laws.** A new requirement, req.agencies, lists what other laws ask for, such as a view on wildlife or historic places, with who was asked and when an answer is due. It also follows the environmental review’s level and dates (Army Corps 4, 5, 6, 8, 10; Malibu 36).
- **Answers that aren’t permits.** A new requirement, req.determine, gives a written answer about whether a permit is needed or which rules apply. It also covers certifying a permit that another agency issues (Kitsap 30; Louisiana 2.1a and 2.2f; Army Corps 2).
- **Planning inspectors’ days.** A new requirement, req.visits, suggests who makes each visit, moves visits when the day changes and sends several inspectors to one. The holder hears when they are next. In req.book, a builder can book many inspections at once (Kitsap 17, 85, 86, 87, 113, 114, 115; Sherwood B3).
- **Staff notes.** A new requirement, req.notes, and a new Staff note record let one person leave a note for the next, such as for a later inspection (Kitsap 21 and 122; Malibu 43).
- **People and languages.** In req.apply, a project can have several main contacts, and each says which language they want and how to reach them. In req.correspond, letters follow that choice, and the official can change a template’s wording (New Jersey 4.6n; Malibu 6; Kitsap 19 and 25).
- **Signatures and outside firms.** Plans can be signed or sealed, with the license kept. In req.outside, a private firm can inspect as well as review. The firm and the applicant each say how they are connected, and the firm keeps a list of its other clients (New Jersey 2.6; Louisiana 2.0a, 5.2a and 5.4; Sherwood B1).
- **Smaller fixes.** Applicants see an estimated finish date (New Jersey 2.5; Kitsap 134), pick a meeting time (Malibu 3) and hear what seems to be missing before they send (Interior 3). A comment links to the rule’s text (Kitsap 12). A permit closes after the ones that depend on it (Kitsap 88). The quiet list includes approvals that nobody followed up (Malibu 50). A notice can go in the Federal Register (Interior 11).

## What we left out

- **AI that reviews plans against the codes.** New Jersey asks about it. In this model, AI checks whether an application is complete and drafts text for a person to check. A reviewer decides whether the plans meet the code (New Jersey 4.7b).
- **Throwing away earlier comments.** Kitsap wants comments to end with their round. The model keeps an open comment until someone settles it, so a missed problem can’t disappear (Kitsap 26).
- **Routine inspections.** Repeat visits and risk scores belong to Inspections, a domain we plan to add (Kitsap 18 and 84).
- **Following inspectors on a map.** The model records when a visit starts and ends, and tells the holder they are next. It doesn’t show the public where an inspector is, or their place in the day’s line (Kitsap 120, and part of 85).
- **Revenue forecasts and trends.** What is owed is in the model. Forecasting it belongs to Budget (Kitsap 80, and part of 67).
- **Council agendas.** A hearing has a date and a body. The agenda and its documents belong to the plan for boards and commissions (Malibu 26 and 27).
- **Consultants’ contracts.** Their budgets and invoices belong to Contract administration (Malibu 31).
- **Paper plans.** Tracking who has a roll of paper matters less each year, and the model takes plans as files (Malibu 29 and 47).
- **Road closures and escape routes.** This belongs to Emergency management, another domain we plan to add (Kitsap 83).
- **“Risk Check.”** Kitsap’s document doesn’t say what this is, so we changed nothing for it (Kitsap 34).
- **Writing the environmental study.** The model follows the study and its dates. Writing it is a specialist’s work, and Louisiana’s and the Army Corps’ requests for that skill land on reviews.
- **The product and the contract.** Hosting, sign-in, support, training, data migration and prices describe the product or the contract, not the work.
- **Documents we didn’t score.** Boston’s request is mostly about inspections, so we are saving it to test that domain. San Diego’s request came out in November 2026, but its public notice doesn’t hold the requirements. Clark County’s is for its environmental health office, and San Francisco’s asks companies which tools they can offer. We couldn’t open the Forest Service’s attachment.

## New Jersey Department of Community Affairs, modular digital permitting platform

New Jersey issued this request for information on July 14, 2026. The department enforces the building code for about 70 towns, and some 495 others have their own offices. The numbers are the document’s, and the letters are ours. Section 2 also lists gaps in today’s system, which later questions repeat, so we scored only its core requirements and connections.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 2.1 | Take fees online through the state’s payment processor | Fits | req.fee, component.payments | |
| 2.2 | Check contractors’ licenses with the state, and flag one that is missing or has run out at intake and in review | Fits | req.apply, req.issue, component.licensecheck | |
| 2.3 | Take plans and documents online for staff to review | Fits | req.apply, req.review | |
| 2.4 | Let applicants book inspections themselves, with a calendar and notices | Fits | req.book | |
| 2.5 | Show each applicant all their permits, the steps done, the steps ahead and an estimated finish date | Awkward | req.project, req.clock | The due date is there. An estimate of when it will really finish isn’t. |
| 2.6 | Take legally valid digital signatures on applications, plans and permits | Awkward | Plan review | Only a private provider’s statement is signed. Nothing says who signed or sealed a plan. |
| 2.7 | Work with the state’s single sign-on | Platform | — | |
| 2.8 | Keep the state’s payment processor | Fits | component.processor | |
| 2.9 | Keep the state’s map service | Fits | component.landrecords | |
| 4.1 | Explain the modular design and what can be replaced | Platform | — | |
| 4.2 | Describe the interfaces for other systems | Platform | — | |
| 4.3 | Describe how data can be moved out | Platform | — | |
| 4.4a | Say whether offices share one system | Platform | — | |
| 4.4b | Keep each jurisdiction’s data apart | Nowhere | — | The model has one office. Nothing says which office a permit belongs to. |
| 4.4c | Name the largest deployment | Platform | — | |
| 4.4d | Let each jurisdiction set its own steps, forms and fees, while the state sees across all of them | Nowhere | — | |
| 4.4e | Send a change in the rules to all jurisdictions, or to some | Nowhere | — | |
| 4.4f | Handle a permit that spans several jurisdictions | Nowhere | — | An application can cover several parcels, but they are all in one place. |
| 4.4g | Say how long it takes to add a jurisdiction | Platform | — | |
| 4.4h | Exchange permits and status with towns that keep their own systems | Awkward | component.outsideoffices | It sends plans out for review and nothing more. |
| 4.5 | Move from the current system | Platform | — | |
| 4.6a | Cover permits from application to certificate, with notices, violations, appeals and reports | Fits | The whole model | |
| 4.6b | Cover every kind of construction permit, route to regional offices and check prior approvals | Awkward | req.route, Application item | Prior approvals are items on the list. Regional offices aren’t there. |
| 4.6c | Check professional licenses with the state | Fits | component.licensecheck | |
| 4.6d | Support people reviewing plans, with rounds, versions and several disciplines | Fits | req.review, req.signoff, component.planstore | |
| 4.6e | Hold related permits in one “jacket”, with the approvals under it | Fits | Permit project, Permit | |
| 4.6f | Show status without signing in | Fits | req.lookup | |
| 4.6g | Support each kind of person who takes part | Fits | The eight people in the model | |
| 4.6h | Publish performance figures | Fits | req.times | |
| 4.6i | Serve residents, owners and contractors at any hour | Fits | component.portal | |
| 4.6j | Work on a phone | Platform | — | |
| 4.6k | Send notices of events by email or text | Fits | req.correspond | |
| 4.6l | Let inspectors work offline, add photos and use their calendar | Fits | req.inspect, req.book | |
| 4.6m | Check professional licenses, asked a second time | Fits | component.licensecheck | As 4.6c. |
| 4.6n | Serve applicants in several languages | Nowhere | — | The only interpreter is at a hearing. |
| 4.6o | Be accessible | Platform | — | |
| 4.6p | Show screenshots and examples | Platform | — | |
| 4.7a | Check automatically whether an application is complete | Fits | component.intakeagent, req.complete | |
| 4.7b | Review plans against the codes with AI | Nowhere | — | The model rules this out. See What we left out. |
| 4.7c | Say what needs a person, and how AI results are explained and checked | Fits | req.assist, control.oversight | |
| 4.7d | Issue a permit at once for narrow kinds of work, by fixed rules | Nowhere | — | Every permit waits for a person. |
| 4.7e | Let another company’s checking service return its result to the permit | Awkward | component.outsideoffices | It was written for other offices and not for a service. |
| 4.7f | Send home solar applications to a rule-based checking service | Nowhere | — | As 4.7d. |
| 4.8 | Give a timeline and costs | Platform | — | |
| 4.9 | Describe security, hosting and backups | Platform | — | |
| 4.10 | Describe the company | Platform | — | |
| 4.11 | Say who else uses the product | Platform | — | |
| 4.12 | Name the product’s limits | Platform | — | |
| 4.13 | Meet the state law that asks for instant approval of qualifying home solar systems | Nowhere | — | As 4.7d. |

## Kitsap County, Washington, community development permitting software, RFP 2025-005

The county issued this request for proposals on January 28, 2026. Exhibit A lists what its staff need. The numbers are ours, in the order of the list, and 104 combines two lines that say the same thing.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 1 | Be accessible, including letters and documents | Platform | — | |
| 2 | Say which modules are included | Platform | — | |
| 3 | Allow for growth | Platform | — | |
| 4 | Give clear prices | Platform | — | |
| 5 | Provide a training environment | Platform | — | |
| 6 | Manage documents and their versions | Fits | component.planstore, control.approved | |
| 7 | Bring over parcel tags | Platform | — | |
| 8 | Connect a parcel to the one it came from | Fits | Site | |
| 9 | Use an outside payment processor | Fits | component.processor | |
| 10 | Add spreadsheets to a request for information | Platform | — | |
| 11 | Show parcel data, zoning and overlays with the permit | Fits | component.land | |
| 12 | Connect to the service that publishes the county’s code | Awkward | req.review | A comment names its rule, but nothing leads to the rule’s text. |
| 13 | Connect to other jurisdictions, districts and state departments | Fits | component.outsideoffices | |
| 14 | Connect to the county’s maps | Fits | component.landrecords | |
| 15 | Connect to state or federal systems | Fits | component.outsideoffices, component.licensecheck | |
| 16 | Check and route a permit by its location | Awkward | req.route | Routing goes by the kind of permit and the project’s answers. |
| 17 | Know each inspector’s capacity from the personnel system | Nowhere | — | |
| 18 | Schedule repeat inspections automatically | Nowhere | — | Routine inspections are a separate domain. See What we left out. |
| 19 | Name several main contacts | Awkward | Application party | One person is the main contact. |
| 20 | Stop an inspection from being booked before the one it depends on | Fits | req.book, Inspection type | |
| 21 | Leave notes for a later inspection | Nowhere | — | |
| 22 | Track several kinds of due date | Fits | req.clock, req.task, req.confirm | |
| 23 | Cover all permitting in one service | Platform | — | |
| 24 | Match each department’s process | Fits | req.typerules | |
| 25 | Let staff edit letter templates | Awkward | req.correspond | There are templates, but nobody is named to change them. |
| 26 | End each round’s comments with the round, and don’t carry them over | Awkward | req.signoff | The model does the opposite. See What we left out. |
| 27 | Use questions and the map to build a complete application | Fits | req.needs, req.apply | |
| 28 | Mark a permit expired after its end date | Fits | life.permit | |
| 29 | Manage work by project | Fits | req.project | |
| 30 | Manage things that aren’t permits but end in a decision | Awkward | Permit type | Every application leads to a permit. |
| 31 | Give the public a portal to apply, follow and communicate | Fits | component.portal | |
| 32 | Fill in repeated facts in staff reports | Fits | req.correspond | |
| 33 | Support a permit from application to closing | Fits | The whole model | |
| 34 | Support “Risk Check needs” | Awkward | req.typerules | The document doesn’t say what this is. We read it as steps that differ by kind of permit. |
| 35 | Fill templates with a permit’s details | Fits | req.correspond | |
| 36 | Show who pays the card processor’s fee | Awkward | req.fee | It would look like any other charge. |
| 37 | Take part payments, credits and overpayments | Fits | req.fee, Payment received | |
| 38 | Limit who can do what with money | Awkward | control.separate | That control is about people’s own projects. |
| 39 | Keep a lasting trail of refunds, adjustments and write-offs | Fits | req.fee, Balance entry | |
| 40 | Never change a money record | Fits | Balance entry | |
| 41 | Work out flat, tiered, value-based and other fees | Fits | req.fee, Fee schedule item | |
| 42 | Link each fee to an account, department and fund | Nowhere | — | |
| 43 | Report revenue by department, fund and kind of permit | Awkward | component.figures | The kind of permit is there. The fund isn’t. |
| 44 | Limit or log payments entered with an earlier date | Awkward | control.history | It logs changes, but doesn’t pick this out. |
| 45 | Let staff build their own reports | Platform | — | |
| 46 | Balance the cash drawer and close out each day | Nowhere | — | |
| 47 | Share a project’s revenue between departments | Nowhere | — | |
| 48 | Use fee schedules by date, and keep old ones | Fits | Fee schedule item | |
| 49 | Export financial reports | Platform | — | |
| 50 | Adjust a fee after the permit is issued, and keep the first one | Fits | req.fee, Balance entry | |
| 51 | Put off a fee until later | Awkward | req.fee | Part can wait until the permit is issued, and no longer. |
| 52 | Refund, reverse or write off, tied to the first entry | Fits | Balance entry | |
| 53 | Charge one department for another’s work | Nowhere | — | |
| 54 | Split one payment between funds | Nowhere | — | |
| 55 | Balance several counters on their own | Nowhere | — | |
| 56 | Take cards, bank payments, checks and cash | Fits | Payment received | |
| 57 | Keep setting fees, taking money and refunding in different hands | Nowhere | — | |
| 58 | Split one payment across permits | Fits | req.fee | |
| 59 | Track what is owed by permit, project and customer | Fits | req.fee | |
| 60 | End an application when nobody answers | Fits | req.pause, life.application | |
| 61 | Import and export reports | Platform | — | |
| 62 | Check more before a final inspection passes | Fits | req.final | |
| 63 | Show unpaid fees by age | Awkward | req.fee | Unpaid fees are listed, without their age. |
| 64 | Give reports that suit outside auditors | Platform | — | |
| 65 | Match each day’s payments with the finance system, the bank and the processor | Nowhere | — | Totals go to finance, and nobody compares them. |
| 66 | List what doesn’t match | Nowhere | — | |
| 67 | Show money owed, cash flow and trends | Awkward | req.fee | |
| 68 | Match refunds with the finance system and the processor | Nowhere | — | |
| 69 | Send reminders and late notices | Awkward | req.task | Tasks have reminders. Fees don’t. |
| 70 | Work out whether a refund is due when an application is withdrawn, refused or expires | Awkward | life.application | Withdrawing mentions a refund “under the fee rules”, and there is no such rule. |
| 71 | Exchange data with the finance system | Fits | component.finance | |
| 72 | Route refunds for approval by amount | Awkward | req.refund | Only a refund for a late decision is described. |
| 73 | Handle a refund from start to finish | Awkward | req.refund | As 72. |
| 74 | Add fees at set steps, inspections or conditions | Awkward | req.fee | |
| 75 | Keep each version of a fee | Fits | Fee schedule item | |
| 76 | Hold permits, inspections and final approval when a fee is overdue | Awkward | req.issue, req.final | Both check the fees. An inspection doesn’t. |
| 77 | Record who lifts a hold | Fits | Hold, control.holds | |
| 78 | Post to the ledger at once or in batches | Platform | — | |
| 79 | Refund to the card or by check | Awkward | req.refund | |
| 80 | Forecast revenue | Nowhere | — | See What we left out. |
| 81 | Use a customer’s credit on another permit | Fits | Payment received | |
| 82 | Give inspectors an efficient route | Fits | req.book | |
| 83 | Show closed roads and escape routes in an emergency | Nowhere | — | See What we left out. |
| 84 | Give each inspection a risk score that changes | Nowhere | — | See What we left out. |
| 85 | Show when inspectors arrive and leave, and how long inspections take | Awkward | Inspection | Start and finish times are there. Nothing uses them to plan. |
| 86 | Move inspections to someone else during the day | Nowhere | — | |
| 87 | Send several inspectors to one inspection | Nowhere | — | |
| 88 | Close a permit only after the ones it depends on | Awkward | req.final, Permit | A permit knows its parent, but the rule isn’t there. |
| 89 | Work fully from the first day | Platform | — | |
| 90 | Provide support | Platform | — | |
| 91 | Provide setup and a timeline | Platform | — | |
| 92 | Provide training materials | Platform | — | |
| 93 | Set permissions for one user | Platform | — | |
| 94 | Meet the county’s technology rules | Platform | — | |
| 95 | Limit access by role, and log what people do | Fits | control.access, control.history | |
| 96 | Offer an open interface to other systems | Platform | — | |
| 97 | Use machine learning to help with work and answer basic questions | Fits | component.guide, component.intakeagent | |
| 98 | Copy and paste conditions and inspections | Platform | — | |
| 99 | Send email and texts about changes, approvals and inspections | Fits | req.correspond | |
| 100 | Remind people about unpaid fees | Awkward | req.task | As 69. |
| 101 | Tell interested people about a permit’s status and its comment period | Fits | req.lookup, req.comment | |
| 102 | Offer dashboards that staff can change | Platform | — | |
| 103 | Filter lists | Platform | — | |
| 104 | Inspect from a phone or tablet with no signal | Fits | req.inspect | This line also asks for a modern interface. |
| 105 | Choose what the public sees | Fits | control.public | |
| 106 | Filter permits by department early | Platform | — | |
| 107 | List a parcel’s earlier and open permits for the public, with letters and hearings | Fits | req.lookup | |
| 108 | Send texts | Fits | Message | |
| 109 | Drag conditions and inspections into order | Platform | — | |
| 110 | Note how time was spent on a step | Nowhere | — | |
| 111 | Open pages in new tabs | Platform | — | |
| 112 | Let applicants see the inspector’s notes | Fits | req.inspect | |
| 113 | Book many inspections at once, such as for a building with many units | Nowhere | — | |
| 114 | Assign inspections automatically by who is available | Nowhere | — | |
| 115 | Tell the applicant when they are next | Awkward | req.book | An arrival window comes the evening before. |
| 116 | Tag many parcels at once | Platform | — | |
| 117 | Assign many steps at once | Platform | — | |
| 118 | Show what matters most on each permit | Platform | — | |
| 119 | Take a request for more time on a permit | Nowhere | — | |
| 120 | Show the public where they are in the day’s order | Awkward | req.book | As 115. |
| 121 | Let customers filter their permits | Platform | — | |
| 122 | Keep staff messages on a permit | Nowhere | — | |
| 123 | Tell the applicant about each result | Fits | req.correspond, req.inspect | |
| 124 | Measure turnaround and volume | Fits | req.times, req.caseload | |
| 125 | Give each role its own view | Fits | req.task, req.caseload | |
| 126 | Send texts as well as email | Fits | Message | As 108. |
| 127 | Work on several devices | Platform | — | |
| 128 | Dictate notes during an inspection | Platform | — | |
| 129 | Lead applicants to the right permit | Fits | req.needs | |
| 130 | Show customers where their project stands | Fits | req.project | |
| 131 | Show customers which changes are still needed | Fits | req.return, req.revise | |
| 132 | Tell customers when the status changes | Fits | req.correspond | |
| 133 | Work on a phone | Platform | — | |
| 134 | Show estimated review times as they change | Awkward | req.needs | The guide shows a usual time before someone applies, and nothing after. |
| 135 | Let customers correct their own information at set times | Awkward | req.missing | Only while something is missing. |
| 136 | Accept only certain file types | Platform | — | |
| 137 | Let customers look at an application without starting one | Fits | req.needs | |
| 138 | Let customers withdraw a permit themselves | Awkward | life.application | An application can be withdrawn. There is no form for it, and a permit can’t be. |
| 139 | Let customers ask for a refund | Nowhere | — | |
| 140 | Let customers ask for more time or bring back a permit | Nowhere | — | |

## City of Malibu, California, land management system

The city issued this request for proposals on September 23, 2022. Attachment 2 is a long list for several departments, and we scored its Planning section. The numbers are ours, in the order of the list.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 1 | Take a pre-application with a number of its own | Fits | req.meeting, Permit project | |
| 2 | Give applicants a checklist by kind of application | Fits | req.needs, req.complete | |
| 3 | Let people book an appointment online | Awkward | req.meeting | They can ask for a meeting, but not pick a time. |
| 4 | Take an application with its plans online | Fits | req.apply | |
| 5 | Cover several parcels or addresses | Fits | Application site | |
| 6 | Ask how the applicant wants to be reached | Nowhere | — | |
| 7 | Mark an application complete and ready for review | Fits | req.complete | |
| 8 | Record the day and time it arrived | Fits | Permit application | |
| 9 | Estimate fees, and keep the ones in force on the day of filing | Fits | req.needs, req.fee | |
| 10 | Check that the address is inside the city, and tell the applicant if it isn’t | Nowhere | — | |
| 11 | Check and correct an address against the map | Fits | component.land | |
| 12 | Guide people by their answers | Fits | req.needs | |
| 13 | Tell the applicant when the checklist is met | Fits | req.complete, req.correspond | |
| 14 | Link applications for the same place while the first is pending | Fits | Permit project | |
| 15 | Open a deposit account for a project, with a receipt | Nowhere | — | |
| 16 | Charge staff time, postage and notices to the project | Nowhere | — | Reviews keep their hours, but nothing charges them. |
| 17 | Track the balance, and warn the planner and the applicant when it runs low | Nowhere | — | |
| 18 | Refund what is left when the project ends | Nowhere | — | |
| 19 | Keep a project’s letters, reports, photos, comments and conditions together | Fits | component.permitfile | |
| 20 | Remind staff of due dates | Fits | req.task | |
| 21 | Link projects under a main one | Fits | Permit project | |
| 22 | Allow several levels of parent and child | Fits | Permit project | |
| 23 | Add interested parties to a project | Fits | Application party, req.lookup | |
| 24 | Set milestones from the kind of application | Fits | req.clock, req.task | |
| 25 | Track notice dates for each kind of hearing | Fits | req.notice, req.hearing | |
| 26 | Link applications to the council’s meetings, and list them by date | Awkward | Hearing | A hearing has a date and a body. A meeting with many items doesn’t exist. |
| 27 | Update documents already on a council agenda | Nowhere | — | See What we left out. |
| 28 | Record what the council decided | Fits | req.hearing, req.decide | |
| 29 | Track paper plans with a code that can be scanned | Nowhere | — | See What we left out. |
| 30 | Assign and reassign reviews, inside the city or outside | Fits | req.route, req.outside | |
| 31 | Track consultants’ contracts, budgets and invoices | Nowhere | — | See What we left out. |
| 32 | Tell reviewers when they are assigned | Fits | req.route, req.task | |
| 33 | Track each reviewer’s status and dates | Fits | Plan review | |
| 34 | Keep each round’s comments apart | Fits | Plan round, Plan comment | |
| 35 | Mark conditions as met | Fits | req.confirm | |
| 36 | Track the environmental review, with its level, dates and studies | Nowhere | — | A pause can name the study as its reason. Nothing tracks the review itself. |
| 37 | Tell reviewers about assignments and deadlines | Fits | req.task | |
| 38 | Let several reviewers comment at once | Fits | req.route, req.review | |
| 39 | Show review status on the project | Fits | req.project | |
| 40 | Warn of reviews that are nearly due or late | Fits | req.task, req.route | |
| 41 | Record who commented and when | Fits | Plan comment | |
| 42 | Start from standard comments and conditions | Fits | req.review, req.conditions | |
| 43 | Keep staff discussions with the project | Nowhere | — | |
| 44 | End an application after a long silence, and tell people | Fits | req.pause, life.application | |
| 45 | Keep standard comments that planners can edit | Fits | req.review | |
| 46 | Track corrections, and send them on to the right office | Fits | req.revise, req.signoff | |
| 47 | Track who picked up paper plans | Nowhere | — | As 29. |
| 48 | Reroute when the applicant changes something | Fits | req.route, req.changeplans | |
| 49 | Set when a project’s documents can go | Fits | req.retain | |
| 50 | List approvals with no building permit yet | Awkward | req.quiet | It lists permits, and not an approval that nobody followed up. |
| 51 | Warn 90, 60 and 30 days before a permit runs out | Fits | req.quiet | |
| 52 | Set reminders years ahead for a use permit | Fits | req.confirm | |
| 53 | Work out the inspections and fees a project needs | Fits | req.typerules, req.fee | |
| 54 | Track inspections by project, kind, inspector and date | Fits | Inspection | |
| 55 | Say which inspection is the last | Fits | req.final, Inspection type | |
| 56 | Send a bill or statement for one permit or several, with staff hours | Awkward | req.fee | The fees are there, without hours or a statement. |
| 57 | Bring all comments into one report by reviewer | Fits | req.return | |
| 58 | Report on status, silent applicants and items by council date | Fits | req.caseload | All but the council dates. |
| 59 | Keep letters, reports and history in order | Fits | component.permitfile | As 19. |
| 60 | Send letters that say what was decided | Fits | req.correspond | |
| 61 | List applicants who haven’t answered a correction notice | Fits | req.caseload | |
| 62 | Warn that an application is about to expire, and keep the date | Fits | req.pause, req.correspond | |
| 63 | Warn at 150 and 180 days after the last inspection | Fits | req.quiet | |
| 64 | Tell the applicant that a permit has expired | Fits | req.correspond | |
| 65 | Draft hearing notices from templates | Fits | req.notice | |
| 66 | Work out the average days for each kind of permit | Fits | req.times | |
| 67 | Send notices of final action | Fits | req.correspond | |
| 68 | Let the public follow an application by address or map | Fits | req.lookup | |
| 69 | Find past records easily | Fits | req.lookup, req.recordsearch | |
| 70 | Keep old parcel numbers and addresses when the map changes | Fits | Site | |

## Louisiana Department of Environmental Quality, permit processing support, RFQ 3000026542

The state issued this request for qualifications on July 30, 2026, for firms that help its staff review air, water and waste permits. The numbers are the statement of work’s sections, and the letters are ours. Section 5.5 lists the same tasks again as deliverables, so we didn’t score it twice.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 1.0 | Run a program where applicants ask and pay for faster review | Nowhere | — | |
| 2.0a | Have a licensed engineer or geologist certify work that needs it | Awkward | req.outside | A private provider signs a statement. The seal and license of the person aren’t kept. |
| 2.0b | Start work only from an approved work order | Platform | — | |
| 2.0c | Review applications for technical completeness | Fits | req.complete, req.review | The model keeps “is it all there” apart from “is it good enough”. |
| 2.0d | Identify what is wrong with an application | Fits | req.review | |
| 2.0e | Give evaluations that stand up | Fits | req.review | Each comment that must be fixed names a rule. |
| 2.0f | Send files for the state’s document and permit systems | Platform | — | |
| 2.0g | Join project meetings and present to staff | Platform | — | |
| 2.0h | Do other tasks as directed | Platform | — | |
| 2.1a | Decide which air rules apply to a plant | Nowhere | — | |
| 2.1b | Draft federal operating permits, with a statement of basis | Nowhere | — | The model drafts a decision and conditions. It has no draft permit with limits, and nothing that explains them. |
| 2.1c | Draft state air permits, with supporting documents | Nowhere | — | As 2.1b. |
| 2.1d | Evaluate toxic air pollutants | Fits | req.review | One kind of review. |
| 2.1e | Check models of how pollution spreads | Fits | req.review | |
| 2.1f | Check the choice of pollution controls | Fits | req.review | |
| 2.1g | Draft the public notice, the basis for the decision and the answers to comments | Awkward | req.notice, req.topics | The notice and answers fit. The basis doesn’t. |
| 2.2a | Describe the stream that would receive a discharge | Fits | req.review | |
| 2.2b | Draft water permits, with fact sheets | Nowhere | — | As 2.1b. |
| 2.2c | Work out which limits a discharge needs | Nowhere | — | A limit is only words in a condition. |
| 2.2d | Check that clean water stays clean | Fits | req.review | |
| 2.2e | Draft notices, fact sheets and answers to comments | Awkward | req.notice, req.topics | As 2.1g. |
| 2.2f | Review requests to certify another agency’s permit | Awkward | Permit type | The answer is a certification, and not a permit. |
| 2.3a | Draft deficiency letters, solid waste permits and fact sheets | Awkward | req.return, req.conditions | The letter fits. As 2.1b for the rest. |
| 2.3b | Review the design of a landfill | Fits | req.review | |
| 2.3c | Check closure plans and the money set aside for them | Awkward | Bond or insurance | The bond is there. The plan and its cost aren’t. |
| 2.4a | Draft deficiency letters, hazardous waste permits and fact sheets | Awkward | req.return, req.conditions | As 2.3a. |
| 2.4b | Check the money set aside for closing and cleanup | Awkward | Bond or insurance | As 2.3c. |
| 2.4c | Handle Class 3 changes to a permit | Nowhere | — | Changes have no classes. |
| 2.5 | Follow the state’s procedures | Platform | — | |
| 5.2a | Have the reviewer and the applicant each say how they are connected | Nowhere | — | |
| 5.2b | Tell the applicant the estimated cost, and start once they accept | Nowhere | — | |
| 5.2c | Check a reviewer’s work, and ask for changes before accepting it | Fits | req.outside, req.sample | |
| 5.3 | Report hours by task and person | Awkward | Plan review | A review has one number for hours. |
| 5.4 | Have the reviewer list its other clients every quarter | Nowhere | — | |

## Department of the Interior, DOI Permit Solution, 140D0425R0114

The department posted this request for information on July 22, 2025. The numbers are the document’s.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 1 | Run reviews in order and at the same time | Fits | req.route | |
| 2 | Follow a permit after it is issued: reports, renewal, taking it away | Fits | req.report, req.renew, req.enforce | |
| 3 | Give applicants AI feedback before they send, and give staff summaries | Awkward | component.intakeagent | It works after the application arrives, and only for staff. |
| 4 | Find the other permits a project needs, and ask for each fact once | Fits | req.needs, req.apply, req.project | |
| 5 | Work with other systems for sign-in, payment and data | Platform | — | |
| 6 | Provide security documents | Platform | — | |
| 7 | Keep people, organizations, places, activities, files, laws, violations and payments | Fits | The records | |
| 8 | Match the department’s website | Platform | — | |
| 9 | Report on status, time and what is slow | Fits | req.caseload, req.times | |
| 10 | Use technology that will last 12 years | Platform | — | |
| 11 | Connect to the Federal Register | Awkward | req.notice | A notice can be delivered there, but the model names only newspapers, letters and signs. |
| 12 | Take and study public comments | Fits | req.comment, req.topics | |

## U.S. Army Corps of Engineers, W9127823L0022

The Corps posted this notice on June 26, 2023, for help with permits for work in waters and wetlands. The numbers are ours.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 1 | Check whether an application is complete | Fits | req.complete | |
| 2 | Decide how far the agency’s authority reaches at the site | Nowhere | — | |
| 3 | Review effects on navigation and on the agency’s own projects | Fits | req.route, req.review | |
| 4 | Review effects on endangered species and habitat | Awkward | req.review | It is a review, but another agency has a say in it. |
| 5 | Review effects on cultural and historic resources | Awkward | req.review | As 4. |
| 6 | Draft a notice, and send it to the agencies for that place | Awkward | req.notice, req.route | One goes to the public and the other sends plans. Neither asks agencies for their view. |
| 7 | Weigh the comments and finish the letters | Fits | req.topics, req.correspond | |
| 8 | Draft and finish consultations with other agencies | Nowhere | — | |
| 9 | Draft the decision letter package | Fits | req.decide, req.correspond | |
| 10 | Draft the findings and the environmental assessment | Nowhere | — | |
| 11 | Provide people from the listed professions | Platform | — | |

## City of Sherwood, Oregon, on-call building plan review and inspection

The city issued this request on April 13, 2026, for firms that review plans and inspect when its own staff can’t. The letters are the document’s, from section 4, and the numbers are ours.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 4a | Provide expert advice | Platform | — | |
| A1 | Review plans on call, in the city’s own system | Fits | req.outside | |
| A2 | Write correction notices that name the code | Fits | req.review | |
| A3 | Meet applicants about the comments | Fits | req.return | |
| A4 | Work with staff on hard questions | Fits | screen.review | |
| A5 | Keep records that meet the public records law | Fits | req.retain | |
| B1 | Inspect when the building official asks | Awkward | Inspection | An outside inspector can be named, but the rules cover only plan reviewers. |
| B2 | Take on extra work so inspections stay on time | Fits | req.caseload | |
| B3 | Agree on each day’s assignments with staff | Nowhere | — | Nobody assigns visits. |
| B4 | Give the results to the applicant and the city | Fits | req.inspect | |
| C1 | Act as part of the building department | Platform | — | |
| C2 | Serve customers well | Platform | — | |
| C3 | Work well with applicants and staff | Platform | — | |
| 5 | Be paid by the hour, or by a share of the review fee | Awkward | Plan review | The hours are there. The payment isn’t. |

## Sources

- [RFI, Modular Digital Permitting Platform](https://nj.gov/dca/news/pdf/2026-06-15_DCA-Permitting-Portal_RFI_Release_Version.pdf): New Jersey Department of Community Affairs, July 14, 2026.
- [RFP 2025-005, Community Development Permitting Software](https://www.kitsap.gov/das/Documents/2025-005%20RFP%20Kitsap%20County%20Community%20Develpment%20Permitting%20Software.pdf): Kitsap County, Washington, January 28, 2026.
- [Land Management System RFP, Attachment 2](https://www.malibucity.org/DocumentCenter/View/30673): City of Malibu, California. The date is from the city’s [bid page](https://www.malibucity.org/bids.aspx?bidID=197).
- [RFQ 3000026542, Permit Processing Support](https://wwwcfprd.doa.louisiana.gov/osp/lapac/agency/pdf/9041300-03.pdf): Louisiana Department of Environmental Quality, July 30, 2026.
- [DOI Permit Solution, 140D0425R0114](https://sam.gov/opp/9b4d64e0809443df82424b563666e155/view): Department of the Interior, July 22, 2025.
- [W9127823L0022](https://sam.gov/opp/04a9e16d9ac54610b2147d070ee0b520/view): U.S. Army Corps of Engineers, June 26, 2023.
- [On-Call Building Plan Review and Inspection Services](https://www.sherwoodoregon.gov/wp-content/uploads/2026/04/Sherwood-Building-RFP-Final-4-13-26.pdf): City of Sherwood, Oregon, April 13, 2026.
- [P.L. 2025, c. 174](https://pub.njleg.state.nj.us/Bills/2024/PL25/174_.PDF): New Jersey’s law on permits at once for home solar systems, read December 30, 2026.
- [Louisiana Administrative Code 33:I, Chapter 18](https://deq.louisiana.gov/assets/docs/General/LAC33Chapter18.pdf): the state’s rule on faster permits, read December 30, 2026.
- [40 CFR 124.6](https://www.govinfo.gov/content/pkg/CFR-2025-title40-vol24/xml/CFR-2025-title40-vol24-sec124-6.xml): draft permits, read December 30, 2026.
- [40 CFR 124.8](https://www.govinfo.gov/content/pkg/CFR-2025-title40-vol24/xml/CFR-2025-title40-vol24-sec124-8.xml): fact sheets, read December 30, 2026.
- [40 CFR 270.42](https://www.govinfo.gov/content/pkg/CFR-2025-title40-vol29/xml/CFR-2025-title40-vol29-sec270-42.xml): classes of change to a hazardous waste permit, read December 30, 2026.
- [50 CFR 402.14](https://www.govinfo.gov/content/pkg/CFR-2025-title50-vol11/xml/CFR-2025-title50-vol11-sec402-14.xml): consulting about endangered species, read December 30, 2026.
- [36 CFR 800.3](https://www.govinfo.gov/content/pkg/CFR-2025-title36-vol3/xml/CFR-2025-title36-vol3-sec800-3.xml): starting a review of historic places, read December 30, 2026.
- [42 U.S.C. 4336a](https://www.govinfo.gov/content/pkg/USCODE-2023-title42/html/USCODE-2023-title42-chap55-subchapI-sec4336a.htm): time limits for environmental reviews, read December 30, 2026.
- [28 CFR 42.405](https://www.govinfo.gov/content/pkg/CFR-2025-title28-vol1/xml/CFR-2025-title28-vol1-sec42-405.xml): information in other languages, read December 30, 2026.
