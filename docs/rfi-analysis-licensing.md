# Testing the Licensing model against real procurements

Professional and business licensing became a core domain in December 2026. It covers what a license takes, applications, licenses from other states, renewals, complaints, discipline and the public lookup. We wrote it from Washington’s and Arizona’s laws, federal rules, audits of four states’ offices and one Texas agency’s request. Then we mapped four other procurements onto it, item by item, using the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product or the contract, not the work. No domain model should hold these.

The verdicts describe the model as it stood before the test, at commit 7d0b8ec. We found all four documents after writing the model, and didn’t use them for it.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| Nebraska Department of Health and Human Services, licensing system, RFP 6249 Z1 (2020), Attachment 2 | 135 | 56 | 24 | 13 | 42 |
| Delaware Division of Professional Regulation, licensing system, contract 1503864 (January 2016), detailed requirements | 248 | 117 | 36 | 23 | 72 |
| Texas Judicial Branch Certification Commission, licensing and compliance system, RFP 212-6-0611 (April 2016), sections 1.5 and 2.2 | 177 | 87 | 11 | 7 | 72 |
| Vermont Office of Professional Regulation, licensing system, request for information (December 2025), sections 2 to 4 | 25 | 18 | 1 | 1 | 5 |
| **Total** | **585** | **278** | **72** | **44** | **191** |

The core of the model held up. Applications, checklists, time limits, supervisors, renewals, hearings and probation nearly all fit. Delaware’s list is the longest, and 117 of its 248 items fit.

The model treated a license as something that only its holder and the office care about. These offices spend much of their day on everyone else. Other states want proof, hospitals want lists and employers want to pay for their staff.

It also saw each license alone. A nurse can hold two that end on the same day, and a pharmacy’s license belongs to a place and its owners. And a complaint had room for only one license holder.

Money was simpler in the model than in life. Checks bounce, refunds come back in the mail, and some licenses never end but still cost something each year.

A third of the items describe the product. Many of those are reports, searches and rules for passwords.


## What we changed in the Licensing model

- **Proof of a license.** A new step and requirement, req.proof, and a new Proof of a license record let a holder pay to have proof sent to another state or an employer, and see that it arrived. The letter shows all public discipline. A holder can print their license or order another card (Nebraska LCV-1, LCV-2, LCV-3, LCV-5; Delaware 14, 15, 20, 202, 203, 204).
- **Lists of license holders.** A new step and requirement, req.lists, and a new License list record let anyone build a list from the public facts. A hospital can follow its own staff and hear the same day when a license changes. National systems and other agencies get the licenses agreed with them (Nebraska ONL-8, ONL-19; Delaware 205, 210, 213).
- **Courses that count.** A new step and requirement, req.approvecourse, keep a list of approved courses and accepted providers, each in a record of its own. In req.courses, the number of an approved course fills in the rest, and a short first term can ask for fewer hours. Req.coursecheck now adds people who renewed late, whose hours fall short or whom an order names (Nebraska RLA-8; Delaware 73, 123, 152, 153, 154, 155, 156, 157, 158, 209; Texas A-17, ACE-2, ACE-3).
- **Licenses that rest on each other.** A new requirement, req.reston, covers two licenses that one person holds: an advanced license that needs the main one, and a new license that ends an earlier one. When both are due, the main one goes first (Nebraska GEN-19, ILA-11, RLA-6, RLA-9; Delaware 74, 75, 82, 143, 146).
- **Employers that renew and pay.** A new requirement, req.helper, and a new Permission to renew record let a holder choose an employer that may renew, pay or both. The employer sends its staff list and pays for many people at once. It never sees the answers about conduct or health (Nebraska GEN-9, ILA-17, RLA-7; Delaware 48, 147).
- **Payments that fail or come back.** A new requirement, req.returned, covers bounced checks, disputed card payments, refund checks that come back and overpayments. A license never stops over one without notice and time to pay. In req.fee, a fee can cover part of a term or come due each year, and someone with no license can be charged (Nebraska ILA-3, RLA-1, ACT-6, ACT-7; Delaware 45, 49, 86, 90; Texas CSH-13).
- **Applications nobody finishes.** A new requirement, req.close, warns the person and then closes the application, with a reason that isn’t a refusal. In req.complete, staff can add or waive one item with a reason, or change a wrong path (Nebraska ILA-7; Delaware 113, 116, 119, 120, 142, 232; Texas A-6, A-8, RT-2).
- **The office’s own exams.** A new step and requirement, req.officeexam, and two new records cover the day, the seats and who came. In req.exam, an exam can have parts, each with its own form, score and passing score (Nebraska ILA-9, ILA-19; Texas AEX-3, AEX-4, AEX-5, AEX-6, AEX-7, AEX-10, AEX-11).
- **Everyone in a case.** A new requirement, req.people, uses the Person in a case record from Inspections. A complaint can be about several people or several licenses, and names the witnesses and lawyers. One order can cover several people, with findings for each (Nebraska COM-4, DIS-3; Delaware 29, 172, 173, 188; Texas AC-2).
- **Businesses that move or are sold.** A new requirement, req.place, uses the shared Site record and a new Business owner record. The rule says whether the license moves with the change or the business applies again (Nebraska GEN-22, ILA-2; Delaware 99).
- **Writing to a whole profession.** A new requirement, req.tellall, and a new Group message record cover a message to everyone with a kind of license, after someone else approves it (Vermont 2.2b; Delaware 248).
- **What the public sees.** In req.lookup, staff choose other papers that the public can open, and a new Public paper record keeps each one. People can search near an address, read the page in the languages the office offers and print it with the date (Nebraska GEN-8, ONL-2, ONL-4, ONL-5, ONL-6; Delaware 36).
- **Applying.** A person can ask for a later start date. The system looks for an earlier license, and for orders from before the person had one. An exam company can send the application and the fee together (Nebraska ILA-4, ONL-12; Delaware 30, 98, 110, 191).
- **Past offenses.** Each offense a person tells the office about gets a record, kept with the private numbers. What a background check finds still stays apart (Texas AL-9).
- **More time.** A board can give one person more time to renew, and their next term still ends when it would have (Delaware 151).
- **Smaller fixes to complaints and cases.** The complaint page says which other office can help (Delaware 164). The license holder’s copy has the other person’s details covered (Delaware 166). A second person agrees before staff close a complaint (Delaware 175). An interview can be written up on the spot (Delaware 179). The panel sees earlier private advice (Delaware 190). The system warns when an order and a license disagree (Delaware 189). Charges cite a rule from a list (Delaware 193). Giving up a license to end a case counts as discipline (Texas C9).
- **Holds.** Staff can place a hold of their own, for a reason in the rule, or a note that only warns (Delaware 51).

## What we left out

- **Student loans.** Nebraska’s licensing staff also run loans for nurses and teachers. That is a benefit program with rules of its own (Nebraska ILA-18).
- **Board rosters and meetings.** Terms, agendas and minutes belong to the plan for boards and commissions (Nebraska ONL-16, ONL-17).
- **Plans to fix a problem.** After a visit to a place, these belong to Inspections and enforcement. Req.terms covers the ones in an order (Nebraska ONL-15).
- **Holding back a visit report.** Nebraska wants staff to choose the date when the public can see one. Inspections shows a report once it’s finished, and we’d want a second buyer before changing that (Nebraska MOB-9).
- **Events.** A permit for a raffle or a boxing match is for one place and day, so it belongs to Permits and plan review (Delaware 71). Classes that the office gives, with who came, can wait until another office asks (Delaware 56).
- **Surveys.** Any form tool can add one, and it changes nothing about a license (Delaware 195).
- **Working out the size of a bond.** The rule for each license can state the amount. Texas doesn’t say how it would be worked out (Texas ACT-12).
- **Studies of new licenses.** Vermont’s office advises lawmakers on whether a line of work needs a license. That is policy work, not licensing (Vermont 2.4).

## Nebraska, item by item

The numbers are Nebraska’s own. We left out its 12 “BID” items, which tell a vendor what to put in an offer.

| Item | What it asks for | Verdict | Where it lands, or what is missing |
| --- | --- | --- | --- |
| GEN-1 | Work queues and alerts for each person | Fits | req.task |
| GEN-2 | Two people in one record at once | Platform |  |
| GEN-3 | A history of every change | Platform |  |
| GEN-4 | Show each role only what it needs | Fits | control.private and control.separate |
| GEN-5 | Mark each field public or restricted | Platform |  |
| GEN-6 | Administrator rights | Platform |  |
| GEN-7 | Papers, photos and video on the license file | Fits | req.retain and the License file |
| GEN-8 | Staff choose which papers the public can open | Awkward | req.lookup shows final orders, and no other paper |
| GEN-9 | Schools and employers update records themselves | Awkward | req.training covers schools. An employer can’t send its list of staff |
| GEN-10 | Letters from templates, and a log of every contact | Fits | req.correspond, req.contact |
| GEN-11 | Checks on what people type | Platform |  |
| GEN-12 | A records schedule for each paper, with approval to destroy | Fits | req.retain |
| GEN-13 | Print an envelope | Platform |  |
| GEN-14 | One store for letterhead and signatures | Platform |  |
| GEN-15 | Check postal addresses | Platform |  |
| GEN-16 | Search on any field | Platform |  |
| GEN-17 | All of a person’s licenses and discipline together | Fits | req.joined, License holder |
| GEN-18 | Two applications’ lists side by side | Fits | req.complete |
| GEN-19 | A new license ends an earlier one, such as an aide’s when they become a nurse | Nowhere |  |
| GEN-20 | Set up each license type’s own rules | Fits | req.rules |
| GEN-21 | Averages and days between dates | Platform |  |
| GEN-22 | Other names, and the history of an address through each owner | Awkward | License holder keeps names. No record of the place |
| GEN-23 | Fill in what the office already has, and keep the old value | Fits | req.apply, req.change |
| GEN-24 | A new address reaches every license | Fits | req.change |
| GEN-25 | Change the questions on a form | Fits | req.rules |
| GEN-26 | Bring in old records | Platform |  |
| GEN-27 | People, businesses and kinds of address | Fits | License holder |
| ILA-1 | Who a person is, their schooling, exams and compact state | Fits | License holder, Private numbers, Qualification |
| ILA-2 | Where a business is, its owners, managers, services and size, with dates | Awkward | License tie holds a person in charge. Place, owners, services and size have no home |
| ILA-3 | Charge for part of a term, and refund the rest | Awkward | req.fee works from a date, and has no part-year refund |
| ILA-4 | Let the person pick a later start date | Nowhere |  |
| ILA-5 | A license with no end date | Fits | Permit or license type |
| ILA-6 | Home state and compact status | Fits | req.compact |
| ILA-7 | Track what’s missing, and close an application nobody finishes | Awkward | req.complete covers what’s missing. The state exists, with no rule for closing |
| ILA-8 | License by exam, from another state, or by application | Fits | req.elsewhere, req.compact |
| ILA-9 | Run the office’s own exams: sign-in sheets, proctors, scores and limits on tries | Awkward | req.exam expects an exam company |
| ILA-10 | Apply, pay and follow an application online | Fits | req.apply, req.fee |
| ILA-11 | A second credential that can’t come before the main license | Awkward | License tie joins two people, not two licenses of one person |
| ILA-12 | One number for each person across licenses | Fits | License holder |
| ILA-13 | Supervisors, with a limit on how many they take | Fits | req.hours, req.ties |
| ILA-14 | Start and end supervision online, agreed by both sides | Fits | req.ties |
| ILA-15 | Tell everyone when a supervisor loses a license | Fits | req.ties |
| ILA-16 | A temporary license while the full one is decided | Fits | req.temporary |
| ILA-17 | Employers send their list of staff, with dates | Awkward | req.ties records who works where. An employer can’t send a list |
| ILA-18 | Student loans for nurses and teachers | Nowhere |  |
| ILA-19 | Online, in-person and outside exams | Awkward | req.exam covers only the last kind |
| RLA-1 | A yearly fee on a license with no end date | Nowhere |  |
| RLA-2 | Open and close each renewal period | Fits | req.renew |
| RLA-3 | Renewal notices for each license type | Fits | req.renew |
| RLA-4 | A notice for someone licensed after the notices went out | Fits | req.renew |
| RLA-5 | Renew online | Fits | req.renew |
| RLA-6 | Renew several at once, the main license first, with military waivers | Awkward | req.renew and req.fee. Nothing puts one license before another |
| RLA-7 | A holder lets an employer renew for them | Nowhere |  |
| RLA-8 | Course hours, a random check, and lists of approved schools and courses | Awkward | req.courses and req.coursecheck. No list of approved courses |
| RLA-9 | Print a new card at once, when the main license is renewed too | Awkward | req.renew. The card, and the order of renewals, have no place |
| RLA-10 | Ask for an inactive license from a chosen date | Fits | req.change |
| RLA-11 | Come back after a license ends | Fits | req.comeback, req.return |
| RLA-12 | End licenses that aren’t renewed, and say so | Fits | req.renew, req.comeback |
| ACT-1 | Record each payment with a receipt | Fits | req.fee, Payment received |
| ACT-2 | Every charge, payment and refund, with a balance | Fits | Balance entry |
| ACT-3 | Accounting codes on each payment | Platform |  |
| ACT-4 | Reports on payments | Platform |  |
| ACT-5 | A refund form with reasons | Fits | req.fee |
| ACT-6 | A refund check that comes back in the mail | Nowhere |  |
| ACT-7 | A bounced check cancels the fee and stops the license | Awkward | Payment received has the date. Nothing says what happens to the license |
| ACT-8 | Transfers between agencies | Platform |  |
| LCV-1 | Send certified proof of a license, reprint cards, and follow changes to a list of licenses | Nowhere |  |
| LCV-2 | Holders print their own card or certificate | Awkward | req.issue sends the license once |
| LCV-3 | Holders ask for proof to go to another state, pay and follow it | Nowhere |  |
| LCV-4 | Look up licenses, discipline and inspections | Fits | req.lookup |
| LCV-5 | A record of each proof: who asked, why and where it went | Nowhere |  |
| COM-1 | A complaint from start to finish, kept private | Fits | req.stages, req.investigate |
| COM-2 | Complain online, and send it to the right person | Fits | req.complain, req.assess |
| COM-3 | Limit who sees a complaint | Fits | req.protectreporter, control.private |
| COM-4 | Everyone involved in a complaint, with a warning when their address changes | Awkward | Statement says who gave it. Nobody else in a case has a record |
| DIS-1 | Discipline, fines, payment plans and monitoring together | Fits | req.sanctions, req.debt, req.terms |
| DIS-2 | Swap discipline with other states each day | Fits | req.report, req.renewcheck |
| DIS-3 | A business’s violation shows on its manager’s license and on the address | Awkward | License tie joins them. Nothing carries the violation across |
| MOB-1 | Inspect with or without a signal, with photos and the rule broken | Fits | Inspections and enforcement, through its link to this domain |
| MOB-2 | Schedule, route, report, sign and follow up | Fits | Inspections and enforcement, through its link to this domain |
| MOB-3 | Results on every license they touch, and online | Fits | Inspections and enforcement, through its link to this domain |
| MOB-4 | Reports on a mobile device | Platform |  |
| MOB-5 | Assign visits, at random too, and move a caseload | Fits | Inspections and enforcement, through its link to this domain |
| MOB-6 | Set the next visit by itself | Fits | Inspections and enforcement, through its link to this domain |
| MOB-7 | A checklist for each kind of business | Fits | Inspections and enforcement, through its link to this domain |
| MOB-8 | Pick the rule from a list, with public and private notes | Fits | Inspections and enforcement, through its link to this domain |
| MOB-9 | Hold back a report until a chosen date | Awkward | Inspections shows a report once it’s finished |
| MOB-10 | Plan a route on a map | Fits | Inspections and enforcement, through its link to this domain |
| MOB-11 | Work on any screen | Platform |  |
| MOB-12 | 100 users and 500 forms | Platform |  |
| RPT-1 | Reports on any device | Platform |  |
| RPT-2 | Staff build their own reports | Platform |  |
| RPT-3 | Report on any field | Platform |  |
| RPT-4 | Bring data in and out for analysis | Platform |  |
| RPT-5 | Reports on a schedule | Platform |  |
| RPT-6 | Report templates | Platform |  |
| RPT-7 | Days, averages and outliers | Platform |  |
| INT-1 | Trade data with schools, exam companies, employers and national lists | Fits | req.training, req.exam, req.background, req.report |
| INT-2 | Scan paper into the file | Platform |  |
| INT-3 | Word and Excel files for accounting | Platform |  |
| ONL-1 | Search licenses online | Fits | req.lookup |
| ONL-2 | Find a license holder within so many miles | Awkward | req.lookup searches by place, not distance |
| ONL-3 | A page of common questions | Platform |  |
| ONL-4 | The lookup in other languages | Awkward | req.correspond covers letters only |
| ONL-5 | Discipline, inspections and ownership papers on each license | Awkward | req.lookup shows final orders, and no other paper |
| ONL-6 | Print a certificate from the lookup | Awkward | req.lookup shows the license. It makes no paper |
| ONL-7 | Accounts for applicants, holders, board members and the public | Fits | License portal, Board workspace, control.signin |
| ONL-8 | Anyone can make and download a list of license holders | Nowhere |  |
| ONL-9 | Pay several fees at once, or part of a fine | Fits | req.fee, req.debt |
| ONL-10 | The state’s own card processor | Platform |  |
| ONL-11 | Card security audits | Platform |  |
| ONL-12 | Notice an earlier license, and offer the right form | Awkward | req.comeback has the form. req.apply doesn’t look |
| ONL-13 | Renew online, for five kinds of license | Fits | req.renew |
| ONL-14 | Change a name, address or employer online | Fits | req.change |
| ONL-15 | Send plans to fix a problem, and proof that it’s fixed | Awkward | req.terms, for a disciplined person only |
| ONL-16 | A list of board members, with terms | Nowhere |  |
| ONL-17 | Board meetings, agendas and minutes | Nowhere |  |
| ONL-18 | Private papers for board members and investigators | Fits | Board workspace, control.separate |
| ONL-19 | Lists of license holders, updated each day | Nowhere |  |
| TRN-1 | Reference guides from the vendor | Platform |  |
| TRN-2 | Training from the vendor | Platform |  |
| TRN-3 | Help in the software | Platform |  |
| TRN-4 | User groups | Platform |  |
| TRN-5 | A library of reports | Platform |  |
| PHI-1 | Use it over the internet | Platform |  |
| PHI-2 | Sign up for an account | Platform |  |
| PHI-3 | Sign people out when idle | Platform |  |
| PHI-4 | Search on part of a word | Platform |  |
| PHI-5 | A number for each complaint that never repeats | Fits | req.complain |
| PHI-6 | Rules on data entry | Platform |  |
| PHI-7 | Change screens and lists | Platform |  |
| PHI-8 | Look for duplicates | Platform |  |
| PHI-9 | Automatic letters | Fits | req.correspond |
| PHI-10 | Assign and review tasks | Fits | req.task |
| PHI-11 | Custom error messages | Platform |  |

## Delaware, item by item

The numbers are Delaware’s HLR01 to HLR248, without the letters. Delaware gives each one a phase, and we scored all three phases alike.

| Item | What it asks for | Verdict | Where it lands, or what is missing |
| --- | --- | --- | --- |
| 1 | Places to test changes | Platform |  |
| 2 | Tools for administrators | Platform |  |
| 3 | Manuals | Platform |  |
| 4 | One sign-in, and password resets | Platform |  |
| 5 | A home page for each person | Fits | License portal |
| 6 | A page of work for each employee | Fits | req.task |
| 7 | Supervisors see their team’s work | Fits | req.caseload |
| 8 | Give out work by rule | Fits | req.task, req.caseload |
| 9 | Two reviews of some decisions, and steps that differ by license | Fits | req.review, req.rules |
| 10 | Work isn’t lost when someone leaves | Fits | req.caseload |
| 11 | Use it from anywhere | Platform |  |
| 12 | Permissions on each field | Platform |  |
| 13 | Who may add or change a record | Platform |  |
| 14 | Lookup, address changes, copies, renewals and complaints online | Awkward | All but a paid copy of a license |
| 15 | Later, applications, proof, transfers, courses, lists and reports online | Awkward | Not proof, lists or course approval |
| 16 | Check what people type | Platform |  |
| 17 | A copy of what each person sent | Fits | req.apply, req.renew |
| 18 | Change contact details online | Fits | req.change |
| 19 | A nurse who moves to another compact state | Fits | req.change, req.compact |
| 20 | Order and pay for a copy of a license | Nowhere |  |
| 21 | Figures on demand, or on a schedule | Platform |  |
| 22 | Links to the agency’s website | Platform |  |
| 23 | Room for all the data | Platform |  |
| 24 | Match the state’s web design | Platform |  |
| 25 | Prompts and help in each field | Platform |  |
| 26 | Everything about a person in one record | Fits | License holder |
| 27 | Stop the same person being entered twice | Platform |  |
| 28 | Merge duplicates | Platform |  |
| 29 | Records for people with no license, such as payers and witnesses | Awkward | Application party and Statement hold some of them. Witnesses and lawyers have no record |
| 30 | Someone with no license applies later | Awkward | req.unlicensed keeps their names. Nothing looks for them when they apply |
| 31 | One screen for a person or business | Platform |  |
| 32 | Screens that differ by license | Platform |  |
| 33 | Several addresses | Fits | License holder |
| 34 | Mark an address public or not | Fits | req.change |
| 35 | Foreign addresses | Platform |  |
| 36 | Find licensed businesses near a point | Awkward | req.lookup searches by place, not distance |
| 37 | Flexible search | Platform |  |
| 38 | Payments, refunds and matching | Fits | req.fee, req.closeout |
| 39 | A receipt number for each payment | Fits | Payment received |
| 40 | Connect to the card processor | Platform |  |
| 41 | Cards, cash, checks and vouchers | Fits | req.fee |
| 42 | Show dollars, whatever the browser’s language | Platform |  |
| 43 | Match each kind of payment to its source | Fits | req.closeout |
| 44 | Someone else pays, and the record says who | Fits | Payment received |
| 45 | Charge someone who has no license | Awkward | A Fee belongs to an application or a license |
| 46 | Search payments | Platform |  |
| 47 | Pay several fees at once | Fits | req.fee |
| 48 | One payer for many people’s fees | Nowhere |  |
| 49 | Refunds, bounced checks and disputed charges | Awkward | req.fee covers refunds. Nothing says what a bounced check does |
| 50 | Place a hold by itself | Fits | req.renewcheck |
| 51 | Staff place a hold, on a person or one license | Awkward | Hold has the fields. req.stops covers only other agencies |
| 52 | A pop-up warning on a record | Platform |  |
| 53 | Warnings the system adds | Fits | req.task, req.ties |
| 54 | Tell the right staff about a warning | Fits | req.task |
| 55 | Place many holds at once | Platform |  |
| 56 | Schedule hearings, classes and exams, with who came | Awkward | Hearings only |
| 57 | Any kind of file | Platform |  |
| 58 | Keep a copy of what each person sent | Fits | License file |
| 59 | Send and receive messages | Fits | req.correspond |
| 60 | Letters from templates | Fits | req.correspond |
| 61 | Standard wording to pick from | Fits | req.correspond |
| 62 | Letters sent at once, or checked first | Fits | req.correspond |
| 63 | Keep a copy of each letter | Fits | Message |
| 64 | One database | Platform |  |
| 65 | Bring in data | Platform |  |
| 66 | A history of every change | Platform |  |
| 67 | Check a sample of the work | Fits | req.sample |
| 68 | Change the name of a value | Platform |  |
| 69 | About 225 license types in 39 professions | Fits | Permit or license type |
| 70 | Each license type’s own settings | Fits | req.rules |
| 71 | Permits for events, tied to who holds them | Awkward | Permits covers events. A license here has no date or place of its own |
| 72 | Course hours for a full term | Fits | Permit or license requirement |
| 73 | Fewer course hours for a short first term | Awkward | Permit or license requirement has one amount |
| 74 | A license that rests on another, or on a manager | Awkward | License tie covers the manager. Not two licenses of one person |
| 75 | A new license ends an earlier one | Nowhere |  |
| 76 | Extra fields | Platform |  |
| 77 | Which statuses a license type uses | Fits | The license’s lifecycle, req.rules |
| 78 | Specialties | Fits | Permit or license type, req.lookup |
| 79 | Term, renewal and late period for each type | Fits | Permit or license type |
| 80 | How each type’s end date is worked out | Fits | Permit or license type |
| 81 | Leap years | Platform |  |
| 82 | A nurse’s two licenses end on the same day | Awkward | One end date rule for each type, and nothing to join two licenses |
| 83 | End a license at midnight on its last day | Fits | req.renew, req.comeback |
| 84 | A warning before a license ends | Fits | req.renew |
| 85 | When it’s too late to renew | Fits | req.comeback |
| 86 | Fees with no license, such as for a list | Awkward | A Fee belongs to an application or a license |
| 87 | How each fee is worked out | Fits | Fee schedule item |
| 88 | Several kinds of fee for each type | Fits | Fee schedule item |
| 89 | Split a payment over several fees | Fits | Balance entry |
| 90 | Keep a small overpayment unless the person asks | Awkward | Payment received shows it. Nothing says what to do with it |
| 91 | Set a new fee ahead of time | Fits | Fee schedule item |
| 92 | Waive, cancel or correct a fee | Fits | req.fee, Waiver request |
| 93 | The state’s accounting system | Platform |  |
| 94 | Post a check to the right account | Platform |  |
| 95 | Send payments to the state’s accounts | Platform |  |
| 96 | 1,500 applications a month | Platform |  |
| 97 | Staff type in paper applications | Fits | req.apply |
| 98 | Come back under the old number, or apply again for a new one | Awkward | req.comeback doesn’t say which number the person gets |
| 99 | Move a business’s license, such as when a pharmacy rebuilds | Nowhere |  |
| 100 | Enter an old license that was never brought over | Platform |  |
| 101 | One data entry flow, with exceptions | Platform |  |
| 102 | Help staff spot wrong answers | Fits | req.assist, req.review |
| 103 | A receipt with a list of what’s needed | Fits | req.complete, req.correspond |
| 104 | About 600 mixes of license and path | Fits | req.rules |
| 105 | Help people pick the right license, or stop before they start | Fits | req.whichlicense |
| 106 | The same questions as today’s forms | Platform |  |
| 107 | Questions that follow from earlier answers, and a summary | Fits | req.apply |
| 108 | Sign online | Fits | req.apply |
| 109 | Someone else fills in a part, such as a supervising doctor | Fits | req.apply, req.hours |
| 110 | The exam company takes the application and the fee, and sends both | Nowhere |  |
| 111 | A list of applications still open | Fits | req.caseload |
| 112 | A list of requirements for each application, and when each was met | Fits | req.complete |
| 113 | Add or waive one item for one person, with a reason | Awkward | Application item has a status. Nothing keeps the reason |
| 114 | Follow each other state’s proof by itself | Fits | req.confirm |
| 115 | Notes on each item | Fits | Application item, Staff note |
| 116 | Change the path when the first choice was wrong | Nowhere |  |
| 117 | A printed list for the board | Fits | req.review |
| 118 | See your own application’s progress | Fits | req.complete, req.clock |
| 119 | Close an application without a license, with a reason | Awkward | The state exists, and only denial has a rule |
| 120 | Close one by itself after so long with no activity | Nowhere |  |
| 121 | No license until every item is met | Fits | req.review |
| 122 | A fast track, or the board, with a second look | Fits | req.review |
| 123 | Fewer course hours for a short first period | Awkward | req.courses adds up hours, and always against the full amount |
| 124 | Number, dates, letter and certificate when a license is issued | Fits | req.issue |
| 125 | License numbers in a set pattern | Fits | req.issue |
| 126 | Push a new license’s first end date past the next renewal | Fits | req.issue |
| 127 | Work without paper | Platform |  |
| 128 | 650 mixes of license and status at renewal | Fits | req.rules, req.renew |
| 129 | The same questions as today’s renewals | Platform |  |
| 130 | Open renewals on a set date | Fits | req.renew |
| 131 | Tell people that renewals are open | Fits | req.renew |
| 132 | Change the renewal when the license’s status changes | Fits | req.renew |
| 133 | Stop someone who shouldn’t renew, such as a nurse who moved | Fits | req.renewcheck, req.compact |
| 134 | Skip questions that don’t apply | Fits | req.renew |
| 135 | A shorter renewal for nurses | Fits | req.renew |
| 136 | Show and correct details while renewing | Fits | req.renew |
| 137 | Add a late fee by itself | Fits | req.fee |
| 138 | Hold a renewal until everything is in | Fits | req.renewcheck |
| 139 | Extra questions for a late renewal | Fits | req.renew, req.comeback |
| 140 | A summary before and after paying | Fits | req.renew |
| 141 | Stop a renewal over an answer | Fits | req.renewcheck |
| 142 | Add or waive an item at renewal, with a reason | Awkward | As for item 113 |
| 143 | Hold a renewal for a linked license, a fine, a course check or a failed inspection | Awkward | req.renewcheck covers the middle two. Not the first or the last |
| 144 | Say at once whether it’s renewed, or why not | Fits | req.renew, req.renewcheck |
| 145 | Finish every good renewal before ending the rest | Fits | req.renewcheck |
| 146 | Renew a second permission along with the license | Nowhere |  |
| 147 | A program director signs, and one hospital pays for everyone | Nowhere |  |
| 148 | Staff lift a hold when its reason is gone | Fits | req.renewcheck |
| 149 | New dates and status after renewing | Fits | req.renew |
| 150 | Renew by hand | Fits | req.renewcheck |
| 151 | Give more time without changing the cycle | Nowhere |  |
| 152 | Approve one course, with its hours, topics and end date | Nowhere |  |
| 153 | Approve a provider, and so all its courses | Awkward | req.courses mentions accepted providers. No record of them |
| 154 | Number each approved course | Nowhere |  |
| 155 | Check a holder’s courses against the approved list | Awkward | req.courses, with nothing to check against |
| 156 | Pick someone for a check when their hours fall short | Awkward | req.renewcheck sends it to a specialist, not to a course check |
| 157 | Add a license to the next course check, with a reason | Nowhere |  |
| 158 | Check a share of on-time renewals, and every late one | Awkward | req.coursecheck picks at random only |
| 159 | Close a check as passed, failed or waived | Fits | req.coursecheck |
| 160 | Change a license’s status, and what follows from it | Fits | The license’s lifecycle |
| 161 | Tell the person when the status changes | Fits | req.correspond |
| 162 | Complaints, hearings and discipline, with or without a license | Fits | req.unlicensed, req.stages |
| 163 | Complain online | Fits | req.complain |
| 164 | Pick the right form, and say where else to go | Awkward | req.complain takes anything. It doesn’t say who else can help |
| 165 | A copy of the complaint for the person who made it | Fits | req.complain |
| 166 | A copy with names covered for the license holder | Awkward | req.protectreporter hides the name. Nothing makes the copy |
| 167 | New complaints go to the head of investigations | Fits | req.priority |
| 168 | A record for each complaint | Fits | req.complain |
| 169 | Staff type in paper complaints | Fits | req.complain |
| 170 | Search every complaint, closed ones too | Fits | req.joined |
| 171 | Find earlier records, set a priority and assign it | Fits | req.joined, req.priority, req.caseload |
| 172 | One complaint about two people, or two licenses | Nowhere |  |
| 173 | Witnesses and lawyers in a complaint | Nowhere |  |
| 174 | Accept or turn down a complaint, with a reason | Fits | req.assess |
| 175 | A second person agrees before a complaint is turned down | Nowhere |  |
| 176 | A letter that gives the reason | Fits | req.tellboth |
| 177 | A complaint number for the year and profession | Fits | req.complain |
| 178 | Tell both sides that an investigation has started | Fits | req.tellboth, req.tellholder |
| 179 | Write up an interview on the spot | Awkward | Statement holds it. Nothing covers work in the field |
| 180 | A plan of steps, and a warning when nothing happens | Fits | req.investigate, req.caseload |
| 181 | A report that fills in what the file knows | Fits | req.investigate, req.assist |
| 182 | Plan and record inspections | Fits | Inspections and enforcement, through its link to this domain |
| 183 | Inspect with a phone or tablet | Fits | Inspections and enforcement, through its link to this domain |
| 184 | A ticket with a fine, written on the spot | Fits | Inspections and enforcement, through its link to this domain |
| 185 | Prosecutors work in the same file | Fits | Board attorney, control.separate |
| 186 | Charges, hearings and recommended decisions | Fits | req.charges, req.hearing, req.decidecase |
| 187 | Letters when a hearing is set, moved or canceled | Fits | req.hearing, req.correspond |
| 188 | Orders with or without a complaint, and for several people | Awkward | Enforcement case has one license holder |
| 189 | Warn when an order and a license’s status disagree | Awkward | The lifecycle changes the status. Nothing ties its dates to the order |
| 190 | Private letters of concern, and a warning at the third | Awkward | req.path allows private advice, and doesn’t count it |
| 191 | Discipline of someone unlicensed follows them if they’re licensed later | Awkward | req.unlicensed keeps their names. Nothing looks for them when they apply |
| 192 | A fine and its bill stay together, with a plan | Fits | req.debt |
| 193 | A list of 10,000 sections of law to cite | Awkward | Charge holds the rule’s text. There’s no list to pick from |
| 194 | Terms of probation, with dates, reminders and results | Fits | req.terms |
| 195 | Surveys inside the online forms | Nowhere |  |
| 196 | Look up a license with no account | Fits | req.lookup |
| 197 | Choose what the lookup shows for each license type | Fits | req.lookup, req.rules |
| 198 | Search by specialty | Fits | req.lookup |
| 199 | Show an address only when it’s marked public | Fits | req.change, req.lookup |
| 200 | Leave some license types out of the lookup | Fits | Permit or license type |
| 201 | Orders the public can open | Fits | req.lookup |
| 202 | A holder pays to have proof sent to another state | Nowhere |  |
| 203 | Staff send proof on paper | Nowhere |  |
| 204 | Special proofs, such as a full license history | Nowhere |  |
| 205 | Hospitals subscribe to a list | Nowhere |  |
| 206 | An agent moves to a new broker, and both brokers sign | Fits | req.ties |
| 207 | Holders report changes themselves | Fits | req.change |
| 208 | Log your own courses | Fits | req.courses |
| 209 | Providers apply and pay for a course’s approval | Nowhere |  |
| 210 | Send data to national associations | Awkward | req.report sends discipline. Not the licenses themselves |
| 211 | Send data to other state agencies | Fits | req.stops, req.report |
| 212 | Send data to the agency’s other systems | Platform |  |
| 213 | Send every nurse’s license to the national system each day | Awkward | req.report sends discipline. Not the licenses themselves |
| 214 | Reports from every part | Platform |  |
| 215 | Reports on any profession or license | Platform |  |
| 216 | Saved searches | Platform |  |
| 217 | Counts | Platform |  |
| 218 | Figures as of a past date | Platform |  |
| 219 | Sort, print and export | Platform |  |
| 220 | A report on licenses | Platform |  |
| 221 | A report on people | Platform |  |
| 222 | A report on addresses | Platform |  |
| 223 | A report on renewals | Platform |  |
| 224 | A report on holds | Platform |  |
| 225 | A report on unpaid fees | Platform |  |
| 226 | A report on payments | Platform |  |
| 227 | Revenue by account | Platform |  |
| 228 | Revenue by profession, for setting fees | Platform |  |
| 229 | A report on extra fields | Platform |  |
| 230 | A report on empty fields | Platform |  |
| 231 | Open applications, and what each one lacks | Fits | req.caseload, req.complete |
| 232 | Applications about to be closed | Nowhere |  |
| 233 | A report on complaints | Platform |  |
| 234 | Counts and days for each kind of work | Fits | req.yearly, req.caseload |
| 235 | Figures for the whole division | Platform |  |
| 236 | Figures for each team | Platform |  |
| 237 | Figures on hearings | Platform |  |
| 238 | Figures on money | Platform |  |
| 239 | Figures on public questions | Platform |  |
| 240 | Figures on operations | Platform |  |
| 241 | Figures on investigations | Platform |  |
| 242 | A report on discipline | Platform |  |
| 243 | A report on tickets | Platform |  |
| 244 | A report on probation | Platform |  |
| 245 | A report on specialties | Platform |  |
| 246 | A report on courses | Platform |  |
| 247 | A report on linked licenses | Platform |  |
| 248 | Write to a whole profession | Awkward | req.correspond writes to one person |

## Texas, item by item

The numbers are the commission’s own. C1 to C13 are our labels for the 13 stages of a compliance case in section 1.5.

| Item | What it asks for | Verdict | Where it lands, or what is missing |
| --- | --- | --- | --- |
| F-1 | Up all day, with notice of downtime | Platform |  |
| F-2 | On the internet | Platform |  |
| F-3 | Take payments online | Fits | req.fee |
| F-4 | A reporting tool | Platform |  |
| F-5 | Microsoft software | Platform |  |
| F-6 | License people who meet each program’s requirements | Fits | req.complete, req.review |
| F-7 | Change fees and license types | Fits | req.rules |
| F-8 | Add a program later | Fits | req.rules |
| F-9 | Lists that staff can change | Platform |  |
| F-10 | Type a fact once | Platform |  |
| F-11 | Addresses, scores and complaints together | Fits | License holder |
| F-12 | Move easily between screens | Platform |  |
| F-13 | Check what people type | Platform |  |
| F-14 | A number for each person, apart from the license | Fits | License holder |
| F-15 | Search by chosen fields | Platform |  |
| F-16 | Clear error messages | Platform |  |
| F-17 | Change a license’s status | Fits | The license’s lifecycle |
| F-18 | People who come back | Fits | req.comeback, req.return |
| F-19 | An administrator | Platform |  |
| F-20 | Add a kind of exam | Fits | req.exam, req.rules |
| F-21 | Archive old data | Platform |  |
| F-22 | A record of who did what | Platform |  |
| F-23 | Help on each screen | Platform |  |
| F-24 | Fill in ZIP codes | Platform |  |
| F-25 | Links between screens | Platform |  |
| F-26 | Fees for courses, exams and compliance | Fits | req.fee |
| F-27 | Alerts that stop work, or only warn | Fits | Hold |
| F-28 | Backups | Platform |  |
| SI-1 | The state’s payment service | Platform |  |
| SI-2 | Bring in old data | Platform |  |
| SI-3 | Replace the old program | Platform |  |
| SI-4 | Online forms and PDF | Platform |  |
| A-1 | Applications for every program | Fits | req.apply |
| A-2 | The date an application arrived | Fits | req.apply |
| A-3 | One sign-in for every program | Platform |  |
| A-4 | Limit which programs a person can open | Platform |  |
| A-5 | License numbers in a set pattern | Fits | req.issue |
| A-6 | Cancel an application, with who, why and when | Awkward | The state exists, and only denial has a rule |
| A-7 | How old an application is | Fits | req.clock |
| A-8 | Applications never closed because something’s missing | Awkward | req.caseload lists them. Nothing closes them |
| A-9 | Show which fields are required | Platform |  |
| A-10 | Search applications | Platform |  |
| A-11 | Keep the history | Platform |  |
| A-12 | Default values | Platform |  |
| A-13 | Copy data between modules | Platform |  |
| A-14 | Mark a field confidential | Platform |  |
| A-15 | Several addresses for a person | Fits | License holder |
| A-16 | Schooling | Fits | Qualification |
| A-17 | A list of courses, with hours and sponsor | Awkward | req.courses. No list of approved courses |
| A-18 | Reminders on applications | Fits | req.task |
| AL-1 | Search licenses by person | Platform |  |
| AL-2 | Search licenses by business | Platform |  |
| AL-3 | Search every program at once | Platform |  |
| AL-4 | Files on a license | Fits | License file |
| AL-5 | The day the license was mailed | Fits | Message |
| AL-6 | Other names | Fits | License holder |
| AL-7 | Notes on a license | Fits | Staff note |
| AL-8 | Training classes | Fits | Qualification |
| AL-9 | A list of arrests and their results | Nowhere |  |
| AL-10 | What a holder still owes | Fits | req.fee, req.debt |
| AL-11 | End a license on its date | Fits | req.renew, req.comeback |
| AL-12 | Holds | Fits | req.stops |
| AL-13 | Reminders on licenses | Fits | req.task |
| AC-1 | Hearings and their outcomes | Fits | req.hearing |
| AC-2 | Complaints in every program, with respondents and contacts | Awkward | One license holder for each complaint |
| AC-3 | Open complaints from every program | Fits | req.caseload |
| AC-4 | Complaint numbers | Fits | req.complain |
| AC-5 | A note on the license when a complaint arrives | Fits | req.joined |
| AC-6 | Papers on a complaint | Fits | req.evidence |
| AC-7 | An administrator for the complaints module | Platform |  |
| AC-8 | Search complaints | Platform |  |
| AC-9 | Mark a complaint or hearing public or private | Fits | req.assess, req.charges |
| AC-10 | The person who complained, and the person complained about | Fits | Reporter’s details, License holder |
| AC-11 | Several violations in one case | Fits | Charge |
| AC-12 | A result for each violation, and for the case | Fits | req.decidecase |
| AC-13 | Fines and costs on a case | Fits | req.debt |
| AC-14 | Where a case stands | Fits | req.stages |
| ACE-1 | Courses, with hours and dates | Fits | req.courses |
| ACE-2 | Fill in a course from its number | Nowhere |  |
| ACE-3 | Say when a course can’t be confirmed | Awkward | req.courses, with nothing to check against |
| JBCC-1 | The commission’s review of one applicant | Fits | req.decide, Board decision |
| AEX-1 | Scores, tries, and when a score is too old | Fits | req.exam |
| AEX-2 | First try or a retake | Fits | req.exam |
| AEX-3 | Which version of the exam | Nowhere |  |
| AEX-4 | Several sections make one part | Nowhere |  |
| AEX-5 | Pass or fail, worked out for each program | Awkward | Qualification holds the result. Nothing holds the passing score |
| AEX-6 | Past, future and moved exam dates | Awkward | req.exam leaves dates to the exam company |
| AEX-7 | Parts of an exam | Nowhere |  |
| AEX-8 | Old scores | Platform |  |
| AEX-9 | A person’s exam history | Fits | req.exam, Qualification |
| AEX-10 | A list of who sits an exam | Nowhere |  |
| AEX-11 | Give someone a seat, or take it back | Nowhere |  |
| ACT-1 | Money in the license’s history | Fits | Balance entry |
| ACT-2 | A record of each change to money | Platform |  |
| ACT-3 | Correct an entry without deleting it | Fits | Balance entry |
| ACT-4 | Split a payment over what’s owed | Fits | req.fee |
| ACT-5 | A number for each payment | Fits | Payment received |
| ACT-6 | Work out what an application costs | Fits | req.fee |
| ACT-7 | Work out what a violation costs | Fits | req.debt, Sanction guide |
| ACT-8 | Accounts that can change with the law | Platform |  |
| ACT-9 | Who paid, for what and when | Fits | Payment received |
| ACT-10 | Refunds | Fits | req.fee |
| ACT-11 | Match every account | Fits | req.closeout |
| ACT-12 | Work out the amount of a bond | Awkward | req.insurance checks that a bond exists, not its size |
| CSH-1 | Correct a payment | Fits | Balance entry |
| CSH-2 | Search deposits | Platform |  |
| CSH-3 | Set the amount for each fee | Fits | Fee schedule item |
| CSH-4 | Search payments | Platform |  |
| CSH-5 | Search by the person who took it | Platform |  |
| CSH-6 | Fees for every program | Fits | Fee schedule item |
| CSH-7 | Cards, checks and money orders | Fits | req.fee |
| CSH-8 | Charge fines, late fees and copies of a card | Fits | req.fee |
| CSH-9 | Canceled payments show in the day’s total | Fits | req.closeout |
| CSH-10 | Take cash | Fits | req.closeout |
| CSH-11 | One payment for several programs | Fits | req.fee |
| CSH-12 | Refund a payment that covered several fees | Fits | Balance entry |
| CSH-13 | Overpayments | Awkward | Payment received shows it. Nothing says what to do with it |
| CSH-14 | Receipts | Fits | req.fee |
| CSH-15 | Receipt numbers that never repeat | Fits | Payment received |
| CSH-16 | Two kinds of payment on one receipt | Platform |  |
| CSH-17 | The program and license on each receipt | Fits | Balance entry, Fee |
| CSH-18 | The state’s payment service | Platform |  |
| RR-1 | Reports on demand | Platform |  |
| RR-2 | Figures as of a past date | Platform |  |
| RR-3 | A report on fees | Platform |  |
| RR-4 | Money by program | Platform |  |
| RR-5 | Unpaid and waived fees | Platform |  |
| RR-6 | Corrections to accounts | Platform |  |
| RR-7 | A list of receipts | Platform |  |
| RR-8 | Online or by mail | Platform |  |
| RR-9 | Match receipts for a deposit | Fits | req.closeout |
| RR-10 | Money by employee | Platform |  |
| RR-11 | Money across programs | Platform |  |
| RR-12 | A list of cases | Platform |  |
| RR-13 | A list of renewals | Platform |  |
| RR-14 | Renewals online or by mail | Platform |  |
| RR-15 | Online renewals that failed | Platform |  |
| RR-16 | A list of license holders | Platform |  |
| RR-17 | A list of exam scores | Platform |  |
| RR-18 | A list of people with a record | Platform |  |
| RR-19 | A list of courses | Platform |  |
| RR-20 | Who took which course | Platform |  |
| RR-21 | Who still needs hours | Fits | req.courses |
| RR-22 | Who can’t renew because of a loan or child support | Fits | req.stops |
| RR-23 | Notices ahead of a date | Fits | req.renew |
| RR-24 | Letters and emails in bulk | Fits | req.correspond |
| SEC-1 | History by date | Platform |  |
| SEC-2 | History of every change | Platform |  |
| SEC-3 | Levels of access | Platform |  |
| SEC-4 | Access by job | Platform |  |
| SEC-5 | No shared passwords | Platform |  |
| SEC-6 | Reset a password | Platform |  |
| SEC-7 | Access to accounting | Platform |  |
| SEC-8 | Who changed an account, and when | Platform |  |
| INT-1 | Trade files with the state’s payment service | Platform |  |
| INT-2 | A list online that’s always current | Fits | req.lookup |
| RT-1 | Show that a license is past its date | Fits | req.lookup, req.renew |
| RT-2 | Warn when an application is over a year old | Awkward | req.caseload shows age. Nothing closes it |
| RT-3 | Holds for courses and for student loans | Fits | req.stops, req.renewcheck |
| RT-4 | Show that there are notes | Platform |  |
| RT-5 | Show that a record is confidential | Platform |  |
| RT-6 | Show that a complaint is open | Fits | req.joined |
| RT-7 | Warn when a term of an order is due or late | Fits | req.terms |
| RT-8 | Warn when a reminder is due | Fits | req.task |
| C1 | Open investigations | Fits | req.stages |
| C2 | A recommendation waiting for the commission | Fits | req.path |
| C3 | A decision waiting for a hearing | Fits | req.hearing |
| C4 | An order under appeal | Fits | req.appeal |
| C5 | An order after appeals end | Fits | req.appeal |
| C6 | Watching the terms of an order | Fits | req.terms |
| C7 | Watching a penalty get paid | Fits | req.debt |
| C8 | Terms of a suspension that’s on hold | Fits | req.terms, req.sanctions |
| C9 | No license during a suspension, or after someone gives one up instead of discipline | Awkward | req.stops and req.return. Giving a license up is only a request |
| C10 | Terms the staff have to carry out | Fits | req.task, req.terms |
| C11 | Closed by staff | Fits | req.assess |
| C12 | Closed by the commission | Fits | req.path |
| C13 | Closed once the terms are met | Fits | req.terms |

## Vermont, item by item

The request has no item numbers. Each label is its section, with a letter for each point in it.

| Item | What it asks for | Verdict | Where it lands, or what is missing |
| --- | --- | --- | --- |
| 2.2a | License people and businesses, with several paths to each credential | Fits | req.apply, req.rules |
| 2.2b | Write to license holders and the public, in emergencies too | Awkward | req.correspond writes to one person. Nothing writes to a whole profession |
| 2.2c | Renew people and businesses | Fits | req.renew |
| 2.2d | New professions, and new paths to a license | Fits | req.rules |
| 2.2e | Account for fees by profession | Fits | req.fee, req.closeout |
| 2.2f | Take complaints and investigate | Fits | req.complain, req.investigate |
| 2.2g | Prosecute charges | Fits | req.charges |
| 2.2h | Hearings that warn, limit, suspend or revoke | Fits | req.hearing, req.sanctions |
| 2.2i | Inspect licensed businesses | Fits | Inspections and enforcement, through its link to this domain |
| 2.2j | Run the programs efficiently | Platform |  |
| 2.4 | Study whether an unlicensed line of work needs a license | Nowhere |  |
| 3.3a | Applications, eligibility, fees and status | Fits | req.apply, req.complete, req.fee |
| 3.3b | Investigations with reviewers from outside the state’s staff | Fits | req.assess, req.conflict |
| 3.3c | A lawyer’s case system, with a docket | Fits | req.charges, req.hearing |
| 3.3d | Follow each person after discipline | Fits | req.terms |
| 3.3e | Look up a license with no account | Fits | req.lookup |
| 3.3f | Standard and custom reports | Platform |  |
| 3.3g | Take payments | Fits | req.fee |
| 3.3h | One store for papers | Platform |  |
| 3.3i | Share data with partners | Platform |  |
| 3.3j | Change licensing rules without programmers | Fits | req.rules |
| 4.1.1 | A tool to build forms | Platform |  |
| 4.1.2 | Ten kinds of user, each with their own access | Fits | control.separate, control.private |
| 4.1.3 | Tasks, reminders and supervisors’ views | Fits | req.task, req.caseload |
| 4.1.4 | Letters filled in from templates | Fits | req.correspond |

## Sources

- [Nebraska Department of Health and Human Services, RFP 6249 Z1, Attachment 2: Business Requirements Traceability Matrix](https://das.nebraska.gov/materiel/purchasing/6249/6249%20Z1%20Attachment%202%20Business%20Requirements%20Traceability.pdf)
- [Delaware Division of Professional Regulation, Detailed Requirements](https://bidcondocs.delaware.gov/STA/STA_16204NewLicensureApp_QA_Extract.pdf) and the [request for proposals](https://bidcondocs.delaware.gov/STA/STA_16204NewLicensureApp_RFP%20010716.pdf)
- [Texas Judicial Branch Certification Commission, RFP 212-6-0611](https://www.txcourts.gov/media/1361487/RFP-212-6-0611-JBCC-Licensing-and-Compliance-System.pdf)
- [Vermont Office of Professional Regulation, request for information](https://www.governmentcontracts.us/government-contracts/opportunity-details/84798899299814408.htm?searchText=Safety), read on a bidding site
