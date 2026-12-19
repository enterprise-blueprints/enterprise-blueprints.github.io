# Testing the Performance management model against real procurements

Performance management became a core domain in December 2026. It covers the appraisal of federal employees under 5 U.S.C. chapter 43 and 5 CFR Parts 430 and 432: performance plans and progress reviews, the rating of record and its review across a unit, requests to change a rating, the opportunity to improve and removal for unacceptable performance, and the specialist’s work of running the cycle and reporting ratings to OPM. We wrote it from the law, OPM’s 2026 rules and GAO’s report, then mapped three procurements onto it, item by item, using the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product or the contract, not the work. No domain model should hold these.

The verdicts describe the model as it stood before the test, at commit deb15af. We found the documents after writing the model, so this test checks prediction as well as coverage.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| Federal Bureau of Prisons, Web-based Performance Evaluation System, RFI 15BNAS19NRFIHRD02 (December 2018) | 46 | 10 | 5 | 2 | 29 |
| State of Delaware, Payroll/HCM and Financial Management System, RFP GSS26936-ERP_SI, Appendix B2 (February 2026), performance management rows | 52 | 15 | 15 | 16 | 6 |
| Illinois State Treasurer, Human Resource Management Information System, RFP 370-800-27-028 (September 2026), sections III.E and III.I.3 | 18 | 9 | 7 | 1 | 1 |
| **Total** | **116** | **34** | **27** | **19** | **36** |

The Bureau of Prisons wanted to replace three paper workflows with a web-based system already running in another federal agency. Most of its RFI asks about the product: hosting, the database, security and logins. Its list of core functions is the federal test. The plan, the elements, the routing, the rating scales, the history and the feed to the eOPF all fit. What missed was the year between the plan and the rating: cascading goals, reminders, mid-year reviews that feed the rating and, most of all, the performance log a supervisor keeps. Its feed of arrivals and departures showed that nothing happened to an appraisal when someone moved.

Delaware is moving its payroll and HR to one system, and Appendix B2 lists 52 performance management requirements. It is the richest of the three, and the misses fell into the same few gaps: a library of expectations to copy and cascade, notes and feedback through the year, input from others, reminders, more than one evaluation in a year, closing an evaluation when someone leaves, and analysis of ratings across the agency. Nine rows are development and career plans, which belong to training rather than appraisal.

The Illinois Treasurer’s office, with about 270 users, wants one HR system. The [Personnel test](rfi-analysis-personnel.md) scored its core HR, timekeeping and leave sections and left these two out. They ask for configurable cycles, reassigning reviewers, ending a review, reminders and notes, much as Delaware does.

## What we changed in the Performance management model

- **Notes through the year.** A new first step of Review progress, Note the work as it happens, lets the supervisor and the employee add notes to the appraisal: an accomplishment, feedback on a piece of work or an instance where the work fell short, each against its element and with any documents. The employee sees each note the supervisor adds and may answer it. The new requirement req.notes and the Performance note record hold it, and req.rate now puts each element’s notes and progress reviews beside it when the supervisor rates, so the rating rests on the whole year (BOP B.3.10, B.3.13, Delaware R-10-4.4, R-10-4.17, R-10-4.19, R-10-4.22, Illinois I.3.g).
- **Input from others.** req.rate now lets the supervisor ask people who saw the work, such as a team leader, a peer or a customer, for input on an element before rating. The input is kept as a note, and the rating stays the supervisor’s (Delaware R-10-4.21, R-10-4.22, R-10-7.3).
- **A library of standard elements.** A new step of Run the appraisal program, Keep the element library, has the specialist keep approved elements with their standards, the goal each supports and the organizations, occupations and grades it suits. A supervisor picks elements from the library or copies them from another employee’s plan, and a manager can push an element down to every plan below them. The new requirement req.library and the Standard element record hold it, and req.plan now drafts from the library (BOP B.3.1, Delaware R-10-4.5, R-10-4.6, R-10-4.8, R-10-4.16, R-10-6.3).
- **Reminders.** The new requirement req.reminders, on Open the appraisal cycle, sets the program’s dates for each step, gives each person a task with its due date and reminds them before it is due and while it is late. The supervisor is told when the employee has reported what they achieved, and the reviewing official when the unit’s ratings are ready (BOP B.3.5, Delaware R-10-4.10, R-10-4.11, R-10-4.23, Illinois E.8, I.3.h).
- **Ratings before a change, and closing an appraisal.** 5 CFR 430.205(b) has each program set criteria for employees on details and transfers, and 430.208(j) lets a program give a rating at other times, such as a transfer. A new step, Rate before a change, has the departing supervisor rate each element when the employee moves or the supervisor leaves, after the minimum period. The rating goes to the new supervisor, who weighs it at the rating of record, and the specialist moves the appraisal to them. When the employee leaves the agency or a new appointment ends the appraisal, it closes, in a new Closed state of the appraisal’s lifecycle, and an employee with two positions has an appraisal for each. The new requirement req.ratebeforechange holds it, fed by the personnel and payroll interface (BOP F.B.2, F.B.3, Delaware R-10-4.1, R-10-6.11, R-10-7.2, R-10-7.4, Illinois E.6, E.7, I.3.b).
- **How ratings spread.** req.reportratings now has the program’s dashboard show the spread of ratings across the agency, by organization, occupation, grade and summary level, beside any distribution OPM has set (Delaware R-10-4.2, R-10-6.8, Illinois E.2).

## What we left out

- **Senior executives.** The Senior Executive Service is appraised under subpart C of Part 430, which the domain leaves out, as it does senior professionals (BOP P.2).
- **Discipline.** Coaching plans after a disciplinary action, and notes on disciplinary matters, belong to the Workplace misconduct domain. The domain acts only on unacceptable performance (Delaware R-10-4.13, R-10-4.14, the discipline half of Illinois I.3.g).
- **Development and career plans.** Individual development plans, learning goals, career steps and aspirations are training and career development, not appraisal. They would belong to a learning domain, which the library doesn’t have yet (Delaware R-10-8.1 to R-10-8.9).
- **Anniversary dates.** Federal appraisal periods follow each program’s cycle, now the fiscal year, so an employee’s anniversary sets nothing here (Illinois I.3.a).
- **Acting for another user.** Proxies and delegation are features of the product. The model names the supervisor and reviewing official on each appraisal, and moves it when they change (BOP B.3.9, Delaware R-10-6.2, R-10-6.4).
- **The product and the contract.** Hosting, FedRAMP, databases, logins, PIV cards, mobile access, forms, exports, reports, spelling checks and the vendor’s staff describe the product and the contract, not the work.

## Federal Bureau of Prisons, Web-based Performance Evaluation System

The Bureau of Prisons’ Human Resource Management Division posted this request for information on December 13, 2018. We number the purpose paragraph’s asks P.1 to P.4, keep the RFI’s numbers for its Software/Hardware Requirements (A, B and C), and label its System Functionality items F.A, F.B and F.C. The core functions are the table under B.3, numbered in order from B.3.1. B.2 introduces that table and isn’t scored, and the RFI has no B.4.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| P.1 | Automate the paper workflows for bargaining-unit and non-bargaining-unit employees | Fits | appraisalId (program) | An agency may run more than one appraisal program. |
| P.2 | Automate the paper workflow for the Senior Executive Service | Nowhere | — | Senior executives are appraised under subpart C of Part 430, which the domain leaves out. |
| P.3 | Print completed evaluations on paper | Platform | — |  |
| P.4 | Demonstrate the system with references and online demonstrations | Platform | — |  |
| A.1 | Offered as cloud software as a service | Platform | — |  |
| A.2 | FedRAMP authorization | Platform | — |  |
| A.3 | Hosting on the BOP’s own network | Platform | — |  |
| A.4 | The database technology, a single store, clustering and storage | Platform | — | A.4 a to c are scored as one. |
| B.1 | The application layer’s technology | Platform | — |  |
| B.3.1 | Cascade organizational goals from supervisors to the people they supervise | Awkward | req.plan | The supervisor drew on the unit’s goals, but nothing carried an element down from one plan to the plans below it. |
| B.3.2 | Customizable review forms | Platform | — |  |
| B.3.3 | Workflow routing | Fits | process.plan, process.rate |  |
| B.3.4 | Spelling and grammar checking | Platform | — |  |
| B.3.5 | Automatic email reminders and alerts | Awkward | req.issueplan | Only the plan was a task with a due date. Nothing reminded anyone of the other steps. |
| B.3.6 | Customizable reports with PDF output | Platform | — |  |
| B.3.7 | More than one rating scale | Fits | appraisalId (pattern) | Each program uses one of OPM’s summary level patterns. |
| B.3.8 | Appraisal history | Fits | component.perffile, control.ratinghistory |  |
| B.3.9 | One user acting for another | Platform | — | Acting as someone else is a feature of the product. The model names the rating official on each appraisal. |
| B.3.10 | Mid-year and quarterly reviews that roll up into the annual review | Awkward | req.progress, req.rate | Progress reviews were recorded, but the rating screen didn’t show them. |
| B.3.11 | Record search | Platform | — | Finding a record on screen. A records request is req.recordsearch. |
| B.3.12 | Data export | Platform | — |  |
| B.3.13 | Performance log entries | Nowhere | — | Nothing held what a supervisor noted during the year. |
| B.3.14 | Performance job elements | Fits | elementId |  |
| B.3.15 | Send the final plan to the eOPF | Fits | req.issuerating, component.eopf |  |
| B.5 | Multi-tier architecture with load balancing and failover | Platform | — | The RFI has no item B.4; its table is B.3. |
| B.6 | Customization by the customer | Platform | — |  |
| B.7 | The largest federal customer | Platform | — |  |
| B.8 | How enhancements are chosen and released | Platform | — |  |
| B.9 | Time to patch a vulnerability | Platform | — |  |
| B.10 | Testing and quality assurance | Platform | — |  |
| C.1 | Encrypted connections | Platform | — |  |
| C.2 | A unique login for each user | Platform | — |  |
| C.3 | Roles that separate users from administrators | Fits | control.access |  |
| C.4 | An audit trail of users’ actions | Fits | control.ratinghistory |  |
| F.A.1 | Limit access to records by site and role | Fits | control.access | We label the System Functionality items F.A, F.B and F.C. |
| F.A.2 | A separate reporting database | Platform | — |  |
| F.A.3 | Ways to log in | Platform | — |  |
| F.A.4 | Login with a PIV card | Platform | — |  |
| F.A.5 | Concurrent users | Platform | — |  |
| F.A.6 | Workstation and browser | Platform | — |  |
| F.B.1 | Import employees | Fits | component.hrinterface |  |
| F.B.2 | An automatic feed of employees who arrive and leave | Awkward | component.hrinterface, req.issueplan | An arrival started a plan, but a departure closed nothing. |
| F.B.3 | Keep who supervises whom, and follow a new supervisor | Awkward | appraisalId (supervisor) | The appraisal named its supervisor, but nothing said what happens when the supervisor changes during the year. |
| F.B.4 | Change those relationships by hand | Platform | — |  |
| F.C.1 | Background investigations for the vendor’s staff | Platform | — |  |
| F.C.2 | U.S. citizenship for the vendor’s staff | Platform | — |  |

## State of Delaware, Payroll/HCM and Financial Management System

Delaware’s Government Support Services opened RFP GSS26936-ERP_SI on February 9, 2026, for a solution integrator to implement a new payroll and HR system. Appendix B2 lists the system’s functional requirements. We scored its 52 performance management rows, PHCM R-10-4.1 to R-10-8.9, and drop the PHCM prefix. The appendix’s course evaluation rows belong to learning management, and the RFP’s own section 1.2.10 only describes the state’s merit rules.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| R-10-4.1 | Automate the annual review and reviews at other times | Awkward | req.rate | Only the annual rating had a place. |
| R-10-4.2 | Collect performance data in one place, with dashboards and analysis by department, division and job class | Awkward | req.reportratings, measure.distribution | The program saw ratings missing from OPM’s data, not how ratings spread across the agency. |
| R-10-4.3 | Automate planning and review with workflow, approvals and notices to everyone involved | Fits | req.issueplan, req.unitreview, req.correspond |  |
| R-10-4.4 | Employees see their progress and manage objectives tied to goals | Awkward | component.employeespace | Employees saw their plan and reviews but recorded nothing until the period ended. |
| R-10-4.5 | Cascade expectations by department, organization code and class code | Awkward | req.plan | As BOP B.3.1. |
| R-10-4.6 | Cascade expectations to direct reports without the manager holding them | Awkward | req.plan | As BOP B.3.1. |
| R-10-4.7 | Tie organizational goals to employee objectives and measures | Fits | elementId (goal) | Each element names the goal it supports. |
| R-10-4.8 | Copy expectations from one employee to another | Awkward | req.plan | A plan could start only from the employee’s own last plan. |
| R-10-4.9 | The manager sets the order of expectations | Platform | — |  |
| R-10-4.10 | Notify employees who haven’t finished a step | Awkward | req.caseload | The specialist saw open plans and ratings, but nobody was reminded. |
| R-10-4.11 | Tell the supervisor when an evaluation is ready for review | Awkward | step.self-assess | The employee reported what they achieved, but the supervisor wasn’t told. |
| R-10-4.12 | Collapsible fields and sections | Platform | — |  |
| R-10-4.13 | Coaching or action plans when disciplinary action is needed | Nowhere | — | Discipline is misconduct work. |
| R-10-4.14 | Follow-up notices to supervisors whose employees were disciplined | Nowhere | — | As R-10-4.13. |
| R-10-4.15 | Configure email notices tied to actions in the process | Fits | req.correspond |  |
| R-10-4.16 | Create and track goals for a team, group or department | Awkward | elementId (goal) | An element named a goal, but there was no list of goals to choose from. |
| R-10-4.17 | Continuous feedback to recognize achievement, document performance and keep notes | Nowhere | — | As BOP B.3.13. |
| R-10-4.18 | Configure review cycles by department | Fits | step.open-cycle |  |
| R-10-4.19 | Upload documents about an employee’s performance | Awkward | req.assistance | Documents could be kept only with an opportunity to improve, not during an ordinary year. |
| R-10-4.20 | See which reviews and plans are complete | Fits | req.caseload |  |
| R-10-4.21 | 360-degree feedback | Nowhere | — | Nothing asked anyone but the employee and the supervisor. |
| R-10-4.22 | See past feedback, peer reviews and self-reviews while writing the review | Awkward | req.rate | The rating showed the employee’s accomplishments beside each element, and nothing else. |
| R-10-4.23 | Automated reminders of what is due | Awkward | req.issueplan | As BOP B.3.5. |
| R-10-4.24 | Mobile access | Platform | — |  |
| R-10-5.1 | Set the planning and evaluation period by department or by a state default | Fits | step.open-cycle, appraisalId (periodStart, periodEnd) | Federal periods now follow the fiscal year. |
| R-10-5.2 | HR can reach plans and evaluations as the records schedule allows | Fits | req.retain, control.access |  |
| R-10-5.3 | Move plans and evaluations through the steps automatically | Fits | life.appraisal |  |
| R-10-5.4 | Letters telling employees where their review stands | Fits | req.correspond |  |
| R-10-6.1 | Administrators by department | Fits | control.access |  |
| R-10-6.2 | An administrator acts for an employee or manager | Platform | — | As BOP B.3.9. |
| R-10-6.3 | Administrators keep a library of goals, objectives and expectations by department | Nowhere | — | There was no library. |
| R-10-6.4 | Delegation for employees and managers | Platform | — | As BOP B.3.9. |
| R-10-6.5 | Administrators read the audit logs | Fits | control.ratinghistory |  |
| R-10-6.6 | Each role sees and changes only its parts of the form | Fits | control.access |  |
| R-10-6.7 | Supervisors, HR and managers see each evaluation’s status | Fits | req.caseload, life.appraisal |  |
| R-10-6.8 | Results of evaluations in reports and dashboards | Awkward | req.reportratings | As R-10-4.2. |
| R-10-6.9 | Export results by role | Platform | — |  |
| R-10-6.10 | Name the manager who completes an employee’s evaluation | Fits | appraisalId (supervisor, reviewer) |  |
| R-10-6.11 | HR closes the evaluation of an employee who leaves | Nowhere | — | An appraisal could only be rated or extended. |
| R-10-7.1 | Quarterly reviews, corrective action plans and extensions | Fits | req.progress, req.opportunity, life.appraisal |  |
| R-10-7.2 | More than one evaluation in a year, such as after a new appointment, each kept apart | Awkward | appraisalId | One appraisal for each period, with nothing for a change of job during it. |
| R-10-7.3 | Ask for feedback for an evaluation | Nowhere | — | We read this as asking others for input. As R-10-4.21. |
| R-10-7.4 | Evaluation rules by employee type, such as a new hire, a transfer or a promotion | Awkward | req.issueplan | An employee who arrived during the period got a plan, but a move inside the agency had no rule. |
| R-10-8.1 | Managers create development plans with competencies and learning | Nowhere | — | Development plans belong to training, not appraisal. |
| R-10-8.2 | Employees create development plans | Nowhere | — | As R-10-8.1. |
| R-10-8.3 | Assign development plans to people or groups | Nowhere | — | As R-10-8.1. |
| R-10-8.4 | Assign and request learning goals and activities | Nowhere | — | As R-10-8.1. |
| R-10-8.5 | Open-ended or time-bound development plans | Nowhere | — | As R-10-8.1. |
| R-10-8.6 | Track development plans | Nowhere | — | As R-10-8.1. |
| R-10-8.7 | Show possible next career steps and their competencies | Nowhere | — | Career paths. |
| R-10-8.8 | Approve or acknowledge a development plan and its changes | Nowhere | — | As R-10-8.1. |
| R-10-8.9 | Employees record their career aspirations | Nowhere | — | As R-10-8.7. |

## Illinois State Treasurer, Human Resource Management Information System

The Treasurer’s office issued RFP 370-800-27-028 on September 1, 2026. We scored section III.E, Performance & Development, and section III.I.3, the evaluation system under Employee Management System.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| E.1 | A structured, configurable performance management framework | Fits | process.plan, process.progress, process.rate |  |
| E.2 | Dashboards of current and past evaluations | Awkward | req.reportratings, component.perffile | As Delaware R-10-4.2. |
| E.3 | HR designs review cycles, with periods, milestones and criteria | Fits | step.open-cycle |  |
| E.4 | HR changes periods and milestones during a cycle | Fits | step.open-cycle, appraisalId (extendedTo) |  |
| E.5 | Workflow for reviews, with tracking, approvals and reviewer assignments | Fits | req.unitreview, req.caseload |  |
| E.6 | Reassign reviewers, and add or remove employees from an open cycle | Awkward | appraisalId (supervisor) | As BOP F.B.3. |
| E.7 | End an open review when needed | Nowhere | — | As Delaware R-10-6.11. |
| E.8 | Automated reminders to managers and employees | Awkward | req.issueplan | As BOP B.3.5. |
| E.9 | Audit trails of performance activity | Fits | control.ratinghistory |  |
| E.10 | Export review data | Platform | — |  |
| I.3.a | Track anniversary dates | Awkward | appraisalId (periodStart) | Federal periods follow the program’s cycle, not each employee’s anniversary. |
| I.3.b | Evaluations for the annual cycle, new hires and promotions | Awkward | req.issueplan | As Delaware R-10-7.4. |
| I.3.c | Confirm that an evaluation is complete | Fits | req.issuerating |  |
| I.3.d | Configure each employee’s evaluation | Fits | req.plan |  |
| I.3.e | Complete evaluations electronically | Fits | component.supervisorspace |  |
| I.3.f | Keep past evaluations in the HR system | Fits | component.perffile, req.issuerating |  |
| I.3.g | Notes on performance and disciplinary matters in the evaluation system | Awkward | req.progress | Notes were part of a progress review only, and discipline is misconduct work. |
| I.3.h | Notice that evaluations are due | Awkward | req.issueplan | As BOP B.3.5. |

## Sources

- [Web-based Performance Evaluation System, 15BNAS19NRFIHRD02](https://sam.gov/opp/f242b2eee769bbeb5f3db24fcf62aeed/view): Federal Bureau of Prisons, request for information, posted December 13, 2018.
- [Payroll/HCM & Financial Management System, GSS26936-ERP_SI](https://mmp.delaware.gov/Bids/Details/8991): State of Delaware, Government Support Services, opened February 9, 2026, with the [RFP](https://bidcondocs.delaware.gov/GSS/GSS26936%20ERP_SI%20RFP.pdf) and [Appendix B2, PHCM Functional Requirements](https://bidcondocs.delaware.gov/GSS/GSS26936-ERP_SI_AppB2.xlsx).
- [Human Resource Management Information System, RFP 370-800-27-028](https://illinoistreasurer.gov/wp-content/uploads/2026/09/RFP-Human-Resource-Management-Information-System-370-800-27-028.pdf): Illinois State Treasurer, September 1, 2026.
- [5 CFR Part 430, subpart B](https://www.ecfr.gov/current/title-5/chapter-I/subchapter-B/part-430/subpart-B), sections 430.205(b) and 430.208(j), read December 18, 2026.
