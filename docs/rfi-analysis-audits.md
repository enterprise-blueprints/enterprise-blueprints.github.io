# Testing audits, inspections and evaluations against real procurements

The [Federal Inspector General audits, inspections and evaluations](../data/federal-audits.json) model follows an Inspector General’s oversight work from the risk assessment to a recommendation closed. The audit manager ranks the agency’s programs by risk, and the Inspector General approves an annual plan with the required work first. For each engagement, the team declares its independence and the manager writes a plan. Auditors request records, test them in work papers and develop findings, and the manager signs them off. An independent referencer checks the draft, and the agency comments. The final report is posted within 3 days, and each recommendation is followed to a management decision and final action. It was written from GAO’s Yellow Book, CIGIE’s Blue Book and Silver Book, OMB Circular A-50 and the Inspector General Act’s reporting rules. This test reads two documents item by item, one federal and one from a county:

- **Homeland Security Office of Inspector General, Case Management Software RFI.** It describes the tool its auditors, inspectors and evaluators use, which replaces TeamMate. Its answers to vendors’ questions call it “an Audit Case Management Tool”. Its 69 functional requirements fall under workflow, evidence and work papers, and documents and records, and it adds 13 non-functional capabilities.
- **Miami-Dade County Audit and Management Services, AMS Audit Software.** A draft scope of services for the county’s internal audit department, which uses AuditBoard today. It has 54 bulleted requirements.

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product, not the work. No domain model should hold these.

We read both documents before changing the model, so their verdicts describe the model as it was first written.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| [Department of Homeland Security Office of Inspector General, Case Management Software, RFI REQINN-22-00-035](https://sam.gov/opp/45d75064d8be4b84a1679c50a8f7730b/view) (June 6, 2022, answers June 15, 2022) | 82 | 24 | 14 | 10 | 34 |
| [Miami-Dade County Audit and Management Services, AMS Audit Software, draft scope of services](https://www.miamidade.gov/Apps/ISD/StratProc/ProcurementNAS/pdf_Files/FutureSolicitations/AMS_Audit_Software_-_Future_Competitive_Posting.pdf) (undated, stamped “Est. 04112022”) | 54 | 17 | 5 | 3 | 29 |
| **Total** | **136** | **41** | **19** | **13** | **63** |

Both buyers want one system for the whole engagement, from planning to follow-up, and their items about the work mostly land on existing requirements: records requests, work papers, supervisory review, referencing, letters, tasks and recommendation tracking. Miami-Dade’s list leans toward the product: hosting, sign-on, offline work and dashboards make up 29 of its 54 items. The county follows its own standards rather than the Inspector General Act, but its audit cycle is the same.

The gaps fall in six places:

- Templates for each kind of engagement, with standard milestones and an audit program of procedures.
- Staffing: skills, certifications, workload, training hours and time charged to engagements.
- Indexing, in which the author links each statement to its evidence before the referencer checks it.
- Management alerts, issued before the report when a problem can’t wait.
- A library of the office’s policies, procedures and lessons learned.
- Records schedules: holds, disposal and transfer to the National Archives.

## What we changed

- **Templates for each kind of engagement.** The engagement plan in req.engagement-plan now starts from the office’s template for its kind, such as a performance audit, an inspection, an evaluation or the yearly information security evaluation. The template carries standard milestones with their usual durations, an audit program of standard procedures and the document templates the engagement uses. The manager tailors the procedures, and the engagement keeps the template’s version. A new record, Engagement template, holds them (DHS 1.1, 1.2, 1.9, 1.10 and 2.9, Miami-Dade P.3, W.2, W.4 and W.5).
- **Holds.** The engagement lifecycle has a new On hold state, entered from fieldwork with a reason. When the engagement resumes, its milestones move by the time it was held (DHS 1.8).
- **Staffing and competence.** A new step, Staff the engagement, and requirement, req.staff, have the Assistant Inspector General assign each team from staff profiles that hold skills, certifications and continuing education. The workspace shows each person’s committed hours, and staff charge their hours to engagements each week against a budget. Training is tracked against the Yellow Book’s 80 hours and the Blue Book’s 40 hours every two years, and a new measure counts the staff on track. Two new records, Staff member and Time entry, and a new Staffing screen carry it (DHS 1.12, 1.13 and 1.15, Miami-Dade A.8 and P.4).
- **Indexing before referencing.** The auditor now indexes each fact, number and conclusion to its work paper while writing the draft, in req.draft-report. The referencer opens each index, marks it supported or not and signs off, in req.reference. The referencing assistant now checks indexed numbers and proposes an index where one is missing (DHS 2.6).
- **Management alerts.** When a problem can’t wait for the report, the Assistant Inspector General issues a management alert to the agency head, and its recommendations are tracked like any report’s, in req.issue (DHS 3.5).
- **Smaller changes.**
  - Records requests now remind the agency’s liaison three working days before the due date and again when it passes (DHS 2.3).
  - The agency’s contacts stay on the engagement and are updated when they change (DHS 3.23).
  - Work papers have a reference number, a scope and a status (Miami-Dade W.3).
  - The access control now reviews each engagement’s access every quarter (DHS 3.24).
- **A library.** The quality requirement now keeps the office’s policies and procedures, templates, legal opinions and lessons learned from quality reviews in one searchable library, each with its version and effective date (DHS 3.18 and 3.20).
- **Records schedules.** When an engagement’s last recommendation closes, its file is kept under the office’s approved records schedule, in req.close. The schedule decides when work papers may be destroyed and which records go to the National Archives as permanent records, with their metadata. A hold for litigation, a peer review or a records request stops disposal (DHS 3.26 to 3.33). Investigations and Contract administration already describe their own schedules in their closing requirements, so this is the third domain to do so.

## What we left out

- **Enterprise risk management.** Miami-Dade wants to link risks, controls and mitigation across departments (A.3). That is management’s own risk program, which auditors review but don’t run. The model’s risk assessment ranks programs for audit, and stops there.
- **Investigations.** The DHS RFI says it is for audits, inspections, evaluations and compliance reviews. Its office’s investigations have their own case system, and the Inspector General investigations domain models them. A compliance review fits the model as one more kind of engagement template.
- **The platform.** Templates as product settings, search, tags, file types, editing at the same time, hosting, single sign-on, offline work, dashboards, exports, data ownership, support and training describe the product. They make up 63 of the 136 items.

## Homeland Security, item by item

Table 1 numbers the functional requirements 1.1 to 3.33, and the table keeps those numbers. It marks each one High Priority or Nice to Have, which doesn’t change its verdict. Table 2’s non-functional capabilities are numbered 1 to 13, and the table calls them N1 to N13.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 1.1 | Standard, reusable workflows for each kind of engagement, from planning to referencing, publication, disputes and closeout | Awkward | No templates. Now each engagement starts from the template for its kind, in req.engagement-plan |
| 1.2 | Standard durations for the major activities | Awkward | Milestones were set by hand. Now the template carries standard durations |
| 1.3 | Several people working in one workflow at once | Platform |  |
| 1.4 | Several workflows in one project | Platform |  |
| 1.5 | Versions of workflow templates | Platform |  |
| 1.6 | Workflow templates linked to document templates | Platform |  |
| 1.7 | A unique number for each project | Fits | The engagement record |
| 1.8 | Open, close, hold and archive; close only when the corrective action plan is done and approved | Awkward | Closing fit life.engagement and req.close. No hold. Now an On hold state |
| 1.9 | Workflows generated for each activity, from startup to closure, by the office’s rules | Awkward | No templates. Now each engagement starts from the template for its kind, in req.engagement-plan |
| 1.10 | Expected schedules for the major activities | Awkward | As 1.2 |
| 1.11 | Documents filled from the project’s details | Fits | req.correspond, req.draft-report |
| 1.12 | Staff assignments and changes by managers | Awkward | The plan named a team, but no one assigned staff. Now req.staff |
| 1.13 | Staff profiles with skills and certifications | Nowhere | Now req.staff and the Staff member record |
| 1.14 | Assignments and due dates by person or team | Fits | req.task |
| 1.15 | Workload, to see who can take more work | Nowhere | Now req.staff |
| 1.16 | Elapsed time of activities, to find bottlenecks | Fits | measure.fieldwork, measure.ontime |
| 1.17 | Progress against benchmark timelines | Fits | req.engagement-plan milestones, measure.ontime |
| 1.18 | Exporting data for lifecycle metrics | Platform |  |
| 1.19 | Overriding automated activities | Platform |  |
| 1.20 | The history of workflow actions with users and dates | Fits | control.history |
| 1.21 | Current workflow status | Fits | life.engagement, screen.engagements |
| 1.22 | Reminders of upcoming and overdue actions | Fits | req.task |
| 1.23 | Subscribing to alerts | Platform |  |
| 1.24 | Links in alerts | Platform |  |
| 1.25 | Action items such as interviews, recommendations and issues | Fits | req.task, the Recommendation record |
| 2.1 | Requesting evidence from outside the office | Fits | req.request-records |
| 2.2 | Tracking requests and receipts, including during closeout | Fits | req.request-records, req.close |
| 2.3 | Reminders to sources when evidence is late | Awkward | Only the office was told. Now the liaison is reminded, in req.request-records |
| 2.4 | Documents received tied to their request | Fits | req.provide |
| 2.5 | Links from the report to its evidence | Fits | req.reference |
| 2.6 | “Indexing”: the author links each statement to its evidence | Awkward | The referencer made the links. Now the auditor indexes in req.draft-report |
| 2.7 | “Referencing”: an independent reviewer validates and signs off each link | Fits | req.reference |
| 2.8 | Each work paper’s purpose, source, scope and conclusion | Fits | req.evidence, the Work paper record. Scope added as a field |
| 2.9 | Templates for engagement memos, audit plans, draft reports and memorandums of record | Awkward | Letters and the draft fit, but plans had no template. Now in req.engagement-plan |
| 2.10 | Documents and data linked to the project | Fits | component.auditfile |
| 2.11 | Notes to supervisors, coaching notes and approvals | Fits | req.supervise |
| 3.1 | A structured repository for each project | Fits | component.auditfile |
| 3.2 | Many file types | Platform |  |
| 3.3 | Uploading files | Platform |  |
| 3.4 | Access by assignment and role | Fits | control.access |
| 3.5 | Templates for engagement memos, audit reports and management alerts | Awkward | No management alerts. Now in req.issue |
| 3.6 | Versions of document templates | Platform |  |
| 3.7 | Document templates assigned to workflow templates | Platform |  |
| 3.8 | Notices of new templates | Platform |  |
| 3.9 | Standard metadata on templates | Platform |  |
| 3.10 | User tags on documents | Platform |  |
| 3.11 | Metadata generated from actions | Platform |  |
| 3.12 | Documents created from templates | Fits | req.correspond, req.draft-report |
| 3.13 | Links inside documents | Platform |  |
| 3.14 | Several people editing at once | Platform |  |
| 3.15 | Every version kept and recoverable | Fits | control.signoff, component.auditfile |
| 3.16 | Changes and comments tracked by editor and reviewer | Fits | req.supervise, control.history |
| 3.17 | Search across project data | Platform |  |
| 3.18 | Search of the knowledge repository | Nowhere | Now the library in req.quality |
| 3.19 | Keyword, tag and full-text retrieval | Platform |  |
| 3.20 | A library of policies, legal opinions, lessons learned, standards and templates | Nowhere | Now in req.quality |
| 3.21 | Job aids and FAQs for users | Platform |  |
| 3.22 | Correspondence prepared, sent and logged with its date, recipient and method | Fits | req.correspond |
| 3.23 | Points of contact and organizations, and how they relate | Awkward | Only the entrance conference recorded contacts. Now on the engagement |
| 3.24 | Reviewing access rights | Awkward | Access was set, never reviewed. Now a quarterly review in control.access |
| 3.25 | Records of every engagement with its events | Fits | component.auditfile, control.history |
| 3.26 | Records tied to their approved records schedule | Nowhere | Now in req.close |
| 3.27 | Records found and exported for FOIA, essential records and an audit log | Awkward | The log fit control.history. Now the file’s schedule in req.close |
| 3.28 | Metadata for permanent records sent to the National Archives | Nowhere | Now in req.close |
| 3.29 | Disposal under the schedule | Nowhere | Now in req.close |
| 3.30 | A freeze on disposal, and resuming it | Nowhere | Now a hold in req.close |
| 3.31 | Transfer of permanent records to the National Archives | Nowhere | Now in req.close |
| 3.32 | Keeping data as long as the schedules require | Nowhere | Now in req.close |
| 3.33 | Reports of audit trails and records compliance | Awkward | The log fit control.history. Records compliance now follows req.close |
| N1 | Cloud, data center or software as a service, and FedRAMP level | Platform |  |
| N2 | Security and privacy controls such as role-based access | Platform |  |
| N3 | Backup and recovery for high availability | Platform |  |
| N4 | Exporting case data and metadata | Platform |  |
| N5 | Importing legacy data | Platform |  |
| N6 | Government ownership of its data | Platform |  |
| N7 | The user experience | Platform |  |
| N8 | Performance | Platform |  |
| N9 | APIs | Platform |  |
| N10 | Product updates | Platform |  |
| N11 | Implementation approach | Platform |  |
| N12 | Operational support | Platform |  |
| N13 | Reporting and analytics tools | Platform |  |

## Miami-Dade, item by item

The draft scope uses unnumbered bullets, so the table labels each by its section and order: A for the desired functionality in the introduction, G for general requirements, S for data security and infrastructure, P for audit planning, W for workpaper functionality and R for reporting capabilities.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| A.1 | Documentation, testing, follow-up and reporting in one place, with remediation workflows and action plans | Fits | component.auditfile, req.decision, req.close |
| A.2 | Planning and a simpler risk assessment that reports coverage across county entities | Fits | req.risk |
| A.3 | Linking risks, controls and mitigation across departments | Nowhere | Left out: management’s own risk program |
| A.4 | Accounting, finance and IT working with the auditors | Fits | component.agencyportal |
| A.5 | Real-time access, synchronization and version control | Platform |  |
| A.6 | Collaboration during work paper review | Fits | req.supervise |
| A.7 | Following up with stakeholders on requests and issues | Fits | req.request-records, req.decision |
| A.8 | Tracking staff time on audits | Nowhere | Now req.staff |
| A.9 | Dashboards for audits and staffing | Platform |  |
| G.1 | A cloud package shared by many users | Platform |  |
| G.2 | Online with little downtime | Platform |  |
| G.3 | An easy interface | Platform |  |
| G.4 | Single sign-on | Platform |  |
| G.5 | Microsoft Office and Adobe PDF | Platform |  |
| G.6 | No limits on files | Platform |  |
| G.7 | Support around the clock | Platform |  |
| G.8 | Training before go-live | Platform |  |
| G.9 | Configurable workflows with prompts and reminders | Platform |  |
| G.10 | Project dashboards | Platform |  |
| G.11 | Work papers offline at sites without internet | Platform |  |
| G.12 | No overwriting when people edit at once | Platform |  |
| G.13 | The county owns its data | Platform |  |
| G.14 | Exporting all data | Platform |  |
| G.15 | Configuring fields | Platform |  |
| S.1 | A SOC 2 Type II report | Platform |  |
| S.2 | Hosting with a major provider | Platform |  |
| S.3 | Disaster recovery and backups | Platform |  |
| S.4 | Scalable storage | Platform |  |
| S.5 | Protection from unauthorized users | Platform |  |
| S.6 | Any browser and operating system | Platform |  |
| S.7 | Security administrators | Platform |  |
| S.8 | Read-only and edit access | Platform |  |
| S.9 | Regular upgrades | Platform |  |
| P.1 | A central audit universe | Fits | req.risk, the Auditable area record |
| P.2 | Risk assessments on the department’s criteria | Fits | req.risk |
| P.3 | A library of standard and user-defined work paper templates | Awkward | No templates. Now each engagement starts from the template for its kind, in req.engagement-plan |
| P.4 | Staff hours by project | Nowhere | Now req.staff and the Time entry record |
| W.1 | Work papers organized by project | Fits | req.evidence, component.auditfile |
| W.2 | Templates for planning documents, lead sheets, finding sheets and reports | Awkward | No templates. Now each engagement starts from the template for its kind, in req.engagement-plan |
| W.3 | Reference numbers and descriptions for work papers | Awkward | The record had no number. Now a reference field |
| W.4 | A library of project templates for new audits | Awkward | No templates. Now each engagement starts from the template for its kind, in req.engagement-plan |
| W.5 | Cloning an audit program | Awkward | No audit programs. Now the template’s standard procedures |
| W.6 | Attaching files of many formats | Platform |  |
| W.7 | Links between work papers | Platform |  |
| W.8 | Sign-off by preparers and approvers | Fits | req.supervise |
| W.9 | Review notes in each work paper | Fits | req.supervise |
| W.10 | Who created, completed and cleared each review note, and when | Fits | req.supervise, control.history |
| W.11 | The history of edits to a work paper | Fits | control.signoff, control.history |
| W.12 | Each work paper’s status | Fits | req.supervise, the Work paper record |
| W.13 | Each auditor’s projects and their status | Fits | req.task, screen.engagements |
| W.14 | An issue workflow between reviewers and issue owners | Fits | req.decision, req.close |
| W.15 | Starting and tracking corrective actions | Fits | req.decision, req.task |
| R.1 | Report templates with the county’s logo | Platform |  |
| R.2 | Findings brought into the report | Fits | req.draft-report |

## Sources

- Department of Homeland Security, Office of Inspector General, [Case Management Software, RFI REQINN-22-00-035](https://sam.gov/opp/45d75064d8be4b84a1679c50a8f7730b/view), June 6, 2022, with the Government’s Response to RFI Questions, June 15, 2022.
- Miami-Dade County, Audit and Management Services Department, [AMS Audit Software, draft scope of services](https://www.miamidade.gov/Apps/ISD/StratProc/ProcurementNAS/pdf_Files/FutureSolicitations/AMS_Audit_Software_-_Future_Competitive_Posting.pdf), a future competitive posting stamped “Est. 04112022”.
- GAO, [Government Auditing Standards, 2024 Revision (GAO-24-106786)](https://www.gao.gov/products/gao-24-106786), and CIGIE, [Quality Standards for Inspection and Evaluation, December 2020](https://www.ignet.gov/sites/default/files/files/QualityStandardsforInspectionandEvaluation-2020.pdf), cited for the training hours in req.staff.
