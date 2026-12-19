# Testing contract administration against real procurements

The [Federal contract administration](../data/federal-contracts.json) model follows a contract from award to closeout. Its work: the contracting officer designates a COR and holds the post-award conference, the COR checks the work against its standards, problems go to corrective action, invoices are checked and paid on time, changes and options become modifications, performance is evaluated in CPARS, and the finished contract is closed. It was written from the FAR’s rules on each of these and GAO’s work on late evaluations, the closeout backlog and acquisition workloads. This test reads two requests for a contract lifecycle management system, item by item, one federal and one from a county:

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product, not the work. No domain model should hold these.

We read both documents before changing the model, so their verdicts describe the model as it was first written. A contract lifecycle system covers the whole life of a contract, from the request for it to its archive, and this domain starts at award. So most Nowhere items are the work before award, which the Acquisition domain now holds, and the rest are purchase cards.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| [Executive Office of the President, Enterprise Contract Lifecycle Management Solution, sources sought EOP-OAS-SS-22-0001](https://sam.gov/opp/4917a7ad7b0f4b77bf469772b2aa3b0f/view), requirements document (February 4, 2022) | 79 | 17 | 14 | 14 | 34 |
| [Kern Behavioral Health & Recovery Services, Request for Qualifications to Develop a Contract Life Management System](https://itsapps.kerncounty.com/iframed/CMS/rfp/uploaded_file/907.pdf), Exhibit B (issued November 24, 2025) | 50 | 8 | 8 | 4 | 30 |
| **Total** | **129** | **25** | **22** | **18** | **64** |

The Executive Office of the President’s procurement division buys for about 14 offices, including the White House Office, the National Security Council and OMB. Its 20 contracting officers and specialists handle about 550 contract actions a year. It wanted one system in place of manual processes and a patchwork of tools: workflows, a contract file, alerts, reports and a COR’s own functions, including designation letters, COR files and monthly status reports. Kern County’s behavioral health department has a Contracts Unit and a Contract Monitoring Unit. Its contracts go through 18 steps, by email and by hand, before the Board of Supervisors approves them. The county wanted a system from the first alert that a contract needs replacing to the archive.

The core of the model held. Both buyers want what the model already does once a contract is signed: a file each person sees only for their own contracts, a history of every change, letters signed electronically, reminders before each deadline and a measure for each kind of oversight. The gaps fall in five places:

- What happens when the people on a contract change.
- Money spent against what is obligated.
- The end of a contract that has no options left.
- Letters that go to many contractors at once.
- How long the file is kept.

Both documents also ask for a great deal of product: search, templates, roles, hosting, training and support.

## What we changed

- **People who change.** The COR’s supervisor agrees to the nomination and gets a copy of the designation letter. When a COR leaves, the contracting officer ends the designation in writing and designates a successor. The contractor and the program manager are told of each change of contracting officer, COR or contractor’s program manager on the day it happens (EOP 5.3f and 5.3g).
- **The COR’s monthly status report.** The workspace drafts it each month from the period’s checks, deliverables, issues and invoices. The COR adds what the record doesn’t show and sends it to the contracting officer, and it stays in the COR’s file (EOP S3).
- **Money against the obligation.** When the COR checks an invoice, the COR and the contracting officer see what has been billed to date against the money obligated and the ceiling. When billing will pass 75 percent of the obligation within 60 days, or the contractor gives that notice under the limitation of funds clause, the program manager gets a task to ask for more money or a decision to stop. The domain cites FAR 52.232-22 for this (EOP 6.1d, Kern II.A.5 and II.B.5).
- **The end of the contract.** req.option now also plans for the end. When a contract’s last period will end within a time the agency sets, such as 12 months, with no option left, the program manager and the contracting officer get a task to start the follow-on acquisition or end the work. The chief sees every contract and option ending in the next 30, 60 and 90 days (EOP 5.3a, 5.6a and 5.6e, Kern O5, II.A.1, II.A.6 and II.B.5).
- **One letter to many contractors.** A contracting officer can send one letter to the contractors on many contracts, such as a notice before a lapse in appropriations or a new policy, and each copy stays in its own contract’s file (EOP 5.3h and 5.3i).
- **Workload.** The chief assigns each new contract to a contracting officer and sees each contracting officer’s and COR’s open contracts and late tasks (EOP S5, S6, 5.6a and 5.6c).
- **Bilateral modifications.** A bilateral modification goes to the contractor’s portal for its signature before the contracting officer signs. A unilateral one, such as an option, is signed by the contracting officer alone. The portal’s letters screen shows the modification to sign (Kern II.B.6).
- **Keeping the file.** After closeout the file is kept six years after final payment, or longer under the agency’s records schedule, and the domain cites FAR 4.805 for this (EOP 6.4a, Kern II.A.7 and VI.4).
- **Contract specialists.** The contracting officer’s description says that a contract specialist often prepares the modifications, letters and closeout for signature (EOP 6.2e).
- **Counties.** The variation says that in a county or city a governing board approves a contract or an amendment above a set amount, which plays the part of the warrant, and a contract monitoring unit often does the COR’s checks for many contracts. Kern’s Exhibit A shows both.

## What we left out

- **The work before award.** Both documents start with the request for a contract: requisitions, acquisition packages, approvals by counsel and higher-level reviewers, templates and clause libraries, negotiation, small business goals and the time each stage takes. These items are Nowhere here and now belong to the [Acquisition](../data/federal-acquisition.json) domain, which takes over where a contract’s follow-on task begins (EOP S1, 5.1a, 5.1b, 5.1d, 5.1g, 5.2h, 5.3e, 5.6g and 5.6h, Kern O2 and II.A.2 to II.A.4).
- **Purchase cards.** The Executive Office of the President wants the same system to approve purchase card buys, keep the cardholder’s documents, log convenience checks and report 1099s. A purchase card program has its own people and rules, and is no part of administering a contract (EOP S2 and 5.4a to 5.4d).
- **The platform.** Search, uploads, templates as a library, roles and permissions, single sign-on, encryption, hosting, data migration, training and support describe the product.

## Executive Office of the President, item by item

The requirements document has a scope list of eight bullets, labeled S1 to S8 here, then lettered items under each numbered section.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| S1 | The full acquisition lifecycle for every EOP component | Nowhere | Award to closeout fits. The work before award waits for the Acquisition domain |
| S2 | Workflow and storage for purchase card transactions | Nowhere | Left out |
| S3 | COR designation letters, COR files and COR monthly status reports | Awkward | Designation letters and files fit req.designate. No status report. Now req.inspect |
| S4 | Integrated workflows, portfolio data and interfaces between documents | Platform | |
| S5 | Document filing and workload tracking | Awkward | Filing fits component.file. No one saw workload. Now req.task |
| S6 | Assigning and updating workloads, with routing and approvals at milestones | Awkward | As S5. Now req.task |
| S7 | Customizable and modular | Platform | |
| S8 | Robotic process automation and AI | Fits | component.invoiceagent, component.evalagent and req.assist |
| 5.1a | Organize, track and automate the acquisition lifecycle | Nowhere | As S1 |
| 5.1b | Workflows for collaborative reviews and approvals, with an audit trail | Nowhere | Reviews of procurement actions before award. Acquisition domain |
| 5.1c | Sign documents with e-signatures | Fits | component.documents |
| 5.1d | Author acquisition packages together, with approvals | Nowhere | Acquisition domain |
| 5.1e | Monitor and notify of milestones and deadlines to enforce obligations | Fits | req.task and req.deliver |
| 5.1f | Work queues for those doing a task and those overseeing it | Fits | req.task: the owner’s list and the contracting officer’s late tasks |
| 5.1g | Approvals at each milestone before award, and the time each stage takes | Nowhere | Acquisition domain |
| 5.1h | Migration from legacy systems | Platform | |
| 5.2a | One searchable file for each contract, by role | Fits | component.file and control.access |
| 5.2b | Each component’s data seen only by its own staff | Fits | control.access |
| 5.2c | Unlimited storage | Platform | |
| 5.2d | File approved documents in the action file automatically | Fits | component.file: each letter, modification and record stays with the contract |
| 5.2e | Upload and drag and drop | Platform | |
| 5.2f | Attach documents to contract records | Fits | component.file |
| 5.2g | File naming conventions and unique identifiers | Platform | |
| 5.2h | Author procurement documents from templates and clause libraries | Nowhere | Clauses belong to the award. Acquisition domain |
| 5.2i | Share common data between documents | Platform | |
| 5.2j | Pre-built government templates | Platform | |
| 5.2k | Store templates | Platform | |
| 5.2l | Drag and drop into the template library | Platform | |
| 5.2m | Role-based editing of templates | Platform | |
| 5.2n | Full versions of each contract with an edit history | Fits | control.history |
| 5.2o | Export documents and the whole system | Platform | |
| 5.3a | Track reviews, expirations, option dates, closeout dates and staging dates | Awkward | Options and closeout fit. A contract ending with no option had no task. Now req.option |
| 5.3b | Configurable alerts, email and calendar notices | Fits | req.task |
| 5.3c | Alerts to the people on a contract when it needs action | Fits | req.task |
| 5.3d | Monitor commitments and report deviations from the workflow | Fits | req.task: each late task with the contract it holds up |
| 5.3e | Benchmark against small business goals and set-asides | Nowhere | Set at award. Acquisition domain |
| 5.3f | Notice when the contracting officer, specialist, COR or contractor’s contact changes | Awkward | The designation had dates but no change. Now req.designate |
| 5.3g | Designation letters to the COR, the COR’s supervisor and the contractor | Awkward | The supervisor got nothing. Now req.designate |
| 5.3h | Shutdown contingency letters to CORs and contractors | Awkward | Letters went one contract at a time. Now req.correspond |
| 5.3i | Mass policy letters to CORs and contractors | Awkward | As 5.3h. Now req.correspond |
| 5.3j | A contract history log | Fits | control.history |
| 5.4a | Purchase card pre-approval and documents | Nowhere | Left out |
| 5.4b | Purchase card data in contract reports | Nowhere | Left out |
| 5.4c | Convenience checks and 1099 reporting | Nowhere | Left out |
| 5.4d | Purchase card order management | Nowhere | Left out |
| 5.5a | Structured and free-text search of documents | Platform | |
| 5.5b | Metadata on documents | Platform | |
| 5.5c | Simple and complex searches | Platform | |
| 5.6a | Dashboards of active contracts, actions due in 30, 60 and 90 days, and actions by person | Awkward | No view of contracts ending or of each person’s work. Now req.option and req.task |
| 5.6b | Canned reports | Platform | |
| 5.6c | Custom reports on workload, finances, the portfolio and lead times | Awkward | Workload as 5.6a, now req.task. Lead times before award are now measure.palt in Acquisition |
| 5.6d | Report subscriptions | Platform | |
| 5.6e | Efficiency, effectiveness and risk metrics, including contracts expiring without renewal | Awkward | The measures cover oversight, but nothing tracked contracts ending. Now req.option |
| 5.6f | Reports on any field | Platform | |
| 5.6g | Benchmark against small business goals | Nowhere | As 5.3e |
| 5.6h | Cycle time for each workflow stage against benchmarks | Nowhere | The stages of 5.1g. Acquisition domain |
| 6.1a | Web service integration | Platform | |
| 6.1b | APIs for PRISM, the current contract writing system | Platform | |
| 6.1c | Custom XML or JSON APIs | Platform | |
| 6.1d | Track funds against invoice payments and ceilings in the Oracle financial system | Awkward | component.financeif paid invoices, but no one watched the money left. Now req.approve-invoice |
| 6.1e | Electronic signature | Fits | component.documents |
| 6.1f | Single sign-on | Platform | |
| 6.1g | Business intelligence tools | Platform | |
| 6.2a | Pre-built roles for contract management | Fits | The personas and control.access |
| 6.2b | Custom roles | Platform | |
| 6.2c | Separate delete, edit and add permissions | Platform | |
| 6.2d | Disable a user | Platform | |
| 6.2e | Sixteen roles, from administrator to counsel | Awkward | The contracting officer, COR and chief fit. The contract specialist had no place. Now role.co. The roles before award and for purchase cards are left to Acquisition or left out |
| 6.3a | FedRAMP Moderate | Platform | |
| 6.3b | An authority to operate | Platform | |
| 6.4a | Records Act handling and full export for archives | Awkward | The file had no retention period. Now req.closeout |
| 6.4b | Import from export files | Platform | |
| 6.4c | Scalable storage | Platform | |
| 6.4d | Fast search as data grows | Platform | |
| 6.5a | Agency-managed encryption keys | Platform | |
| 6.5b | Encryption at rest and in transit | Platform | |
| 6.5c | Audit of system and user actions | Fits | control.history |
| 6.5d | Export audit logs | Platform | |
| 6.5e | A full audit trail for each contract | Fits | control.history |

## Kern County, item by item

Exhibit B is the scope of work. Its objective lists nine features, labeled O1 to O9 here. Section II lists core functions (A), system features (B) and data migration (C), and sections IV to VII list training, support, compliance and performance standards. The cover gives the due date as January 5, 2025, but the schedule inside gives January 5, 2026, after the issue date of November 24, 2025.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| O1 | A central repository with role-based access | Fits | component.file and control.access |
| O2 | Workflows for creating, reviewing and executing contracts | Nowhere | Before award. Acquisition domain |
| O3 | Electronic signatures | Fits | component.documents |
| O4 | Version control and audit trails | Fits | control.history |
| O5 | Reminders of renewals, expirations and deliverable deadlines | Awkward | Deliverables and options fit. Expirations had no task. Now req.option |
| O6 | Dashboards on performance, compliance and key metrics | Fits | The measures and req.inspect |
| O7 | Search by keyword, vendor and date | Platform | |
| O8 | Interfaces to the financial, procurement and document systems | Fits | component.financeif |
| O9 | Training and support | Platform | |
| II.A.1 | Alerts to start a new procurement when a contract expires or funding changes | Awkward | No task started the follow-on. Now req.option. The procurement itself waits for the Acquisition domain |
| II.A.2 | Contracts and board letters from templates and clause libraries | Nowhere | Acquisition domain |
| II.A.3 | Negotiation, redlining and approval, with a vendor portal | Nowhere | Acquisition domain |
| II.A.4 | Signing and sending out the executed contract | Nowhere | The award. Acquisition domain |
| II.A.5 | Dashboards of compliance, financial thresholds, milestones and obligations | Awkward | Compliance and milestones fit. Spending against the obligation had no place. Now req.approve-invoice |
| II.A.6 | Renewals and amendments, escalation of overdue items and upcoming expirations | Awkward | Amendments, options and escalation fit. Expirations as O5. Now req.option |
| II.A.7 | Closure workflows and an archive kept to the retention policy | Awkward | Closure fits req.closeout. No retention. Now req.closeout |
| II.B.1 | Access around the clock on desktop and mobile | Platform | |
| II.B.2 | Drag and drop upload | Platform | |
| II.B.3 | Configurable dashboards by role | Platform | |
| II.B.4 | A repository with version control and audit trail | Fits | control.history |
| II.B.5 | Alerts for deadlines, renewals, breaches and thresholds | Awkward | Deadlines and breaches fit. Renewals as O5, thresholds as II.A.5. Now req.option and req.approve-invoice |
| II.B.6 | Routing inside and outside the county for review and approval | Awkward | The contractor never signed a modification. Now req.modify and the portal’s letters screen |
| II.B.7 | Custom reports and exportable audit logs | Platform | |
| II.B.8 | DocuSign or Adobe Sign | Fits | component.documents |
| II.B.9 | HIPAA-compliant storage | Platform | |
| II.C.1 | Migrate existing contracts | Platform | |
| II.C.2 | Interfaces to county systems | Platform | |
| IV.1 | Training for administrators and users | Platform | |
| IV.2 | Manuals, guides and videos | Platform | |
| IV.3 | Training by role | Platform | |
| IV.4 | A knowledge base and help desk | Platform | |
| IV.5 | Refresher training | Platform | |
| IV.6 | Accessible training in English and Spanish | Platform | |
| V.1 | Technical support | Platform | |
| V.2 | Updates and patches | Platform | |
| V.3 | System performance monitoring | Platform | |
| V.4 | Optimization sessions | Platform | |
| V.5 | Response to critical issues in 30 minutes | Platform | |
| V.6 | A dedicated project manager | Platform | |
| VI.1 | HIPAA encryption, access controls and logging | Platform | |
| VI.2 | Federal, state and county security rules | Platform | |
| VI.3 | Logs of every user action and document change | Fits | control.history |
| VI.4 | Kern County’s records retention policy | Awkward | As II.A.7. Now req.closeout |
| VI.5 | Multi-factor authentication and roles | Platform | |
| VI.6 | Data stored in the United States | Platform | |
| VII.1 | 99.9 percent uptime | Platform | |
| VII.2 | Support tickets answered in one business day | Platform | |
| VII.3 | Critical issues resolved in 24 hours | Platform | |
| VII.4 | Quarterly performance reviews | Platform | |
| VII.5 | An annual product roadmap | Platform | |

## Sources

- Executive Office of the President, Office of Administration, [Enterprise Contract Lifecycle Management Solution, sources sought EOP-OAS-SS-22-0001](https://sam.gov/opp/4917a7ad7b0f4b77bf469772b2aa3b0f/view), with its requirements document and key capabilities matrix, February 4, 2022.
- Kern Behavioral Health & Recovery Services, [Request for Qualifications to Develop a Contract Life Management System](https://itsapps.kerncounty.com/iframed/CMS/rfp/uploaded_file/907.pdf), issued November 24, 2025.
- [FAR 52.232-22, Limitation of Funds](https://www.acquisition.gov/far/52.232-22) and [FAR 4.805, Storage, handling, and contract files](https://www.acquisition.gov/far/4.805), cited for the changes.
