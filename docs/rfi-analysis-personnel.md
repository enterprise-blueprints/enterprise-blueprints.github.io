# Testing the Personnel administration model against real procurements

Personnel administration became a core domain in December 2026. It covers the requests employees and supervisors bring to an agency’s human resources office: reasonable accommodation, telework, awards, within-grade increases, details and temporary promotions, donated leave, family and medical leave, and the personnel actions that carry them out. We wrote it from the regulations and OPM’s *Guide to Processing Personnel Actions*, then mapped three procurements onto it, item by item, using the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product or the contract, not the work. No domain model should hold these.

The verdicts describe the model as it stood before the test, at commit 7f765b9. A note says where a later change fixed an item. We found the three documents after writing the model, so this test checks prediction as well as coverage.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| Department of Transportation, Reasonable Accommodations Support Services, draft statement of work, 693JK4_Dot_RA (March 2026) | 50 | 13 | 7 | 0 | 30 |
| Office of Personnel Management, Federal HRIT Modernization, draft performance work statement, FHRITM250001 (September 2025), 71 rows of Appendix A | 71 | 33 | 17 | 12 | 9 |
| Illinois State Treasurer, Human Resource Management Information System, RFP 370-800-27-028 (September 2026), sections III.B, D and H | 26 | 5 | 1 | 19 | 1 |
| **Total** | **147** | **51** | **25** | **31** | **40** |

The Department of Transportation buys analysts, not software, but its work statement describes the accommodation work closely: confirm the person is covered, get medical documentation only when it is needed, ask the supervisor about the job’s essential functions, and write a recommendation within 20 business days. Nothing in it fell outside the model, but seven items stretched it. The draft recorded no law behind a request, no essential functions and no contacts, and assumed the coordinator decides. At Transportation, as at many agencies, an analyst recommends and an official decides. Most of the rest is the contract itself: staff, invoices and reports.

OPM’s draft is for one human capital platform for the whole government. Its Appendix A has 245 requirements in nine areas. The [Positions test](rfi-analysis-positions.md) scored the 18 in area A1.3. Here we scored all 50 in area X1, Personnel Action Request Processing, and the 21 rows elsewhere that ask for telework, leave, awards, step increases, details, self-service and the eOPF. Personnel actions fit well, because the draft was written from the same guide. The misses are how actions interact over time: corrections that must carry forward, two actions on one day, codes that change, and awards entered by the hundred. Telework missed remote work and its effect on pay.

Illinois’s Treasurer wants a small office’s HR system. We scored the three sections that touch this domain: employee records, timekeeping and leave, and benefit time. Most of it is timekeeping and ordinary leave balances, which the domain leaves to the personnel and payroll system, so it scores mostly Nowhere. That shows where the domain’s edge is, rather than a gap to fill.

## What we changed in the Personnel administration model

- **The law behind an accommodation.** req.interactive now has the coordinator record first which law covers the request, since each has its own test. A disability falls under the Rehabilitation Act. A known limitation from pregnancy, childbirth or a related condition falls under the Pregnant Workers Fairness Act, and it need not be a disability. A religious practice falls under Title VII and needs no medical information. The accommodation request gains a basis (Transportation C.1).
- **Essential functions and contacts.** The supervisor’s description of the job’s essential functions, and each contact and document the coordinator reviews, now go into the file. The coordinator weighs whether an accommodation lets the person do those functions, take part in hiring or enjoy the same benefits of employment (D.2, E.1, F.1a).
- **Applicants.** req.recognize now has a hiring official log an applicant’s request, such as for an accessible interview, so the coordinator decides it before that hiring step (E.1).
- **A recommendation before the decision.** req.radecide now covers agencies where a coordinator, analyst or contractor recommends and an official decides. The recommendation sets out the process, the facts, the limitations and essential functions, a clear recommendation and alternatives with why each would work. The request record gains the recommendation, who made it and when (C.3b, F.1b, F.1c).
- **Corrections carry forward.** req.correct now corrects, or cancels and replaces, every later action that no longer reflects a correction, in date order, as Chapter 32 of OPM’s guide requires (OPM 199, 201).
- **How an action is prepared.** req.prepare now uses the codes, authorities and remarks in force on the action’s effective date. It sets the pay rate determinant, such as grade or pay retention, and the order of two actions on the same day. req.sf52 asks only for the data the chosen action needs (198, 202, 214, 220).
- **Awards by the batch.** req.awardapprove now lets HR enter performance awards for many employees after the rating cycle. Each one is checked against its rating, the limit and the funds, the batch is approved and signed together, and each is paid and reported as its own award (17, 213, 224).
- **Remote work and the official worksite.** req.telerequest now lets an employee ask for remote work. Under 5 CFR 531.605, an employee who won’t be at the regular worksite at least twice each pay period works from an official worksite at the alternate site. req.agreement now has HR process a personnel action changing the duty station, which sets locality pay, and change it back when the arrangement ends. req.telereview sends eligibility and agreements to the payroll system for OPM’s annual telework report. The telework record gains the arrangement, the official worksite and the action, and the glossary gains *remote work* (109, 111, 112, 113).
- **Step increase due dates.** req.wgidue now moves the due date when nonpay time exceeds what a waiting period credits. Under 5 CFR 531.406 that is 2, 4 or 6 workweeks, depending on the step (137).
- **Reimbursable details.** req.temprequest now records whether a detail to another agency is reimbursable, and the temporary assignment record gains that field (164).

## What we left out

- **Ordinary leave and timekeeping.** Accruals, balances, time-off requests, timecards, schedules and advanced leave belong to time and attendance and the personnel and payroll system (Illinois D.1–D.8 and H, OPM 108 and 121). The domain keeps only the leave programs that need a decision: donated leave, family and medical leave, and paid parental leave. A time and leave domain could take the rest.
- **Benefits, pay administration and retirement.** These include life insurance elections, benefits ending after a year without pay, allowances on a move, grossed-up awards and reemployed annuitants (OPM 102, 120, 129, 205, 222, 230).
- **The payroll system’s own self-service.** Address, tax, bank and savings plan changes are made there (OPM 210, 212, Illinois B.4).
- **Recruitment, retention and relocation incentives** (OPM 229). These are real personnel requests, with a service agreement and payments. We added them after the test, as the process “Pay an incentive to recruit, relocate or retain”.
- **Reorganizations, bargaining units and workforce reporting.** These belong to Position management (OPM 203, 208, Illinois B.6). Grievances and union interactions belong to labor relations. Since then, in format 0.57.0, the Labor relations domain covers them.
- **Continuation of pay and work schedules.** Continuation of pay is part of a workers’ compensation claim, and alternative work schedules are timekeeping (OPM 109).
- **An HR help desk agent.** OPM 46 wants an agent that answers employees’ questions from their record and starts requests. The domain’s request picker is the entry point for requests. Answering questions is a help desk, like the Contact center.
- **Transportation’s contract terms.** Its staffing, qualifications, invoices, reports and conflict-of-interest rules describe the contract, not the work.

## Department of Transportation, Reasonable Accommodations Support Services

Transportation’s Departmental Office of Civil Rights asked industry about a five-year contract for analysts who review accommodation requests for disability, religion, and pregnancy and childbirth. The work statement letters two sections C. We label the qualifications Q, and the two items numbered 3 in the review section 3a and 3b.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| B.1 | A program manager receives, confirms and tracks every assignment | Platform | — | The contractor’s own management. |
| B.2 | Manage the contract staff’s daily schedules | Platform | — |  |
| B.3 | Supervise the contract staff and relay the COR’s feedback | Platform | — |  |
| B.4 | Project funding needs each month | Platform | — |  |
| B.5 | Send a pre-draft invoice by the 15th | Platform | — |  |
| B.6 | Answer the company’s questions about payment and funding | Platform | — |  |
| B.7 | Stay available during core hours | Platform | — |  |
| Q.1 | Five years as an attorney or three in HR with accommodation experience | Platform | — | Qualifications, labelled Q because the work statement letters two sections C. |
| Q.2 | Expertise in the laws on accommodation | Platform | — |  |
| Q.3 | Knowledge of assistive technology | Platform | — |  |
| Q.4 | Expertise in reviewing medical documentation | Platform | — |  |
| Q.5 | Administrative support, research and routine letters | Platform | — |  |
| Q.6 | Follow the agency’s procedures | Platform | — |  |
| Q.7 | Interpersonal and writing skills | Platform | — |  |
| Q.8 | Keep strict confidentiality | Platform | — |  |
| C.1 | Decide whether the requester qualifies under the Rehabilitation Act, Title VII or the Pregnant Workers Fairness Act | Awkward | req.interactive | The domain covered all three laws, but no step recorded which law applied or tested it first. Fixed. |
| C.2 | Decide whether medical documentation is needed | Fits | req.interactive | Only where the need isn’t obvious. |
| C.3a | Send a request for medical information from the agency’s model | Fits | req.correspond, req.interactive | The work statement numbers two items 3; we label them 3a and 3b. |
| C.3b | Fold the medical information into a letter recommending approval, an alternative, denial or more information | Awkward | req.radecide | The coordinator decided; nothing held a recommendation made for someone else to decide. Fixed. |
| C.4 | Tell the agency in writing what more information to ask for | Fits | req.interactive | The coordinator may ask for more when it falls short. |
| D.1 | Ask the supervisor about the essential functions within 2 business days | Fits | req.interactive | The 2 days is the contract’s own deadline. |
| D.2 | Record the essential functions and operational concerns in the file | Awkward | record: accommodationId | The request had no place for them. Fixed. |
| E.1 | Weigh whether the person is covered, whether the accommodation lets them do the job, take part in hiring or enjoy the benefits of employment, and the alternatives | Awkward | req.interactive, req.recognize | The scope mentioned applicants, but no requirement covered them or the benefits of employment. Fixed. |
| E.2 | Work through the interactive process with the manager and the employee | Fits | req.interactive |  |
| E.3 | Name the functional limitations and every effective accommodation | Fits | req.interactive, req.radecide | An approval may differ from the request if it is effective. |
| F.1 | Send the recommendation within 20 business days | Fits | req.task | The agency’s time limit, counted from the first request. |
| F.1a | Describe the process followed, the interactions and what was reviewed | Awkward | req.interactive | Contacts weren’t recorded. Fixed. |
| F.1b | Summarize the facts, the medical and functional findings and the essential functions | Awkward | req.radecide | Fixed with the recommendation. |
| F.1c | Make a clear recommendation | Awkward | req.radecide | Fixed. |
| F.1d | Propose alternatives with why each would work | Fits | req.radecide |  |
| G.1 | Report the contract staff’s hours and assignments every two weeks, month, quarter and year | Platform | — | Contract reporting. |
| G.2 | Report invoices and funds by line item | Platform | — |  |
| H.a | Comply with the disability and employment laws | Platform | — |  |
| H.b | Keep medical and personnel information confidential | Fits | control.medical |  |
| H.c | Store and send information securely | Fits | control.medical, component.medicalfile |  |
| H.d | Let only authorized people see case material | Fits | control.access |  |
| H.e | Be impartial, accurate and sound | Platform | — |  |
| H.f | Meet the deadlines unless an extension is approved in writing | Platform | — | The contract’s extensions, not the employee’s. |
| H.g | Complete a case file for each assignment | Fits | component.personnelfile, component.medicalfile |  |
| I.a | The agency hands over the request file | Platform | — | Government-furnished information. |
| I.b | The agency gives contact details for the requester and supervisor | Platform | — |  |
| I.c | The agency gives its policies | Platform | — |  |
| I.d | The agency gives each analyst a laptop and PIV card | Platform | — |  |
| V.1 | Report the agency’s delays within 3 days | Platform | — |  |
| V.2 | Ask the COR to extend a decision letter’s due date | Platform | — |  |
| VIII.1 | Stop work on a conflict of interest | Platform | — | The contract’s staff rules. |
| VIII.2 | The COR may have an analyst removed | Platform | — |  |
| IX.1 | Restrict, lock and encrypt the case file | Fits | control.medical, control.access |  |
| IX.2 | Return records and certify their destruction for each closed case | Platform | — | The contractor’s copies; the agency’s file follows control.retention. |
| X.1 | Modifications and cancellations | Platform | — |  |

## Office of Personnel Management, Federal HRIT Modernization

OPM’s draft work statement is for a FedRAMP-authorized core human capital platform for about 2 million employees, with requirements in Appendix A numbered 1 to 245. We scored every row in area X1, Personnel Action Request Processing (196–245), and the 21 rows in other areas that ask for this domain’s work. The rest belong to other domains or to the platform.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 17 | Mass transactions such as pay increases, reorganizations and awards | Awkward | req.awardapprove | Group awards fit; many awards at once did not. Fixed for awards; reorganizations belong to Position management. |
| 46 | A chatbot or agent as the entry point for employees’ requests and questions | Awkward | screen.ask | The request picker is the entry point. An HR help desk agent is left out. |
| 54 | Digital signatures on the SF-50, SF-52 and other forms | Fits | req.sf52 |  |
| 98 | A supervisor’s home page with the team and approvals such as telework | Fits | screen.team | Time and attendance approvals belong to timekeeping. |
| 100 | Count an intermittent employee’s days worked toward a step increase | Fits | req.wgidue, component.payroll | The payroll system counts them. |
| 102 | Performance awards grossed up for tax | Nowhere | — | A payroll calculation. |
| 107 | Reports on leave and leave donation | Fits | component.leave, measure.leavedecided |  |
| 108 | Track every kind of leave, including donated, investigative, organ donor and parental leave | Awkward | process.leave, process.fmla | Donated, family and medical, and paid parental leave fit. The rest is ordinary leave, left out. |
| 109 | Telework and remote work agreements, continuation of pay and schedule changes | Awkward | process.telework | Remote work was missing. Fixed. Continuation of pay and work schedules are left out. |
| 110 | Keep several duty addresses, including approved alternate worksites | Fits | record: teleworkId |  |
| 111 | Automate approval of telework and remote work, with notices | Awkward | req.agreement | Fixed with remote work. |
| 112 | Keep telework indicator codes | Awkward | req.telereview | Fixed: eligibility and agreements go to the payroll system for reporting. |
| 113 | Telework and remote work requests, term limits, locations and pay differences | Awkward | req.telerequest, req.agreement | The official worksite and locality pay were missing. Fixed. |
| 120 | Gross up spot awards so the employee receives the full amount | Nowhere | — | A payroll calculation. |
| 121 | Advance leave without a balance | Nowhere | — | Ordinary leave. |
| 129 | Warn HR when 365 days without pay end health and life insurance | Nowhere | — | Benefits. |
| 130 | Count days worked to tell HR a step increase is due | Fits | req.wgidue | The health insurance half is benefits. |
| 137 | Move a step increase’s due date by the rules | Awkward | req.wgidue | Nonpay time didn’t move the date. Fixed. |
| 164 | Report employees on detail and reimbursable salaries | Awkward | record: assignmentId | Details fit; reimbursement wasn’t recorded. Fixed. |
| 171 | Exchange personnel records with EHRI and the eOPF | Fits | component.ehri, component.eopf |  |
| 172 | The eOPF’s three XML feeds | Platform | — | The interface’s format. |
| 196 | Generate personnel actions for the major kinds of transaction with little data entry | Fits | process.action |  |
| 197 | Nature of action codes for position changes, details, retirements and organization changes | Fits | req.prepare, process.temporary |  |
| 198 | Effective dates on the codes, authorities and remarks | Awkward | req.prepare | Fixed: the codes in force on the action’s effective date. |
| 199 | A retroactive correction changes every later action | Awkward | req.correct | Fixed. |
| 200 | Detail an employee without changing their home organization | Fits | req.temprequest |  |
| 201 | Carry a correction forward through later actions automatically | Awkward | req.correct | Fixed. |
| 202 | Let the requester change only the fields the action needs | Awkward | req.sf52 | Fixed. |
| 203 | Bargaining unit status and union interactions | Nowhere | — | Position data and labor relations. |
| 204 | Record effective dates and timestamps, and process corrections in order | Fits | control.history, req.correct |  |
| 205 | Life insurance elections and life events | Nowhere | — | Benefits. |
| 206 | Print the SF-50 to PDF | Fits | req.notifyaction |  |
| 207 | Fill and file SF-50s in the eOPF | Fits | component.eopf |  |
| 208 | Move many positions at once for a reorganization | Nowhere | — | Position management’s reorganization requests. |
| 209 | Approve, deny or delay step increases, with notices | Fits | process.wgi |  |
| 210 | Self-service changes to tax forms, address, bank, savings plan and demographics | Nowhere | — | The personnel and payroll system’s own self-service. |
| 211 | Pay tables, and intermittent days worked for step increases | Fits | component.payroll, req.wgidue |  |
| 212 | Send self-service changes to payroll | Nowhere | — | As 210. |
| 213 | Mass actions such as awards and reorganizations, and mass ratings | Awkward | req.awardapprove | Fixed for awards. Ratings belong to performance management. |
| 214 | Several actions for one employee on the same day, in the agency’s order | Awkward | req.prepare | Fixed. |
| 215 | Enter actions ahead and apply them on their effective date | Fits | req.approveaction |  |
| 216 | Keep the authority, nature of action and remarks consistent with the guide | Fits | req.prepare, component.codingagent |  |
| 217 | Every legal authority code, plus the agency’s own | Fits | req.prepare |  |
| 218 | Enter actions at any time in the pay period | Platform | — |  |
| 219 | Process actions for each pay schedule’s rules | Fits | req.prepare |  |
| 220 | Grade and pay retention | Awkward | req.prepare | Fixed: the specialist sets the pay rate determinant. |
| 221 | Update pay data automatically when the pay rate determinant changes | Platform | — |  |
| 222 | Change allowances and differentials when an employee moves | Nowhere | — | Pay administration. |
| 223 | Send codes, SF-50 data and benefits correctly to the eOPF | Fits | component.eopf, req.notifyaction |  |
| 224 | Electronic signatures on mass actions | Awkward | req.awardapprove | Fixed for awards. |
| 225 | Reassign work from one user to another | Fits | req.task |  |
| 226 | Authorized users request retroactive actions | Fits | req.sf52, req.correct |  |
| 227 | Automatic actions on anniversary dates | Fits | process.wgi |  |
| 228 | Track admonishments, reprimands, grievances and suspensions | Fits | step.prepare-action | Tracked in Workplace misconduct, whose last step leads here. |
| 229 | Recruitment, retention and relocation incentives | Nowhere | — | Added after the test: process.incentive. |
| 230 | Track reemployed annuitants | Nowhere | — | Retirement. |
| 231 | OPM’s Human Capital Information Model data elements | Platform | — |  |
| 232 | Keep OPM’s and the agency’s remarks | Fits | req.prepare |  |
| 233 | Suggest the remarks that apply | Fits | req.prepare, component.codingagent |  |
| 234 | Fill every block of the SF-50 and SF-52 | Fits | req.sf52, req.notifyaction |  |
| 235 | Follow the agency’s instructions for SF-52 blocks | Fits | req.sf52 |  |
| 236 | Enter future-dated actions | Fits | req.approveaction |  |
| 237 | Agency forms with electronic signatures | Platform | — |  |
| 238 | OPM forms with electronic signatures | Platform | — |  |
| 239 | Build agency forms | Platform | — |  |
| 240 | Change data that needs no personnel action | Platform | — |  |
| 241 | Mass updates with preview and rollback | Platform | — |  |
| 242 | The reason for and date of a separation | Fits | req.sf52, req.notifyaction |  |
| 243 | Approval steps by the guide and the agency’s procedures | Fits | req.approveaction |  |
| 244 | Track step increases by the regulation | Fits | process.wgi |  |
| 245 | Performance awards and their actions | Fits | process.awards |  |

## Illinois State Treasurer, Human Resource Management Information System

The Treasurer’s office, with about 270 users, wants one HR system for records, timekeeping, onboarding, performance and reporting. We scored section III.B (core HR and employee data), III.D (timekeeping and workforce management) and III.H (benefit time management). Onboarding belongs to Hiring. Performance and the timekeeping system are outside this domain, and the later sections describe the product.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| B.1 | One system of record for employee data | Fits | component.payroll |  |
| B.2 | Addresses, demographics, salary history, union data and titles | Fits | component.payroll |  |
| B.3 | Custom fields | Platform | — |  |
| B.4 | Self-service profile updates and documents | Nowhere | — | The personnel and payroll system’s self-service. |
| B.5 | Manage records and retrieve HR documents | Fits | component.payroll, component.eopf |  |
| B.6 | Headcount, turnover and demographics | Nowhere | — | Workforce reporting. |
| D.1 | Timekeeping, scheduling and attendance | Nowhere | — | Timekeeping. |
| D.2 | Managers see timecards | Nowhere | — |  |
| D.3 | Flag missed punches and overtime | Nowhere | — |  |
| D.4 | Build work schedules | Nowhere | — |  |
| D.5 | Track vacation, sick and personal leave accruals | Nowhere | — | Ordinary leave. |
| D.6 | Request time off with manager approval | Nowhere | — | Ordinary leave. |
| D.7 | Show leave balances | Nowhere | — |  |
| D.8 | Calculate accruals | Nowhere | — |  |
| D.9 | Track family and medical leave | Fits | req.fmlacertify, req.fmlaschedule |  |
| H.1a | Employees see current and past balances | Nowhere | — |  |
| H.1b | Project future accruals | Nowhere | — |  |
| H.1c | History of every leave transaction | Nowhere | — |  |
| H.1d | Accrual, cap and carryover rules | Nowhere | — |  |
| H.1e | Request time off in self-service | Nowhere | — |  |
| H.1f | A calendar of absences across teams | Awkward | screen.teamleave | It shows family and medical leave and donated leave, not every absence. |
| H.2a | Accumulate hours earned and used | Nowhere | — |  |
| H.2b | Post benefit hours at year end | Nowhere | — |  |
| H.2c | Carry entries into the next year | Nowhere | — |  |
| H.2d | Track vacation earning schedules | Nowhere | — |  |
| H.2e | Track family and medical leave used | Fits | req.fmlaschedule |  |

## Sources

- [Reasonable Accommodations Support Services, 693JK4_Dot_RA](https://sam.gov/opp/3b0902337f404e5a897243051caa2788/view): Department of Transportation, Office of the Secretary, sources sought notice with the draft statement of work, posted March 30, 2026.
- [Federal Human Resources Information Technology (HRIT) Modernization, FHRITM250001](https://sam.gov/opp/1ce407dde4644e1c98fc3323b35b045e/view): Office of Personnel Management, presolicitation with the draft performance work statement dated September 30, 2025.
- [Human Resource Management Information System, RFP 370-800-27-028](https://illinoistreasurer.gov/wp-content/uploads/2026/09/RFP-Human-Resource-Management-Information-System-370-800-27-028.pdf): Illinois State Treasurer, September 1, 2026.
- [5 CFR 531.605, official worksite](https://www.ecfr.gov/current/title-5/part-531/section-531.605) and [5 CFR 531.406, creditable service for within-grade increases](https://www.ecfr.gov/current/title-5/part-531/section-531.406).
- OPM, *Guide to Processing Personnel Actions*, December 2026, Chapter 4 (list form of notice) and Chapter 32 (corrections and cancellations).
