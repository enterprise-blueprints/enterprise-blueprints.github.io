# Public RFIs and RFPs for testing the core models

We plan to test the core reference models against real procurement documents: map each requirement in a document onto the model, and record what fits cleanly, what fits awkwardly and what has nowhere to go. This page lists the public documents found on 2026-12-14 and how useful each one looks. We link to them rather than copy them.

## Appeals

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [DMV Administrative Hearings Management System, RFP PR14549](https://evp.nc.gov/_entity/annotation/d4389d88-4e0e-f011-bae2-001dd80a67c9/api) | North Carolina Department of Transportation, March 2025 | 76 numbered functional requirements with IDs, in groups: requesting a hearing and paying its fee, refunds, cancelling, scheduling, conducting hearings, correspondence, documents, reporting, workflow, the user interface, identity and access, and interfaces. Reference tables of hearing codes, decisions and denial reasons. | Best test material. Specific, numbered and covers most of an appeal from request to decision. Its fees and refunds have no home in our Appeals model yet. |
| [Appellate Courts Case Management Solution RFP](https://www.courtswv.gov/sites/default/pubfilesmnt/2025-05/RFP-ICA-CMS_20220818_0.pdf) | Supreme Court of Appeals of West Virginia, August 2022 | Exhibit 10 is a yes, partial or no matrix of 68 items: 51 about the work (case tracking, people, configuration, documents and calendars) and 17 about the vendor and cost. | Good second test. It is a court rather than an agency board, and a quarter of its items are about the vendor or cost. |
| [Appeals Innovation and Integration Services (AI2S) RFI, VA-27-00017929](https://sam.gov/opp/733942773e284c9b9efae3fe73b163f1/view) | Department of Veterans Affairs, for the Board of Veterans' Appeals, November 2026 | A draft performance work statement whose section 5.2 lists 327 requirements in five capabilities: Workflows, Document Review, Hearings, decision and correspondence documents, and reporting. The questions to vendors cover replacing Caseflow and VACOLS within a year. | Best fit of the three, and the first to ask for AI. Done in [rfi-analysis-appeals.md](rfi-analysis-appeals.md). |
| [Appeals Case Management System feasibility study report](https://www.cdss.ca.gov/acms/res/ACMS%20FSR_Final%20Mod-10-11-2013.pdf) | California Department of Social Services, State Hearings Division, 2013 | Section 3.5 lists business requirements as detailed bullets: case identification, calendaring hearings, the change log for HIPAA, case notes, the document archive and public intake. | Useful detail on scheduling and public access, but older and written as a planning study, not a numbered matrix. |

## Grants

We tested the Grants model against Idaho and the Delta Regional Authority in [rfi-analysis-grants.md](rfi-analysis-grants.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Integrated Grants Management Software RFI](https://s3.us-west-2.amazonaws.com/portoftacoma.com.if-us-west-2-or/s3fs-public/2026-02/rfi_-_grants_management_software.pdf) | Port of Tacoma, January 2026 | About 25 capabilities in a bulleted list: intake, award setup and changes, monitoring, closeout, grant budgets, drawdowns and reimbursements, audit trails, 2 CFR 200 compliance, two organizations in one system, integration, reporting and federal reporting. | Good test, short. It is written from the recipient's side and leans on post-award finance, which our Grants model barely covers. Used in the [Appeals test](rfi-analysis-appeals.md#outcomes-kpis-capabilities-and-challenges-from-the-sources) for award payments. |
| [Grants QSMO market research RFI](https://www.gao.gov/assets/d24106008.pdf) | HHS Grants Quality Service Management Office, March 2022 | Known only through GAO-24-106008 and conference slides. The RFI itself was issued through GSA's market research system and is not posted. | Not available. |
| [Citywide grants management system RFI ITD-002-18](https://thebuyline.seattle.gov/2018/11/01/request-for-information-rfi-citywide-grants-management-system-rfi-itd-002-18) | City of Seattle, 2018 | The page no longer loads. | Not available. |
| [Grant Management System software solution, RFP 2023-01](https://www.sco.idaho.gov/LivePages/rfp-grant-management-system-software-solution.aspx) | Idaho State Controller’s Office, 2023 | A spreadsheet of 105 numbered requirements (Attachment 1), in the order of a grant’s life, for a state agency that passes federal victim-services grants on to about 50 local organizations. | Best Grants test material: the grantor’s side, item by item. Done. |
| [Grant Management System RFP](https://dra.gov/wp-content/uploads/2026/02/RFP-Grants-Management-System.pdf) | Delta Regional Authority, February 2026 | 24 bulleted capabilities in five groups: portal, lifecycle, finance, reporting, and data and security. | Short, recent and federal. Done. |
| [Enterprise grant management system, RFP 7597648](https://purchasing.ri.gov/rivip/stateagencybids/7597648.pdf) | State of Rhode Island, November 2018 | The narrative for a system that serves the state as both grantee and grantor. Its detailed requirements are in Appendix C, which the posted PDF doesn’t include. | Not available without Appendix C. |

## Budget

We tested the Budget model against Nebraska and Elk Grove in [rfi-analysis-budget.md](rfi-analysis-budget.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [New budget request system, RFI BR03](https://das.nebraska.gov/materiel/purchasing/RFI%20BRO3/RFI%20BR03.pdf) | Nebraska State Budget Division, 2021 | 19 numbered features for the system that more than 80 state agencies use to build budget requests, including base budgets with “issues” and versioning. | Best Budget test material, though written for a central budget office. Done. |
| [Budget software solution RFP](https://elkgrove.gov/sites/default/files/city-files/Departments/purchasing/request-for-proposals/2026/coeg-budget-software-solution-rfp-final.pdf) | City of Elk Grove, February 2026 | Eight objectives and 14 specifications, including approval workflow, a budget book, personnel forecasting and capital budgets. Its functional matrix is a separate file that isn’t posted. | Short. Done. |
| [Budget management system, B&F RFP 2025-01](https://hiepro.ehawaii.gov/resources/150989/RFP-Department%20of%20Budget%20and%20Finance%20%20Budget%20Management%20System%20RFP.pdf) | Hawaii Department of Budget and Finance, January 2025 | 17 functional and technical areas, from budget preparation and execution to workforce controls. The requirements are in Attachment B, an Excel file that isn’t posted. | Not available without Attachment B. |
| Enterprise budgeting system replacement, DOIT-FY-16-24 | Maryland Department of Information Technology | A requirements outline in Attachment W. | Not available: the files return 404. |

## FOIA

FOIA became a core domain in December 2026, and we tested it against the first three documents in [rfi-analysis-foia.md](rfi-analysis-foia.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [RFI - National FOIA Portal](https://sam.gov/opp/e517e84e700f4157967e50e6ac3cd548/view) | Department of Justice, March 2022 | A guided wizard on FOIA.gov that helps the public choose the right agency and describe the records they want. | Narrow: only the request step. Done. |
| [FOIA, eDiscovery and Matter Management RFI, FRTIB-OGC-RFI-2026-001](https://sam.gov/opp/b2a14fde343545228daa4ef01279e0d4/view) | Federal Retirement Thrift Investment Board, 2026 | Six areas of interest, including FOIA intake, tracking, review, redaction and reporting, and Microsoft 365 integration. | Partial: areas, not requirements. Done. |
| [Request management system RFP 1149-2015](https://legacy.winnipeg.ca/finance/findata/matmgt/documents/2015/1149-2015/1149-2015_Proposal_Submission.pdf) | City of Winnipeg, 2015 | A questionnaire of 117 numbered requirements, mandatory and desirable, for taking in, tracking, redacting and answering requests under Manitoba’s access law. About half describe the product. | Best FOIA test material. Done. |
| [A Reference Model for the Freedom of Information Act](https://www.mitre.org/sites/default/files/2023-04/PR-22-4212-A-Reference-Model-for-The-Freedom-of-Information-Act.pdf) | MITRE, 2023 | A 327-page reference model of FOIA’s business processes and information, not a procurement. | Compared in [rfi-analysis-foia.md](rfi-analysis-foia.md#comparison-with-mitres-model). Its site blocks downloads from scripts, so save it from a browser. |

## Hiring

Hiring became a core domain in December 2026, and we tested it against the first three documents in [rfi-analysis-hiring.md](rfi-analysis-hiring.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Employment recruitment software, RFP TCAS-2021-01-MS, Exhibit 1](https://courts.ca.gov/system/files/solicitation-request-document/tcas-2021-01-ms-exhibit-1-minimum-employment-recrutiment-software-requirements.pdf) | Judicial Council of California, January 2021 | 47 functional requirements for the Superior Courts’ recruiting, from postings and applications to exams, eligibility lists, background checks, onboarding and EEO reports, plus 26 on hosting and support. | Best Hiring test material. Done. |
| [Talent acquisition system, RFP UTA2026-012, Attachment A](https://resources.uta.edu/business-affairs/procurement/rfp-files/uta2026-012/UTA2026-012%20Attachment%20A%20-%20Requirements%20Matrix-2.pdf) | University of Texas at Arlington, November 2025 | A matrix of 138 requirements: 57 core features for faculty and staff hiring through search committees, and 81 security and hosting questions. | Done. |
| [Talent acquisition software RFI, 36C10B23Q0260](https://sam.gov/opp/03a8cf58c9274f40b1134545a3ff8ec3/view) | Department of Veterans Affairs, May 2023 | 24 functional areas for replacing VA’s talent acquisition system, from position classification and job analysis to security adjudication, onboarding and workload, written under the federal hiring rules. The SAM.gov page needs a browser. | Best federal Hiring test material. Done. |
| Talent acquisition and talent management suite, RFI 31907-24001 | Tennessee Department of Human Resources, 2024 | A state talent acquisition suite. | Not available: the file returns 403. |

## Position management and classification

Classification became a core domain in December 2026, and we tested it against the first four documents in [rfi-analysis-classification.md](rfi-analysis-classification.md). Position management joined it later that month, and we tested its planning half against OPM and Alameda County in [rfi-analysis-positions.md](rfi-analysis-positions.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Talent acquisition software RFI, 36C10B23Q0260](https://sam.gov/opp/03a8cf58c9274f40b1134545a3ff8ec3/view) | Department of Veterans Affairs, May 2023 | Four of its 24 functional areas cover classification: a description builder with the OF 8, a library of descriptions, workload and metrics. The SAM.gov page needs a browser. | Best software test for Classification. Done. |
| [Position description development and classification automated system RFI, M00264-23-RFI-0013](https://sam.gov/opp/c848cfa36686415a88f990bb530d2180/view) | Marine Corps, Headquarters Administration and Resource Management Division, February 2023 | Seven points, mostly about the vendor and its platform, plus software that develops and classifies descriptions for every General Schedule pay plan. A later notice sole-sourced the subscription. | Thin, mostly platform. Done. |
| [Classification and position description services, RFQ-22-110](https://sam.gov/opp/ae0299ba63824efb86b1d4f3d1c6edfe/view) | Indian Health Service, Great Plains Area, June 2022 | A statement of work that buys classification from a contractor and describes each step: series, standards, factors, FLSA, the OF 8, wage grade, turnaround and monthly reports. | Best test of the work itself. Done. |
| [Job Evaluation System RFI](https://www.cs.ny.gov/JobEvaluationSystemRFI.pdf) | New York State Department of Civil Service, October 2022 | Seven minimum functions for a quantitative job evaluation system across 3,000 state titles, with questions on pay equity, benchmarking and cost. The 2024 RFI and the later RFP files return 404. | The state job-class test. Done. |
| [Federal HRIT Modernization, second RFI, FHRITM250001](https://sam.gov/opp/1ce407dde4644e1c98fc3323b35b045e/view) | Office of Personnel Management, September 2025 | A draft performance work statement for one human capital platform for the government. Area A1.3 lists 18 position management requirements. | Best federal test of position management. Done. |
| [Position Request System, RFP 902233, Exhibit C](https://www.acgov.org/gsaapp/purchasing/bidContent_ftp/rfpDocs/2649_902233-Exhibit-C-Business-Requirements.pdf) | Alameda County Human Resource Services | Eight kinds of position request, four approval routes, effective dates, and links to PeopleSoft and the budget system. | Best test of position requests. Done. |
| Statewide Personnel System RFP 060B3490012, Attachments F9 and F9b, position control | Maryland Department of Information Technology | Position control requirements for a state personnel system. | Not available: the files return 404. |
| Statewide Personnel System RFP 060B3490012, Attachment F3, classification and salary | Maryland Department of Information Technology | Classification and salary requirements for a state personnel system. | Not available: the file returns 404. |

## Inspector General investigations

Investigations became a core domain in December 2026, and we tested it against the first two documents in [rfi-analysis-investigations.md](rfi-analysis-investigations.md). The reprisal complaints, proactive leads, seven-day letter and peer review added later are untested: a procurement that tracks whistleblower reprisal investigations would test them. Searches in December 2026 found no public one with readable requirements, and the Homeland Security lead below turned out to be for audits. The reprisal process was tested instead against the Defense Department Inspector General's manual, listed below. Offices that investigate reprisal buy support for systems they already have, such as the Defense Department Inspector General's D-CATSe and the Office of Special Counsel's case system, and their solicitations cover operations, not case work.

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Office of Investigations Case Management Services RFI, VAOIG-RFI-26-0001](https://sam.gov/opp/4f1f04b4f3ae4f85aeaf39c663c04d58/view) | Department of Veterans Affairs Office of Inspector General, March 2026 | A draft statement of work with 31 core capabilities for a law enforcement case management system: case tracking, referrals, reviews, subpoenas, evidence barcodes, grand jury protections, time, support requests and IG Act reporting. | Used. Strong on investigations, silent on the hotline. |
| [Investigative Case Management System, Request for Bids](https://oig.sc.gov/sites/oig/files/Documents/CMS_IFB_Final.pdf) | South Carolina Office of the State Inspector General, November 2022 | A short list from a small administrative office replacing a spreadsheet: web and manual intake, routing, templates, a file organized by purpose and reports on elapsed days. | Used. Tests the intake and the case file. |
| Case Management System sources sought, 89303026NIG000059 | Department of Energy Office of Inspector General, April 2026 | A cloud system for investigations and the hotline, with a requirements spreadsheet. | Not used: the attachments are marked Controlled Unclassified Information. |
| [Investigative Case Management Software, Request for Proposals](https://ig.ny.gov/request-proposals-investigative-case-management-software) | New York State Offices of the Inspector General, March 2025 | Functional requirements in section 5.1.1: intake from a portal, a mailbox and other systems, a weekly review panel that decides each complaint, referrals with acknowledgement deadlines, investigations, reports through peer review, retention and disposition, evidence, discovery and freedom-of-information requests. The detailed list is an Excel appendix. | Untested. Readable, but it never mentions reprisal, so it would test the core again, not the reprisal content. |
| Managed Service Provider RFI for D-CATSe support, HQ003424RXXX2 | Defense Department Office of Inspector General, through Washington Headquarters Services, May 2026 | Operations and help desk support for the Dynamics-based case system that holds the office's hotline and reprisal investigations. | Not usable: the work statement is behind a sign-in, and the notice lists no case management functions. |
| [Administrative Investigations Manual](https://www.dodig.mil/Portals/48/Documents/Components/AI/AI%20Manuals/AI%20Manual%20ALL%20-%20Final%2012-06-2024.pdf) | Defense Department Office of Inspector General, revised December 2024 | How its Whistleblower Reprisal Investigations directorate takes in, investigates, reports and closes reprisal complaints, including those from contractor and grantee employees under 10 U.S.C. 4701. | Used, as a manual rather than a procurement. The site refuses automated downloads, so it was saved by hand. |
| [Case Management Software RFI, RFIREQINN2200035](https://sam.gov/opp/45d75064d8be4b84a1679c50a8f7730b/view) | Homeland Security Office of Inspector General, June 2022 | 69 functional requirements and 13 non-functional capabilities for an audit management tool to replace TeamMate. The answers to vendors' questions confirm it is "an Audit Case Management Tool". | Not for this domain: it covers audits, inspections and evaluations, and never mentions investigations, the hotline or reprisal. Used for the Audits domain instead. |

## Workplace misconduct and discipline

Workplace misconduct became a core domain in December 2026, split from Investigations, and we tested it against the first two documents in [rfi-analysis-misconduct.md](rfi-analysis-misconduct.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Anti-Harassment Case Management Software, sources sought HDTRA125R0032X](https://sam.gov/opp/42f7f641b49b41b395eb1b7b4cac140a/view) | Defense Threat Reduction Agency, September 2024 | The dates, reports and letters an EEO office's anti-harassment case software must track, from receipt to closure. | Used. Tests intake, inquiry and reporting. |
| [Employee Relations and Anti-Harassment Program Support, 12318718R0001](https://sam.gov/opp/a8cf9e77e55e12e5a3b3b883d142daca/view) | USDA Forest Service, March 2018 | A work statement for contract inquiry officials and investigators on a harassment triage team, with deadlines, quality checks and trend reports. | Used. Tests the inquiry and the program reports. |
| [Labor and Employee Relations Information System, 693KA9-21-R-00014](https://sam.gov/opp/8f1a269a53fd4089a9ee88266e3e0457/view) | Federal Aviation Administration, August 2022 | Case management for labor relations, employee relations and anti-harassment across the Department of Transportation. | Not used: its pages are marked For Official Use Only, and it is mostly about hosting. |

Neither document tests discipline from the proposal to the appeal. A procurement for an employee relations case system that tracks adverse actions would.

## EEO complaints

EEO complaints became a core domain in December 2026, and we tested it against the first five documents in [rfi-analysis-eeo.md](rfi-analysis-eeo.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [EEO Case Management Development Platform, 74330224R0001](https://sam.gov/opp/d8a7271e25e94c608af2e852988c907e/view) | American Battle Monuments Commission, October 2023 | Numbered criteria for complaint software: intake, conversions between stages, eight letters and sixteen reports. | Used. Tests the records, letters and reports. |
| [EEO Case Tracking System, RFI 1023850](https://sam.gov/opp/1aa2ff59993b430db779d2d54ca3d64a/view) | U.S. Department of Agriculture, March 2021 | A draft work statement for department-wide software, with modules for ADR, hearings, cases sent back on appeal, compliance and settlements. | Used. Tests what happens after the decision. |
| [EEO multi-services, contract 31310022C0009](https://www.nrc.gov/docs/ML2209/ML22098A159.pdf) | Nuclear Regulatory Commission, 2022 | How contract staff counsel, plan, investigate, mediate and draft decisions, step by step. | Used. The most detailed account of an investigation. |
| [EEO Services, 040ADV-27-Q-0002](https://sam.gov/opp/fbbf54dd637b41e89c022ab9a019acc7/view) | U.S. Government Publishing Office, October 2026 | The same services, with time limits, the contents of the file and notices of intent to sue for age discrimination. | Used. The most recent document. |
| [Case Management Software System, RFP 26-04](https://media.governmentnavigator.com/media/bid/1772644774_RFP_26-04_Case_Management_Software_System_.pdf) | Los Angeles Community College District, March 2026 | Nineteen functions for discrimination, harassment, retaliation and Title IX cases. | Used. Tests intake, trends and privacy for a buyer outside the federal government. |
| [EEO Investigations, RFP 2021-29](https://hbex.coveredca.com/solicitations/2021-29/RFP%202022%20EEO%20Investigations%20_Final.pdf) | Covered California, 2021 | Independent investigations of discrimination and harassment complaints. | Not used: the scope of work is in a model contract that isn’t in the file. |

## Civil rights complaints

Civil rights complaints became a core domain in December 2026, and we tested it against the first six documents in [rfi-analysis-civilrights.md](rfi-analysis-civilrights.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Civil Rights Investigator, RFQ 2025-04](https://ospi.k12.wa.us/sites/default/files/2024-09/rfq_2025-04_investigator_final.pdf) | Washington Office of Superintendent of Public Instruction, September 2024 | How contract investigators evaluate and investigate complaints about school districts, with an outline of the office’s process in its [answers to bidders](https://ospi.k12.wa.us/sites/default/files/2024-10/rfp_2025-04_addendum_01_qa.pdf). | Used. Tests the path of a complaint for a state buyer. |
| [Nondiscrimination compliance reviews, RFQQ 2025-11](https://ospi.k12.wa.us/sites/default/files/2024-09/rfqq_2025-11_complaint_reviewer.pdf) | Washington Office of Superintendent of Public Instruction, September 2024 | A review of every school district against one checklist, with follow-up and a report to the legislature. | Used. Tests reviews that no complaint started. |
| [Title VI, EEO and DBE Compliance Reviews, 69319521R000004](https://sam.gov/opp/c0964ef819c64c0fbd2efd9514d4e803/view) | Federal Transit Administration, August 2021 | Each step of a review, from the research and the notification letter to the visit, the draft report and closing each finding. | Used. The most detailed account of a compliance review. |
| [Processing of Program Complaints, RFQ 12314421Q0091](https://sam.gov/opp/bddf82c78fa443eab7d985c4b4ce773d/view) | U.S. Department of Agriculture, July 2021 | Attorneys to review investigations and draft final decisions and appeal documents on complaints about USDA’s own programs. | Used. Tests complaints where the agency itself is the subject. |
| [Civil Rights Case Management System, RFI 70FA3123I00000001](https://sam.gov/opp/f5398c21ba2d441b9ef550ec6b63bda3/view) | FEMA Office of Equal Rights, October 2022 | Thirteen needs for case software, with answers that describe what case managers and executives do. | Used. Tests reports and oversight. |
| [Case Management Software System, IRFP 260000299](https://aws.state.ak.us/OnlinePublicNotices/Notices/Attachment.aspx?id=159337) | Alaska State Commission for Human Rights, January 2026 | Functions for discrimination cases from inquiry to a hearing, with [answers in Amendment 2](https://aws.state.ak.us/OnlinePublicNotices/Notices/Attachment.aspx?id=159659). | Used. Tests the records for a state human rights commission. |
| Human Rights Investigation Services, RFP 26-42 | City of Charlottesville, December 2025 | Investigations for a city’s human rights commission. | Not available: the scope of work is behind a login. |
| Mediation and Conciliation Services, RFP 202303055 | Maine Human Rights Commission | Mediators and conciliators for discrimination complaints. | Not available: the site blocks automated downloads. |
| Case management system | Maryland Attorney General, Civil Rights Division | Software for a new civil rights division. | Not available: the link leads to the office’s home page. |

## Benefit claims

Benefit claims became a core domain in December 2026, and we tested it against the first two documents in [rfi-analysis-claims.md](rfi-analysis-claims.md). Social Security’s RFI followed as the federal test, and Tennessee’s RFI showed the representative’s side. The last six documents are about benefits based on need, and we tested the first four of them in [rfi-analysis-needs.md](rfi-analysis-needs.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [TDI/FLI Claims Management System RFQ, version 3.0](https://www.nj.gov/labor/assets/PDFs/rfq/TDI-FLI%20MOD%20Revised%20RFQ%20Version%203.0%20dated%2001142021.pdf) | New Jersey Department of Labor, January 2021 | A detailed description of how the state receives, decides, extends and pays temporary disability and family leave claims, the agencies it works with, and its required features, reports and payments. | A state that pays benefits itself. Done. |
| [Disability Compensation Division case management system, RFP-17-002-DCD](https://hiepro.ehawaii.gov/resources/98666/RFP_17_002_DCD%2004122018%20FINAL.pdf) | Hawaii Department of Labor and Industrial Relations, April 2018 | Over 100 pages of requirements for workers’ compensation, temporary disability and prepaid health care. Section 2.8.2.1 lists 17 functions every program needs, and section 2.8.3 follows each program’s case. | A state that oversees benefits employers pay. Section 2.8.2.1 done. Its workers’ compensation lifecycle could test the Board of Appeals domain’s hearings. |
| [AI-Powered Solution to Enhance Disability Benefits Applications, RFI 28321324RI0000044](https://sam.gov/opp/1a1ebbb894534ce4bd8b8089fb5ac375/view) | Social Security Administration, July 2024 | 34 technical requirements for taking in disability applications, gathering medical evidence from health information networks, summarizing it with AI and supporting the five-step decision. The notice on SAM.gov is one sentence; the RFI document is on [FedConnect](https://www.fedconnect.net/FedConnect/?doc=28321324RI0000044&agency=SSA). | Federal. Done. |
| [Veteran Services Coordination and Claims Management System, RFI 32300-01001](https://www.tn.gov/content/dam/tn/veteranservices/learning/vetraspec-24-1-update/rfi-claims-management-system/RFI_32300-01001.pdf) | Tennessee Department of Veterans Services, July 2023 | How the state’s field offices prepare and file VA claims and follow them through appeal, plus a veteran services coordination platform and the work of five state veterans cemeteries. | The representative’s side. Done. The 2024 RFP 32300-72501 has been taken down from tn.gov. The cemetery sections could start a burial domain. |
| [VA Services Platform RFQ 36C10B19Q0176](https://www.fai.gov/sites/fai/files/periodic_table/VA_Services_Platform_RFQ.pdf) | VA Technology Acquisition Center, 2019 | Administration and improvement of a VA platform. | No claims work. Not useful. |
| [Example system business requirements](https://liheappm.ncat.org/assessment/docs/Example_System_Business_Requirements_MO.docx) | Missouri, undated, on the federal energy assistance performance site | 314 numbered requirements for deciding help with energy bills and paying suppliers. | Energy help run by a state. Done. |
| [Appendix F, Functional Requirements](https://dhr.alabama.gov/wp-content/uploads/2022/04/Appendix-F-Functional-Requirements.pdf) | Alabama Department of Human Resources, April 2022 | A long list for a food and family assistance system, from a first check to fraud and hearings. | Food and cash assistance. Eligibility and program integrity done. |
| [Energy assistance services, HSS-25-025](https://bidcondocs.delaware.gov/HSS/HSS25025-LIHEAPDEAP-rfp.docx) | Delaware Health and Social Services, proposals due March 2025 | What partner agencies must do to take applications and pay suppliers. | The partner agency’s side. Done. |
| [Energy assistance software](https://secure.in.gov/ihcda/files/IHCDA-RFP-for-EAP-Software.pdf) | Indiana Housing and Community Development Authority, June 2024 | A list of features and a set of questions for sellers of ready-made software. | Short. Appendix E done. |
| [Child care management system, RFP 2022-200-02](https://dhr.alabama.gov/wp-content/uploads/2023/04/FINAL-2022-200-02-CHILDCARE-SYSTEM-RFP-08-10-2022.pdf) | Alabama Department of Human Resources, August 2022 | Portals for families and providers, eligibility, enrollment, attendance and payment. | The best next test: it pays a provider for each child. |
| [Weatherization management software, RFP 3837](https://rfps.its.ms.gov/Procurement/rfps/3837/3837rfp.pdf) | Mississippi, 2016 | Energy audits of homes, and the repairs they recommend. | Little about deciding who qualifies. Not used. |

## Contact center

The contact center became a core domain in December 2026, and we tested it against the five documents below, including GSA’s draft work statement, in [rfi-analysis-contact.md](rfi-analysis-contact.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Call center support for Unemployment Insurance services, RFP 121962 O3](https://das.nebraska.gov/materiel/purchasing/121962%20O3/121962%20O3.html) | Nebraska Department of Labor, May 2025 | A detailed scope of work for a contractor’s first-tier call center: hours, languages, scripts, the contact record, callbacks booked with state staff, service levels, reports and quality. The page also holds the call flow, a year of call reports, the evaluation and every bidder’s response. | The most detailed. Done. |
| [UI Call Center Services, RFP 43-1389-26](https://evp.nc.gov/_entity/annotation/399e7232-c369-f111-a824-001dd802e1e9/863ea987-6d3e-ed11-9daf-001dd805ec0b) | North Carolina Division of Employment Security, pages dated October 2025 | Goals, a context diagram of the people and systems the contact center works with, and a list of the workbook tabs. The requirements workbook, Attachment L, isn’t posted. | Goals and context diagram. Done. |
| [Enterprise Contact Center, SRC0000030184](https://www.highergov.com/sl/contract-opportunity/oh-enterprise-contact-center-rfp-58807983/) | Ohio Department of Administrative Services, November 2025 | Ten capabilities for a pool of vendors serving a statewide contact center. Later statements of work will hold the detail. | Short. Done. |
| [Contact Center Optimization, RFI FDA-RFI-2026-131159](https://sam.gov/opp/3c24569388414b03835975e2e2849d8a/view) | Food and Drug Administration, October 2025 | Four groups: self-service, tiers 1 to 3, an enterprise CRM and performance monitoring. | Short and federal. Done. |
| [AI Contact Center Solutions, RFI RFIAICCS121925](https://sam.gov/opp/d816d8fa5a9f4c7f83c7558e787cf85b/view) | General Services Administration, December 2025 | What GSA wants to learn about AI for tier 0 and tier 1 contacts across agencies, and a draft performance work statement for AI that answers for gXCC’s six programs, attached on SAM.gov. | Federal, and the deepest on AI. Done, notice and work statement. |

## Contract administration

Contract administration became a core domain in December 2026, and we tested it against the first two documents below in [rfi-analysis-contracts.md](rfi-analysis-contracts.md). Most contract management systems cover the whole life of a contract, so we tested the Acquisition domain against the last two in [rfi-analysis-acquisition.md](rfi-analysis-acquisition.md), scoring the items after award against Contract administration.

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Enterprise Contract Lifecycle Management Solution, sources sought EOP-OAS-SS-22-0001](https://sam.gov/opp/4917a7ad7b0f4b77bf469772b2aa3b0f/view) | Executive Office of the President, February 2022 | A nine-page requirements document: workflows, the contract file, alerts, purchase cards, search, reports, the COR’s designation letters, files and monthly status reports, and the roles. | Federal. Done. |
| [Request for Qualifications to Develop a Contract Life Management System](https://itsapps.kerncounty.com/iframed/CMS/rfp/uploaded_file/907.pdf) | Kern Behavioral Health & Recovery Services, November 2025 | The county’s 18-step contract and monitoring cycle, from draft to the Board of Supervisors, and a scope of work from procurement alerts to the archive. | A county. Done. |
| [Contract Writing System Recompete, RFI 2099AC27N00004](https://sam.gov/opp/b9980157aa8e4b2b93cae859fe7d068f/view) | Department of the Treasury, October 2026 | 360 numbered requirements for a contract writing system: requisitions, solicitations, clauses, awards, modifications, options, closeout and the system itself. | Federal. Done for Acquisition. |
| [Statewide Procurement Support Services, S000000411](https://sas.arkansas.gov/wp-content/uploads/S000000411-Statewide-Procurement-Support-Services-Revised-081525-.pdf) | Arkansas Office of State Procurement, July 2025, revised August 2025 | Support for planning, market research, cost estimates, contract management and conflicts of interest. Its contract management section has only three items. | A state. Sections 2.3 to 2.5 done for Acquisition. |

## Inspector General audits, inspections and evaluations

Audits, inspections and evaluations became a core domain in December 2026, and we tested it against both documents below in [rfi-analysis-audits.md](rfi-analysis-audits.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Case Management Software RFI, REQINN-22-00-035](https://sam.gov/opp/45d75064d8be4b84a1679c50a8f7730b/view) | Homeland Security Office of Inspector General, June 2022, with answers to vendors’ questions | 69 functional requirements for the tool its auditors, inspectors and evaluators use, replacing TeamMate: workflow templates, staffing, records requests, work papers, indexing and referencing, templates, a knowledge library, correspondence and records schedules, and 13 non-functional capabilities. Both attachments are public. | Federal. Done. |
| [AMS Audit Software, draft scope of services](https://www.miamidade.gov/Apps/ISD/StratProc/ProcurementNAS/pdf_Files/FutureSolicitations/AMS_Audit_Software_-_Future_Competitive_Posting.pdf) | Miami-Dade County Audit and Management Services Department, undated, stamped “Est. 04112022” | 54 bullets for a cloud audit management system to follow AuditBoard: planning and the audit universe, work papers and review notes, issues and corrective actions, reports and staff time. | A county’s internal audit office. Done. |

## Personnel administration

Personnel administration became a core domain in December 2026, and we tested it against the first three documents below in [rfi-analysis-personnel.md](rfi-analysis-personnel.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Reasonable Accommodations Support Services, 693JK4_Dot_RA](https://sam.gov/opp/3b0902337f404e5a897243051caa2788/view) | Department of Transportation, Office of the Secretary, March 2026 | A sources sought notice with a draft statement of work for analysts who review accommodation requests for disability, religion and pregnancy: medical documentation, essential functions, a recommendation letter within 20 business days, confidentiality, and the contract’s staffing and reports. | Best test of the accommodation work. Done. |
| [Federal HRIT Modernization, FHRITM250001](https://sam.gov/opp/1ce407dde4644e1c98fc3323b35b045e/view) | Office of Personnel Management, September 2025 | The draft work statement also used for Position management. Area X1 lists 50 personnel action requirements, and other areas add telework, leave, awards, step increases and details. | Best federal test of personnel actions. Done: 71 rows. |
| [Human Resource Management Information System, RFP 370-800-27-028](https://illinoistreasurer.gov/wp-content/uploads/2026/09/RFP-Human-Resource-Management-Information-System-370-800-27-028.pdf) | Illinois State Treasurer, September 2026 | A small office’s HR system: employee records, timekeeping, leave balances, onboarding and performance. | A state test that mostly shows the domain’s edge: ordinary leave and timekeeping. Done. |
| FMLA Case Management, RFI 31903-00005 | Tennessee Department of Human Resources, April 2026 | A platform to administer family and medical leave for state employees. | Not available: the file returns 404. |
| Absence Management Software, CML 25-010 | Columbus Metropolitan Library, 2025 | One platform for leave and ADA accommodation, with case management and self-service. | Not available: the site blocks automated downloads. |
| Leave and Accommodation Administration Software, B0001875 | Wichita State University | Leave and accommodation administration software linked to the university’s ERP. | Not available: the file returns 404. |

## Federal retirement

Federal retirement became a core domain in December 2026, and we tested it against the first four documents below in [rfi-analysis-retirement.md](rfi-analysis-retirement.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Retirement Support Services, 2032H525N00001](https://sam.gov/opp/c17a5e7deccb4c57b7863954b7fb5b68/view) | Internal Revenue Service, June 2025 | A draft work statement for contract retirement specialists who review, verify and complete retirement packages, counsel employees and audit retirement coverage, during the 2025 surge of early retirements and deferred resignations. | Best federal test of the agency’s part. Done. |
| [RFP ETE0061, Appendix 6B, Functional Requirements](https://etf.wi.gov/sites/default/files/2024-10/Appendix%206B%20-%20Functional%20Requirements%20for%20Reading_0.pdf) | Wisconsin Department of Employee Trust Funds, October 2024 | A pension administration system’s requirements in 21 processes. Section 18, Service Retirement, covers the member’s application, the employer’s certification and paying the pension. | A state test that shows the domain’s edge: the administrator’s work is OPM’s here. Done: section 18. |
| [On-Site Retirement Training Courses, N00174-20-Q-0051](https://sam.gov/opp/6656c64e8baa4929b8b966d620463c9c/view) | Naval Surface Warfare Center Indian Head, 2020 | Instructor-led retirement planning courses for early, middle and late careers. | Done. |
| [Federal HRIT Modernization, FHRITM250001](https://sam.gov/opp/1ce407dde4644e1c98fc3323b35b045e/view) | Office of Personnel Management, September 2025 | Three rows of Appendix A on annuitants, military deposits and benefit estimates. | Done: three rows. |
| Pension Administration System, RFP 30901-58424 | Tennessee Consolidated Retirement System, 2023 | Another administrator’s requirements, with employer reporting. | Not available: the functional requirements file returns 404. |

## Performance management

Performance management became a core domain in December 2026, and we tested it against the first three documents below in [rfi-analysis-performance.md](rfi-analysis-performance.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Web-based Performance Evaluation System, 15BNAS19NRFIHRD02](https://sam.gov/opp/f242b2eee769bbeb5f3db24fcf62aeed/view) | Federal Bureau of Prisons, December 2018 | An RFI for a web-based appraisal system to replace paper workflows, with a list of core functions such as cascading goals, performance logs, job elements and a feed to the eOPF. | The federal test. Done. |
| [Payroll/HCM & Financial Management System, GSS26936-ERP_SI](https://mmp.delaware.gov/Bids/Details/8991), [Appendix B2](https://bidcondocs.delaware.gov/GSS/GSS26936-ERP_SI_AppB2.xlsx) | State of Delaware, February 2026 | 52 performance management requirements among the HR system’s functional requirements. | The richest list. Done: the performance management rows. |
| [Human Resource Management Information System, RFP 370-800-27-028](https://illinoistreasurer.gov/wp-content/uploads/2026/09/RFP-Human-Resource-Management-Information-System-370-800-27-028.pdf) | Illinois State Treasurer, September 2026 | Sections III.E and III.I.3 on performance reviews and the evaluation system. | Done: those two sections. The Personnel test scored the rest. |
| [Employee Performance Management and Learning Management System RFI](https://sam.gov/opp/bb50297f945b37903d9ea1ca28804a92/view) | Department of Homeland Security, December 2011 | An RFI for a department-wide appraisal and learning service. | Not scored: almost every question is about the product and the contract. |
| [Performance and Learning Management System, RFP 00979](https://accgov.com/DocumentCenter/View/65086/RFP-00979-FINAL-PERFORMANCE-and-LEARNING-MANAGEMENT-SYSTEM?bidId=) | Athens-Clarke County Unified Government, November 2019 | A high-level list of performance and learning functions. | Not scored: the detailed requirements are in a spreadsheet that isn’t posted. |
| Proponent Response Template, RFP 23-0008 | City of Durham, 2023 | Must-have items for evaluations and corrective action plans. | Not available: the city’s site refuses downloads. |

## Learning and development

Learning and development became a core domain in December 2026, and we tested it against the first three documents below in [rfi-analysis-learning.md](rfi-analysis-learning.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Enterprise Talent Management System, 86615320R00002](https://www.highergov.com/contract-opportunity/hud-enterprise-talent-management-system-etms-86615320r00002-k-e2911), [Performance Work Statement](https://imlive.s3.amazonaws.com/Federal%20Government/ID217970860292656912486735724910884555741/Attachment%201%20%20Performance%20Work%20Statement_Final.pdf) | Department of Housing and Urban Development, November 2019 | A work statement for one performance, compensation and learning system, with 38 learning management requirements and interfaces to HR Connect and OPM’s EHRI. | The federal test. Done: the learning module and the training data interfaces. |
| [Web-Based Training Content Delivered Through a Learning Management System, RFP 2026-035VF](https://www3.erie.gov/purchasing/sites/www3.erie.gov.purchasing/files/2026-04/web-based-training-rfp-2026-035vf.pdf) | Erie County, New York, April 2026 | Online courses in mandated topics for about 6,000 employees, with learning plans, classroom tracking and reports. | Done, with Addendum 2. Mostly content. |
| [Employee Training LMS, RFP01-CIO-26-255](https://media.governmentnavigator.com/media/bid/1771017511_2_13_2026-RFP01-CIO-26-255.pdf) | The Texas A&M University System, February 2026 | Questions on enrollment, automatic assignment, learners who aren’t employees, transcripts and managers. | Done: the sections that describe the work. |
| [Learning Management System/Distance Learning, RFP 2009-110-01](https://dhr.alabama.gov/wp-content/uploads/2020/02/LMS_RFP.pdf) | Alabama Department of Human Resources, May 2009 | A short list of training records, course authoring and reports. | Not scored: old and mostly about the product. |
| [Learning Management System, RFP 21-CODES-34](https://dos.ny.gov/rfp-21-codes-34) | New York Department of State, December 2023, revised February 2024 | A system to train and certify code enforcement officials. | Not scored: it trains officials outside the agency for their certification, which the domain leaves out. |
| [Employee Performance Management and Learning Management System RFI](https://sam.gov/opp/bb50297f945b37903d9ea1ca28804a92/view) | Department of Homeland Security, December 2011 | An RFI for a department-wide appraisal and learning service. | Not scored: almost every question is about the product and the contract. |

## Separations and reductions in force

Separations and reductions in force became a core domain in December 2026, and we tested it against the first three documents below in [rfi-analysis-separations.md](rfi-analysis-separations.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Professional Services: SAP Onboarding and Offboarding, RFP 2022-127](https://www.tarrantcountytx.gov/content/dam/main/purchasing/Bids%20and%20RFPs/2022-bid-rfps-/2022-127%20RFB.pdf) | Tarrant County, Texas, May 2022 | An electronic separation form with workflow into SAP, a checklist of property, automated ending of access, benefits notices and an electronic exit survey. | Done: the offboarding items. Its onboarding items belong to Hiring. |
| [Workforce Transition and Job Search Preparation, RFQ 19ES6025Q0025](https://sam.gov/opp/92adb03acd9e43cc91216bffe27949b2/view) | U.S. Embassy San Salvador, June 2025 | Workshops, coaching, a skills database and a job search for about 94 local staff after a reduction in force. | Done. It found the most gaps. |
| [RFI, Human Resources Management II](https://sam.gov/opp/17c748b6404b4585ad8cd85df7f290d6/view) | National Geospatial-Intelligence Agency, July 2022 | A draft work statement for most HR services, with a separation section, folder disposal and a standard for checking each case. | The federal test. Done: the separation items. |
| [G1 Administrative Support, W912JM25QA001](https://sam.gov/opp/2357fabc93264f289594a66ab4ebb964/view) | Georgia Army National Guard, January 2025 | A work statement for enlisted transitions, retirements, incentives and records. | Not scored: it serves military members, whom the domain leaves out. |
| [Human Resources Management Systems Solutions RFI](https://sam.gov/opp/79ac3ca5533844e686b176b48aefed1b/view) | Interior Business Center, August 2021 | Requirements for a payroll and HR system, including separation pay rules. | Not scored: one attachment has a page marked Controlled Unclassified Information. |

## Personnel vetting

Personnel vetting became a core domain in December 2026, and we tested it against the first five documents below in [rfi-analysis-vetting.md](rfi-analysis-vetting.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Personnel Security Support Services, HS002125RE012](https://sam.gov/opp/ec1b1237446945979397d6c9fea89dac/view) | Defense Counterintelligence and Security Agency, April 2025 | A draft work statement for the agency that investigates and decides for most of the government: requests, refusals, alerts, case work, high risk cases and a call center. | The main federal test. Done. It found the most gaps. |
| [Personnel Security Alert Management Platform, DCSA-PSAM-RFI-2026-001](https://sam.gov/opp/8ff0acae872847959a2c12f284e24ecb/view) | Defense Counterintelligence and Security Agency, September 2026 | Ten capabilities for sorting continuous vetting alerts by risk. | Short and recent. Done. |
| [Background Investigation Case Management System, CFP-16-I-00001](https://sam.gov/opp/fcd7171df7b40e5c498522756c318402/view) | Consumer Financial Protection Bureau, November 2015 | A case system for a small security office, with links to the card service, the HR system and the government-wide record. | Old, but clear about the work. Done. |
| [Enterprise Personnel Security Case Management System, DU100I-17-I-0003](https://sam.gov/opp/462a4642c617fac9a657a10ad98cefad/view) | Department of Housing and Urban Development, March 2017 | Eleven software features. | Short. Done. |
| [Criminal background checks, RFP 34501-14725](https://www.tn.gov/content/dam/tn/generalservices/documents/cpo/rfp-updates/34501-14725/RFP_34501_14725.pdf) | Tennessee Department of Human Services, October 2024 | A contract for checks on child care workers and on staff who see federal tax information. | The state test. Done: the scope of services. |
| [Personnel Security Adjudication Services, 70Z02323RFIPSAS](https://sam.gov/opp/aadeee3e73794d54b09cb565f6004274/view) | U.S. Coast Guard, April 2023 | A work statement for contractors who review cases for a government adjudicator. | Not scored: it repeats DCSA’s work in less detail. |
| [Personnel Security Investigation Case Management System, RQ-43-16-000104](https://sam.gov/opp/aeb463c9eb21890e7306eca2334926a7/view) | Pension Benefit Guaranty Corporation, March 2016 | A matrix of 76 requirements. | Not scored: the scan is too poor to number safely. |
| [Recruitment Management System for Police, Bid2026-486](https://www.governmentcontracts.us/government-contracts/opportunity-details/14691433096213143.htm) | City of Warwick, Rhode Island, May 2026 | Police recruiting, with a section on background investigations. | Not scored: the only copy found stops partway through. |

## Ethics and financial disclosure

Ethics and financial disclosure became a core domain in December 2026, and we tested it against the first eight documents below in [rfi-analysis-ethics.md](rfi-analysis-ethics.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Online OGE-450 filing system, OGE450](https://sam.gov/opp/9207d209953b472b97207d510344a9fd/view) | Department of Housing and Urban Development, March 2021 | A draft work statement for about 2,800 filers, with a list of prohibited holdings and a check of stocks and funds. | The most detailed federal system. Done. |
| [Software to process OGE Form 450, 95332A22Q00006](https://sam.gov/opp/2ba898746f304ac2a4d7cbc9792d1b26/view) | AmeriCorps, July 2022 | A specification for about 380 filers, with the reports it needs for the yearly questionnaire. | Clear and complete. Done. |
| [Confidential Financial Disclosure Report, 15JPSS24N00000060](https://sam.gov/opp/73b6036c4b314e069e881c8f1a1c1892/view) | Department of Justice, July 2024 | Twenty needs for a system that serves a whole department. | Short. Done. |
| [Ethics Program Support, 13-233-SOL-00420](https://sam.gov/opp/d82f4c7037d10f108f4cb4c393f58bc4/view) | Office of the National Coordinator for Health IT, July 2013 | Ten tasks for an ethics specialist. | Old, but about the work and not a system. Done. |
| [NLM Ethics Program Support, RFQ-NLM-2012-365-SRE](https://sam.gov/opp/7280a41cf984b9fab8157285438499f7/view) | National Library of Medicine, June 2012 | A review of the program, help with its work and data entry. | Old, but the only one about checking the program. Done. |
| [Electronic Filing System, RFP 10089693-21-S](https://www.sandiego.gov/sites/default/files/57_10089693-21-s_electronic_filing_system.pdf) | City of San Diego, July 2020 | Online filing of Form 700, campaign and lobbyist reports, with public viewing. | The city test. Done: sections C and F of the scope. |
| [Electronic Systems to Automate Tasks (Form 700), C25066006](https://media.governmentnavigator.com/media/bid/1775668078_Request_for_Quotation_%28RFQ%29_IT_Services_-_Form700.pdf) | California Department of Parks and Recreation, April 2026 | Form 700 filing for a state agency, with its conflict of interest code. | The state test. Done. |
| [OGE 450 Filer Software, 47QACA-OGE-450-Filer](https://sam.gov/opp/4648634e99044937b6be489ea98f3e66/view) | General Services Administration, for HUD’s Inspector General, July 2026 | A one-page work statement. | Recent, but thin. Done. |
| [Financial Disclosure Program Software](https://sam.gov/opp/3fc4724e3f3d4eddac5d9f8b786957c9/view) | Federal Bureau of Investigation, January 2025 | Yearly financial reports from about 29,000 employees with access to classified information. | Not scored for Ethics: it belongs to Personnel vetting, and would test that domain. |
| [Security Financial Disclosure Program, RFISFDP](https://sam.gov/opp/c9ed6fbb7f0840cb8b5443b97c746926/view) | National Geospatial-Intelligence Agency, January 2020 | The same kind of program, with 25 years of history kept for analysis. | Not scored for Ethics, for the same reason. |

## Court case management

Court case management became a core domain in December 2026, the library’s first state domain, and we tested it against the first two documents below in [rfi-analysis-courts.md](rfi-analysis-courts.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Case Management System, RFP DCSC-19-RFP-0013](https://www.dccourts.gov/sites/default/files/solicitations/DCSC-19-RFP-0013-DC-Superior-Courts-Case-Management-System.pdf) | D.C. Superior Court, October 2018 | A spreadsheet of 649 requirements in Appendix J.11 of the [full package](https://www.dccourts.gov/sites/default/files/solicitations/DCSC-19-RFP-0013.zip), each with the division that asked for it, and case management plans for each division in Appendix J.12. The site refuses requests without a browser’s user agent. | Done: the 335 civil, family, probate and cross-division items. |
| [Court Case Management Systems for the Superior Courts, RFP TCAS-2017-05-JU](https://courts.ca.gov/request/rfp/court-case-management-systems-superior-courts-california-tcas-2017-05-ju) | Judicial Council of California, 2017 | Exhibit 1 lists 1,073 business and functional requirements in 15 areas, for a master agreement any superior court can buy from. Exhibits 2 and 3 cover technical and implementation requirements. | Done: the 282 items in case initiation, disposition, e-filing and data exchanges. Its case management, courtroom and public access areas are still to score. |
| [Next Generation Case Management System, requirements matrix V2](https://www.vtcourts.gov/sites/default/files/documents/VT%20Judiciary%20NGCMS%20RFP%20Requirements%20Matrix%20As%20Updated%20V2.xlsx) | Vermont Judiciary, 2016 | 1,633 items in 10 tabs, including 142 on e-filing, e-access and e-service. | Not scored yet: few items name a case type. Its e-courts tab would test the party portal. |
| [Case Management System, RFP V1617-08, Attachment 9](https://ventura.courts.ca.gov/procurement/V1617-08_CMS_Attachment_9_Business_Funct_Integration_Reqs.pdf) | Superior Court of California, County of Ventura, 2016 to 2017 | About 424 items for non-criminal case types. | Not scored: a trimmed copy of the Judicial Council’s template. |
| [Superior Court Management Feasibility Study, Business Requirements](https://www.courts.wa.gov/jis/scmfs/DL3_Business%20Requirements.pdf) | Washington Administrative Office of the Courts, June 2011 | 839 requirements, each marked with the case types that need it. | Not scored: a study that fed the RFP, and its case-type columns don’t survive text extraction. |
| [Custom application development for public usage, RFP 38-24-002-IT](https://sf.courts.ca.gov/system/files/general/rfp-38-24-002-it-custom-application-development-public-usage.pdf) | Superior Court of California, County of San Francisco, April 2025 | A self-help app and AI chatbot for divorce, with about 20 functional items. | Not scored: too small, but the only self-help portal bought on its own that we found. |

## Permits and plan review

Permits and plan review became a core domain in December 2026, and we tested it against the first seven documents below in [rfi-analysis-permits.md](rfi-analysis-permits.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Community Development Permitting Software, RFP 2025-005](https://www.kitsap.gov/das/Documents/2025-005%20RFP%20Kitsap%20County%20Community%20Develpment%20Permitting%20Software.pdf) | Kitsap County, Washington, January 2026 | 140 needs in Exhibit A, written by the county’s own staff. Many are about money and inspectors’ days. | The most detailed one. Done: Exhibit A. |
| [Land Management System RFP, Attachment 2](https://www.malibucity.org/DocumentCenter/View/30673) | City of Malibu, California, September 2022 | A long list for several departments. The Planning section has 70 items. | The planner’s view. Done: the Planning section. Its code enforcement section is under Inspections. |
| [Modular Digital Permitting Platform RFI](https://nj.gov/dca/news/pdf/2026-06-15_DCA-Permitting-Portal_RFI_Release_Version.pdf) | New Jersey Department of Community Affairs, July 2026 | Questions about one platform for many towns, with permits issued at once. | The state test. Done. |
| [Permit Processing Support, RFQ 3000026542](https://wwwcfprd.doa.louisiana.gov/osp/lapac/agency/pdf/9041300-03.pdf) | Louisiana Department of Environmental Quality, July 2026 | A statement of work for firms that review air, water and waste permits. | The environmental test, and about the work and not a system. Done. |
| [DOI Permit Solution, 140D0425R0114](https://sam.gov/opp/9b4d64e0809443df82424b563666e155/view) | Department of the Interior, July 2025 | Twelve needs for a system that serves several bureaus. | Short. Done. |
| [Permit support, W9127823L0022](https://sam.gov/opp/04a9e16d9ac54610b2147d070ee0b520/view) | U.S. Army Corps of Engineers, June 2023 | Eleven tasks for permits in waters and wetlands. | The federal test. Done. |
| [On-Call Building Plan Review and Inspection Services](https://www.sherwoodoregon.gov/wp-content/uploads/2026/04/Sherwood-Building-RFP-Final-4-13-26.pdf) | City of Sherwood, Oregon, April 2026 | What a small city asks of the firms that review and inspect for it. | Short. Done: section 4. |
| [Electronic Permit and Case Record System](https://boston.gov/sites/default/files/file/2024/01/Electronic%20Permit%20and%20Case%20Record%20System_0.pdf) | City of Boston, December 2023 | A system for a health commission’s permits and inspections. | Used for Inspections instead. |
| [Online permitting notice](https://www.sandiego.gov/sites/default/files/2026-11/dsd_permitting_rfp.pdf) | City of San Diego, November 2026 | A one-page notice. The request itself is on a bidding site. | Worth reading once its requirements are public. |

## Inspections and enforcement

Inspections and enforcement became a core domain in December 2026, and we tested it against the first six documents below in [rfi-analysis-inspections.md](rfi-analysis-inspections.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Inspection and enforcement tracking system, RFO 455-18-9003](https://www.rrc.texas.gov/media/3bknjckv/455-18-9003_solicitation.pdf) | Texas Railroad Commission, 2018 | 144 features in Attachments 17 and 20, from planning a visit to a commissioners’ vote. | The most detailed one. Done. |
| [Land Management System RFP, Attachment 2](https://www.malibucity.org/DocumentCenter/View/30673) | City of Malibu, California, September 2022 | 79 needs of the city’s code officers. | The code enforcement test. Done: that section. The file is a Word document. |
| [Electronic Permit and Case Record System](https://boston.gov/sites/default/files/file/2024/01/Electronic%20Permit%20and%20Case%20Record%20System_0.pdf) | Boston Public Health Commission, December 2023 | Complaints, inspections, fines, outreach and training classes. | The health test. Done: the scope of work, without permits. |
| [NSPIRE backlog inspections, 866141-26-SS-0001](https://sam.gov/opp/036baca14afb4451a60ecfc3d7cedcf4/view) | HUD, March 2026 | A draft statement of work for firms that inspect housing. | About inspectors and not a system. Done. |
| [State tobacco retail inspections, 75F40125R00034](https://sam.gov/opp/49549d52c8554ad180efeab0b195efae/view) | FDA, August 2025 | What a state does when it inspects shops for the FDA. | About inspectors and not a system. Done: Section C. |
| [Food establishment inspection system](https://hiepro.ehawaii.gov/resources/6621/Specifications-RFQ%20Inspection%20System-SANfinal2nbpo%20(3).pdf) | Hawaii Department of Health, undated | Short specifications for a food inspection system, with a colored sign at each door. | Probably about ten years old. Done. |
| [Permitting system for environmental health, RFP 834](https://clark.wa.gov/sites/default/files/2022-08/_RFP%20834%20Software%20and%20Implementation%20Svcs%20for%20a%20Permitting%20Solution%20for%20EHF.pdf) | Clark County, Washington | About 180 items for health inspections and code enforcement. | The best next test. |

## Professional and business licensing

Professional and business licensing became a core domain in December 2026, and we tested it against the first four documents below in [rfi-analysis-licensing.md](rfi-analysis-licensing.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Licensing system, detailed requirements](https://bidcondocs.delaware.gov/STA/STA_16204NewLicensureApp_QA_Extract.pdf) | Delaware Division of Professional Regulation, January 2016 | 248 requirements for 39 professions, each explained at length. | The most detailed one. Done. |
| [Licensing system, RFP 6249 Z1, Attachment 2](https://das.nebraska.gov/materiel/purchasing/6249/6249%20Z1%20Attachment%202%20Business%20Requirements%20Traceability.pdf) | Nebraska Department of Health and Human Services, 2020 | 135 requirements for people and places in health care, and 12 instructions to vendors. | The health test. Done: the requirements. |
| [Licensing and compliance system, RFP 212-6-0611](https://www.txcourts.gov/media/1361487/RFP-212-6-0611-JBCC-Licensing-and-Compliance-System.pdf) | Texas Judicial Branch Certification Commission, April 2016 | 164 short requirements for court reporters, guardians, process servers and interpreters. | A small office that runs its own exams. Done: sections 1.5 and 2.2. |
| [Licensing system, request for information](https://www.governmentcontracts.us/government-contracts/opportunity-details/84798899299814408.htm?searchText=Safety) | Vermont Office of Professional Regulation, December 2025 | Seven pages of goals, with a prosecutor’s case system and a docket. | The newest one. Done. |
| [Licensing system, RFP 2026-ADMIN-01](https://apps.das.nh.gov/NHProcurement/File/rfp-2026-admin-01.pdf) | New Hampshire, 2026 | Not read. The site refuses automated reading. | The best next test, once someone downloads it. |

## Legal matters

Legal matters became a core domain in December 2026, and we tested it against the first four documents below in [rfi-analysis-legal.md](rfi-analysis-legal.md).

| Document | Issuer and date | What it holds | Verdict |
| --- | --- | --- | --- |
| [Legal case management and billing, RFP-PRC-FY26-0394](https://media.governmentnavigator.com/media/bid/1753293461_2025-07-23_RFP-PRC-FY26-0394.pdf) | Santa Clara County, California, July 2025 | 243 functional requirements, and 21 for its defense counsel office. | The most detailed one, above all on charging offices. Done. |
| [Legal case management, RFP 23-934](https://www.cityoftulsa.org/media/21665/rfp-23-934-plus-addendum-2.pdf) | Tulsa, Oklahoma, March 2023 | 82 short requirements, with discovery and witnesses. | Done: Attachment A. |
| [Legal case and document management, RFP 1284](https://media.governmentnavigator.com/media/bid/1742325349_RFP_1284_-_Legal_Case_and_Document_Management_System.pdf) | San Diego County, California, March 2025 | A statement of work. The detailed requirements are in a separate workbook. | Done: sections 1 to 5.1. |
| [Civil matter and case management, RFP KC001265](https://cdn.kingcounty.gov/-/media/king-county/depts/pao/documents/rfp-use-cases/kc001265/kc001265-rfp.pdf?rev=52802680350742ee99245be632605870&hash=07395A5EBEA49A358D08C2A6C098FE1A) | King County, Washington, 2025 | Goals, objectives and the stages of advice and of a case. The detailed requirements are in two attachments. | Done: the main document. |
| [Records management](https://www.cityofwhiteplains.com/DocumentCenter/View/12026/RFP-Records-Management-Final) | White Plains, New York, 2026 | Everything a small law office does, and contracts for every department. | Not scored. A good next test. |

## Suggested order

1. North Carolina's hearings RFP against Appeals, our deepest domain. Done: see [rfi-analysis-appeals.md](rfi-analysis-appeals.md).
2. Port of Tacoma's RFI against Grants, to see how much post-award work the model needs. Done in the Appeals analysis, then Idaho and the Delta Regional Authority in [rfi-analysis-grants.md](rfi-analysis-grants.md).
3. West Virginia's matrix against Appeals, as a second opinion from a different kind of appeals body. Done in the same analysis.
4. California’s courts, UTA and the VA against Hiring, the last domain to reach core. Done: see [rfi-analysis-hiring.md](rfi-analysis-hiring.md).
5. The VA, the Marine Corps, the Indian Health Service and New York against Classification. Done: see [rfi-analysis-classification.md](rfi-analysis-classification.md).
6. OPM and Alameda County against the planning half of Position management and classification. Done: see [rfi-analysis-positions.md](rfi-analysis-positions.md).
7. The VA OIG and South Carolina against Inspector General investigations. Done: see [rfi-analysis-investigations.md](rfi-analysis-investigations.md).
8. DTRA and the Forest Service against workplace misconduct and discipline. Done: see [rfi-analysis-misconduct.md](rfi-analysis-misconduct.md).
9. New Jersey and Hawaii against benefit claims. Done: see [rfi-analysis-claims.md](rfi-analysis-claims.md). Then Social Security’s 2024 AI RFI as the federal test, and Tennessee’s 2023 RFI for the representative’s side.
10. Nebraska, North Carolina, Ohio, the FDA and GSA against the contact center, then GSA’s draft work statement for its AI. Done: see [rfi-analysis-contact.md](rfi-analysis-contact.md).
11. The Executive Office of the President and Kern County against contract administration. Done: see [rfi-analysis-contracts.md](rfi-analysis-contracts.md).
12. Treasury and Arkansas against acquisition. Done: see [rfi-analysis-acquisition.md](rfi-analysis-acquisition.md).
13. Homeland Security’s Inspector General and Miami-Dade County against audits, inspections and evaluations. Done: see [rfi-analysis-audits.md](rfi-analysis-audits.md).
14. Transportation, OPM and the Illinois State Treasurer against personnel administration. Done: see [rfi-analysis-personnel.md](rfi-analysis-personnel.md).
15. The American Battle Monuments Commission, USDA, the NRC, the Government Publishing Office and the Los Angeles Community College District against EEO complaints. Done: see [rfi-analysis-eeo.md](rfi-analysis-eeo.md).
16. Washington’s education office, the Federal Transit Administration, USDA, FEMA and Alaska’s human rights commission against civil rights complaints. Done: see [rfi-analysis-civilrights.md](rfi-analysis-civilrights.md).
17. The IRS, Wisconsin, the Navy and OPM against federal retirement. Done: see [rfi-analysis-retirement.md](rfi-analysis-retirement.md).
18. The Bureau of Prisons, Delaware and the Illinois State Treasurer against performance management. Done: see [rfi-analysis-performance.md](rfi-analysis-performance.md).
19. HUD, Erie County and the Texas A&M University System against learning and development. Done: see [rfi-analysis-learning.md](rfi-analysis-learning.md).
20. Tarrant County, the U.S. Embassy in San Salvador and the National Geospatial-Intelligence Agency against separations and reductions in force. Done: see [rfi-analysis-separations.md](rfi-analysis-separations.md).
21. D.C. Superior Court and the Judicial Council of California against court case management, the first state domain. Done: see [rfi-analysis-courts.md](rfi-analysis-courts.md). Next, the Judicial Council’s case management, courtroom and public access areas, and Vermont’s e-courts tab against the party portal.
22. DCSA, the Consumer Financial Protection Bureau, HUD and Tennessee against personnel vetting. Done: see [rfi-analysis-vetting.md](rfi-analysis-vetting.md). Next, the FBI and the National Geospatial-Intelligence Agency on yearly financial reports from people with access to classified information.
23. HUD, AmeriCorps, Justice, the Office of the National Coordinator for Health IT, the National Library of Medicine, San Diego, California State Parks and HUD’s Inspector General against ethics and financial disclosure. Done: see [rfi-analysis-ethics.md](rfi-analysis-ethics.md).
24. New Jersey, Kitsap County, Malibu, Louisiana, Interior, the Army Corps and Sherwood against permits and plan review. Done: see [rfi-analysis-permits.md](rfi-analysis-permits.md). Boston moved to Inspections.
25. Boston, Malibu’s code officers, the Texas Railroad Commission, HUD, FDA and Hawaii against inspections and enforcement. Done: see [rfi-analysis-inspections.md](rfi-analysis-inspections.md). Next, Clark County, Washington.
26. Nebraska, Delaware, Texas’s court certification commission and Vermont against professional and business licensing. Done: see [rfi-analysis-licensing.md](rfi-analysis-licensing.md). Next, New Hampshire.
27. Missouri, Alabama, Delaware and Indiana against benefits based on need. Done: see [rfi-analysis-needs.md](rfi-analysis-needs.md). Next, Alabama’s child care request.
28. Santa Clara County, Tulsa, San Diego County and King County against legal matters. Done: see [rfi-analysis-legal.md](rfi-analysis-legal.md). Next, White Plains.
