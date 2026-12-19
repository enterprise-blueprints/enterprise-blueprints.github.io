# Testing the Federal retirement model against real procurements

Federal retirement became a core domain in December 2026. It covers the employing agency’s part of a retirement: counseling and written estimates, deposits for military service, preparing and certifying the application in OPM’s Online Retirement Application, closing the Individual Retirement Record and sending the package to OPM, answering OPM’s requests, disability retirement and OPM’s error report. We wrote it from the law, OPM’s guides and the oversight reports, then mapped four procurements onto it, item by item, using the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product or the contract, not the work. No domain model should hold these.

The verdicts describe the model as it stood before the test, at commit 88ae2e5. We found the documents after writing the model, so this test checks prediction as well as coverage.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| Internal Revenue Service, Retirement Support Services, draft performance work statement, 2032H525N00001 (June 2025) | 74 | 27 | 9 | 11 | 27 |
| Wisconsin Department of Employee Trust Funds, Pension Administration System, RFP ETE0061, Appendix 6B (October 2024), section 18 | 40 | 20 | 5 | 14 | 1 |
| Naval Surface Warfare Center Indian Head, On-Site Retirement Training Courses, statement of work, N00174-20-Q-0051 (2020) | 14 | 0 | 0 | 5 | 9 |
| Office of Personnel Management, Federal HRIT Modernization, draft performance work statement, FHRITM250001 (September 2025), three rows | 3 | 2 | 0 | 1 | 0 |
| **Total** | **131** | **49** | **14** | **31** | **37** |

The IRS asked for 80 contract retirement specialists to work beside its Retirement Planning and Support Center during the 2025 surge of voluntary early retirements and deferred resignations. Its work statement describes the agency’s part closely, and most of its work fits: receiving the application, checking the service, the certified summary, the estimate, military deposits and sending the package through the payroll provider to OPM. Its misses are work around the case: checking the retirement plan code and service computation date, asking other agencies for missing records, counseling on civilian deposits and on waiving military retired pay, and auditing employees’ retirement coverage before anyone applies. It also measures what the domain didn’t: retirees’ satisfaction, and packages sent to payroll before the retirement date.

Wisconsin’s trust fund pays its members’ pensions, so it plays OPM’s part, and its requirements show the domain’s edge. We scored section 18, Service Retirement, its 40 items on the move from employment to retirement. The member’s application, the employer’s certification and the employer’s report of final data fit, because those are the agency’s part here. The fourteen Nowhere items are the administrator’s own work: computing, paying, taxing and adjusting the annuity. Its misses inside the domain were a second staff review before certification, reminders, designations of beneficiary and appointments.

The Navy’s work statement buys two-day retirement planning courses for employees early, in the middle and late in their careers. The domain had only one-to-one counseling, so the courses scored Nowhere.

OPM’s draft was already scored for [Personnel administration](rfi-analysis-personnel.md) and [Position management](rfi-analysis-positions.md). Only three of its rows touch retirement: annuitants’ benefits, military deposits and benefit estimates.

## What we changed in the Federal retirement model

- **The eOPF, the plan code and missing records.** req.servicehistory now reads the SF-50s and service records in the employee’s eOPF through a new eOPF interface, checks the retirement plan code and the retirement service computation date against the service, and has the counselor ask an earlier agency or payroll office for missing records, with a due date. The retirement case gains the plan and the service computation date, and each service period gains its retirement code and the request for its records (IRS 3.2.2, 3.2.3, 3.2.9, 3.2.17).
- **Retirement coverage errors.** A new step, Check retirement coverage, has the counselor check the retirement plan of new and changed employees, and of anyone who asks, against their service. Under 5 CFR Part 839, an employee in the wrong plan for at least 3 years after 1986 gets a written notice of the error, their choices and the 6-month limit, and the records are corrected when they elect. A shorter error is corrected without an election, and an employee whose error doesn’t qualify gets a written decision with the right to appeal to the Merit Systems Protection Board. The new requirement req.coverage, the Coverage review record and a measure of new employees checked within 90 days hold it. The step leads into Personnel administration’s correction of the personnel action (IRS 3.2.15, 3.2.16, 3.2.21, 3.2.23).
- **Civilian deposits and redeposits.** req.counsel now shows the annuity with and without a deposit for civilian service that had no deductions, or a redeposit of a refund, and gives the employee OPM’s application, since both are paid to OPM (5 CFR 842.305, 5 U.S.C. 8422(i)). The domain still leaves out collecting them (IRS 3.2.18.4, 8.8).
- **Military retired pay.** req.deposit now has the counselor explain that service behind military retired pay counts only if the retired pay is waived, unless it was awarded for a combat-related disability or for reserve service, and records the waiver (5 CFR 842.306) (IRS 8.7).
- **Other coverage and the Thrift Savings Plan.** req.continuation now lists dental and vision, long-term care and flexible spending coverage and what happens to each. req.counsel now has the counselor explain the Thrift Savings Plan’s choices at separation and refer the employee to the plan, which pays it (IRS 8.10, 8.11).
- **Measures.** A new result measure counts retirees who rate the help they got as good or very good, from a question in the letter closing the case. A new driver counts packages certified to payroll by the retirement date, as the IRS aims for 90 to 95 percent (IRS 4.2, 4.4, 10.1).
- **A second review.** req.certifypackage now lets the agency require a second counselor, who didn’t prepare the package, to review it before certification (Wisconsin 18.05, 18.38).
- **Reminders, beneficiaries and appointments.** req.elections now reminds the employee every 7 days of what is still missing and lists the designations of beneficiary on file. req.counsel lets the employee book a counseling appointment, and the counselor’s case list shows them on a calendar (Wisconsin 18.23, 18.28, 18.31).
- **Retirement planning seminars.** A new process, Hold retirement planning seminars, has the benefits officer schedule seminars for early, middle and late careers, invite employees who become eligible within five years, and read each attendee’s evaluation. Spouses may attend, and the list of employees nearing retirement is used only to offer help. The new requirement req.seminars, the Seminar record and a measure of eligible employees who attended hold it (Navy 1–4 and 8, Wisconsin 18.35).

## What we left out

- **The administrator’s work.** Computing and adjusting the annuity, putting the retiree on the annuity payroll, interim and final payments, taxes, bank accounts and payment corrections are OPM’s work for federal employees, and Wisconsin’s trust fund’s for its members (Wisconsin 18.10–18.16, 18.26, 18.34, 18.36, 18.37, 18.40, IRS A.7). Wisconsin’s billing of employers for a closed police and fire plan is its own (18.39).
- **Voluntary early retirement and deferred resignation.** The IRS’s deadlines come from workforce reshaping programs, which the domain leaves out. They belong with separations and reductions in force, item 5.5 of the [port plan](enterprise-blueprints-port.md) (IRS 12.1, 12.2).
- **Thrift Savings Plan withdrawals.** The plan pays its participants directly. The counselor now explains the choices, but the withdrawal stays out (IRS A.4).
- **Reemployed annuitants.** Their salary offsets and benefits are a different case from retiring (OPM 99).
- **The contract.** Staffing, qualifications, meetings, reports, the contractor’s quality checks, security and the course logistics describe the contracts, not the work.

## Internal Revenue Service, Retirement Support Services

The IRS’s IT Strategy and Modernization office posted a request for information on June 26, 2025, with a draft performance work statement for its Retirement Planning and Support Center. The tasks are numbered 3.2.1 to 3.2.25, with no 3.2.22. We number the unnumbered sections after section 5 from 6 to 13, the deliverables in Table 5.1 from a to g, and Appendix A’s timeline A.1 to A.7.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 3.2.1 | Receive the application from OPM’s Online Retirement Application or the Government Retirement & Benefits platform | Fits | req.reviewapplication, component.orainterface |  |
| 3.2.2 | Receive the employee’s eOPF | Awkward | req.servicehistory | Service periods came from the personnel actions through payroll, with no way to read the eOPF’s documents. |
| 3.2.3 | Verify the retirement code and the retirement service computation date | Awkward | req.servicehistory | The service check named neither. |
| 3.2.4 | Review the service history | Fits | req.servicehistory |  |
| 3.2.5 | Prepare the certified summary of service and the estimate | Fits | req.certifyservice, req.counsel |  |
| 3.2.6 | Research the IRS’s own HR, payroll and estimate systems | Platform | — | Names the IRS’s products. |
| 3.2.7 | Review the application packet | Fits | req.reviewapplication |  |
| 3.2.8 | Determine eligibility for the retirement date, health benefits and life insurance | Fits | req.counsel, req.continuation |  |
| 3.2.9 | Ask payroll or other agencies for more information | Awkward | req.closerecord | Only closed retirement records from other payroll offices were asked for, not missing service records. |
| 3.2.10 | Email or write to the employee | Fits | req.correspond |  |
| 3.2.11 | Update the case tracking system | Fits | component.casework, life.retirement |  |
| 3.2.12 | Brief the employee on the retirement process | Fits | req.counsel |  |
| 3.2.13 | Work with the employee on missing or incomplete paperwork | Fits | req.elections, req.reviewapplication |  |
| 3.2.14 | Complete the agency’s forms | Fits | req.certifypackage |  |
| 3.2.15 | Find retirement coverage errors and recommend corrections under the coverage error rules and FERCCA | Nowhere | — |  |
| 3.2.16 | Analyze service, benefits, pay and personnel actions continually for errors in coverage or service credit | Nowhere | — |  |
| 3.2.17 | Write to other agencies about records that need correcting | Awkward | req.closerecord | As 3.2.9. |
| 3.2.18.1 | Calculate and brief the future annuity and other benefits | Fits | req.counsel | 3.2.18 introduces the five items under it and isn’t scored on its own. |
| 3.2.18.2 | Annuity estimates | Fits | req.counsel |  |
| 3.2.18.3 | Certified summaries of service | Fits | req.certifyservice |  |
| 3.2.18.4 | The effect of paying or not paying a civilian deposit or redeposit, with the application | Awkward | req.counsel | The estimate showed an unpaid military deposit only, and the domain left civilian deposits out. |
| 3.2.18.5 | Military deposits, with the application and how to pay | Fits | req.deposit |  |
| 3.2.19 | Send applications through the National Finance Center to OPM | Fits | req.closerecord, req.submit | The National Finance Center is the IRS’s payroll provider. |
| 3.2.20 | Work with OPM on final processing of retirement, deposit and redeposit applications | Fits | req.opmrequests |  |
| 3.2.21 | Audit new hires’ records to verify retirement coverage | Nowhere | — |  |
| 3.2.23 | Analyze service, benefits, pay and personnel actions continually for errors | Nowhere | — | Repeats 3.2.16. The work statement has no 3.2.22. |
| 3.2.24 | Describe outcomes rather than methods | Platform | — | A note from the template. |
| 3.2.25 | Two senior managers and 78 HR specialists | Platform | — |  |
| 4.1 | Close 90 percent of cases by a date | Platform | — | A contract target. |
| 4.2 | Customer satisfaction by Net Promoter Score from IRS surveys | Nowhere | — | The domain asked retirees nothing. |
| 4.3 | Meet OPM’s submission standards and internal timelines | Fits | measure.complete, measure.ontime |  |
| 4.4 | Send 90 to 95 percent of applications to payroll before the retirement date | Awkward | measure.ontime | The domain counted 32 days from signing, not the retirement date. |
| 5.1a | Orientation briefing within a week of award | Platform | — | We label the deliverables in Table 5.1 a to g. |
| 5.1b | Weekly meetings | Platform | — |  |
| 5.1c | Weekly progress reports | Platform | — |  |
| 5.1d | Random quality checks of the contractor’s work | Platform | — | Oversight of the contract. |
| 5.1e | Each package from receipt to completion | Fits | life.retirement | The deadline is to be decided. |
| 5.1f | Onboarding documents within two weeks | Platform | — |  |
| 5.1g | Ten correct packages a month for each contractor | Platform | — |  |
| 6.1 | A base year and four option years | Platform | — | We number the unnumbered sections from 6 on. |
| 6.2 | Working hours and place of performance | Platform | — |  |
| 6.3 | Travel | Platform | — |  |
| 7.1 | A PIV card and a laptop | Platform | — |  |
| 7.2 | Government information supplied and returned | Platform | — |  |
| 8.1 | Expert knowledge of CSRS, FERS and the benefit programs | Platform | — | Qualifications. |
| 8.2 | Three years of federal retirement work, equivalent to GS-0201-11 | Platform | — |  |
| 8.3 | Mid-level to senior specialists | Platform | — |  |
| 8.4 | Resolve retirement problems from the law | Platform | — |  |
| 8.5 | Counsel employees on their entitlements and obligations, using the eOPF | Fits | req.counsel |  |
| 8.6 | Determine eligibility and prepare estimates | Fits | req.counsel |  |
| 8.7 | Counsel on crediting military service, waiving military retired pay and the deposit | Awkward | req.deposit | Nothing said what to do about military retired pay. |
| 8.8 | Counsel on refunded civilian service and service without deductions, with the deposit or redeposit | Awkward | req.counsel | As 3.2.18.4. |
| 8.9 | Help prepare the application and send it to OPM in time | Fits | req.elections, req.submit |  |
| 8.10 | Counsel on Thrift Savings Plan benefits after retirement | Nowhere | — | The domain left the Thrift Savings Plan out. |
| 8.11 | Counsel on keeping health, life, dental and vision, long-term care and flexible spending coverage | Awkward | req.continuation | Only health and life insurance. |
| 8.12 | Use the agency’s estimate platform | Platform | — |  |
| 8.13 | Find the employee’s own errors and explain how to fix them | Fits | req.reviewapplication |  |
| 8.14 | Handle emotional or contested cases | Platform | — |  |
| 9.1 | Weekly monitoring and random quality review | Platform | — | Reporting on the contract. |
| 9.2 | Weekly updates to the COR | Platform | — |  |
| 10.1 | Net Promoter Score | Nowhere | — | Repeats 4.2. |
| 10.2 | Case closure rate | Platform | — | Repeats 4.1. |
| 11.1 | Background investigations for contractor staff | Platform | — |  |
| 11.2 | Interim access | Platform | — |  |
| 12.1 | Voluntary early retirement and separation incentive deadlines in May and June 2025 | Nowhere | — | The domain leaves voluntary early retirement offers out. |
| 12.2 | Deferred resignation deadlines in September and December 2025 | Nowhere | — |  |
| 13.1 | Contract terms and FAR clauses | Platform | — |  |
| A.1 | Send the package to payroll electronically 7 to 18 days after the retirement date, once the final time and attendance is in | Fits | req.closerecord |  |
| A.2 | Final salary 2 to 3 weeks after the retirement date | Fits | req.closerecord, component.payroll |  |
| A.3 | Payroll completes its records and forwards the package to OPM within 30 to 60 days | Fits | req.submit | Longer than the 32 days the OPM Inspector General names. |
| A.4 | Thrift Savings Plan withdrawal after 31 days | Nowhere | — |  |
| A.5 | Lump sum for unused annual leave 5 to 7 weeks after | Fits | req.closerecord |  |
| A.6 | OPM assigns a claim number and pays an interim annuity | Fits | life.retirement |  |
| A.7 | OPM finalizes the annuity and adjusts for interim payments | Nowhere | — | OPM’s own work. |

## Wisconsin Department of Employee Trust Funds, Pension Administration System

Wisconsin’s Department of Employee Trust Funds wants one pension administration system for the Wisconsin Retirement System. Appendix 6B lists its functional requirements in 21 processes. We scored section 18, Service Retirement, items 18.01 to 18.40. The other sections, such as death benefits, service purchase and the general ledger, are the administrator’s own work.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 18.01 | Submit the application and documents online, by email or by mail, with a confirmation | Fits | req.elections, component.ora |  |
| 18.02 | A guided application, filled in from the record, showing early retirement reductions, with an electronic signature | Fits | req.initiate, req.elections, req.counsel |  |
| 18.03 | Check eligibility, dates, deadlines and completeness | Fits | req.elections, req.counsel |  |
| 18.04 | Send the application to each employer to certify, hiding tax and bank details | Fits | req.certifyservice, req.certifypackage | This is the agency’s part. A second employer’s record is req.closerecord. |
| 18.05 | Workflows that start on receipt, by retirement date, with a checklist and a review by another staff member | Awkward | req.certifypackage | No second review before the package is certified. |
| 18.06 | Check eligibility, timeliness, debts and lump sums against business rules | Fits | req.reviewapplication | The agency checks the application. Deciding eligibility and the payment date is OPM’s work. |
| 18.07 | A letter asking for more, with a checklist | Fits | req.correspond, req.reviewapplication |  |
| 18.08 | Help, answers to common questions and the member’s own data in the portal | Fits | screen.myretirement, req.contact |  |
| 18.09 | Employers report retirees’ data, singly or in batches, with validation | Fits | req.closerecord, req.submit |  |
| 18.10 | Different workflows for a lump sum and a monthly benefit | Nowhere | — | The administrator’s payment. |
| 18.11 | Review and adjust benefit calculations | Nowhere | — | OPM’s computation. |
| 18.12 | Enter the election, bank and tax details on the annuity payroll | Nowhere | — |  |
| 18.13 | Interim and final payments | Nowhere | — |  |
| 18.14 | Put the member on the benefit payroll | Nowhere | — |  |
| 18.15 | Yearly minimum and maximum annuity amounts | Nowhere | — |  |
| 18.16 | Adjust payments made in error | Nowhere | — |  |
| 18.17 | Letters filled in from the member’s data | Fits | req.correspond |  |
| 18.18 | An automated checklist for the member and the staff | Fits | req.elections, req.certifypackage |  |
| 18.19 | A future retirement date processed in its payroll cycle | Fits | req.closerecord |  |
| 18.20 | Barcodes on forms | Platform | — |  |
| 18.21 | Members review their data and contributions when applying | Fits | req.certifyservice |  |
| 18.22 | Show the application’s status | Fits | req.submit |  |
| 18.23 | Reminders to members after a number of days | Awkward | req.elections | Nothing reminded the employee of what was still missing. |
| 18.24 | Show the options available | Fits | req.counsel |  |
| 18.25 | Track sick leave | Fits | req.counsel |  |
| 18.26 | Original and changed benefit amounts | Nowhere | — |  |
| 18.27 | Store the option elected | Fits | req.elections |  |
| 18.28 | Choose beneficiaries on file | Awkward | req.elections | The checklist didn’t name designations of beneficiary. |
| 18.29 | Check beneficiaries’ and former spouses’ data before payment starts | Fits | req.elections |  |
| 18.30 | A calculation summary for the member | Fits | req.counsel |  |
| 18.31 | Calendar reminders for appointments and due dates | Awkward | req.counsel | Counseling had no appointments. |
| 18.32 | Flag exceptions on an account | Fits | req.caseload |  |
| 18.33 | Alerts for court orders, disability applications and unfinished service purchases | Fits | req.elections, req.deposit, req.agencyfiled |  |
| 18.34 | Taxable and non-taxable parts of the annuity | Nowhere | — |  |
| 18.35 | Reports of members nearing retirement | Nowhere | — | Nothing looked ahead to employees nearing eligibility. |
| 18.36 | Pre-note bank accounts | Nowhere | — |  |
| 18.37 | International payments | Nowhere | — |  |
| 18.38 | Review steps where the office wants them | Awkward | req.certifypackage | As 18.05. |
| 18.39 | Bill employers for a closed police and fire plan | Nowhere | — | Wisconsin’s own plan. |
| 18.40 | Close the account when the member becomes an annuitant | Nowhere | — |  |

## Naval Surface Warfare Center Indian Head, On-Site Retirement Training Courses

The Navy’s workforce development branch bought instructor-led retirement planning courses for its civilian employees. The work statement’s paragraphs aren’t numbered, so we number them from 1, leaving out the background.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 1 | Instructor-led retirement courses for up to 60 employees, with their spouses | Nowhere | — | We number the work statement’s paragraphs from 1. |
| 2 | Topics: eligibility, the Thrift Savings Plan, insurance, Social Security, survivor benefits, phased retirement, creditable service and deposits | Nowhere | — |  |
| 3 | Early-, mid- and late-career courses | Nowhere | — |  |
| 4 | CSRS only in the late-career course | Nowhere | — |  |
| 5 | Two eight-hour days, with remote attendance | Platform | — |  |
| 6 | Workbooks and handouts | Platform | — |  |
| 7 | On site at Indian Head and Picatinny | Platform | — |  |
| 8 | Evaluation forms for each course | Nowhere | — |  |
| 9 | A summary of the evaluations for the Navy | Platform | — | A contract report. |
| 10 | A curriculum ready by July 2020 | Platform | — |  |
| 11 | Up to five of each course a year | Platform | — |  |
| 12 | A base year and four option years | Platform | — |  |
| 13 | Supplies and facilities from the Navy | Platform | — |  |
| 14 | Instructors must be U.S. citizens | Platform | — |  |

## Office of Personnel Management, Federal HRIT Modernization

These are the three rows of Appendix A, area A5 (Compensation and Benefits), that touch retirement. The rest of the draft was scored in the Personnel and Positions tests.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 99 | Process annuitants’ benefits, such as salary offsets and health and life insurance | Nowhere | — | Reemployed annuitants, which the domain leaves out. |
| 122 | Payroll back-office services, including military deposits | Fits | req.deposit | The rest of the row is payroll’s. |
| 140 | Model and calculate estimated benefit payments | Fits | req.counsel |  |

## Sources

- [Retirement Support Services, 2032H525N00001](https://sam.gov/opp/c17a5e7deccb4c57b7863954b7fb5b68/view): Internal Revenue Service, request for information with the draft performance work statement, posted June 26, 2025.
- [RFP ETE0061, Appendix 6B, Functional Requirements](https://etf.wi.gov/sites/default/files/2024-10/Appendix%206B%20-%20Functional%20Requirements%20for%20Reading_0.pdf): Wisconsin Department of Employee Trust Funds, Pension Administration System, October 2024.
- [On-Site Retirement Training Courses, N00174-20-Q-0051](https://sam.gov/opp/6656c64e8baa4929b8b966d620463c9c/view): Naval Surface Warfare Center Indian Head Explosive Ordnance Disposal Technology Division, statement of work, 2020.
- [Federal Human Resources Information Technology (HRIT) Modernization, FHRITM250001](https://sam.gov/opp/1ce407dde4644e1c98fc3323b35b045e/view): Office of Personnel Management, draft performance work statement dated September 30, 2025.
- [5 CFR Part 839, correction of retirement coverage errors under FERCCA](https://www.ecfr.gov/current/title-5/chapter-I/subchapter-B/part-839), [5 CFR 842.305, deposits for civilian service](https://www.ecfr.gov/current/title-5/section-842.305), [5 CFR 842.306, military service](https://www.ecfr.gov/current/title-5/section-842.306) and [5 U.S.C. 8422](https://www.law.cornell.edu/uscode/text/5/8422), read December 18, 2026.
