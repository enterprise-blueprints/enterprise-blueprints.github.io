# Testing the Learning and development model against real procurements

Learning and development became a core domain in December 2026. It covers the training of federal employees under 5 U.S.C. chapter 41 and 5 CFR Part 410: the yearly needs assessment and training plan, individual development plans, requests for training on the SF-182 and their approval, continued service agreements and the debts that follow when an employee leaves early, the courses laws require, such as ethics, No FEAR Act, security awareness and supervisor training, and the records the agency reports to OPM each month. We wrote it from the law, OPM’s rules and guidance and GAO’s reports, then mapped three procurements onto it, item by item, using the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product or the contract, not the work. No domain model should hold these.

The verdicts describe the model as it stood before the test, at commit 9319aea. We found the documents after writing the model, so this test checks prediction as well as coverage.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| Department of Housing and Urban Development, Enterprise Talent Management System, solicitation 86615320R00002, Performance Work Statement (November 2019), learning management items | 41 | 16 | 4 | 7 | 14 |
| Erie County, New York, Web-Based Training Content Delivered Through a Learning Management System, RFP 2026-035VF (April 2026) | 47 | 11 | 5 | 2 | 29 |
| The Texas A&M University System, Employee Training LMS, RFP01-CIO-26-255 (February 2026), sections on enrollment, assignment, learners and managers | 55 | 23 | 14 | 3 | 15 |
| **Total** | **143** | **50** | **23** | **12** | **58** |

HUD wanted one system for performance, compensation and learning to replace Treasury’s shared service, and its work statement lists the learning module’s requirements. It is the federal test, and the federal core fits: the eSF-182 with its approvals and budget authority, completions recorded by the training office, the monthly feed to OPM’s EHRI and the daily feed of employee data from HR Connect. What missed was the work around the courses rather than the requests: learning plans assigned to a role or to new employees, curricula, classes the agency teaches itself, with their rooms and changes, and continuing education credits. Four items ask for work the domain leaves out on purpose, such as certifying contracting officer’s representatives.

Erie County wants online courses for about 6,000 employees, mostly in mandated topics, and its addendum says new employees take them within 90 days and then every year. Most items describe content, so most are Platform. Its misses were a county’s own classroom courses, test scores and learning plans for a department, and its addendum asks that department supervisors run their own compliance reports.

Texas A&M wants one training system for every member of the System, employees and others. Much of the RFP asks about the product, but its sections on enrollment, assignment, learners and managers describe the work in detail. It found the most gaps: learners who aren’t employees, prerequisites, enrolling in a free course without a request, earlier and equivalent completions, assignments that no longer apply, training taken elsewhere, and managers who assign and recommend training.

## What we changed in the Learning and development model

- **Learning paths.** A new step of Plan training, Set learning paths, has the training specialist turn the plan into paths: a set of courses and other activities, in order, for the people in a role, position, occupation or competency gap, such as new employees or new supervisors. A path recommends and doesn’t require. My learning shows each employee the paths that fit their position, an employee can add a path to their development plan, the training office announces a new path to the people it is for, and a supervisor can recommend a course or a path. The new requirement req.paths and the Learning path record hold it (HUD LM-06, LM-013, LM-022; Erie County G.1j, I.2b; Texas A&M 3.3.2.1, 3.3.2.5, 3.5.3.2).
- **Classes the agency teaches.** A new first step of Complete training, Schedule a class, has the specialist schedule each session of a course the agency teaches itself, with its room, instructor and seats, keep a waiting list, tell everyone registered when a session changes or is cancelled, and take attendance from the roster, so each person who attended gets a completion. The new requirement req.classes and the Class session record hold it (HUD LM-010, LM-016; Erie County C.4, I.2c; Texas A&M 3.2.8.3).
- **People who aren’t employees.** 5 CFR 930.301 requires security awareness training for every user of the agency’s systems, including contractors, students and guest researchers. req.mandate now lets a requirement cover people who aren’t the agency’s employees when its authority does, with their accounts from the agency’s account records (HUD LM-021; Texas A&M 3.2.8.6, 3.4.1.2, T.7).
- **Assignments that follow the person.** req.mandate now counts a completion of the same or an equivalent course within the requirement’s interval, removes an assignment with its reason when the person leaves or moves out of the group, and pauses one while the person is on long leave or out of pay status (Texas A&M 3.2.9.2, 3.2.9.4, 3.2.9.5).
- **Supervisors and managers.** req.followup now lets a supervisor assign a course to their own employees with a due date, and lets a manager see the required training of their whole organization and run its compliance report without asking the training office (Erie County H.5; Texas A&M 3.4.3.3, 3.5.2.5, 3.5.3.1).
- **What a completion records.** req.complete now lets an employee record training they took on their own, such as an academic course or a conference, which the specialist verifies before it counts, and keeps each completion’s test score and continuing education credits (HUD LM-08; Erie County C.5, G.1e; Texas A&M 3.4.3.2).
- **Enrolling without a request, and prerequisites.** req.request now lets an employee enroll in a free course open to everyone, such as an agency online course, without a request, and checks a course’s prerequisites before any enrollment, which the specialist can waive with a reason (Texas A&M 3.2.8.4, 3.4.2.2).

## What we left out

- **Occupational certification.** Certifying contracting officer’s representatives, program and project managers and other occupations, with their renewals, follows each certification program’s own rules, which the domain already leaves out. The completions and credits it records are what those programs read (HUD LM-023). Since then, in format 0.56.0, the domain tracks each credential a job depends on, who holds it and its renewals. Running a certification program still belongs elsewhere.
- **Selling training.** Charging other agencies or the public for training, and taking payment for registrations, is a business the domain doesn’t describe (HUD LM-029, Texas A&M 3.2.8.5).
- **Leadership assessments.** 180- and 360-degree feedback is an assessment a leadership program buys. Input from others on an employee’s work belongs to Performance management (HUD LM-030).
- **The MD-715 report.** Tables A12 and B12 of an agency’s MD-715 report count who takes part in career development programs by race, ethnicity, sex and disability. The EEO complaints domain leaves the MD-715 report out too, so no domain holds it yet (HUD LM-032).
- **Contractors’ own training.** The model now tracks the required courses contractors take, but the training a contractor needs for their own work stays with their employer.
- **The product and the contract.** Content libraries, course authoring, SCORM, virtual classrooms, mobile access, branding, reports, exports, hosting and the help desk describe the product and the contract, not the work.

## Department of Housing and Urban Development, Enterprise Talent Management System

HUD’s Office of the Chief Procurement Officer posted solicitation 86615320R00002 on November 15, 2019, with its Performance Work Statement as Attachment 1. Its table of functional requirements, section 5.2.1.8, has modules for performance, compensation, learning, workforce and succession planning, knowledge management, onboarding, employee development and interfaces. We scored the learning management module, LM-01 to LM-038, and the three interface rows about training data: the monthly EHRI submissions, reporting through the EHRI warehouse and the feed of employee data from HR Connect, which we label I/API.a to I/API.c. The text copy of the table puts some IDs on the wrong lines, so we number the LM items in the order they appear, from LM-01 to LM-020 and then the “additional requirements for consideration,” LM-021 to LM-038. The other modules belong to other domains, such as Performance management.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| LM-01 | Simple, configurable learning workflows | Platform | — |  |
| LM-02 | Send and report training data to OPM’s EHRI | Fits | req.reporttraining, component.ehri |  |
| LM-03 | Keep each eSF-182 with its history of approvals and denials | Fits | req.request, req.approveneed, req.checkrequest, control.approvalhistory |  |
| LM-04 | Track and report all training, from the catalog and from SF-182 requests | Fits | completionId, req.recordcompletion |  |
| LM-05 | Employees ask to enroll in outside courses on the eSF-182 | Fits | req.request |  |
| LM-06 | Assign courses and learning plans automatically by role, group, position or competency assessment | Awkward | req.mandate | Rules assigned required training only. Nothing assigned a set of courses a role should take. |
| LM-07 | The training office marks training complete on the eSF-182 | Fits | req.recordcompletion |  |
| LM-08 | Report who earned continuing professional education credits for a course | Nowhere | — | A completion held hours and cost but no credits. |
| LM-09 | Confirm enrollment to the employee, the supervisor and the training administrator | Fits | req.correspond | The letters pattern sends the enrollment notice. |
| LM-010 | Tell employees and supervisors when a scheduled class changes or is cancelled | Awkward | req.enroll | The model had no scheduled classes, only the employee’s own withdrawal. |
| LM-011 | Route workflows and documents for approval and signature | Fits | process.request, req.agreement |  |
| LM-012 | Integration with Skillsoft’s content | Platform | — |  |
| LM-013 | Packaged curricula for groups of users on a calendar | Nowhere | — | Nothing grouped courses into a curriculum. |
| LM-014 | Email employees about course status | Fits | req.correspond, req.takemandatory |  |
| LM-015 | Upload certificates and résumés to the training profile | Fits | req.complete |  |
| LM-016 | Schedule classrooms and other resources | Nowhere | — | The model had no classes of the agency’s own to schedule. |
| LM-017 | SCORM course development | Platform | — |  |
| LM-018 | Development plans kept apart from performance elements, as the labor agreement requires, with the option to link them | Fits | req.idp |  |
| LM-019 | Rights to build and publish courses in each environment | Platform | — |  |
| LM-020 | The budget authority approves and enters budget information on the eSF-182 | Fits | req.checkrequest |  |
| LM-021 | Serve detailees from other agencies and contractors | Awkward | req.mandate | Required training covered employees only, though security awareness training covers every user of the agency’s systems. |
| LM-022 | Help bring new employees on board | Awkward | req.mandate | New employees got their required courses, but no planned path for their first months. |
| LM-023 | Coordinate certifications and renewals, such as for contracting officer’s representatives and program managers | Nowhere | — | Occupational certification is out of the domain’s scope. |
| LM-024 | Manage ongoing development against competencies | Fits | req.idp, req.needs |  |
| LM-025 | Deliver instructor-led and on-demand courses | Platform | — |  |
| LM-026 | Synchronous, asynchronous and blended delivery | Platform | — |  |
| LM-027 | Cloud-hosted content | Platform | — |  |
| LM-028 | eLearning on mobile devices | Platform | — |  |
| LM-029 | Track and charge fees for service | Nowhere | — | Selling training to others is out of the domain’s scope. |
| LM-030 | 180- and 360-degree feedback for leadership development | Nowhere | — |  |
| LM-031 | Set competencies for performance and for development | Fits | req.needs, req.idp |  |
| LM-032 | Produce MD-715 Tables A and B for career development programs | Nowhere | — | Participation by race, ethnicity, sex and disability goes into the agency’s MD-715 report. |
| LM-033 | Analytics, reports and dashboards | Platform | — |  |
| LM-034 | Author SCORM 1.2 courses | Platform | — |  |
| LM-035 | Integrate with virtual classrooms | Platform | — |  |
| LM-036 | Content from Skillsoft, LinkedIn and others | Platform | — |  |
| LM-037 | Host content that scales | Platform | — |  |
| LM-038 | The agency’s brand and logo | Platform | — |  |
| I/API.a | An OPM-compatible interface for monthly training data submissions | Fits | component.ehri, req.reporttraining |  |
| I/API.b | Automated reporting of training data through EHRI | Fits | component.ehri |  |
| I/API.c | A daily feed of employee data from Treasury’s HR Connect | Fits | component.hrinterface |  |

## Erie County, Web-Based Training Content Delivered Through a Learning Management System

Erie County’s Department of Personnel issued RFP 2026-035VF on April 13, 2026, and Addendum 2 on May 1, 2026 answers vendors’ questions. We scored section III: the objectives as C.1 to C.6, the paragraphs of the requirements overview as D.1 to D.6, and the lettered items of sections E, G, H and I with their own numbers. The questionnaire in section J asks vendors to describe their product and isn’t scored.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| C.1 | Keep 6,000 employees compliant in mandated topics | Fits | req.mandate |  |
| C.2 | Improve performance through engaging courses | Platform | — |  |
| C.3 | Deliver content consistently | Platform | — |  |
| C.4 | Track online and classroom training | Awkward | req.complete | Online completions were recorded, but classes the county runs itself had no place. |
| C.5 | Track proficiency in course work | Nowhere | — | A completion held no score. |
| C.6 | Offer professional development | Fits | req.idp, req.request |  |
| D.1 | Licensed access for 6,000 employees to a hosted platform | Platform | — |  |
| D.2 | Compliance, health and safety, and professional development content | Platform | — |  |
| D.3 | Existing and future titles | Platform | — |  |
| D.4 | One portal that tracks every kind of learning and connects to HR systems | Fits | component.lms, component.hrinterface |  |
| D.5 | Implementation support and a help desk | Platform | — |  |
| D.6 | Compliance courses on EEO, information security, privacy, sexual harassment, safety, workplace violence and ethics | Fits | req.mandate | Each topic is a requirement with its own authority. |
| E.1 | Capacity for 6,000 employees | Platform | — |  |
| G.1a | Highly interactive design | Platform | — |  |
| G.1b | Courses, videos and webinars | Platform | — |  |
| G.1c | Plain teaching text | Platform | — |  |
| G.1d | Relevant examples | Platform | — |  |
| G.1e | A test of the learner’s understanding | Nowhere | — | A completion held no score. |
| G.1f | Printable documents | Platform | — |  |
| G.1g | Customizable content | Platform | — |  |
| G.1h | Customized interfaces | Platform | — |  |
| G.1i | Accessible to people with low vision | Platform | — |  |
| G.1j | Learning plans for each department | Awkward | req.mandate | Rules could assign required courses to a department, but not a plan of recommended ones. |
| G.1k | Navigation tools | Platform | — |  |
| G.1l | Approve learning requests | Fits | req.approveneed |  |
| G.1m | Learning plans, transcripts and course libraries | Fits | req.idp, req.complete |  |
| G.2 | Bookmarks to resume a course | Platform | — |  |
| G.3 | A county homepage with links to policies | Platform | — |  |
| G.4a | Course updates as laws change | Platform | — |  |
| G.4b | Change curricula as needed | Platform | — |  |
| G.4c | Periodic reviews of use against the plan, with recommendations | Fits | req.evaluateprograms |  |
| G.4d | Change courses during the contract | Platform | — |  |
| G.4e | A course evaluation for each course and learner | Fits | req.ratetraining |  |
| H.1 | Reports on captured fields | Platform | — |  |
| H.2 | Automatic periodic reports | Platform | — |  |
| H.3 | Custom reports | Platform | — |  |
| H.4 | A usage dashboard | Platform | — |  |
| H.5 | Reports by course and department | Awkward | req.followup | A supervisor saw their own team. A department head couldn’t see their department, and the addendum says supervisors should run their own compliance reports. |
| I.1a | Load personnel changes in batches | Fits | component.hrinterface |  |
| I.1b | Download training history in batches | Platform | — |  |
| I.1c | Turn licenses on and off as employees join and leave | Fits | component.hrinterface |  |
| I.1d | Export training history to Excel | Platform | — |  |
| I.1e | Round-the-clock support | Platform | — |  |
| I.2a | A homepage for the county | Platform | — |  |
| I.2b | Communication plans and marketing for courses | Awkward | req.trainingplan | The plan said how people are chosen, but nothing promoted a program to the people it is for. |
| I.2c | Bring the county’s own classroom courses in, with registration, tracking and history | Awkward | req.enroll | Classes the county runs itself had no schedule, registration or attendance. |
| I.2d | Keep training records for the long term | Fits | req.retain |  |

## The Texas A&M University System, Employee Training LMS

The A&M System released RFP01-CIO-26-255 on February 11, 2026, with proposals due March 17, 2026. Section 3 is a list of questions for vendors. We scored the questions that describe the work: course registration (3.2.8), course assignment (3.2.9), communications and promotion (3.3), learner functionality (3.4) and manager functionality (3.5), and the two report items of 3.7.3.2 that describe assignments and completions. The eight transcript questions under 3.4.4 are labeled T.1 to T.8. The rest of section 3 asks about the product: administration, implementation, security, support, content integration, mobile apps, course tools, analytics and add-ons.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 3.2.8.1 | What counts as a course | Platform | — |  |
| 3.2.8.2 | Annual compliance training retaken on a cycle, with each completion kept and reported | Fits | req.mandate, completionId |  |
| 3.2.8.3 | Register for an in-person or live class whose instructor needs a roster | Awkward | req.enroll | The model had no classes of the agency’s own. |
| 3.2.8.4 | Enrollment, prerequisites and waiving them | Nowhere | — | Nothing held prerequisites. |
| 3.2.8.5 | Learners pay for registrations | Nowhere | — | Selling training is out of the domain’s scope. |
| 3.2.8.5a | Registration that follows an approval flow | Fits | req.approveneed |  |
| 3.2.8.6 | Enrollment that depends on whether the learner is an employee | Awkward | req.mandate | Learners were employees only. |
| 3.2.8.7 | Batch enrollment | Platform | — |  |
| 3.2.8.8 | Enrollment limits in online courses | Platform | — |  |
| 3.2.8.9 | Stacked and cross-listed courses | Platform | — |  |
| 3.2.9.1 | Assign courses automatically by criteria or group | Fits | req.mandate |  |
| 3.2.9.2 | Skip an assignment when an equivalent course was completed recently | Awkward | req.mandate | Each requirement named one course, and an earlier or equivalent completion didn’t count. |
| 3.2.9.3 | Skip an assignment when one is already open | Fits | assignmentId | Each requirement has one open assignment per person. |
| 3.2.9.4 | Cancel assignments when someone leaves or changes status | Awkward | req.mandate | Nothing removed an assignment that no longer applied. |
| 3.2.9.5 | Pause assignments while someone isn’t working, such as faculty on a nine-month appointment | Awkward | req.followup | Only an exemption with a reason, not a pause. |
| 3.2.9.6 | An interface to create and remove assignments | Platform | — |  |
| 3.2.9.7 | Bulk assignment by file | Platform | — |  |
| 3.3.1 | Email about assignments, due dates, overdue training and completions | Fits | req.takemandatory, req.correspond |  |
| 3.3.2.1 | Promote courses, and let administrators and managers recommend them | Awkward | req.trainingplan | Nothing promoted a program or let anyone recommend a course. |
| 3.3.2.2 | Search courses by tag | Platform | — |  |
| 3.3.2.3 | Browse the catalog and save courses for later | Platform | — |  |
| 3.3.2.4 | Learners recommend courses to each other | Platform | — |  |
| 3.3.2.5 | A training package of courses and tasks outside the system | Nowhere | — | Nothing grouped courses into a package. |
| 3.3.2.6 | Course descriptions viewable outside the system | Platform | — |  |
| 3.4.1.1 | Every employee has a profile, created from HR data | Fits | component.hrinterface |  |
| 3.4.1.2 | Learners who aren’t employees, linked to a member institution | Awkward | req.mandate | Learners were employees only. |
| 3.4.2.1 | Learners find courses | Fits | req.idp, req.request |  |
| 3.4.2.2 | Learners enroll themselves | Awkward | req.request | Every course went through a training request, even a free online course. |
| 3.4.2.3 | Assign a required course | Fits | req.mandate |  |
| 3.4.2.4 | Learners see what required training they have | Fits | req.takemandatory |  |
| 3.4.2.5 | Learners see progress in a course | Platform | — |  |
| 3.4.3.1 | Bring in training recorded in other learning systems | Fits | req.complete |  |
| 3.4.3.2 | Learners record training taken elsewhere, such as conferences and academic courses | Awkward | req.complete | Only training the agency enrolled could be recorded. |
| 3.4.3.3 | Managers or administrators assign training done outside the system | Awkward | req.mandate | Only the training office assigned training, and only by rule. |
| T.1 | Learners view their transcript | Fits | req.complete | We label the eight transcript questions T.1 to T.8, as the RFP numbers them under 3.4.4. |
| T.2 | Record a completion for every course | Fits | req.complete |  |
| T.3 | Keep completions indefinitely | Fits | req.retain | The records schedule decides how long. |
| T.4 | Print and reprint certificates | Platform | — |  |
| T.5 | Print a transcript of all learning | Platform | — |  |
| T.6 | Show each completion with its date and time | Fits | completionId |  |
| T.7 | Transcripts for employees and others | Awkward | req.mandate | Learners were employees only. |
| T.8 | Print a transcript for a date range | Platform | — |  |
| 3.5.1.1 | How the employee-manager relationship is set | Fits | component.hrinterface |  |
| 3.5.1.2 | Set the relationship by hand | Platform | — |  |
| 3.5.1.3 | Set the relationship from Workday | Fits | component.hrinterface |  |
| 3.5.1.4 | Link an employee to more than one manager | Fits | component.hrinterface | Each position the employee holds has its supervisor. |
| 3.5.2.1 | Managers review their employees’ training records | Fits | control.access |  |
| 3.5.2.2 | Managers see courses in progress | Fits | req.followup |  |
| 3.5.2.3 | Managers get a report of their employees’ completions | Fits | req.followup |  |
| 3.5.2.4 | Every manager of an employee with two positions sees their record | Fits | control.access |  |
| 3.5.2.5 | Access for the whole management chain | Awkward | req.followup | Only the next-level supervisor saw training that stayed overdue. |
| 3.5.3.1 | Managers assign courses to their employees | Awkward | req.mandate | Only the training office assigned training. |
| 3.5.3.2 | Managers recommend training without requiring it | Awkward | req.idp | A recommendation could only go into the development plan. |
| 3.7.3.2a | Assignment reports with the dates assigned and due, reminders sent and the manager | Fits | assignmentId |  |
| 3.7.3.2b | Completion reports with the due date and completion date | Fits | completionId, assignmentId |  |

## Sources

- [HUD Enterprise Talent Management System, solicitation 86615320R00002](https://www.highergov.com/contract-opportunity/hud-enterprise-talent-management-system-etms-86615320r00002-k-e2911): Department of Housing and Urban Development, posted November 15, 2019, with a copy of [Attachment 1, Performance Work Statement](https://imlive.s3.amazonaws.com/Federal%20Government/ID217970860292656912486735724910884555741/Attachment%201%20%20Performance%20Work%20Statement_Final.pdf).
- [Web-Based Training Content Delivered Through a Learning Management System, RFP 2026-035VF](https://www3.erie.gov/purchasing/sites/www3.erie.gov.purchasing/files/2026-04/web-based-training-rfp-2026-035vf.pdf): Erie County, New York, Department of Personnel, April 13, 2026, and [Addendum 2](https://www3.erie.gov/purchasing/sites/www3.erie.gov.purchasing/files/2026-05/web-based-training-rfp-2026-035vf-addendum-2.pdf), May 1, 2026.
- [Employee Training LMS, RFP01-CIO-26-255](https://media.governmentnavigator.com/media/bid/1771017511_2_13_2026-RFP01-CIO-26-255.pdf): The Texas A&M University System, released February 11, 2026.
- [5 CFR 930.301](https://www.ecfr.gov/current/title-5/section-930.301), information systems security awareness training, read December 18, 2026.
