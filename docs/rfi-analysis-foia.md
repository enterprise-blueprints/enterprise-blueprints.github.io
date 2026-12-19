# Testing the FOIA model against real procurements

Public records requests became a core domain in December 2026. We wrote its four reference models from the Freedom of Information Act, the Department of Justice’s guide and FOIA.gov, then mapped three procurements onto them, item by item, using the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product, not the work. No domain model should hold these.

The verdicts describe the first draft. A note says where a later change fixed an item. We read these procurements before writing the draft, so this test checks coverage rather than prediction. We also compared the model with MITRE’s *A Reference Model for the Freedom of Information Act* (2023). See [Comparison with MITRE’s model](#comparison-with-mitres-model).

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| City of Winnipeg, request management system, RFP 1149-2015 | 117 | 38 | 11 | 7 | 61 |
| Federal Retirement Thrift Investment Board, FRTIB-OGC-RFI-2026-001 | 7 | 3 | 2 | 2 | 0 |
| Department of Justice, National FOIA Portal guide, RFI PSSJMD220325 (2022) | 8 | 7 | 0 | 0 | 1 |

Winnipeg is the only one with numbered requirements, and more than half of them describe the product: sign-in, browsers, file sizes, hosting and support. Of the items about the work, most fit. The misses cluster in one place: **correspondence**. Winnipeg asks six different ways for letters generated from events, sent by the requester’s chosen method and kept with the request, and the first draft only had the final response letter. The other misses are small: changing a due date by hand, dashboards during the year, reopening a closed request and private case notes.

FRTIB’s RFI is a list of areas, not requirements. FOIA processing fits. Legal holds, matter management and knowledge management are the general counsel’s work and don’t belong in a FOIA model. Its interest in AI showed that the draft mentioned suggested redactions only in an implementation, with no rule about who decides.

DOJ’s guide for the National FOIA Portal fits completely, because the draft’s first requirement, req.guide, was written from it.

## What we changed in the FOIA model

- **Letters and correspondence.** A new requirement, req.correspond, drafts the acknowledgment, fee notice, clarification, extension and referral letters from templates, sends each by the requester’s chosen method and keeps every letter and reply. An extension or pause takes effect only when its letter goes out. It adds a Message record, a challenge called “Requesters can’t tell where their request stands” (which now holds req.log as well), a fee notice on the fees screen and a letters timeline on the requester’s status page.
- **Reopening a closed request.** Winnipeg (11.8) and MITRE’s supplemental case activities both ask for it. A new requirement, req.reopen, reopens a closed request for a recorded reason, such as an appeal decision, mediation, a court order or records the search missed. The request keeps its number and history and gets a new due date. “Closed” is no longer a final state, a driver measure counts reopened requests, and the request queue has a form to reopen one.
- **Due dates changed by hand.** req.log now lets the coordinator change a due date only with a reason, which the history keeps.
- **Dashboards.** req.report now shows the annual report’s figures by month during the year.
- **Suggested redactions.** req.redact now says a tool may suggest personal information to withhold, but a suggestion counts only once the specialist accepts it.
- **Duplicates.** req.recordsearch now sets aside exact duplicates, so an email found in two mailboxes is reviewed once.

## Comparison with MITRE’s model

MITRE’s FOIA Reference Model (version 1.0, January 2023) is a 327-page planning model for agencies building FOIA systems. It has 26 processes (13 core, 8 enabling and 5 supporting), about 40 roles, a conceptual data model, configurable processing rules, common services and a framework of improvement objectives with candidate measures tied to DOJ’s reporting. It isn’t a procurement, so we compared structure rather than giving verdicts.

**Where the two agree.** Our seven processes match MITRE’s core processes, merged into fewer steps: intake and perfection become logging the request, scoping and fee estimates become deciding fees, and search, review, referral and consultation, response and appeal line up one to one. MITRE’s pre-request support, proactive disclosure, requester dashboard and performance reporting match our guide, FOIA library, status page and annual report. Its data model has the same core records: request, appeal, communication, payment, responsive record, FOIA library record, and the clock-stop periods we keep as paused days. Its measures for appeals affirmed, backlog, processing times and fee waiver timeliness match ours.

**What we added from it.**

- **Submitter notices and coordination.** MITRE vets records with businesses whose commercial information they contain and recognizes coordination with law enforcement and intelligence agencies as a third kind of inter-agency action. req.consult now tracks consultations, referrals, coordination and submitter notices, and the consultations screen shows a company’s deadline to object.
- **Interim releases.** MITRE allows rolling responses, and DOJ’s guide recommends interim releases for large requests. req.respond now answers a large request in parts.
- **What a denial must say.** Checking DOJ’s guide for this showed that a denial letter must name the official responsible, and a “no records” answer is a denial with appeal rights. req.respond’s rule now says both.
- **Records likely to be requested again.** MITRE flags records for posting during review, not only after three requests, as the Act allows. req.post, now req.release, does both.
- **Requester questions.** MITRE’s Provide Customer Service process handles questions at any point. req.correspond first logged a requester’s calls and emails against the request. Since the shared Public contact pattern, a new process, Help a requester, and req.contact have the FOIA Public Liaison answer them, with an estimated date of completion for every requester who asks.
- **Glossary.** Perfected request, submitter notice and interim release.

**What we left out, and why.**

- **Request items.** MITRE splits a request into items, each with its own search, review and response. It’s a sound design, but the core keeps one request with search tasks, plus responses in parts. A later version can add items if tests ask for them.
- **Granular roles.** MITRE defines about 40 roles, such as an intake specialist, perfection specialist, fee specialist and an authorized official for each kind of decision, so agencies can combine them. Our six personas describe the people a reader needs to know. The authorized official appears as the person named in a denial.
- **Litigation, human resources, accounts and policy rules.** These are MITRE’s enabling processes. Lawsuits are outside our model, and staffing, user accounts and rule configuration describe the product, not the work.
- **Customer service cases and OGIS mediation.** Requester questions now sit with the request. Mediation stays with the Office of Government Information Services.

## Left out

- **Private case notes.** Appeals has case notes (req.notes). FOIA can add the same requirement if a later test asks for it.
- **Requesters adding documents after they submit,** and **packages of records to download.** These are small portal and export features.
- **Legal holds, matter management and knowledge management** from FRTIB. They belong to the agency’s lawyers.

## City of Winnipeg, RFP 1149-2015

Winnipeg bought a case management system for requests under Manitoba’s Freedom of Information and Protection of Privacy Act. Its questionnaire lists mandatory requirements (sections 1 to 10) and desirable ones (sections 11 to 19). Rows that group several items of the same kind count once per item in the summary. Manitoba’s deadlines and fees differ from the federal law, so we judged each item by the work it describes.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 1.1 | Staff enter requests that arrive by email, phone or in person | Fits | req.log, screen.queue |  |
| 1.2 | Requesters submit through an online portal | Fits | req.log, screen.request |  |
| 2.1 | Export data in open formats | Platform | — |  |
| 2.2 | Upload documents in many formats | Platform | — | Uploading records is part of req.recordsearch. The formats belong to the product. |
| 2.3 | Role-based security throughout | Fits | control.access |  |
| 2.4 | Administer user profiles and access | Platform | — |  |
| 2.5 | Deactivate and reactivate accounts | Platform | — |  |
| 2.6 | Print the results of a search on a request | Platform | — |  |
| 2.7 | Fifty users at once | Platform | — |  |
| 3.1 | Find the documents that belong to a request | Fits | component.documents, record: Responsive record |  |
| 3.2 | Quick, full-text and custom searches | Platform | — |  |
| 4.1 | Standard and ad hoc reports | Awkward | req.report | The annual report is the standard report. Ad hoc figures had no place. Now req.report adds a monthly dashboard. |
| 4.2 | Letters by the recipient’s preferred method | Awkward | req.respond | Only the response had a delivery method. Now req.correspond covers every letter. |
| 4.3 | View, print and email documents in the file | Platform | — |  |
| 4.4 | Upload correspondence | Nowhere | — | Now req.correspond and record: Message. |
| 5.1 | Requesters create accounts | Platform | component.portal |  |
| 5.2 | The online form takes the name, contact, description, dates and offices, and won’t submit with gaps | Fits | req.log, screen.request |  |
| 5.3 | Staff enter requests that arrive on paper, by fax, by email or as audio | Fits | req.log |  |
| 5.4 | A unique number for each request | Fits | req.log | The tracking number. |
| 5.5 | Staff enter the due date | Awkward | req.log | The model counted the due date but had no rule for changing it. Now a change needs a reason. |
| 5.6 | Log the activities on a request | Fits | control.history |  |
| 5.7 | Extend due dates | Awkward | req.consult, component.clock | Extensions appeared only with consultations. Now req.log and req.correspond cover them. |
| 5.8 | Attach responsive records | Fits | req.recordsearch |  |
| 5.9 | Requesters edit their profile | Platform | — |  |
| 5.10 | Recover a forgotten user name or password | Platform | — |  |
| 5.11 | Sign in with a user name and password | Platform | — |  |
| 5.12 | Sign out | Platform | — |  |
| 6.1–6.3 | Intuitive, for non-technical users, scalable | Platform | — | Three items. |
| 7.1 | Authenticate staff | Platform | — |  |
| 7.2 | Show functions by role | Fits | control.access |  |
| 7.3 | Keep redactions secure from the public | Fits | control.release, control.access |  |
| 7.4–7.6 | Control access to documents | Fits | control.access | Three items. |
| 7.7 | Use Active Directory | Platform | — |  |
| 7.8 | Card payments through a compliant third party | Fits | component.payment, control.payment |  |
| 8.1 | Meet the privacy law | Fits | control.privacy | Manitoba’s law here, the Privacy Act in the federal model. |
| 9.1–9.7 | Windows, IIS, Oracle or SQL Server, configurable, readable uploads, shared viewing | Platform | — | Seven items. |
| 10.1–10.8 | Support, roadmap, training, documentation, maintenance and data migration | Platform | — | Eight items. |
| 11.1 | Keep the original metadata of uploaded documents | Fits | component.documents, req.redact | The original stays unchanged. |
| 11.2 | Send email notices automatically | Awkward | req.consult | Only consultation reminders. Now req.correspond. |
| 11.3 | Tell staff about new portal requests | Awkward | req.log, screen.queue | A queue, not a notice. |
| 11.4 | Tell staff about requests assigned to them | Fits | req.recordsearch, screen.mytasks |  |
| 11.5 | Time-stamp each request on receipt | Fits | req.log |  |
| 11.6 | Create correspondence | Fits | req.respond | The text is cut off in the document. Now req.correspond as well. |
| 11.7 | Close the case and keep everything for its retention period | Fits | life.request, component.documents |  |
| 11.8 | Reopen a closed request | Nowhere | life.request | Listed twice, as 11.8 and 11.9. Closed was a final state. Now req.reopen. |
| 11.10 | Confirm before deleting | Platform | — |  |
| 11.11 | Warn of downtime | Platform | — |  |
| 11.12 | A time-stamped audit trail | Fits | control.history |  |
| 11.13 | Work with Office and Outlook | Platform | implementations |  |
| 11.14 | Destroy attachments on their retention schedule | Fits | component.documents | The schedule itself is out of scope. |
| 11.15 | Create documents from Office and Acrobat | Platform | — |  |
| 11.16 | Browser access | Platform | — |  |
| 11.17 | Common document types | Platform | — |  |
| 11.18 | Timely upgrades | Platform | — |  |
| 11.19 | Calculate 30-day due dates | Fits | req.log, component.clock | Manitoba gives 30 days. The federal model counts 20 working days. |
| 11.20 | Files up to 100 MB | Platform | — |  |
| 11.21 | Generate letters when defined events happen | Nowhere | — | Now req.correspond. |
| 11.22 | Retrieve documents | Platform | — | Cut off in the document. |
| 11.23 | View the audit logs | Fits | control.history |  |
| 12.1 | Download a package of records, such as all responsive or all redacted records | Awkward | component.documents | Release copies exist, but not a package to export. |
| 12.2 | Search by the fields on the request form | Platform | — |  |
| 13.1 | Administrators design dashboards | Awkward | req.report | Now req.report adds a monthly dashboard. |
| 13.2 | Spelling and grammar check | Platform | — |  |
| 14.1 | Requesters attach files when they submit | Fits | screen.request |  |
| 14.2 | Security on documents, folders and emails | Fits | control.access |  |
| 14.3 | Requesters add documents later | Awkward | screen.track | The portal shows the status but takes nothing after submission. |
| 14.4 | Requesters see the status | Fits | req.log, screen.track |  |
| 14.5 | Status levels, including fees pending and fees paid | Fits | life.request | “Waiting on the requester” covers fees pending. |
| 14.6 | Staff override the calculated due date | Awkward | req.log | Now allowed with a reason. |
| 14.7 | Notes that only chosen roles can see | Nowhere | — | Appeals has case notes; FOIA leaves them out for now. |
| 14.8 | Attachments marked private, public or restricted | Awkward | control.access |  |
| 14.9 | Track correspondence with requesters and staff | Nowhere | — | Now req.correspond. |
| 14.10 | Publish audio and video | Platform | — |  |
| 14.11 | Name the department contact for each request | Fits | req.recordsearch, record: Task |  |
| 14.12 | Record to whom, when and how records were delivered | Fits | req.respond |  |
| 14.13 | Track correspondence with the requester | Nowhere | — | Now req.correspond. |
| 14.14 | Release records to the requester through the portal | Fits | req.respond, screen.track |  |
| 14.15 | Graphics | Platform | — | Cut off in the document. |
| 14.16 | A configurable workflow for each request | Platform | — |  |
| 14.17 | Custom invoices for fees | Fits | req.fee |  |
| 14.18 | Card and PayPal payments, compliant with card security rules | Fits | component.payment, control.payment |  |
| 14.19 | Redact inside the application | Fits | req.redact |  |
| 14.20 | Summarize the redactions applied | Fits | req.redact | The withholding list. |
| 15.1–15.2 | Documents don’t degrade; few menu levels | Platform | — | Two items. |
| 16.1–16.3 | Session time-outs, user settings, group and individual access | Platform | — | Three items. |
| 16.4 | An activity log for audit | Fits | control.history |  |
| 17.1 | Store records in an enterprise content system | Fits | component.documents | The Power Platform implementation uses SharePoint with Purview retention. |
| 17.2 | Enough storage for growth | Platform | — |  |
| 18.1–18.6 | Response times, one monitor, hosted in Canada, major browsers | Platform | — | Six items. |
| 19.1–19.2 | A support phone line, internal or external support | Platform | — | Two items. |

## Federal Retirement Thrift Investment Board, FRTIB-OGC-RFI-2026-001

FRTIB’s Office of General Counsel asked about tools for FOIA, eDiscovery, matter management and related legal work that integrate with Microsoft 365.

| What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- |
| FOIA intake, tracking, review, redaction and reporting | Fits | req.log, req.recordsearch, req.redact, req.report |  |
| eDiscovery, records collection, legal holds and document review | Awkward | component.collection | Collecting records for a search fits. Legal holds and litigation review belong to the agency’s lawyers, which the model leaves out. |
| Legal matter management and workflow | Nowhere | — | The general counsel’s case work is another domain. |
| Knowledge management | Nowhere | — | Not FOIA work. |
| Reporting, dashboards and performance measures | Fits | req.report, KPI catalog |  |
| Search, analytics, classification and summarization with AI | Fits | req.recordsearch, req.redact, component.researchagent, component.reviewagent | Before AI agents, only suggested redactions had a place, in an implementation, so this was awkward. Rechecked in format 0.39.0: the records research assistant sets aside duplicates and ranks records by relevance, and the withholding review assistant suggests each withholding with its exemption and reason. |
| Microsoft 365: Purview, SharePoint, Teams, Outlook, Exchange and OneDrive | Fits | component.collection, impl.power-platform |  |

## Department of Justice, National FOIA Portal guide

DOJ asked for a guided path on FOIA.gov that helps people find records already online and the right agency and component for the rest, so fewer requests are misdirected. The RFI lists what the guide should ask the visitor.

| What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- |
| Ask what the visitor came to do | Fits | req.guide, screen.guide |  |
| Ask what kind of information they want | Fits | req.guide |  |
| Check whether it is already public | Fits | req.guide, req.release | The FOIA library. |
| Say what else to consider before asking | Fits | screen.guide |  |
| Send them to the right agency and component | Fits | req.guide, component.national |  |
| Help them word the request and include what is required, such as proof of identity | Fits | req.guide, control.privacy |  |
| Set expectations about processing time and next steps | Fits | screen.guide |  |
| Plain language and WCAG 2.0 AA | Platform | — | Accessibility is on the backlog with channels. |
