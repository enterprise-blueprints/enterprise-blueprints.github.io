# What to bring over from Enterprise Blueprints

[Library overview](../README.md) · [Core models](core-models.md) · [Data guide](contract.md) · [Backlog](backlog.md)

**Written December 17, 2026.** This compares Enterprise Blueprints release 0.17.0 (package schema 0.8.0, commit `4fc42ef` of November 9, 2026, at https://enterprise-blueprints.github.io/) with this library at format 0.44.0. The original's source is public at `github.com/enterprise-blueprints/enterprise-blueprints.github.io` under the MIT License, so its text can be reused.

This library will replace the original site. This document says what the original holds, how it compares, and what to port, adapt or leave. It changes no data, schema or site code. The maintainer chooses what to build.

## Summary

**Content port finished December 18, 2026.** Every work area of the original now has a home here, and every recommendation marked Adapt or Port is built in all twenty domains. The four HR domains built last, Federal retirement, Performance management, Learning and development and Separations and reductions in force, now give their shared capabilities a scope and the rule behind them, cite the National Archives' records training, and say where a figure is already published when one is. The original's closeout measure for the GONE Act stays out, because the Act asked for one report, not a continuing one. What's left is not content: checksums in the catalog when a tool needs them (item 9), and switching the original's address over to this library, which [the switchover plan](switchover.md) lays out. Each domain got a static page for search engines (item 6) on the same day.

Enterprise Blueprints describes seven federal missions in general terms: what each mission seeks, what the agency must be able to do and which architecture patterns could do it. This library goes much deeper into the work itself: processes, steps, personas, requirements with tests, records, screens and deployments. Every domain in the original has at least one counterpart here, so no domain needs to come over whole.

The original is richer in two places the maintainer named. Its capabilities are named for each mission's own work and cite the rule behind it. Its outcomes are narrower and each states a legal standard and where the agency already reports progress. Its Mission Explorer lights up everything connected to the item a reader selects.

The top recommendations, in order of value:

1. **Add a trace map to the Capabilities page** that lights up an item's outcomes, capabilities and components when a reader selects it. The links it needs are already in the data, so it needs no new fields.
2. **Give capabilities the rule behind them.** Add optional `sources` and `scope` fields, and name a domain capability where a generic one, such as Decision tracking, hides work a buyer would name, such as risk review before an award.
3. **Sharpen outcomes and measures with their sources and the figures agencies already publish,** and fill the gaps the original covers and this library doesn't: spending transparency on USAspending.gov, improper payments and Do Not Pay, and timely closeout.
4. **Record the work areas only the original covers,** retirement and performance management above all, as candidate domains or lines of work.

## What the original site holds

The original is an Astro site built from YAML in `source/`. Each mission is a versioned JSON package, and every package builds on a Common package of capabilities many missions share.

| Package | Outcomes | Measures | Capabilities | Requirements | Patterns | Solutions | Resources | Sources | This library's counterpart |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Office of Inspector General | 6 | 10 | 8 | 21 | 8 | 11 | 3 | 20 | Investigations, Audits |
| FOIA Program | 6 | 8 | 8 | 25 | 7 | 7 | 4 | 11 | Public records requests |
| Grants Management | 8 | 10 | 9 | 18 | 8 | 7 | 5 | 12 | Grants management |
| Acquisition | 9 | 11 | 10 | 22 | 10 | 9 | 4 | 17 | Acquisition, Contract administration |
| Contact Center | 7 | 10 | 10 | 18 | 8 | 15 | 7 | 18 | Contact center |
| HR Administration | 9 | 15 | 11 | 24 | 10 | 15 | 10 | 31 | Hiring, Personnel administration, Position management |
| Benefits and Eligibility | 9 | 16 | 11 | 29 | 11 | 23 | 8 | 46 | Benefit claims, Appeals |
| Common Capabilities | none | none | 5 | 16 | 9 | 10 | 5 | 8 | The shared patterns in `data/shared.json` |

In all, it publishes 7 missions, 54 outcomes, 72 capabilities, 173 requirements, 71 patterns, 100 solutions, 46 resources, 142 sources and 137 discovery questions.

### Its kinds of item

- A **mission** seeks **outcomes**. It also lists the architecture **principles** the library recommends, such as "Each award is one record from the funding announcement to closeout."
- An **outcome** has a **theme** from seven shared across missions (timely, fair and accessible, easy to use, integrity, results, accountable, transparent), a description, sources and one or two **measures**. A measure has only a title, a description and sources.
- A **capability** has a **stage** from seven shared across missions (plan and prepare, reach and take in, assess and decide, deliver and operate, monitor and correct, report and close, across the work), a description, **applicability notes** and sources. It **contributes to** outcomes, **satisfies** requirements and has **candidate patterns**, each marked as covering all or part of it with a note.
- A **requirement** is a one-sentence obligation with a **kind** (timeliness, checks and controls, decisions on the record, privacy and security, transparency and reporting, service and access, fairness and due process) and sources.
- A **pattern** is a logical part of an architecture in one of seven **layers**, with what it's made of, its strengths, when it fits and what to watch for. Patterns can need or work with each other.
- A **solution** is one way to source a pattern: configure a product, extend a platform, use a shared service, combine tools or build to fit.
- A **resource** is a free video, course, guide, dataset or tool that **helps with** an item.
- A **discovery question** asks how an office works today, and each answer points at the items it suggests.
- A **source** has a kind, a review date and a note that quotes the sections it supports.

### Its pages and features

- **Mission pages** open with the Mission Explorer (described in item 1), then an outcome matrix that grids capabilities against outcomes.
- **An index page for each kind** groups items across all missions by theme, stage, kind of obligation, layer or approach.
- **An item page** for every element, at a real address such as `/capabilities/risk-review-award/`, with its links, a pattern comparison table, the discovery questions that point to it, its sources with review dates, and its ID, package and download link.
- **Discovery pages** list each question set with the items each answer points to.
- **A search dialog** opens with the `/` key and searches every item.
- **Published data:** a catalog with a SHA-256 digest for each package, every package version kept unchanged, every schema version and a vocabulary file.
- **Blueprint Kit,** a way for other organizations to publish packages that build on the library's, with their own ID prefix and a local editor.
- **Each page has its own title, description and Open Graph tags,** so search engines index every item.

## Domains compared

No domain exists only in the original. Each of its seven missions maps to one or more domains here, and this library has six domains the original never had: Appeals, Budget, Civil rights complaints, EEO complaints, Workplace misconduct and Position management (which the original folds into HR Administration as one capability).

Work areas inside the original's missions, and where each stands here:

| Original mission | Work area | Where it stands here |
| --- | --- | --- |
| HR Administration | Benefits and retirement: retirement applications sent to OPM through the Online Retirement Application, with an outcome that annuities start without delay | Federal retirement, a core domain since December 2026. |
| HR Administration | Performance management: performance plans, appraisals and ratings, with an outcome that employees know what's expected and are rated on it | Performance management, a core domain since December 2026. |
| HR Administration | Pay and leave administration, through a federal payroll provider | Left to the shared personnel and payroll system (`component.payroll`) on purpose. |
| HR Administration | Pre-employment vetting with E-Verify and credentials, and onboarding | Hiring's Welcome the new employee process since December 2026: the Form I-9 and E-Verify, the PIV credential and a day-one checklist. |
| HR Administration | Separations and workforce reshaping, such as a reduction in force | Covered since December 2026 by the Separations and reductions in force domain. |
| Grants Management | Award and subaward reporting to USAspending.gov | Grants reports each award to USAspending.gov within 30 days, and Acquisition and Contract administration report contract actions to FPDS, which feeds it. |
| Grants Management | Payments through Treasury's ASAP.gov, and Do Not Pay checks | Grants, Contract administration and Benefit claims check Do Not Pay before paying and measure the improper payment rate. Grants still leaves the payment itself, through ASAP.gov or another system, to the financial system on purpose. |
| Grants Management | Closing expired awards under the GONE Act | Grants measures awards closed within a year after their period of performance ends (2 CFR 200.344). The GONE Act (Public Law 114-117, section 2) asked each agency for one report of its expired awards by December 31, 2017, and a notice a year later, so it holds no continuing work to model. |
| Benefits and Eligibility | Continuing eligibility and changes, overpayments and their recovery, and representative payees | Benefit claims covers continuing a benefit, deductions and withholding, overpayments and payments to fiduciaries. |
| Acquisition, Contact Center, FOIA | Contract data reporting, accessible service, proactive disclosure | Covered here already, and in more depth. |
| Office of Inspector General | Whistleblower reprisal, peer review, the seven-day letter, proactive leads | Brought into Investigations on December 14, 2026 (commit `d4e73c3`). |

## Recommendations, by value

| # | Item | Recommendation | Size |
| --- | --- | --- | --- |
| 1 | Trace map that lights up related items | Adapt | Medium: viewer code, no new data |
| 2 | Capabilities named for the work, with their rule and sources | Adapt | Medium: two schema fields, content in every domain |
| 3 | Outcome and measure sources, published figures and missing outcomes | Adapt | Medium: two schema fields, content in five domains |
| 4 | Redirects from the original's addresses, and its data files kept online | Not needed: only the maintainer uses the original and Solution Studio | None |
| 5 | Work areas only the original covers | Port the content as candidate domains or lines of work | Large, one domain at a time |
| 6 | A static page for each domain, for search engines | Adapt | Small |
| 7 | Architecture principles for each domain | Adapt | Small |
| 8 | Free resources that help a reader go further | Adapt later | Small, once item 2 exists |
| 9 | Checksums in the catalog | Adapt when a tool needs it | Small |
| 10 | Outcome matrix, comparison tables, patterns and solutions, discovery questions, Blueprint Kit, cross-mission groupings | Leave | None |

### 1. A trace map that lights up related items · Adapt

**Built in December 2026.** The trace map described here is the Capabilities page's Tree tab, after Map and List. The Map tab keeps the group map, because the trace map is busier and is still under review. On a phone the tree scrolls sideways like the other maps, without the original's stacked layout.

**What the original does.** The Mission Explorer (`src/components/MissionExplorer.astro`) draws three columns joined by curved lines: outcomes on the left, capabilities in the middle grouped by stage, and patterns on the right grouped by layer. Selecting any card lights up its trace and dims everything else to a third of its strength. A panel beside the columns shows the selected item with its measures, requirements, the outcomes it serves and the patterns that could provide it, and a link to its full page. A search box above dims the cards that don't match.

The lighting follows a simple rule. From the selected card, it walks outward one column at a time and never turns back. Selecting an outcome lights its capabilities and their patterns. Selecting a pattern lights its capabilities and their outcomes. Selecting a capability lights both sides. So a pattern's other capabilities don't come along when a reader selects an outcome. A dashed line marks a pattern that covers only part of a capability. On a narrow screen the panel opens as a sheet from the bottom, and on a phone the columns stack and the lines disappear.

**The data behind it.** Two stored links drive it: an outcome's capabilities (`contributes_to`) and a capability's candidate patterns (`candidate_pattern`, with `coverage: partial`). Each card carries `data-node` and `data-links` attributes, and a script toggles `is-lit` classes and draws the lines from the cards' positions.

**How it fits here.** This library already holds every link the map needs, so it needs no new fields:

- **Outcome to capability:** a requirement names its `capability` and the `measure` it moves, and the measure names its `outcome`. Across the sixteen domains, 266 of the 275 capabilities, counting each domain's copy of a shared one, already reach an outcome this way. The nine that don't are `cap.approval` in Appeals, `cap.intake`, `cap.review`, `cap.revision` and `cap.reporting` in Budget, `cap.records` in Public records, `cap.planning` and `cap.monitoring` in Grants and `cap.scheduling` in Hiring. The map would show them without a line, which points at a requirement still to write. All nine were linked in December 2026, so every capability now reaches an outcome.
- **Capability to component:** each component lists its `capabilities`. In Grants, 15 of 16 capabilities have a component.

Deriving the outcome link, rather than storing it as the original does, keeps one source of truth. A capability serves an outcome because a requirement says so.

**Where it goes.** Make it the Map tab of the Capabilities page, in place of today's group map, so the page still has one map and one list. The capability sits in the middle of the trace, as it does in the original:

- Left column: the domain's outcomes.
- Middle column: its capabilities, grouped by the domain's capability groups, as today's map groups them.
- Right column: its components, grouped by layer, as the Components map groups them.

Selecting a tile does what selecting does everywhere else here: Details shows the item, with Open full page. The trace lighting is added on top. The Process choice keeps working: it dims the items its process doesn't use, so a reader can combine "this process" with "this item". Escape clears the selection.

**How to build it.**

- Draw it as an SVG generated in `site/visuals.mjs`, like the other maps, with a `traceView(m, chosen)` function. A fixed column layout lets the build reuse its check that no line passes behind a box, and keeps Download SVG working.
- Give each tile `data-node` and `data-links`, and each line `data-from` and `data-to`. A small function in `site/visual-viewer.js`, called from `wireMapList`, lights the trace on a click with the original's one-direction walk. It must tolerate `$(id)` returning null and a missing `document.querySelector`, as `verify-viewer.mjs` requires.
- Add the dimming and lit-line rules to `models.css` with existing tokens, as `kindStyles()` already does for the About page's kinds diagram: `.traceMap.hasSelection .traceTile:not(.lit) { opacity: .35 }`.
- On a phone, stack the columns and hide the lines, as the original does.

**Other places it could fit, and why not first.** The About page's kinds diagram already lights a box's links and neighbors on hover or focus, using CSS only. Making a click pin the highlight there is a small change worth doing, but it explains kinds, not a domain's content. A Requirements trace (process step to requirement to component) would fit the Requirements map later, but with up to 49 requirements in a domain the middle column gets long. The original keeps requirements in the panel for the same reason, and Details already lists them here.

**Leave out:** the original's resource counts on each card (no resources here yet) and the search box inside the map (the site search covers it).

### 2. Capabilities named for the work, with the rule behind them · Adapt

**Built for Grants in December 2026,** at format 0.45.0. Capabilities have optional `scope` and `sources`, and Details shows them with the outcomes each capability serves. Copies of a shared capability agree only on the title and description. Grants has three new capabilities: Applicant risk review (`cap.riskreview`), which takes `req.risk` from Decision tracking; Award closeout (`cap.awardcloseout`), named so because Contract administration's `cap.closeout` describes contracts; and Award reporting (`cap.awardreporting`). The last two have new requirements, `req.closeout` and `req.publish`, on a new Award register screen. Every Grants capability has a scope, and all but Assisted work and Records search cite sources. Contract administration followed: its capabilities were already named for its own work, so it needed no new ones, and each now has a scope and all but the same two cite the FAR or the law behind them. Benefit claims replaced two generic capabilities, Review and assessment and Follow-up and closure, with Decision review (`cap.decisionreview`), for the review options, higher-level review and the corrections it sends back, and Continuing eligibility (`cap.continuing`), as the original names them. All 18 of its capabilities have a scope, and all but Records search cite sources. Acquisition's capabilities were already named for its work too, and all 20 now have a scope, with all but Records search citing sources. Public records replaced Review and assessment with Administrative appeals (`cap.foiaappeal`) and Progress reporting with FOIA reporting (`cap.foiareporting`). It kept Public release, because the shared publishing pattern needs it, and gave it a scope for the records the law says to post without a request. All 13 of its capabilities have a scope, and all but Records management cite sources. The Contact center replaced Progress reporting with Service reporting (`cap.servicereporting`), for the quarterly survey results to OMB and the published service standards. All 14 of its capabilities have a scope, and all but Records search cite sources. Hiring replaced four generic capabilities with ones named as the original names its stages: Hiring requests and job analysis (`cap.hireplanning`), Applicant assessment and referral (`cap.examining`), Selection (`cap.hireselection`) and Onboarding (`cap.onboarding`). All 14 of its capabilities have a scope, and all but Public contact and Records search cite sources. Personnel's capabilities were already named for its work, and all 13 now have a scope, with all but Records search citing sources. Positions replaced five generic capabilities with Staffing planning (`cap.staffingplan`), Full-time equivalent and funding control (`cap.ftecontrol`), Position and vacancy approval (`cap.positionapproval`), Classification review (`cap.classreview`) and Classification appeals (`cap.classappeal`), and moved certifying a classification into Position classification and the description library into Position description. All 15 of its capabilities have a scope, and all but Position control and Records search cite sources. Investigations replaced Work assignment, Follow-up and closure, Review and assessment and Decision tracking with Case management (`cap.casemanagement`), Prosecution and administrative action (`cap.prosecution`) and Referrals to the agency (`cap.agencyreferral`), and moved deciding a complaint into Complaint screening and approving a report into Investigative reporting. All 19 of its capabilities have a scope, and all but Records search cite sources. Audits replaced Planning with Oversight planning (`cap.oversightplan`) and Review and assessment with Supervision and referencing (`cap.auditreview`), folded Deadline tracking into Evidence gathering, and took Grants' and Contracts' Audit resolution (`cap.auditresolution`) in place of Decision tracking and Follow-up and closure, so the agency's side of an audit is one capability across the three domains. All 17 of its capabilities have a scope, and all but Records search cite sources. Appeals replaced six generic capabilities: Progress reporting became Workload monitoring (`cap.workload`), Records management became Record for decision (`cap.decisionrecord`) and Follow-up and closure became Compliance with decisions (`cap.compliance`). Submission and intake, Decision tracking and Work assignment folded into Docket management, Decision preparation and Priority and deadline management, and recognizing a person across cases moved into Party and representative management. All 31 of its capabilities have a scope, and all but Records search cite sources. Budget had only two capabilities of its own and now has six: Budget formulation (`cap.formulation`) takes Planning and Submission and intake, and Budget review (`cap.budgetreview`), OMB passback (`cap.passback`) and Spending and forecast monitoring (`cap.budgetexecution`) replace Review and assessment, Decision tracking, Financial monitoring and Progress reporting. Version history folded into Budget comparison. All 10 of its capabilities have a scope, and all but Records search cite sources. Workplace misconduct replaced six generic capabilities with Harassment reporting (`cap.harassmentreport`), Inquiry assignment (`cap.inquiryassignment`), Corrective action (`cap.corrective`) and Appeals, grievances and settlements (`cap.actionappeals`), and moved deciding a proposal and carrying out the action into Disciplinary action. All 15 of its capabilities have a scope, and all but Records search cite sources. EEO complaints already had capabilities named for the work. Submission and intake folded into Early resolution and EEO complaint processing, and Deadline tracking stays, because the rule's deadlines are the heart of the process. All 14 of its capabilities have a scope, and all but Records search cite sources. Civil rights complaints folded Submission and intake into Complaint intake and evaluation (`cap.crevaluation`, renamed from Complaint evaluation) and replaced Review and assessment with Determinations (`cap.determination`). Deadline tracking stays, as in EEO complaints. All 18 of its capabilities have a scope, and all but Records search cite sources. Grants, the first domain, then got the same pass as the rest: Planning became Competition planning (`cap.competitionplan`), Submission and intake Application intake (`cap.applicationintake`), Review and assessment Merit review (`cap.meritreview`), Decision tracking Objections and reconsideration (`cap.objections`), Progress reporting Performance and financial reporting (`cap.performancereporting`), Financial monitoring Spending oversight (`cap.spendingoversight`) and Version history Award changes (`cap.awardchanges`). Records management folded into Award closeout, which now compares the results with the award. All 18 of its capabilities have a scope, and all but Assisted work and Records search cite sources. That completes this item in all sixteen domains.

**How the original's capabilities are richer.** They are named for each mission's own work, described as the ability and the standard it must meet, and tied to the rule, to the outcomes they serve and to the ways to provide them. Ours are mostly generic building blocks shared across domains.

| | Enterprise Blueprints | This library |
| --- | --- | --- |
| Capabilities per domain | 8 to 11, all the mission's own, plus 5 common ones | 13 to 34. 27 of the 129 capabilities appear in more than one domain. Grants has 1 of its own out of 16, Public records 1 of 13, Hiring and Budget 2 each. |
| Average description | 195 to 250 characters | 107 to 135 characters |
| Fields | title, description, stage, applicability notes, sources | title, description |
| Links | outcomes it contributes to, requirements it satisfies, candidate patterns with coverage notes, resources | processes that use it and requirements that use it, components that support it, all found from the other side |

Side by side, for one piece of work:

| | Enterprise Blueprints | This library |
| --- | --- | --- |
| Capability | **Risk Review & Award** (assess and decide) | **Decision tracking** (`cap.approval`), shared with eight other domains |
| Description | "Ability to check each applicant's eligibility, integrity, and risk before an award, using SAM.gov, Do Not Pay, and its financial stability, management systems, past performance, and audit findings, and to issue the award with its terms and any specific conditions." | "The office records who made a decision, why they made it and which information they considered." |
| When it applies | "Checks of responsibility and qualification records in SAM.gov are required when the federal share is expected to exceed the simplified acquisition threshold. An agency can still award to an applicant that falls short if conditions can address the risk." | Nothing. The requirement `req.risk` holds the rule and cites 2 CFR 200.206, 200.208, 180.425 and 25.205. |
| Outcomes | Awards go to eligible recipients able to manage them; Funds are paid as needed and used as the award allows | Found through `req.risk` → `measure.risk` → `outcome.compliance` |

And for one capability both libraries name the same way:

| | Enterprise Blueprints | This library |
| --- | --- | --- |
| Title | Knowledge Management (plan and prepare) | Knowledge management (`cap.knowledge`), Contact center |
| Description | "Ability to keep one approved set of answers that agents, the website, the phone menu, and virtual agents all use, written in plain language, each with an owner in the program office and a date for its next review." | "Staff keep one set of approved answers for the public and agents, update them when rules change and retire those that no longer apply." |
| When it applies | "Program offices own what an answer says; the center owns how it's written and found. Each language the agency chooses to serve needs its own approved answers, kept in step with the English ones." | Nothing |
| Sources | Plain Writing Act, GSA's contact center playbook | None on the capability |

Grants shows the gap most clearly. The original's nine capabilities line up with ours like this:

| Enterprise Blueprints | This library's Grants |
| --- | --- |
| Program Planning & Notice Design | Planning (generic) |
| Funding Opportunities & Applications | Submission and intake (generic) |
| Merit Review & Selection | Review and assessment (generic) |
| Risk Review & Award | Decision tracking (generic) |
| Payments to Recipients | Award payments |
| Monitoring & Performance Reporting | Progress reporting and Financial monitoring (generic) |
| Audit Resolution & Remedies | Audit resolution (shared with Contract administration) |
| Closeout | None |
| Award & Subaward Reporting | None |

**What to adopt.**

- **Two optional fields on a capability.** `sources`: the IDs of the domain's own sources that set the rule, checked as a requirement's are (never a vendor source). `scope`: one or two sentences on when the capability applies and how it varies, from the original's applicability notes. The capability's page and Details show both.
- **A rule for shared copies.** Today the build fails when two copies of a shared capability differ. Compare only `title` and `description`, so each domain's copy can cite its own sources, the way each domain's copy of a shared pattern does.
- **Domain capabilities where the work deserves a name.** When a generic capability hides work a buyer would name in a procurement, give the domain a capability of its own and move its requirements to it. In Grants that means risk review before an award, closeout and award reporting. Write each description as the original does: what the agency must be able to do, then the standard it must meet. Keep the shared capabilities for work that really is the same everywhere, such as records retention and records searches.
- **Don't store which outcomes a capability serves.** Derive it, as item 1 does, and show it in Details as "Outcomes it serves".

**Schema sketch** (`data/reference.schema.json`, `capability`):

```json
"capability": {
  "required": ["id", "title", "description"],
  "properties": {
    "id": {}, "title": {}, "description": {},
    "scope": { "type": "string", "description": "When the capability applies and how it varies between agencies." },
    "sources": { "type": "array", "items": { "type": "string", "pattern": "^source\\." } }
  }
}
```

**Leave:** the original's seven cross-mission stages. Each domain's capability groups already order its capabilities by the work, and a second grouping would show the same thing twice. Reconsider only if the library-wide Capabilities page, which lists all 129 alphabetically, needs grouping.

### 3. Sharper outcomes and measures · Adapt

**Built for Grants in December 2026,** at format 0.45.0. Outcomes and measures have optional `sources`, and a measure has an optional `reported`. Details shows them, and an outcome's Details lists the capabilities that serve it. All five Grants outcomes cite sources, and 18 of its 25 measures do. Four measures say where the figure is reported: notices open 60 days (Grants.gov's dates), the improper payment rate (the financial statement and PaymentAccuracy.gov), audit findings (the audit followup official's twice-yearly report) and awards on USAspending.gov. The missing outcomes for Grants are in [grants-outcomes-comparison.md](grants-outcomes-comparison.md).

Contract administration followed, measured against the original's acquisition mission, whose post-award outcomes it shares. It gained a service outcome, "Pay contractors correctly and on time", which takes the invoice measures and adds the original's Prompt Payment interest measure, and an outcome for open reporting, "Account openly for every contract action", whose result is modifications reported to FPDS, with the records measures. FAR 4.604 sets three business days to report a new award but no deadline for a modification, so the measure uses the same three days as its target and says so. The payment check now names Do Not Pay. Every outcome and 15 of 17 measures cite sources. The original's competition, responsibility, small business, protest and lead time outcomes belong to Acquisition. Benefit claims followed, measured against the original's benefits mission. It had no stewardship outcome, so the original's outcomes for correct payment and fair overpayment recovery had nowhere to go. It gained "Pay the right amount to the right person", with the improper payment rate, payments by electronic funds transfer, days to decide a waiver request and the debt measure, and the payment requirement now names Do Not Pay and moves the electronic payment measure. Three measures say where the Veterans Benefits Administration publishes them: days to complete a claim, the backlog and accuracy. Three of four outcomes and 16 of 21 measures cite sources; "Decide claims promptly" rests on no rule that sets a time. The original's participation, accessibility and customer feedback outcomes were left out: the first needs an estimate of who is eligible that most offices can't make, and the other two are work for the platform and the agency, not the claim. Acquisition took the original's pre-award outcomes. Its competition outcome gained two results, the share of obligations competed and the small business share of prime contract dollars, measured against the goal the agency sets with the Small Business Administration under a 23 percent government-wide floor, and proposals received became a driver. Responsibility became a driver of "Make awards that hold up", which the responsibility requirement now moves. A new outcome, "Account openly for every award", has awards reported to FPDS within three business days as its result, with the records measures. Every outcome and 14 of 16 measures cite sources. The original's contract performance, invoice, past performance and closeout outcomes were already in Contract administration. Public records already covered the original's FOIA outcomes for timely answers, a small backlog, release and proactive posting. It gained the other two: "Help requesters and settle disputes without going to court", whose result is appeals decided within 20 working days, and "Report the program's work openly", whose result is the annual FOIA report reaching the Attorney General and OGIS by February 1 and posted with its data. Every outcome and 16 of 17 measures cite sources, and six measures say where they are published, five of them in the Annual FOIA Report. The Contact center already covered the original's outcomes for reaching help, resolving contacts the first time, self-service and trust. It gained "Protect what people tell the agency", whose result is sampled contacts where a case was discussed only after the identity check it needs, with the retention measure, and "Report the service's results openly", whose result is the quarters whose survey results reached OMB on time, with the records search measure. The original's accessibility outcome became a driver of reaching help: public channels checked for accessibility in the past year, which the agency reports in its yearly Section 508 assessment. Every outcome and 15 of 19 measures cite sources, and three say where they are published. Hiring took the part of the original's HR mission that covers getting people hired. It already had outcomes for filling positions on time, hiring people who can do the job and hiring on merit, so it gained measures instead: hiring actions with a technical or alternative assessment before the certificate, which the assessment plan now moves, and checks cleared within the Merit Hiring Plan's vetting goals of 21, 25 or 45 days by risk level, or 3 with reciprocity, which replaces the median days to clear them. Every outcome and 10 of 16 measures cite sources. The original's day-one readiness and new-employee training measures were left out: the model has no requirement for getting equipment and accounts ready, and training belongs with Personnel. Its outcomes for personnel actions, pay, retirement, performance, discipline and workforce data belong to Personnel, Positions and Misconduct. Personnel already measured actions approved by their effective date and actions corrected for error. It gained the original's workforce data outcome as "Report workforce data accurately and on schedule", whose result is personnel actions reported to OPM in the next scheduled submission, with the records measures. OPM's Federal Workforce Data site publishes what agencies report each month. OPM's reporting page doesn't give the submission schedule itself, so the measure names none. Every outcome and 17 of 20 measures cite sources. The original's pay, retirement and performance outcomes stay out: payroll and OPM's retirement processing aren't in the domain, and no domain yet covers performance appraisal. Positions had nothing to gain from the original's outcomes, which name position management only as a capability, so it took sources: four of its five outcomes and 13 of 18 measures cite them. "Establish and classify positions in time to fill them" rests on no rule that sets a time. Investigations took the investigative half of the original's Inspector General mission. It already covered reporting safely, accountability and peer review, and gained "Keep the agency head and Congress fully and currently informed", whose result is semiannual reports to the agency head by April 30 and October 31, with the serious problem and records measures. The Inspector General Act makes semiannual reports available to the public only on request, within 60 days of going to Congress, and requires posting within 3 days only for audit, inspection and evaluation reports, which belong to Audits. Every outcome and 16 of 21 measures cite sources. Audits took the other half. It gained "Keep agency leaders, Congress and the public informed", whose result is final reports posted within 3 days, as 5 U.S.C. 420 requires, with semiannual reports to the agency head on time. The original's questioned costs and funds put to better use became one driver of "Agencies fix what oversight finds": the questioned costs management disallowed and the funds it agreed to put to better use, which the semiannual report's statistical tables show. Every outcome and 12 of 15 measures cite sources, and four measures say where the figure is already published. Appeals had nothing to gain from the original's outcomes. Its fair and timely outcomes already hold the benefits mission's "People can challenge a decision and get a fair, timely review", and the original's "Decisions changed on review" tells a program about its first decisions, so it belongs to the program, as Benefit claims' higher-level review measures do. Appeals took sources instead: every outcome and 28 of 43 measures cite them, and 5 U.S.C. 555 now says each agency concludes a matter within a reasonable time. The original has no budget mission, so Budget took only sources: both outcomes and 12 of 14 measures cite them. Two measures say where the figure is published: OMB's public list of budget justifications gives the dates each went to the Congress and was posted, and GAO publishes a yearly compilation of the Antideficiency Act reports it receives. Workplace misconduct already held the original HR mission's "Discipline and removals are fair and hold up on appeal" as "Take fair action that holds up", measured by actions sustained on appeal or grievance, so it took only sources: every outcome and 12 of 13 measures cite them. The original has no EEO mission, but EEO complaints gained "Complaint data is open to view" for the same reason Investigations and Audits did: the law makes the agency post its No FEAR Act data within 30 days after each quarter and a notice of each final finding of discrimination within 90 days. Those two requirements had moved the relief measure, and now move their own. Every outcome and 14 of 15 measures cite sources, and the processing time measures say the quarterly No FEAR Act data publishes them. Civil rights complaints, which the original also lacks, took only sources: every outcome and 12 of 13 measures cite them. That completes this item in all sixteen domains.

**How the original's outcomes are richer.** It has 6 to 9 outcomes per mission, against 2 to 7 here. Each names one specific result, states its legal standard in the description, cites sources and has a theme. Its measures, on the other hand, are thin: a title, a sentence and sources. Ours have a formula, unit, direction, frequency, owner, the records they count and a driver tree. Many of the original's outcomes are driver measures here.

| | Enterprise Blueprints | This library |
| --- | --- | --- |
| Outcome | **Audit findings are resolved promptly** (accountable): "The agency decides what each audit finding about its awards requires within six months, and follows up until the recipient has corrected it." Sources: Uniform Guidance, Federal Audit Clearinghouse. | A driver measure, `measure.findings`, under **Spend award funds as the rules allow**: "Audit findings with a management decision within six months of the audit's acceptance", with its formula, quarterly frequency, owner and the record it counts. |
| Public records outcomes | Six: answered within the time the law allows; overdue requests don't pile up; records released unless the law calls for withholding; records people often ask for are posted without a request; requesters can get help and resolve disputes; the program's performance is open to view | Two: give people the records they ask for, promptly; release everything the law allows |
| Measure | **Records posted proactively**: "Annual FOIA reports count them, and Chief FOIA Officer reports describe them." Sources: the statute, OIP's guidelines. | **Records posted after three requests** (`measure.library`), with its formula. It says how to compute the figure, but not that the annual FOIA report already counts it. |

[grants-outcomes-comparison.md](grants-outcomes-comparison.md) compares the Grants outcomes one by one and proposes changes.

**What to adopt.**

- **Keep our outcome granularity.** Two to five broad outcomes per domain make the driver trees readable, and the original's narrow outcomes already fit as driver measures. Don't split outcomes to match its count.
- **`sources` on an outcome and on a measure,** from the domain's own sources, checked like a requirement's. Outcomes here cite nothing today.
- **`reported` on a measure:** one sentence naming where the agency already reports or publishes the figure, such as the annual FOIA report, PaymentAccuracy.gov, USAspending.gov or OPM's time-to-hire data. The original's measures do this well, and it tells a reader which numbers cost nothing new to collect. Details shows it beside the formula.
- **Fill the outcomes and measures no domain holds:**
  - Spending transparency: awards and subawards on USAspending.gov, in Grants, and contract actions, in Acquisition. No domain mentions USAspending.gov.
  - Payment integrity: the improper payment rate and Do Not Pay checks, in Grants, Contract administration and Benefit claims. No domain mentions either.
  - Timely closeout: awards closed within a year and expired awards still open under the GONE Act, in Grants.
- **Leave the seven themes.** Our three categories (service, quality, stewardship) sort outcomes well enough, and every domain uses them. The original's "transparent" and "integrity" themes are useful as words to look for when writing outcomes, not as a field.

**Schema sketch:**

```json
"outcome":  { "properties": { "sources":  { "type": "array", "items": { "type": "string", "pattern": "^source\\." } } } },
"measure":  { "properties": { "sources":  { "type": "array", "items": { "type": "string", "pattern": "^source\\." } },
                              "reported": { "type": "string", "description": "Where the agency already reports or publishes this figure." } } }
```

### 4. Keep the original's addresses working · Not needed

The original has a real page for each of its more than 500 items, and Solution Studio downloads its `catalog.json` and packages. This item planned redirect pages from the old addresses and kept the old data files online. Neither is needed: the maintainer is the only one who uses the original site and Solution Studio, and Architect Studio will replace Solution Studio. When this library replaces the original, its old addresses and data files can go.

### 5. Work areas only the original covers · Port the content, one at a time

The table under "Domains compared" lists them. In order of value:

1. **Retirement:** the agency's part in a retirement, from counseling to the application sent to OPM, with the original's outcome that annuities start without delay. A candidate domain, since Personnel administration leaves it out on purpose.

   **Built in December 2026** as the Federal retirement domain (`retirement`). The original's outcome became Retirees are paid without a gap, measured by the packages OPM accepts without asking for more, and its measure of days to submission became packages sent within the 32 days OPM's Inspector General names. Its requirement to prepare and certify applications in OPM's Online Retirement Application became four: starting the application, reviewing it, certifying the summary of service and certifying the package to payroll. The domain adds counseling and written estimates, the five-year insurance rules, military deposits, spousal consent, disability retirement, OPM's error report and counselors' yearly training, from the law, OPM's guides and the oversight reports. OPM's guide for HR specialists, which item 8 left out as a learning source, backs the application requirements as guidance.
2. **Performance management:** performance plans, progress reviews, appraisals and ratings, and acting on poor performance. A candidate domain or a line of work in Personnel administration. It feeds within-grade increases and awards, which are already here.

   **Built in December 2026** as the Performance management domain (`performance`), a domain of its own because it has its own yearly cycle, officials and records. The original's outcome that employees know what's expected and are rated on it became two: Employees know what is expected of them, measured by plans issued within 30 days of the period's start, and Ratings reflect each employee's performance, measured by ratings issued by the agency's deadline. A third outcome, Poor performance is dealt with promptly and fairly, holds the opportunity to improve and removals under 5 U.S.C. chapter 43, written from OPM's rule that takes effect January 8, 2027. Issuing a rating leads into within-grade increases and awards in Personnel administration.
3. **Payment integrity and transparency in Grants, Contracts and Claims:** covered by item 3.
4. **Vetting and onboarding details in Hiring:** E-Verify and the PIV credential, as a line of work.

   **Built in December 2026** in Hiring’s Welcome the new employee process. The original’s day-one readiness measure, which the outcomes work left out for want of a requirement, became New employees ready on their first day, moved by a new requirement for the manager’s checklist of equipment, accounts, workspace and access, each a task for the office that provides it. A new step, Issue the credential, follows FIPS 201-3: the card is authorized once the identity documents and the FBI fingerprint check allow it. The first day records the oath of office and the SF-61 affidavits, and a new step, Verify eligibility, completes the Form I-9 within three business days and follows the E-Verify case, mismatches included, to its result, as 8 CFR 274a.2, OMB’s memorandum M-07-21 and the E-Verify User Manual require. E-Verify and the credential issuance service join the architecture as systems. The original’s new-employee training measure belongs to Learning and development, where the first day now leads.
5. **Separations and reductions in force:** a candidate domain once the two above exist.

   **Built in December 2026** as the Separations and reductions in force domain (`separations`), from the law, OPM’s rules of August 2026, which put performance ahead of length of service and moved appeals from the Merit Systems Protection Board to OPM, FIPS 201-3 and GAO’s reports on the reductions of 2025 and 2026. Every departure is one separation case that tells payroll, security and IT at once, and a reduction in force runs from leadership’s decision to a review once it is over.

The original's text is a starting point, not a source. Research each from the law and official guides, as `docs/authoring.md` says, and cite those. Add the candidates to the Domains table in `docs/backlog.md`.

### 6. A static page for each domain, for search engines · Adapt

**Built in December 2026.** The build writes a static page for each domain, such as `dist/grants/index.html`, from `scripts/lib/domain-page.mjs`. Each page has the domain’s own title, description, canonical address and Open Graph tags, then its summary, overview, processes, people, outcomes and capabilities, each linked into the full model. `dist/sitemap.xml` lists the library and the twenty pages, and the library page lists them inside a `<noscript>` block for a reader without JavaScript. `scripts/check-dist.mjs` checks that every page exists, has its tags, is in the sitemap and links only to files that exist, by relative links. The canonical addresses and the sitemap must be absolute, so the build takes the library’s address from `SITE_URL`, which defaults to the root address, `https://enterprise-blueprints.github.io/`. `dist/robots.txt` names the sitemap. A page for each item would follow only if readers arrive from search.

Every page in the original has its own title, description and Open Graph tags, so search engines find each item. Here, a crawler sees one page, because hash addresses never reach the server. A modest step is for the build to write one static page per domain, such as `dist/grants/index.html`, with the domain's title, summary and a link into the full page at `#grants`. A page per item would follow only if readers arrive from search. `scripts/check-dist.mjs` would need to allow these pages, and every link in them must stay relative.

### 7. Architecture principles for each domain · Adapt

**Built in December 2026,** at format 0.46.0. The technical model has an optional `principles` list, and the Components page shows it in Details under "Using this page". Eleven domains have the original's principles, adapted to the architecture each draws here: Grants, Acquisition, Contract administration, Benefit claims, the Contact center, Public records, Hiring, Personnel administration, Position management, Investigations and Audits. Federal retirement, Performance management, Learning and development and Separations and reductions in force were written with principles from the start. Each principle names this library's own components, such as the award register or the national portal interface, and principles the domain doesn't model were left out, such as the original's acquisition clauses kept current with the FAR. Appeals, Budget, Civil rights complaints, EEO complaints and Workplace misconduct have no counterpart in the original, so their principles were written from their own architecture, such as Appeals’ fixed record and EEO’s separate ADR file. All twenty domains now have principles.

Each of the original's missions lists five or six principles its architecture follows, such as "Each award is one record from the funding announcement to closeout" and "Analytics point monitoring at the highest risks, and staff decide." They give a reader the shape of a good solution in a few lines. Add an optional `principles` list of short sentences to the technical model, and show it on the Components page's Details under "Using this page", next to the logical architecture it describes. Port the original's principles for the seven matching domains after checking each against the domain here.

### 8. Free resources that help a reader go further · Adapt later

**Built in December 2026,** at format 0.47.0. A source can have the kind `learning`, and Details shows the learning sources an item cites under "Learn more", each with a line on what it offers, apart from the sources that back the item. Twenty-nine of the original's 45 resources are now learning sources in the domains they help, cited by the capabilities and outcomes they fit, and every domain's Records retention cites the National Archives' training and its electronic records requirements. Each link was checked on December 18, 2026, and each description was rewritten from the page itself. Five were already sources here and stay as they were: VBA's claims data, OPM's assessment and workforce data pages, Oversight.gov's open recommendations and PaymentAccuracy.gov. GAO's fraud risk framework is a learning source in Benefit claims and stays guidance in Investigations. Eleven weren't ported, because nothing here holds the work they help with or something better covers it: Login.gov's video and two developer guides, CISA's event logging guide, the Federal Acquisition Institute's home page, the Justice Department's FOIA briefing for executives, the Chief FOIA Officers Council, the contact center community, OPM's retirement guide for HR specialists and its reductions in force page, and a 2018 Grants.gov video that Grants.gov's own training replaces. Once the Separations and reductions in force domain existed, OPM's reductions in force page became a learning source there, cited by its retention and notice capabilities, on December 18, 2026. OPM's retirement guide for HR specialists already backs Federal retirement's application requirements as guidance.

The original links 46 free resources, such as Grants.gov's applicant training, the Federal Audit Clearinghouse search and GSA's contact center playbook, to the items they help with. A source backs a claim, and a resource helps a reader learn more. Once capabilities can cite sources (item 2), add a source kind such as `learning` and show those sources under "Learn more" on the items that cite them, rather than adding a new kind of item.

### 9. Checksums in the catalog · Adapt when a tool needs it

The original's catalog gives each package a SHA-256 digest and keeps every published version unchanged, because Solution Studio checks what it downloads. This library's catalog lists the files without digests. Adding a digest to each entry is cheap, and keeping old versions matters only once a tool reads them. Do it when Architect Studio, or another tool, reads this library's catalog and checks what it downloads.

### 10. Leave behind

- **The outcome matrix,** a grid of capabilities against outcomes. It is a matrix, and the trace map shows the same links.
- **The pattern comparison table** on each capability page. It is a table, and a component's Details here already compares every implementation.
- **Patterns and solutions as kinds of their own.** Components, implementations and deployment diagrams here are more concrete: each implementation names a product for every component and shows where it runs. The original's "fits when" and "watch for" lists are worth reading when writing an implementation's `consideration`, but need no field.
- **Discovery questions.** They belong to an engagement tool, as the original's own vision says, not to a reference model. Challenges here already describe the problems an engagement looks for.
- **Requirement kinds and the cross-mission index pages** grouped by theme, stage and kind. Requirements here are richer (story, rule, acceptance criteria, sources) and are grouped by process. A second grouping would show the same items twice.
- **Blueprint Kit, ID prefixes for other publishers, package dependencies and the local editor.** They serve other publishers and add a platform this library doesn't need while it stays simple.
- **Status badges** (reference, draft, deprecated). Every domain here is core, and the backlog tracks what's open.
- **The search dialog.** This library already searches from the page's hero. A `/` key to jump to the search box would be a small extra.

## Sources

- Enterprise Blueprints, release 0.17.0: https://enterprise-blueprints.github.io/, read December 17, 2026.
- Its source code: `github.com/enterprise-blueprints/enterprise-blueprints.github.io`, commit `4fc42ef`, in particular `VISION.md`, `src/lib/vocabulary.ts`, `src/components/MissionExplorer.astro` and `source/*/`.
- This library's data at format 0.44.0, `data/federal-*.json`.
