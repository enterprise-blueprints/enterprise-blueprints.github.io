# Testing the Hiring model against real procurements

The Hiring model follows a federal vacancy from the manager’s request to the new employee’s first day. It became a core domain in December 2026, and this is its first test. We mapped three procurements onto it, two from state and local employers and then a federal one, item by item, using the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product, not the work. No domain model should hold these.

The verdicts describe the model before each test. None of the procurements was read before the model was written, and we scored the VA notice after making the changes the first two called for.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| [Judicial Council of California, internet-based employment recruitment software, RFP TCAS-2021-01-MS, Exhibit 1](https://courts.ca.gov/system/files/solicitation-request-document/tcas-2021-01-ms-exhibit-1-minimum-employment-recrutiment-software-requirements.pdf) (2021) | 73 | 25 | 15 | 9 | 24 |
| [University of Texas at Arlington, RFP UTA2026-012, Attachment A, requirements matrix](https://resources.uta.edu/business-affairs/procurement/rfp-files/uta2026-012/UTA2026-012%20Attachment%20A%20-%20Requirements%20Matrix-2.pdf) (2025) | 138 | 26 | 16 | 8 | 88 |
| [Department of Veterans Affairs, talent acquisition software, RFI 36C10B23Q0260](https://sam.gov/opp/03a8cf58c9274f40b1134545a3ff8ec3/view) (2023) | 32 | 11 | 7 | 8 | 6 |

The model fits the core of both well. Every step of the work they describe, from requisition through posting, application, screening, scoring, referral, interviews, offers, background checks and onboarding, has a home. Both buyers are public employers rather than federal agencies: California’s trial courts run civil service exams and eligibility lists, and UTA hires faculty through search committees. Some of the awkward fits follow from that, such as written exams with pass points, a talent pool that staff search across jobs, and approval chains that differ by college.

The clearest miss was **reporting and applicant flow**. California asks for EEO data, applicant flow analysis, time to hire, sourcing and a set of recruitment reports (items D1 to D5). The model measured time to hire, but no requirement produced the reports, and it never collected the voluntary demographic survey that federal agencies use to look for barriers in their hiring. That is a gap in federal hiring too, not only in these buyers’ work.

UTA’s matrix is mostly a security and hosting questionnaire: 81 of its 138 items are system-management questions. Its 57 core features fit about as well as California’s.

The VA notice is the federal test. It describes the work in 24 functional areas rather than as features, and it names the federal rules: category rating, 5 CFR 330.104 for announcements, delegated examining, the OF-306 and the eOPF. The core of the model fits it too. Its misses are of three kinds. Four areas cover position classification, which the model leaves out on purpose. Two cover recruitment strategy and outreach, which come before a request. And three are real gaps in federal hiring: **multiple hurdles**, where only applicants who pass one assessment take the next; **reference checks**, which the VA lists as part of the offer; and **workload**, where supervisors assign tasks and staff get reminders when work is due.

## What we changed in the Hiring model

- **Applicant flow.** A new requirement, req.flow, on a new step, “Analyze applicant flow”, done by a new persona, the equal employment opportunity specialist. The application offers a voluntary survey of sex, ethnicity and race, disability and how the applicant heard about the job. The answers are kept apart from the application, joined only to the stage each applicant reaches and reported only for groups large enough that no one can be identified. No one who rates, refers or selects sees them. It adds a Demographic survey record, a driver measure for the share of applicants who answer, and the Applicant flow screen (California D1, D2 and D4). In December 2026 we changed this requirement to follow OPM’s rules: the data comes from OPM for a recorded use the law allows, such as a required report, and never for recruitment or hiring. Where applicants heard about the job (D4) moved to req.report, as a separate question.
- **Hiring reports.** A new requirement, req.report, on a new step, “Report hiring results”. Reports draw on the dates the case file records for every step: time to hire against the target, days in each step, vacancies open and filled and applicants at each stage, monthly and at year end (California D3 and D5, UTA 9 and 10). Both steps sit in a new process, “Review hiring results”, with the shared Progress reporting capability, and a new Hiring reports workspace holds both screens. A challenge, “No one can see how hiring is going”, ties them together.
- **Automatic screening.** req.qualify now proposes a not-qualified decision from an answer that rules an applicant out, such as having no specialized experience, which the specialist confirms (California B2, UTA 47).
- **Choosing an interview time.** req.interview now lets the candidate choose from the times the panel can make in the portal, and sends a reminder (UTA 17 and 52, California A11).
- **Applications received another way.** req.apply now lets a specialist enter an application that arrives on paper, for example as an accommodation, keeping the date it arrived (California A3 and E3, UTA 30).
- **Multiple hurdles.** req.assess can now set assessments in order as hurdles, such as the questionnaire, then an online assessment such as OPM’s USA Hire, then a structured interview, each with a passing score. req.rate invites only those who pass one hurdle to the next (VA 12 and 15).
- **Reference checks.** A new requirement, req.references, on a new step, “Check references”, done by the manager after interviews. Finalists name references in the portal and agree to their being contacted, every reference answers the same job-related questions, and the answers stay with the application (VA 20, UTA 48 and 49).
- **Staff tasks.** A new requirement, req.task, on a new step, “Assign the vacancy”. A staffing lead assigns each approved request to a specialist, and every task in the vacancy, such as rating applicants or returning the certificate, has one owner and a due date from the agency’s target for that step. Owners are reminded before a task is due, the lead sees every late task on the new Staffing tasks screen, and a specialist’s tasks can all go to a colleague while they are away (VA 3 and 24, UTA 7 and 8). Appeals and FOIA assign tasks the same way, so this became a shared pattern, `pattern.tasks`, with a Task record that all three keep.
- **Suitability decisions.** A new requirement, req.adjudicate, on a new step, “Decide suitability”, done by the security specialist. They send an incomplete investigation back, decide against the criteria for the position’s risk level and record the basis, and the decision goes to the Central Verification System. Before an unfavorable decision, the person gets the reasons in writing and up to 30 days to answer, as 5 CFR 731.302 and 731.303 require (VA 19). *Changed December 30, 2026:* this requirement and its step moved to the Personnel vetting domain, as `req.weigh`, `req.decide` and `req.propose`. Hiring keeps `req.checks`, which shows only a status.
- **Retention.** A new control keeps applications, ratings, certificates and survey answers for the period the agency’s records schedule sets for employee acquisition records, then deletes them, including from backups (UTA 12 and 13).

## California, item by item

Exhibit 1 lists its requirements under lettered headings. We numbered the bullets within each heading.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| A1 | Customized online job application | Fits | req.apply, req.assess |
| A2 | Each applicant completes the application online | Fits | req.apply |
| A3 | Upload application materials received outside the system | Awkward: only applicants applied. Fixed. | req.apply |
| A4 | Postings on external sites link to the court website | Awkward: the model publishes to one job board. | component.jobboard |
| A5 | Post on internal and external sites | Awkward: the vacancy has a hiring path, but nothing posts an internal-only announcement. | req.release, Vacancy record |
| A6 | Posting templates for kinds of job | Awkward: announcements come from the request and plan, not a template library. | req.release |
| A7 | A generic application for passive applicants | Nowhere: every application is for one vacancy. | |
| A8 | Staff search the applicant database | Nowhere | |
| A9 | Real-time database of applicant information | Fits | Applicant and Application records |
| A10 | Move applicants through route, reject, interview, references, offer and hired | Fits | life.application |
| A11 | Status updates, interview reminders and next steps by email or text | Fits | req.correspond, req.interview |
| A12 | One applicant repository for every court in the state | Awkward: the model stops at one agency. | |
| A13 | Upload historical data | Platform | |
| A14 | Access levels for managers, directors and HR | Fits | control.access |
| A15 | Print or share application material with others | Awkward: the certificate goes to the manager, and control.privacy limits the rest. | req.certify |
| A16 | Tell managers when the job closes | Awkward: the request shows each step’s date, but sends no notice. | req.request |
| A17 | Notes on each applicant | Nowhere | |
| A18 | Link an applicant’s materials to other jobs | Fits | req.apply (the saved profile) |
| A19 | Message applicants through the system | Fits | req.correspond |
| A20 | Schedule interviews | Fits | req.interview |
| A21 | Letters for acknowledgment, appointments, employment and regrets | Fits | req.correspond, req.offer |
| B1 | Create, store and reuse supplemental questions | Awkward: questions belong to one assessment plan. | req.assess |
| B2 | Screen applicants automatically as they apply | Awkward: the specialist decided every case. Fixed. | req.qualify |
| B3 | Scoring plans per recruitment, or copied | Fits | req.assess |
| B4 | Automatic test processing | Nowhere: the model has no written tests. | |
| B5 | Test analysis and pass points | Nowhere | |
| B6 | Score, rank and refer | Fits | req.rate, req.certify |
| B7 | Certification and eligibility lists | Fits | req.certify |
| B8 | Keep examination material | Awkward | Assessment plan record |
| C1 | Confirm each application was received | Fits | req.apply, req.correspond |
| C2 | Match applicants’ skills to classifications and pay ranges | Nowhere | |
| C3 | Track status through the steps | Fits | life.application |
| C4 | Track written and oral exams | Awkward: interviews only. | req.interview |
| C5 | Track interview logistics | Fits | req.interview |
| C6 | Detailed applicant history | Fits | Message record, control.history |
| C7 | Track background check authorization and results | Fits | req.checks |
| C8 | Track orientation, onboarding and I-9 completion | Fits | req.onboard |
| C9 | Confirm by email when onboarding forms are done | Awkward: the manager sees what’s missing, but no notice goes out. | req.onboard |
| C10 | Track every message sent to applicants | Fits | req.correspond |
| D1 | Collect and report EEO data | Nowhere. Fixed. | req.flow |
| D2 | Applicant flow | Nowhere. Fixed. | req.flow |
| D3 | Time to hire, costs, workload, applicant quality, background check cost | Awkward: time to hire was a measure, nothing else. Partly fixed. | req.report |
| D4 | Applicant sourcing | Nowhere. Fixed. | req.report |
| D5 | Recruitment reports: job status, applicant status, onboarding, monthly and year end | Awkward. Fixed. | req.report |
| E1 | Create and route requisitions | Fits | req.request |
| E2 | Refer and certify electronically | Fits | req.certify |
| E3 | Scan paper applications | Awkward. Fixed. | req.apply |
| F–K | Upgrades, implementation, hosting, support, training and security (26 items) | 3 Fit, 23 Platform | Export to the HR system fits component.personnel, backup fits control.recovery, and user permissions fit control.access. |

## UTA, item by item

The PDF of UTA’s spreadsheet scrambles the row numbers in places. We matched each core feature to its number by its order.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 1 | Position management: descriptions, classification, pay, reporting lines and skills | Awkward: the request names a position description, and classification is out of scope. | req.request |
| 2 | Approve the hiring plan and requisition | Fits | req.request |
| 3 | Custom field labels | Platform | |
| 4 | Different approval workflows for each department | Awkward: one approval path. | req.request |
| 5 | Attach documents for approvals | Awkward | req.request |
| 6 | E-signatures | Platform | |
| 7, 8 | Automated reminders on workflows, by email | Awkward: applicants get notices, staff get none. Fixed after the VA test. | req.task |
| 9 | Dashboards: open and filled positions, salary and budget variance, retention | Awkward: retention is a measure, budget variance is nowhere. Partly fixed. | measure.retained, req.report |
| 10 | Standard reports, such as hires by rank | Awkward. Fixed. | req.report |
| 11 | Custom reports | Platform | |
| 12, 13 | Keep applications five years after a hire’s employment ends, two years otherwise | Nowhere. Fixed. | control.retention |
| 14 | Parse résumés | Platform | |
| 15 | Screening questionnaires, assessments and qualification results | Fits | req.assess, req.qualify |
| 16 | Schedule interviews with the committee and candidates | Fits | req.interview |
| 17 | Candidates view and accept interview invitations | Awkward. Fixed. | req.interview |
| 18 | Offer letters | Fits | req.offer |
| 19 | Custom email notifications | Fits | req.correspond |
| 20 | Applicant profiles | Fits | Applicant record |
| 21 | Search jobs by keyword, location and department | Fits | step.find-the-job, component.jobboard |
| 22 | Save job preferences and get alerts | Awkward: the job board does this, and the model doesn’t say so. | component.jobboard |
| 23 | Apply with a simple form and upload documents | Fits | req.apply |
| 24, 25 | Track applications and their status | Fits | screen.status |
| 26 | Save an application | Fits | req.apply |
| 27 | Send questions to HR | Fits | req.correspond |
| 28 | Feedback on the application process | Nowhere | |
| 29 | Upload cover letters, references and research papers | Fits | req.apply |
| 30 | Upload documents for an applicant | Awkward. Fixed. | req.apply |
| 31 | In-app messaging among staff | Platform | |
| 32 | Text messages to applicants | Fits | req.correspond |
| 33 | A search committee portal | Fits | component.panel |
| 34 | Custom evaluation criteria and ranking | Fits | req.assess |
| 35 | Review, evaluate and rank applications | Fits | req.rate |
| 36–39 | Committee messaging, branding, mobile use, mobile approvals | Platform | |
| 40 | Calculations for offer letters | Fits | req.offer |
| 41 | Chat bot | Platform | |
| 42 | Search across applicants | Nowhere | |
| 43 | Parallel approvals of a hiring packet | Awkward | req.offer |
| 44 | Bulk messages that read as personal | Fits | req.correspond |
| 45, 46 | Bulk-edit postings, LinkedIn profiles | Platform | |
| 47 | Move postings and applicants by rule, such as closing a posting or disqualifying on an answer | Awkward. Fixed for disqualifying answers. | req.qualify |
| 48, 49 | Reference checks, with a page for the people giving references | Nowhere. Fixed after the VA test. | req.references |
| 50 | Tell current staff about a posting | Awkward: no internal-only announcement. | req.release |
| 51 | Hide applicants’ identities during the first review | Nowhere, and it conflicts with the declaration: experts declare conflicts by name. | |
| 52 | Candidates choose interview slots, with calendar sync | Awkward. Fixed. | req.interview |
| 53–57 | Mobile forms, spellcheck, a list of reports, a clear interface, implementation timelines | Platform | |
| System management (81 items) | Identity, integration, security, storage, support, service levels, access, audit and architecture | 7 Fit, 2 Awkward, 1 Nowhere, 71 Platform | Role-based access fits control.access, three audit log items fit control.history, PeopleSoft fits component.personnel, and backup and recovery times fit control.recovery. Job board feeds to LinkedIn, Indeed and the Texas Workforce Commission are awkward against a single board. The standard retention period was nowhere until control.retention. |

## VA, item by item

The notice lists eight requirements for the solution as a whole, then Attachment A describes 24 functional areas, each with the outcomes it expects. We scored each area as a whole, and name the outcomes that decided the verdict.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| General | FedRAMP, SSO with multifactor sign-in, Section 508, the current system’s features, scalability, an intuitive design | 6 Platform | |
| General | Complies with federal hiring rules | Fits | req.qualify, req.certify, req.select |
| General | Refers highly qualified candidates within agreed times | Fits | req.certify, measure.timetohire |
| 1 | Recruitment strategy, with staffing, diversity and outreach plans | Nowhere: workforce planning comes before a request. | |
| 2 | Recruitment plan agreed by HR and the selecting official | Awkward: the specialist and manager plan the assessment together, but not the recruiting sources. | req.assess |
| 3 | System administration: supervisors assign and reassign their staff’s work from a dashboard | Awkward: the reports show where vacancies wait, but nothing assigns the work. Fixed. | req.task, req.report, control.access |
| 4 | Hiring metrics, case files and audit trails | Fits | req.report, control.history |
| 5 | Position information filled in from VA’s HR systems | Fits | req.request, component.personnel |
| 6 | Position classification, with a position description builder and the OF-8 | Nowhere: classification is left out on purpose. | |
| 7 | A library of position descriptions | Nowhere, for the same reason. | |
| 8, 9 | Classification workload, metrics and audit trails | Nowhere, for the same reason. | |
| 10 | Job analysis: competencies and tasks from the position description, routed to the manager and experts for approval | Fits | req.assess |
| 11 | A competency library, workforce competency tracking and skills gap analysis | Awkward: each plan lists its competencies, with no library across jobs. | req.assess |
| 12 | Assessment tools, validation studies and multiple hurdles | Nowhere. Fixed for hurdles. | req.assess, req.rate |
| 13 | Job announcements that meet 5 CFR 330.104, posted to USAJOBS | Fits | req.release |
| 14 | Eligibility and basic qualification review, with each determination’s date, person and note | Fits | req.qualify |
| 15 | Ranking and certificates under category rating, including by hurdle | Awkward: category rating fits, hurdles didn’t. Fixed. | req.rate, req.certify |
| 16 | Structured and video interviews with a question library | Fits | req.interview |
| 17 | Outreach, recruiting partners and a pipeline of candidates | Nowhere | |
| 18 | Suitability support: position sensitivity, the OF-306, fingerprints and notices of results | Fits | req.checks |
| 19 | Reviewing investigation results, adjudicating and reporting the decision | Awkward: the security specialist records when the person may start, but not the adjudication. Fixed afterward. | req.checks, req.adjudicate |
| 20 | Offers: references, pay above the first step, incentives and relocation, tracking what is outstanding | Awkward: references were nowhere, and relocation is unnamed. Fixed for references. | req.offer, req.checks, req.references |
| 21 | Entry on duty forms and the hire sent to the personnel system | Fits | req.onboard, component.personnel |
| 22 | An onboarding program, with materials, schedules and its evaluation | Awkward | step.prepare-for-arrival |
| 23 | Standard and ad hoc reports and dashboards | Fits | req.report |
| 24 | Workload: assign and mass-reassign tasks, dashboards and reminders when work is due or overdue | Nowhere. Fixed. | req.task |

## Left out

- **Written exams and pass points** (California B4, B5 and C4). Civil service exams are common in state and local hiring. Federal agencies use online assessments such as OPM’s USA Hire instead, which the hurdles in req.assess now cover.
- **Talent pools and searching applicants across jobs** (California A7, A8 and C2, UTA 42). Federal competitive hiring ties each application to an announcement. Shared certificates, which let one agency select from another’s list, would be the federal version.
- **Anonymized screening** (UTA 51). It pulls against the conflict-of-interest pattern, which asks experts to declare conflicts with named applicants.
- **Applicant feedback on the process** (UTA 28).
- **Position classification and recruitment strategy** (VA 1, 6 to 9 and 17). The model starts when a manager asks to fill a position that is already classified. Classification became a domain of its own afterward, now part of [federal-positions.json](../data/federal-positions.json), and [rfi-analysis-classification.md](rfi-analysis-classification.md) scores VA 6 to 9 against it.
- **Validating assessments** (VA 12). Studies that show an assessment predicts performance are the work of the agency’s or OPM’s psychologists, not the hiring team.
