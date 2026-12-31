# Testing benefits based on need against real procurements

In December 2026 the Benefit claims domain grew to cover benefits based on need, such as help with food, energy bills and property tax. We wrote that part from federal and Washington State rules. Then we mapped four procurements onto it, item by item, using the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product or the contract, not the work. No domain model should hold these.

The verdicts describe the model as it stood before the test, at commit bbeb33a. The [first test of this domain](rfi-analysis-claims.md) covered disability benefits. We knew of Alabama’s list before writing this part of the model, because the matching app’s design used it. We found the other three afterward.

These lists repeat themselves, so one row here can cover several items. Each item still counts once.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| Missouri, business requirements for its energy assistance system (undated) | 314 | 130 | 70 | 104 | 10 |
| Alabama Department of Human Resources, food and family assistance system (April 2022), eligibility and program integrity sections of Appendix F | 478 | 230 | 62 | 171 | 15 |
| Delaware Health and Social Services, energy assistance services, HSS-25-025 (proposals due March 2025), four parts of the scope of work | 105 | 29 | 12 | 42 | 22 |
| Indiana Housing and Community Development Authority, energy assistance software (June 2024), Appendix E | 37 | 17 | 2 | 11 | 7 |
| **Total** | **934** | **406** | **146** | **328** | **54** |

The path from an application to a decision held up. All four apply once for a household, look for urgent need, check facts, test rules and give reasons. Alabama’s list of steps for overpayments also fits well, except for how fraud is decided.

The model paid only people. Missouri, Delaware and Indiana mostly pay the company that sends the heating bill. That needs a supplier with an agreement, the household’s account, the name on it, and an answer from the supplier. The model had none of these.

It also treated help as if the money never ran out. Energy programs run by season, with a most for each household, extra for repairs, some households first and a waiting list.

The last large gap was the amount. The model showed each rule and its limit, but not how anyone got from a paycheck to a benefit. Alabama and Missouri ask for every deduction and every kind of income that is left out.

Many of the items in the Nowhere column are there on purpose. Work requirements, benefit cards, medical programs and data exchanges were already outside the model, and they make up a large part of Alabama’s list.

## What we changed in the Benefit claims model

- **Which bill to pay.** A new requirement, req.account, and new Supplier and Account to pay records keep each bill, its account number, the name on it and why that differs. They also hold heat included in the rent and the day the service stops (Missouri AP-22 to AP-43, APP-8, APP-27 to APP-32, ELG-3, DOC-9, DOC-10, NEL-18; Delaware A10, A11, V15, V16, E13; Indiana 23).
- **Paying the supplier.** A new person, the Supplier, has a portal, a step and a requirement, req.supplier. A new Supplier answer record holds what was asked, the answer, and any credit returned. If the supplier refuses or stays silent, the household is paid (Missouri GEN-8, GEN-9, PMT-8 to PMT-17, PMT-23, PMT-24, SUP-1 to SUP-3, FOR-8, FOR-9, NEL-24; Delaware V2, V9 to V14, V18; Indiana 22, 24).
- **Seasons and limits.** A new requirement, req.limits, and a new Benefit season record hold the dates, the fund, the money left, the most for each household and the extra for repairs. They also say who goes first. Households wait in order when the money runs out (Missouri GEN-3, GEN-4, AP-1, APP-13, APP-15, APP-26, BEN-5 to BEN-10; Delaware E5 to E8, E10, E17, E19 to E23; Indiana 12, 27, 28, 29, 36).
- **How the amount was worked out.** A new requirement, req.amount, and new Benefit calculation and Calculation line records show each amount counted, left out or taken off. A trial is never paid, and an earlier month is worked out again beside the first result (Missouri ELG-18, ELG-23 to ELG-34, BEN-1 to BEN-4, PMT-5, PMT-22; Alabama E165, E177 to E182, E187 to E196, E222, E223, E255 to E259, P17, P47 to P53; Indiana 19).
- **Help in two places.** A new requirement, req.duplicate, and a new Possible duplicate record compare people, addresses and accounts. A supervisor confirms any exception. A person who fled abuse can be helped at once, as [federal rules allow](https://www.govinfo.gov/content/pkg/CFR-2025-title7-vol4/xml/CFR-2025-title7-vol4-sec273-3.xml) for people in a shelter (Missouri AP-11 to AP-13, ELG-7; Alabama E60, E245; Delaware G6).
- **Suspected fraud.** A new requirement, req.suspect, and a new Suspected violation record follow a report until it is closed or decided. Only a hearing, a court or a signed waiver can find that it was on purpose (Missouri CAR-2; Alabama E340, P1 to P15, P20 to P29).
- **A first check.** A new requirement, req.precheck, lets anyone see what might fit without giving a name (Missouri AP-4; Alabama E1 to E11).
- **Changes for everyone.** A new requirement, req.masschange, and a new Change for many households record make one change on one date, and hold back the cases that need a person (Alabama E354).
- **Other help.** A new requirement, req.refer, and a new Referral to other help record send a household on, with its agreement, and show the answer (Alabama E126, E169 to E172, E246; Delaware G17 to G22).
- **Notes.** A new requirement, req.note, uses the Staff note record that four other domains share (Missouri CP-1, APP-10, APP-12; Alabama E337, P78; Indiana 9).
- **Partner agencies.** In req.route, an agency that takes applications sees only its own and can pass one on (Missouri GEN-5, APP-1; Delaware G9, G10).
- **Stopping and starting again.** In req.change, a benefit stopped over a missing paper starts again if it arrives in time. In req.renew, a benefit can ask for a short report halfway through (Alabama E71, E81 to E84, E234, E315 to E317).
- **Smaller fixes.** A claimant has a mailing address, an email address, a phone number and a mark for an address the law protects. An application keeps the day it was typed in and the day an unsent one is deleted. A member who leaves has a reason (Missouri DEM-12, DEM-14 to DEM-17, AP-16, APP-3, APP-22; Alabama E12, E25 to E34, E338; Delaware A2).

## What we left out

- **Work requirements, benefit cards and medical programs.** Each is a large set of rules of its own, and food assistance and Medicaid define most of it (Alabama E59, E106, E156 to E167, E183 to E186, E208, E220, E239 to E242, E273 to E312).
- **Exchanges with federal and state data.** A match can be recorded as proof. Which files are exchanged, and under what agreement, is for each state (Missouri VER-1 to VER-8, INT-1, INT-4; Alabama E206, E228, E229, E351, E352, P84).
- **Turning down an application for a missing field.** Two lists stop a worker or refuse a paper form. For food assistance, a name, an address and a signature are [enough to file](https://www.govinfo.gov/content/pkg/CFR-2025-title7-vol4/xml/CFR-2025-title7-vol4-sec273-2.xml) (Missouri AP-14; Alabama E51 to E53).
- **Denying or stopping without a person.** Alabama wants the system to deny or close a case by itself. In the model, a person confirms it (Alabama E86, E123, E319).
- **Energy use.** Suppliers send usage figures for federal reports. That is reporting, not deciding a benefit (Missouri SUP-4 to SUP-7, RPT-8, RPT-9; Indiana 33).
- **Outreach and running the contract.** Finding people who could apply, checking on partner agencies, weather readings and round-the-clock phones belong to the program’s own management (Delaware G11 to G13, G34, G35; Indiana 32, 35).
- **Race, ethnicity, gender and disability for reports.** Programs collect these to show that they treat people equally, apart from the decision. We would rather settle that once for every domain (Missouri DEM-7 to DEM-9; Alabama E335).
- **Disasters.** Special food benefits and replacing many households’ benefits need their own rules (Alabama E326, E342, E343, E345, E346).
- **Things only one list asks for.** Alabama wants to merge or split cases, split one payment and set aside part of a parent’s income. It also wants to skip small debts, watch for likely overpayments and work out the state’s share. Missouri wants to check addresses with the Postal Service, record requests for a mailed form and swap overpayment notices with other programs. Delaware compares accounts with each supplier. A second list would make the case for these (Alabama E210, E212, E260, E353, P30, P31, P95, P102; Missouri VER-9, AP-2, CAR-10, CAR-11; Delaware V17, V19).
- **Documents we didn’t score.** Alabama’s 2022 child care request pays a provider for each child enrolled, and is the best next test. Mississippi’s 2016 weatherization request is about home energy audits. We left out Alabama’s other sections, and Indiana’s general priorities and written questions. Delaware’s sections on schedules, prohibited activities and reports describe the contract.

## Missouri, energy assistance system

The federal energy assistance performance site offers this list as an example. It has no date. The IDs are Missouri’s own.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| GEN-1 | Take applications, decide them and work out the benefit | Awkward | req.apply, req.eligibility | Each rule is tested, but nothing shows how the amount was worked out. |
| GEN-2 | Make one payment toward the main heating fuel | Awkward | disbursementId | A payment goes to the claimant or a fiduciary, not to a fuel company. |
| GEN-3, GEN-4 | Make several crisis payments up to a limit for the season, with more allowed for a repair | Nowhere |  | No record holds a limit or what is left of it. |
| GEN-5 | Let 19 partner agencies take applications and decide them | Awkward | req.route | Work goes to the agency’s own offices, and a partner agency has no access of its own. |
| GEN-6, GEN-7 | Keep contact details and mailing addresses for partner agencies and counties | Platform |  |  |
| GEN-8, GEN-9 | Give 700 energy suppliers a portal, and keep their details | Nowhere |  |  |
| GEN-10 | Check facts against state and federal data | Awkward | req.facts | A match can be recorded as proof, but the connections are left out on purpose. |
| GEN-11 | Delete, cancel or change an entry or a result | Awkward | req.eligibility | A worker can change a result and say why. Cancelling an entry isn’t described. |
| DEM-1 to 3, DEM-5, DEM-6 | List every household member with name, birth date and relationship | Fits | householdMemberId |  |
| DEM-4 | Keep each member’s Social Security number | Awkward | claimantId | Only the claimant has a file number. |
| DEM-7 to 9 | Record gender, race and ethnicity | Nowhere |  |  |
| DEM-10 | Record citizenship status | Fits | factId, req.eligibility |  |
| DEM-11 | Record the home address | Fits | claimantId |  |
| DEM-12, DEM-13 | Record a separate mailing address and the county | Awkward | claimantId | There is one address. |
| DEM-14 | Record a post office box for a household whose address is protected by law | Nowhere |  |  |
| DEM-15 to 17 | Record an email address and phone numbers | Awkward | claimantId | The claimant’s record has only an address and how they want notices. |
| DEM-18 | Ask whether the person wants text messages | Fits | claimantId |  |
| DEM-19 | Keep the state’s client number | Fits | claimantId |  |
| DEM-20, DEM-21 | Record an authorized representative, and mail them the letters | Fits | req.represent, req.correspond |  |
| VER-1, VER-2, VER-4 to 8 | Exchange data with Social Security on benefits, earnings, work history, prison and citizenship | Nowhere |  | Left out on purpose. |
| VER-3 | Check Social Security numbers | Fits | component.ssa |  |
| VER-9 | Check a mailing address with the Postal Service | Nowhere |  |  |
| VER-10 to 13 | Exchange data on jobs, births and deaths, prison and driver’s licenses | Nowhere |  | Left out on purpose. |
| GEL-1 to 3 | Keep the rules and the poverty levels, and decide by them | Fits | eligibilityRuleId, req.eligibility |  |
| GEL-4 | Decide again at renewal | Fits | req.renew |  |
| GEL-5 | Record proof that came from someone else | Fits | factId |  |
| CP-1 | Keep notes on a case | Nowhere |  |  |
| CP-2 | Record who did what and when | Fits | control.audit |  |
| CP-3 | Produce letters and forms | Fits | req.correspond |  |
| CP-4 | Produce reports | Fits | req.caseload |  |
| INT-1, INT-4 | Exchange dates of death and job records | Nowhere |  | Left out on purpose. |
| INT-2 | Connect to the state’s overpayment system | Awkward | req.debt | The debt goes to the agency’s debt management center. |
| INT-3 | Send files to suppliers | Nowhere |  |  |
| INT-5 | Send payments to the finance office | Fits | req.pay |  |
| AP-1 | Mail applications to last year’s households, older and disabled people first | Awkward | req.renew | A renewal goes out by its date, and nobody goes first. |
| AP-2 | Record a request to be mailed an application | Nowhere |  |  |
| AP-3, AP-5 to 9 | Apply online with only a name, an address and an electronic signature | Fits | req.apply |  |
| AP-4 | Show what a household might get before it applies | Nowhere |  |  |
| AP-10 | Record how identity was proved | Fits | factId |  |
| AP-11 to 13 | Find a person who is already in another case, and let a supervisor move them | Nowhere |  |  |
| AP-14 | Stop a worker who leaves a required field empty | Awkward | req.apply | The model files the application and lists what is missing. |
| AP-15, AP-17 to 19 | Record members, their part in the household and when they leave | Fits | householdMemberId |  |
| AP-16 | Mark a member as active, inactive or deceased | Awkward | householdMemberId | It has the date a person left, but not why. |
| AP-20 | Record whether the household owns its home | Awkward | factId | It can be proved as a fact, but the home has no record. |
| AP-21 | Record work to weatherize the home | Nowhere |  |  |
| AP-22 to 24, AP-28 to 31, AP-35 | Record each fuel’s supplier, account number, type and account holder | Nowhere |  |  |
| AP-25 to 27, AP-32 to 34 | Record a shut-off notice or low fuel, its date and any danger to life | Awkward | req.urgent | The issue is marked urgent, but the date the service stops isn’t kept. |
| AP-36 to 43 | Record a bill in the landlord’s name, or heat included in the rent | Nowhere |  |  |
| APP-1 | Let partner agencies enter applications | Awkward | req.route | A partner agency has no access of its own. |
| APP-2, APP-4, APP-5 | Record when the application came in, who applied and when they signed | Fits | claimId |  |
| APP-3 | Record when it was typed in, apart from when it came in | Awkward | claimId | Only the date of receipt is kept. |
| APP-6, APP-7 | Set how old an applicant must be | Awkward | eligibilityRuleId | Rules test a benefit, not who may sign for it. |
| APP-8, APP-9 | Record who holds each fuel account, and who may | Nowhere |  |  |
| APP-10 to 12 | Write, change and delete notes, and flag an important one | Nowhere |  |  |
| APP-13 | Allow one regular payment for each household | Nowhere |  |  |
| APP-14 | Take a new application from the same household | Fits | claimId |  |
| APP-15 | Make an extra payment to households already helped | Nowhere |  |  |
| APP-16 | Delete a registration | Awkward | claimId | A claim can be closed, but not removed. |
| APP-17, APP-18 | Look up and assign the state’s client number | Platform |  |  |
| APP-19 | Show where the case stands | Fits | req.selfserve |  |
| APP-20 | Tell people their status by an automated phone line | Awkward | req.contact | The phone menu belongs to the Contact center domain. |
| APP-21 | Search by part of a name | Platform |  |  |
| APP-22 | Check that applications are registered in three working days | Awkward | claimId | Nothing keeps when an application was entered. |
| APP-23 to 25 | Track 30 days, 48 hours and 18 hours | Fits | benefitTypeId, req.urgent |  |
| APP-26 | Keep a waiting list when the money runs out | Nowhere |  |  |
| APP-27 to 32 | Decide regular and crisis help for a first and a second fuel | Awkward | issueId | Each is its own issue, but no issue says which fuel it is for. |
| ELG-1, ELG-2 | Record citizenship and what the household owns | Fits | factId, financialItemId |  |
| ELG-3, ELG-4 | Record who pays to heat and cool the home | Awkward | factId | It is a fact to prove, with no account behind it. |
| ELG-5, ELG-6 | Test income against the limit for the household’s size | Fits | req.eligibility, req.household |  |
| ELG-7 | Warn that the same address already got a payment, and let a supervisor allow it | Nowhere |  |  |
| ELG-8 | Match household members with Social Security every day | Nowhere |  | Left out on purpose. |
| ELG-9 | Check Social Security numbers | Fits | component.ssa |  |
| ELG-10, ELG-12, ELG-14, ELG-16 | Record income, medical premiums and child support paid | Fits | financialItemId |  |
| ELG-11, ELG-13, ELG-15, ELG-17, ELG-20 to 22, ELG-24 | Reuse numbers from other programs and job records | Nowhere |  | Left out on purpose. |
| ELG-18, ELG-19, ELG-34 | Take deductions from income, and show the result | Awkward | eligibilityResultId | It shows the amount used, but not how it was reached. |
| ELG-23, ELG-25 to 33 | Leave out income that doesn’t count, by reason | Awkward | financialItemId | An income line can’t say that it’s left out, or why. |
| ELG-35 | Tell the household it qualifies, and for how much | Fits | req.decision |  |
| ELG-36 | Count pending applications by office | Fits | req.caseload |  |
| NEL-1 to 5 | Record why a person doesn’t count | Fits | householdCountId |  |
| NEL-6 to 10, NEL-12 to 14, NEL-23, NEL-25 to 31 | Deny for where the household lives, its fuel, income, assets or status | Fits | eligibilityResultId |  |
| NEL-11 | Deny a household with more than $500 of credit at its supplier | Nowhere |  |  |
| NEL-15 to 17, NEL-19 to 22, NEL-32 | Deny for proof that never came | Fits | factId, decisionId |  |
| NEL-18 | Deny because the name on the account wasn’t changed | Nowhere |  |  |
| NEL-24 | Deny because the supplier refused the payment | Nowhere |  |  |
| NEL-33, NEL-34 | Give the reason for a denial in writing | Fits | req.decision |  |
| DOC-1 to 3, DOC-6 to 8, DOC-11 to 17 | Keep proof of status, age, disability, assets, bills, rent and income | Fits | documentId, factId |  |
| DOC-4 | Use a stand-in number for someone with no Social Security number | Awkward | claimantId | Other household members have no number. |
| DOC-5 | Check Social Security numbers | Fits | component.ssa |  |
| DOC-9, DOC-10 | Record the name on the account, and why it differs | Nowhere |  |  |
| BEN-1 to 4 | Work out the amount from income, size, fuel, rent or the cost to restore service | Awkward | awardId | The amount is kept, but not how it was reached. |
| BEN-5 to 10 | Hold crisis help to $800 in winter and $300 in summer, with $400 more for repairs | Nowhere |  |  |
| BEN-11 | Record help from elsewhere with the same bills | Fits | financialItemId |  |
| BEN-12, BEN-15 | Show each decision and change with who made it | Fits | control.audit |  |
| BEN-13 | Show which program’s income was used | Awkward | eligibilityResultId | It keeps the amount, but not the other program. |
| BEN-14 | Move a case to another county | Fits | req.route |  |
| BEN-16 | Work out the benefit again after a change | Awkward | req.renew | The rules are tested again, but no earlier calculation is kept to compare. |
| AH-1 to 3, AH-5, AH-6 | Offer a hearing, record the request and the outcome | Fits | req.decision, decisionAppealId |  |
| AH-4 | Schedule the hearing | Awkward | decisionAppealId | The Board of Appeals domain schedules it. |
| CAR-1, CAR-3 to 6, CAR-9 | Tell a household about an overpayment, agree on payments and take it from later benefits | Fits | req.debt, repaymentPlanId |  |
| CAR-2 | Refer a possible overpayment to be looked into | Nowhere |  |  |
| CAR-7 | Pass on a payment received | Fits | paymentReceivedId |  |
| CAR-8 | Connect to the state’s overpayment system | Awkward | req.debt | The debt goes to the agency’s debt management center. |
| CAR-10, CAR-11 | Tell other programs about an overpayment, and hear about theirs | Nowhere |  |  |
| PMT-1 to 4 | Let suppliers work on payments, and find one by name or account | Nowhere |  |  |
| PMT-5 to 7 | Set the amount from income, size, fuel, rent or the cost to restore service | Awkward | awardId | The amount is kept, but not how it was reached. |
| PMT-8 to 15 | Pledge an amount, send suppliers their eligible customers, take each answer, and pay the household after a refusal or 30 days of silence | Nowhere |  |  |
| PMT-16, PMT-17 | Pay a supplier by bank transfer or check | Awkward | disbursementId | The payee can’t be a supplier. |
| PMT-18 to 20 | Pay a household by check when it has no supplier to pay | Fits | disbursementId |  |
| PMT-21 | Show each payment with its household, supplier and what was taken back | Awkward | disbursementId | It has no supplier. |
| PMT-22 | Pay the difference when a household got too little | Awkward | awardId | Back pay covers it, without a calculation for the earlier months. |
| PMT-23, PMT-24 | Take money back from a supplier and return it to the program | Nowhere |  |  |
| PMT-25, PMT-26 | Record returned and cancelled checks | Fits | disbursementId |  |
| PMT-27 | Total the amounts paid | Fits | req.caseload |  |
| PMT-28 | Set the payment dates | Platform |  |  |
| SUP-1 to 3 | Let a supplier see its own customers, their status and payments | Nowhere |  |  |
| SUP-4 to 7 | Collect energy use from suppliers and count households by supplier | Nowhere |  |  |
| FOR-1, FOR-2, FOR-4 to 7, FOR-10, FOR-12, FOR-14 | Produce applications, requests, forms for a landlord or employer, decisions and hearing requests | Fits | req.correspond, req.claim |  |
| FOR-3 | Produce an interview guide for a household with little or no income | Awkward | eligibilityInterviewId | The interview has a summary, and no set questions. |
| FOR-8, FOR-9 | Tell the household that its supplier refused or received the payment | Nowhere |  |  |
| FOR-11, FOR-15, FOR-16 | Take a statement that a check was lost or forged | Awkward | disbursementId | A new payment can replace it, but no statement is asked for. |
| FOR-13 | Produce a form to change the client number | Platform |  |  |
| RPT-1, RPT-5, RPT-6 | Report daily to yearly, and compare years | Fits | req.caseload |  |
| RPT-2, RPT-4, RPT-7 | Send reports by email, show them on a dashboard and let staff make their own | Platform |  |  |
| RPT-3 | Send reports to suppliers | Nowhere |  |  |
| RPT-8, RPT-9 | Report to the federal government each year | Nowhere |  |  |

## Alabama Department of Human Resources, food and family assistance system

We scored two sections of Appendix F: financial eligibility, as E1 to E368, and program integrity, as P1 to P110. The numbers are ours, in the order of the document.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| E1 to 11 | Let people check what they might get, and carry the answers into an application | Nowhere |  |  |
| E12, E13, E25 to 34 | Save an unfinished application, say how long it is kept, and delete it | Nowhere |  |  |
| E14 | Start a new application | Fits | req.apply |  |
| E15, E65 | Fill in what the agency already knows | Awkward | req.renew | Only a renewal does this. |
| E16, E23, E94, E95 | Date formats, help text and training | Platform |  |  |
| E17 to 22, E24 | Choose programs, answer only what applies, attach papers and reach a worker | Fits | req.apply, req.claim |  |
| E35, E37 to 50 | Sign and send, get a date and what happens next, and add what is missing | Fits | req.apply, req.selfserve |  |
| E36 | Say that an application is already pending | Nowhere |  |  |
| E51 to 53 | Refuse a paper application that lacks required information | Awkward | req.apply | The model files it and lists what is missing. |
| E54 to 58 | Upload papers, label them and tie them to the application | Fits | documentId |  |
| E59 | Send a person who must take part to the work program | Nowhere |  |  |
| E60 | Find people and cases that are already in the system | Nowhere |  |  |
| E61 to 64, E66 | Take one application for both programs, and check it for urgent need | Fits | req.apply, req.urgent |  |
| E67, E70, E72, E73 | Record the kind of application, how it came in and the kind of interview | Fits | claimId, benefitTypeId |  |
| E68, E69, E361 | Send the renewal notice a month ahead | Fits | req.renew |  |
| E71, E81, E83, E84, E234 | Reopen or restart a case that was closed over a missing report or paper | Nowhere |  |  |
| E74, E75, E79, E82 | Look for urgent need, and register new applications and renewals | Fits | req.urgent, req.establish |  |
| E76, E77 | Use a stand-in number for someone with no Social Security number | Awkward | claimantId | Other household members have no number. |
| E78, E80, E328 | Send a case to the right county or office, and transfer it | Fits | req.route |  |
| E85 | Show how the person proved who they are | Fits | claimantId |  |
| E86, E123, E319 | Deny or close automatically when proof or a report doesn’t come | Awkward | req.eligibility, req.change | The model has a person confirm each denial and stop. |
| E87, E88, E90 to 93 | Hold the interview, ask for proof, set the due date and send notices | Fits | req.interview, req.facts |  |
| E89 | Let the applicant ask for an appointment and choose a time | Awkward | eligibilityInterviewId | The worker sets the interview. |
| E96 | Show the policy beside the work | Fits | req.reference |  |
| E97 | Change a denial, with the reason | Fits | eligibilityResultId |  |
| E98, E100, E101 | List papers received, and flag a mismatch for review | Fits | req.facts |  |
| E99 | Check facts against other data as the application arrives | Awkward | factId | A match can be recorded as proof, but the connections are left out. |
| E102 to 105, E107, E108 | Work out what this application needs, and when it is ready to decide | Fits | benefitTypeId, req.eligibility |  |
| E106, E156 to 162 | Screen for drugs, and act on the result | Nowhere |  |  |
| E109, E110, E272 | Put urgent applications first | Fits | req.urgent |  |
| E111 to 122 | Ask for what is missing, deny if it never comes, hold the interview and handle a missed one | Fits | req.facts, req.interview |  |
| E124, E125, E128 to 131, E133 | Correct the application, keep what was first said, and check facts | Fits | req.interview, financialItemId |  |
| E126, E127 | Point out other programs the household may qualify for | Nowhere |  |  |
| E132, E134, E163, E164 | Record whether the person agrees to the work program’s terms, and set its orientation | Nowhere |  |  |
| E135 to 138 | Deny, tell the applicant and record each contact | Fits | req.decision, req.contact |  |
| E139 to 141, E144 to 153 | Test each rule, show the results, and send the decision | Fits | req.eligibility, req.decision |  |
| E142, E143 | Test income and assets, and show the result | Fits | eligibilityResultId |  |
| E154, E155 | Change how long the benefit lasts after a new decision | Fits | awardId |  |
| E165, E270 | Work out the expected amount and show it | Awkward | awardId | The amount is kept, but not how it was reached. |
| E166, E167, E173, E174 | Record incapacity, other exemptions and one-time help instead of a monthly benefit | Nowhere |  |  |
| E168, E349 | Keep the case file and its reports | Platform |  |  |
| E169 to 172, E246 | Refer the person to child support, child care, job training or help with domestic violence | Nowhere |  |  |
| E175, E187 to 196 | Work out shelter, medical, child care, child support and self-employment amounts | Awkward | financialItemId | Each amount is kept, but not what was taken off. |
| E176, E178, E179, E198, E199 | Record which income test applies and its result | Fits | eligibilityRuleId |  |
| E177, E180 to 182, E225 | Leave out income that doesn’t count, and take off what the rules allow | Awkward | financialItemId | An income line can’t say that it’s left out, or why. |
| E183 to 186, E235, E244, E262 | Track work hours, time limits and who must register for work | Nowhere |  | Left out on purpose. |
| E197, E201 to 205 | List bank accounts, insurance, property and other assets | Fits | financialItemId |  |
| E200, E341 | Track people who are ineligible, barred or under a penalty | Fits | disqualificationId, householdCountId |  |
| E206 | Connect to a service that finds assets | Nowhere |  | Left out on purpose. |
| E207 | Leave out property that doesn’t count | Awkward | financialItemId | A line can’t say that it’s left out, or why. |
| E208, E220, E236, E239 to 242 | Decide Medicare savings, nursing home and other medical programs | Nowhere |  |  |
| E209, E211, E214 to 219, E221 | Decide who is in each household, approve or deny by code, and take appeals | Fits | req.household, req.decision |  |
| E210, E212 | Count part of a spouse’s or parent’s income | Awkward | householdCountId | A person’s income counts or doesn’t, with no amount set aside for others. |
| E213 | Let the applicant choose the kind of interview | Fits | req.interview |  |
| E222, E223, E366 | Try out a budget before deciding | Nowhere |  |  |
| E224 | Send the notice of a change | Fits | req.change |  |
| E226, E237, E243, E248 | Record a special living situation, such as a shelter, a treatment center or foster care | Awkward | factId | It can be proved as a fact, but no field drives the rules. |
| E227 | Record that a household has no home | Fits | req.apply |  |
| E228, E229 | Check for prison and death records | Nowhere |  | Left out on purpose. |
| E230 | Deny the first month and approve the second | Nowhere |  |  |
| E231 to 233, E238 | Approve one month, 12 months or 36 months, or a new application after a denial | Fits | awardId, benefitTypeId |  |
| E245 | Let a victim of domestic violence get help twice in one month | Nowhere |  |  |
| E247, E336 | Record the language a household speaks | Fits | claimId |  |
| E249 | Pay someone else for the household | Fits | awardId |  |
| E250 to 254 | Decide for each person and the household, and send each notice | Fits | req.household, req.decision |  |
| E255 to 259 | Work out a full, partial, combined or late amount | Awkward | awardId | The amount is kept, but not how it was reached. |
| E260 | Split one benefit between the person and a treatment center | Nowhere |  |  |
| E261 | Decide the rules that aren’t about money | Fits | req.eligibility |  |
| E263 to 267 | Take back an overpayment or a penalty from the benefit | Fits | req.debt, awardId |  |
| E268, E269, E365 | Add a supplement or restore a lost benefit | Awkward | awardId | Back pay covers it, without a calculation for the earlier months. |
| E271 | Authorize the benefit | Fits | req.authorize |  |
| E273 to 276, E368 | Send accounts and amounts to the benefit card company | Nowhere |  | Left out on purpose. |
| E277 to 312 | Ask for a medical exemption from work, get records from clinics and decide | Nowhere |  | Left out on purpose. The list prints 11 of these items twice. |
| E313 | Produce each program’s forms | Fits | req.correspond |  |
| E314 | Record that a notice of rights was given and explained | Awkward | messageId | A message can be sent, but nothing says it was explained. |
| E315 to 317 | Send a report due halfway through, and say when it is incomplete | Nowhere |  |  |
| E318 | Send notice before stopping the benefit over a missing report | Fits | req.change |  |
| E320 | Know which sources the law treats as proof | Fits | req.facts |  |
| E321 to 325, E334 | Act on a change, ask for proof, and add or remove a person | Fits | req.renew, req.facts |  |
| E326, E342, E343 | Give special help after a disaster or in a pandemic | Nowhere |  |  |
| E327, E329, E357, E360 | Limits for a special project, staff roles and automatic steps | Platform |  |  |
| E330 | Pick cases to review | Fits | req.sample |  |
| E331 | Sign households up for low-cost phone service | Nowhere |  |  |
| E332 | Keep applications and messages | Fits | req.retain |  |
| E333 | Handle a complaint about service | Awkward | req.contact | The Contact center domain takes complaints. |
| E335 | Record disability to show that access is equal | Nowhere |  |  |
| E337, E347 | Keep notes, written by staff or by the system | Nowhere |  |  |
| E338 | Keep more than one address | Awkward | claimantId | There is one address. |
| E339 | Mark a case for case management | Platform |  |  |
| E340 | Manage a case of suspected fraud | Nowhere |  |  |
| E344 | Make special payments, such as for school clothes or heat | Nowhere |  |  |
| E345, E346 | Replace benefits for many households, and take back unused ones | Nowhere |  |  |
| E348, E350, E356 | Close a case, warn staff and keep a checklist of requests | Fits | req.task, req.caseload |  |
| E351, E352 | Check national lists for people barred or helped in another state | Nowhere |  | Left out on purpose. |
| E353 | Merge or split cases | Nowhere |  |  |
| E354 | Change every household’s amount at once, as for a cost-of-living increase | Nowhere |  |  |
| E355 | Make small changes to a closed case | Awkward | claimId | Nothing says what can change after closing. |
| E358, E359 | Hide sensitive files, and keep staff members’ own cases with supervisors | Fits | control.access |  |
| E362 | Stop or hold a payment when a worker doesn’t act on a warning | Nowhere |  |  |
| E363, E367 | Manage each household’s budget and send it for payment | Awkward | awardId | The amount is kept, but not how it was reached. |
| E364 | Use the benefit tables and income limits, and separate an older person | Fits | eligibilityRuleId, householdCountId |  |
| P1 to 15 | Take a report of possible fraud, match it to a person, and close it or look into it | Nowhere |  |  |
| P16 | Record what caused an overpayment | Fits | req.debtors |  |
| P17, P82 | Work out the overpayment | Awkward | debtId | It has the amount and the months, but not the calculation. |
| P18, P19, P97 | Set up each debt, and note it in the case file | Fits | req.debt |  |
| P20 to 29 | Decide whether it was on purpose, by a hearing, a signed waiver or a court | Nowhere |  | A bar records who decided it, but nothing leads to it. |
| P30, P31 | Watch for changes that suggest a wrong payment | Nowhere |  |  |
| P32 | Show the cause, the amounts and how old the debt is | Fits | debtId |  |
| P33 to 35 | Write off a debt, with a reason, and close it | Fits | balanceEntryId, waiverId |  |
| P36 to 45 | Take a debt back from later benefits or by a payment plan, with notice | Fits | req.debt, repaymentPlanId |  |
| P46 | Act when a debt is late | Fits | debtId |  |
| P47 to 53 | Find an underpayment and pay it back | Awkward | awardId | Back pay covers it, without a calculation for the earlier months. |
| P54 to 60 | Credit each amount taken back, and close the debt when it is paid | Fits | balanceEntryId |  |
| P61, P63 to 68 | Record a payment, apply it, show the balance and send a receipt | Fits | paymentReceivedId, balanceEntryId |  |
| P62 | Pay online | Fits | paymentReceivedId |  |
| P69 to 73 | Warn of a late debt, send it to Treasury and record what comes back | Fits | req.debt |  |
| P74, P107 | Flag a household that has a debt when its case is reviewed, and gather facts for a possible debt | Nowhere |  |  |
| P75, P79 to 81, P83 | Decide the debt, its program and cause, and correct its amount | Fits | debtId, balanceEntryId |  |
| P76 | Take reports of fraud, work out debts, and send notices and payment plans | Awkward | req.debt | Reports of fraud have no place. |
| P77, P85 to 90, P96, P99, P105 | Track each debt’s dates, letters and reports | Fits | req.debt, req.caseload |  |
| P78 | Keep notes on a debt | Nowhere |  |  |
| P84 | Check the national list of people barred | Nowhere |  | Left out on purpose. |
| P91 | Record that the person was offered a look at the records | Nowhere |  |  |
| P92 | Record refunds, compromises, bankruptcies and write-offs | Fits | balanceEntryId, waiverId |  |
| P93 | Keep records on schedule | Fits | req.retain |  |
| P94, P101, P103, P104 | Security policy, federal review and form fields | Platform |  |  |
| P95 | Skip a debt that is too small to collect | Nowhere |  |  |
| P98 | Name more than one adult who owes | Fits | req.debtors |  |
| P100 | Tie a debt to the review that found it | Awkward | qualityErrorId | The error is kept, but the debt doesn’t point to it. |
| P102 | Work out the share of what is collected that the state keeps | Nowhere |  |  |
| P106 | Limit who can send debts to Treasury | Fits | control.access |  |
| P108 | Track each overpayment with its months, cause and payments | Fits | debtId |  |
| P109, P110 | Hold collection during a bankruptcy or while benefits are being withheld | Fits | debtId |  |

## Delaware Health and Social Services, energy assistance services

Delaware buys partner agencies’ work here, not software. We scored four parts of the scope of work: general duties (G), suppliers (V), eligibility (E) and applications (A). The numbers are ours, in the order of the document.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| G1, G2, G5, G7, G8, G14 to 16, G24 to 31, G36 to 40 | Run the contract: plans, budgets, staff, training and emergency drills | Platform |  |  |
| G3 | Take applications, certify them and keep records | Fits | req.apply, req.eligibility |  |
| G4 | Mail 10,000 applications to last year’s households | Awkward | req.renew | Only a household whose benefit is running out gets one. |
| G6 | Check that no other agency has started this household’s application this year | Nowhere |  |  |
| G9, G10 | Ask another agency to help with applications | Awkward | req.route | A partner agency has no access of its own. |
| G11 to 13 | Reach out to people who could apply | Nowhere |  |  |
| G17 to 22 | Refer households to repair, cooling and other help, and count the referrals | Nowhere |  |  |
| G23 | Tell people about their right to a hearing | Fits | req.decision |  |
| G32 | Set an appointment in person when asked | Fits | req.interview |  |
| G33 | Answer an online applicant within 21 days | Awkward | benefitTypeId | There is a due date for the decision, not for the first answer. |
| G34 | Watch the weather, and say when a crisis program starts | Nowhere |  |  |
| G35 | Answer a crisis at any hour, within 24 hours | Nowhere |  |  |
| V1 | Hire subcontractors with a business license | Platform |  |  |
| V2 to 4, V6 to 8 | Sign an agreement with each supplier, and say who pays which one | Nowhere |  |  |
| V5 | Settle a crisis with the supplier | Awkward | taskId | A task can be set, but no record holds what the supplier agreed to. |
| V9 to 13 | Pay each supplier, and pay for delivered fuel only against its invoice | Nowhere |  |  |
| V14, V18 | Ask for unused money back, and return it to the state | Nowhere |  |  |
| V15, V16 | Explain a bill in another person’s name before paying it | Nowhere |  |  |
| V17, V19 | Compare accounts with each supplier, and look into differences | Nowhere |  |  |
| E1 to 3 | Apply the income limit and the residence rule | Fits | eligibilityRuleId |  |
| E4 | Check that the household pays an energy bill | Awkward | factId | It is a fact to prove, with no account behind it. |
| E5 to 8 | Put households with older people, disabled people or small children first | Nowhere |  |  |
| E9, E11, E12, E16, E18 | Ask for crisis help as well, and decide it faster | Fits | req.urgent, issueId |  |
| E10 | Treat dangerous weather as a crisis | Awkward | req.urgent | Nothing says that the weather rule is in force today. |
| E13 to 15 | Prove a shut-off, a notice or a payment arrangement | Awkward | factId | The date the service stops isn’t kept. |
| E17, E19 to 24 | Pay extra when prices or the weather turn severe and money allows | Nowhere |  |  |
| A1 | Take one application for every part of the program | Fits | req.apply |  |
| A2 | Record when an application came in, apart from when it was entered | Awkward | claimId | Only the date of receipt is kept. |
| A3 to 8 | Keep the signed application and proof of identity, status and address | Fits | documentId, factId |  |
| A9, A12 to 15, A17 to 22 | Keep bills, the lease and proof of each kind of income | Fits | financialItemId, factId |  |
| A10, A11 | Record the supplier, account number and account holder for each fuel | Nowhere |  |  |
| A16 | Have a person with no income say so and sign | Awkward | factId | A signed statement can prove it, but no line says that income is zero. |

## Indiana Housing and Community Development Authority, energy assistance software

We scored the list of features in Appendix E. The numbers are ours, in the order of the document.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 1 to 5 | Apply online, upload several pictures as one paper, and get a number | Fits | req.apply, documentId |  |
| 6 to 8 | Fill in dates, show papers without downloading them, and offer a phone app | Platform |  |  |
| 9 | Let intake staff keep notes on an application | Nowhere |  |  |
| 10, 20 | Show applicants where their application stands | Fits | req.selfserve |  |
| 11, 21 | Send letters and messages | Fits | req.correspond |  |
| 12 | Put the households most at risk first | Nowhere |  |  |
| 13 | Show staff that a household is in a crisis | Fits | req.urgent |  |
| 14, 15 | Set appointments, in person or by video | Fits | eligibilityInterviewId |  |
| 16 | Take a signature | Fits | req.apply |  |
| 17 | Accept a household that already gets certain benefits | Fits | req.eligibility |  |
| 18 | Collect income and its proof | Fits | financialItemId, factId |  |
| 19 | Work out income | Awkward | eligibilityResultId | It shows the amount used, but not how it was reached. |
| 22 to 24 | Reach suppliers, record accounts, and let suppliers and intake staff write to each other | Nowhere |  |  |
| 25 | Let suppliers reset their own passwords | Platform |  |  |
| 26 | Show statistics on applications | Fits | req.caseload |  |
| 27 | Show which grant pays | Awkward | disbursementId | Each payment has a fund, but nothing shows what each fund has left. |
| 28, 29 | Draw on more than one fund, and track what is spent | Nowhere |  |  |
| 30 | Connect to the state’s finance system | Fits | req.pay |  |
| 31, 34, 37 | Links to other systems, reports staff make themselves, and offline storage | Platform |  |  |
| 32 | Check the work of partner agencies | Nowhere |  |  |
| 33 | Meet federal reporting rules | Nowhere |  |  |
| 35 | Track counseling that helps a household need less energy | Nowhere |  |  |
| 36 | Repair or replace a heating system | Nowhere |  |  |

## Sources

- [Missouri, energy assistance business requirements](https://liheappm.ncat.org/assessment/docs/Example_System_Business_Requirements_MO.docx)
- [Alabama Department of Human Resources, Appendix F, Functional Requirements](https://dhr.alabama.gov/wp-content/uploads/2022/04/Appendix-F-Functional-Requirements.pdf)
- [Delaware Health and Social Services, HSS-25-025](https://bidcondocs.delaware.gov/HSS/HSS25025-LIHEAPDEAP-rfp.docx)
- [Indiana Housing and Community Development Authority, request for energy assistance software](https://secure.in.gov/ihcda/files/IHCDA-RFP-for-EAP-Software.pdf)
- [42 U.S.C. 8624](https://www.govinfo.gov/content/pkg/USCODE-2023-title42/html/USCODE-2023-title42-chap94-subchapII-sec8624.htm), paying suppliers, priority for some households and coordination with other help
- [7 CFR 273.3](https://www.govinfo.gov/content/pkg/CFR-2025-title7-vol4/xml/CFR-2025-title7-vol4-sec273-3.xml), one household at a time, and [7 CFR 273.16](https://www.govinfo.gov/content/pkg/CFR-2025-title7-vol4/xml/CFR-2025-title7-vol4-sec273-16.xml), who can find a violation
