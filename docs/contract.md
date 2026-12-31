# Domain data and Architect Studio

[Library plan](../README.md) · [Catalog](https://enterprise-blueprints.github.io/data/catalog.json) · [Schema](../data/reference.schema.json) · [Budget model](../data/federal-budget.json)

The catalog gives a reader one place to discover the available domains. Each entry links to a complete JSON file. A reader can open one domain offline without resolving other files to understand its processes, roles and measures.

## How the records connect

The draft format is 0.58.0. Each catalog entry gives the domain's `level` (`overview` or `core`) and its reference models in `sections`. An overview has no reference models. The order of the processes describes a typical sequence. Agencies may repeat steps or do some work in parallel.

| Field | What an application can do with it |
| --- | --- |
| `topic`, `title`, `summary` | Display the domain in the library and search results. |
| `overview`, `example`, `variation` | Explain the work, illustrate it with a concrete example and describe a common difference between agencies. |
| `processes` | Follow the work in order. Each process has a one-paragraph `description`, names the capabilities it uses and breaks into `steps`: one persona's part each, with the handoff to the next person and, where the model needs them, the smaller `tasks` inside it. A process's people are the personas who do its steps. An overview process has no steps, so it lists its `personas` instead. An optional `example` follows the process through one running case. |
| `personas` | Describe responsibilities and information needs. Find the processes that refer to the persona to build a role page. |
| `capabilities` | Connect processes across domains by a shared identifier and definition. |
| `outcomes` | Show the results the agency exists to deliver, written from the public's point of view. Each outcome's `category` is `service`, `quality` or `stewardship`, the same three in every domain. |
| `measures` | Find how to track progress toward an outcome: a result measure shows the outcome itself, and a driver measure shows something a process controls. Each has a formula, unit, direction, frequency, the records it reads, a process and an owner. |
| `architecture` | Only in an overview domain: explain the purpose of each system and how information moves between systems. A core domain describes its systems as `referenceModels.technical.components` instead. |
| `valueModels` | Estimate the staff time a change could recover. Each one names the measure it should move, what the solution changes (`lever`), how to check the benefit (`method`), its formula (`operation`) and its inputs, each with a label, a unit and an example value for the calculator. |
| `sources` | Show where readers can learn more about a process, public agency example or product feature. |

Domain identifiers are stable. A process or persona ID has meaning within its domain. For example, `us.federal.budget#role.manager` is the program manager, while `us.federal.hiring#role.manager` is the hiring manager. A capability ID such as `cap.review` has the same meaning across the catalog. Each download includes a copy of the definitions it uses. The checker prevents conflicting definitions. A shared pattern, such as letters, works the same way: `shared.json` defines it once, and each domain that adopts it keeps a copy of the parts it fixes.

### An example of a reader query

The following read-only example runs from the project root with Node.js. It finds the steps a budget analyst does and names the process each one belongs to.

```js
const budget = require('./data/federal-budget.json')
for (const process of budget.processes) {
  for (const step of process.steps) {
    if (step.persona === 'role.analyst') console.log(process.title, '→', step.title)
  }
}
```

The results are comparing requests while they are combined, and comparing actual spending with the plan. A reader can use the same links to display a role page or a diagram of handoffs.

## How to read the four models

The optional `referenceModels` object groups four collections. The appeals, budget and grants examples include all four. They use existing domain objects for the people, processes, capabilities, outcomes and architecture.

| Key | What a consumer can follow |
| --- | --- |
| `business.challenges` | Each challenge gives a recurring problem, its causes and the requirements that respond to it. |
| `functional.requirements` | Each requirement names the process step it helps with, the capability it uses, the measure it should move and the problem behind it, and includes a user story, rule and testable criteria. Its optional `sources` name the law or guidance it rests on. |
| `technical` | The logical architecture defines layers, components, cross-layer controls and flows. Interfaces point to components. Each component links to capabilities, requirements and record keys. |
| `experience` | Each screen names the experience component it belongs to, its people and the requirements it carries out. A component opens on its first screen. |

The core has no interactive demo. The Demonstration pack had one for each featured domain, and the `packs-v1` tag keeps it.

### People in a case, contact dates and debts on hold, in 0.58.0

Three domains keep the people in a case as records of their own, so that record is now shared. Two patterns gained the fields that programs kept asking for.

| What changed | Why |
| --- | --- |
| **Person in a case** (`record.caseparty`) is shared by Civil rights, Inspections and Licensing. | A case can have two complainants, a lawyer for each and any number of witnesses. One field for each side couldn’t hold them. |
| A **contact** keeps `responseDueAt`. | It’s the date the person was told to expect an answer, and anyone who takes a later call needs it. |
| A **debt** keeps `holdReason` and `heldAt`. | Some dates and charges wait while an appeal or a waiver request is open. |

**Several people can owe one debt.** Benefit claims lists them in `debtPersonId`, because every adult in a household can owe the same overpayment. The debt keeps one balance. That record isn’t shared yet, because no other domain has it.

To convert a 0.57.0 domain:

- Add `responseDueAt` to `contactId`, before `resolvedAt`. The Board of Appeals had it in another place.
- Add `holdReason` and `heldAt` to `debtId`, after `payOrder`.
- In Civil rights, take `complainant`, `representative`, `consentRequestedAt` and `consentReceivedAt` off the case, and add `casePartyId` records.
- In Civil rights, replace the allegation’s `law` with `complaintRuleId`. Move the agreement’s `terms`, `modifications` and `breachNoticeAt` into `agreementTermId` records.
- In Civil rights, replace the finding’s `requirement` with `reviewRequirementId`, and move `recipientComment` and `commentAnswer` into `findingCommentId` records.
- Set `formatVersion` to 0.58.0.

### A shared record for bargaining units, in 0.57.0

The new Labor relations domain and Position management both need to know which union speaks for a job. The **Bargaining unit** (`record.bargainingunit`) is now shared. The labor relations office keeps it, and the position register reads it.

**The unit belongs to the job.** Each position names its unit, or the reason it has none, such as being a supervisor’s job. Whether the person in the job has joined the union isn’t recorded anywhere.

To convert a 0.56.0 domain:

- In Position management, add `bargainingUnitId` and `noUnitReason` to `positionId`.
- Set `formatVersion` to 0.57.0.

### Shared records for the Workforce domains, in 0.56.0

The six domains that follow an employee’s career described the same things in their own words. Three of them had a service agreement, three copied the final rating, and two disciplined employees with different records. Thirteen records are now shared, and several lists that sat in one field are records of their own.

| Record | What it holds |
| --- | --- |
| **Service agreement** (`record.serviceagreement`) | A promise to stay in return for an incentive, training or paid parental leave, with what is owed if it ends early. |
| **Performance rating** (`record.performancerating`) | One final rating for one period. Performance management issues it, and Personnel administration and Separations read it. |
| **Adverse action** (`record.adverseaction`), **Charge or reason** (`record.adverseactionground`), **Material relied on** (`record.adverseactionmaterial`) and **Reply** (`record.adverseactionreply`) | One proposed penalty, whether for conduct or for poor performance, with what it rests on and the employee’s answer. |
| **Medical documentation** (`record.medicaldocumentation`) | Medical papers for one purpose, kept in a file of their own. |
| **Workforce audience** (`record.workforceaudience`) | One group that a requirement, a path or an appraisal program covers or leaves out. |
| **Placement priority** (`record.placementpriority`) | One person’s right to be considered first after a layoff. Separations sets it, and Hiring reads it. |
| **Training assignment** (`record.trainingassignment`) | One person’s duty to complete one training. Learning and development tracks it for every other domain. |
| **Class session** (`record.classsession`) and **Enrollment** (`record.trainingenrollment`) | One date on which a class or a retirement seminar is held, and each person’s place in it. |
| **Credential held** (`record.credentialheld`) | A license, certificate or designation, and until when it’s good. |

**The exit survey has no link to the separation.** Its answers are read without a name, so nothing on the record says whose they are.

**A personnel action keeps `actionId`,** and an adverse action is `adverseActionId`, so the two can’t be confused.

**Records can’t refer to each other in a circle.** The diagram of a whole data model puts each record to the right of those it refers to, so `scripts/verify-viewer.mjs` fails when a set of relationships leads back to where it started. A record may still refer to another of its own kind.

To convert a 0.55.0 domain:

- In Workplace misconduct and Performance management, rename `actionId` to `adverseActionId`, and move charges, specifications and instances into `groundId` records.
- In Learning and development, rename `agreementId` to `serviceAgreementId`, `assignmentId` to `trainingAssignmentId` and `sessionId` to `classSessionId`.
- In Workplace misconduct and Performance management, replace `trainingId` with `trainingAssignmentId`.
- In Retirement, replace `opmRequestId` and `errorId` with `systemRequestId`, `irrId` with `finalPayId`, `counselorId` with `credentialHeldId`, and `seminarId` with `classSessionId`.
- In Separations, rename the fields of `placementId` to the shared ones, such as `employee` to `person`.
- Set `formatVersion` to 0.56.0.

### Shared records for permits, licenses and cases, in 0.55.0

The new Licensing domain grants something, as Permits does, and hears cases, as Inspections does. So sixteen records that one or both of them had are now shared.

| Record | What it holds |
| --- | --- |
| **Permit or license type** (`record.authorizationtype`), **Permit or license requirement** (`record.authorizationrequirement`) and **Time limit** (`record.regulatorydeadline`) | The rules: what each kind takes, and how long the agency has. Inspections uses the time limit, too. |
| **Permit or license application** (`record.regulatoryapplication`), **Application party** (`record.applicationparty`), **Application item** (`record.applicationitem`) and **Pause** (`record.applicationpause`) | One request, the people in it, what it still needs and when its days don’t count. |
| **Permit or license** (`record.authorization`), **Permit or license condition** (`record.authorizationcondition`) and **Bond or insurance** (`record.financialassurance`) | What the agency granted, its terms, and the bond or policy it depends on. |
| **Complaint or report** (`record.regulatorycomplaint`) and **Reporter’s details** (`record.reporterdetails`) | What someone told the agency, with their own details kept apart. |
| **Enforcement case** (`record.enforcementcase`) and **Penalty or order** (`record.sanction`) | A case from the notice to the decision, and each result. |
| **Daily closeout** (`record.dailycloseout`) and **Staff note** (`record.staffnote`) | Each day’s money at a counter, and the notes staff leave for each other. |

**The shared hold no longer needs a site,** because a hold can also stop a person’s license. Permits and Inspections keep the site on their own copies.

Evidence and hearings stay in each domain. Permits holds public hearings, Investigations has its own kind of evidence, and the fields they have in common are few.

To convert a 0.54.0 domain:

- In Permits, rename five titles: `authorizationTypeId` to Permit or license type, `authorizationRequirementId` to Permit or license requirement, `regulatoryApplicationId` to Permit or license application, `authorizationId` to Permit or license, and `authorizationConditionId` to Permit or license condition.
- In Inspections, rename the title of `regulatoryComplaintId` from Report of a problem to Complaint or report.
- Set `formatVersion` to 0.55.0.

### Shared records for places and visits, in 0.54.0

Permits and Inspections both send someone to a place with a checklist. Permits had its own records for that, and the new Inspections domain needs the same ones. Seven are now shared, so one address shows every permit, visit and violation.

| Record | What it holds |
| --- | --- |
| **Site** (`record.site`) | A place that an agency permits or inspects. The agency’s land records are the source of its address. |
| **Inspection type** (`record.inspectiontype`) and **Checklist item** (`record.checklistitem`) | One kind of inspection, and each thing an inspector checks, with the dates it applies. |
| **Inspection** (`record.inspection`) and **Inspection result** (`record.inspectionresult`) | One visit to one site, and the answer to each item. A second look is a visit of its own. |
| **Violation** (`record.violation`) | One way a site breaks one rule, with its own date and its own fix. Permits called this a Problem found. |
| **Hold** (`record.regulatoryhold`) | What stops a permit or a place from operating, and whom to call. It never says why. |

A permit’s bond or insurance stays in Permits until a second domain needs it.

**The debt pattern now fits a state or a city.** Its rule said that an unpaid debt goes to Treasury, which is true only for a federal debt. The rule now says that it is sent on for collection by the deadline, such as to Treasury for a federal debt.

**Budget’s Funding violation has a new key,** `fundingViolationId`, because `violationId` is now the shared record.

To convert a 0.53.0 domain:

- In Permits, rename the title of `violationId` from Problem found to Violation.
- In Budget, rename `violationId` to `fundingViolationId`.
- In each domain that uses the debt pattern, copy the pattern’s new rule into `req.debt`.
- Set `formatVersion` to 0.54.0.

### A shared eligibility check, and more records for money, in 0.53.0

Acquisition, Contract administration and Grants each check that an organization is registered and not barred before they pay it. They kept the answer as a date on another record, so a second look erased the first. `record.eligibilitycheck` now holds each look: what was checked, where, by whom, the result and how long it's good for.

The rest of this change fixes rules that promised a record that wasn't there. A rule said "each", and one field had to hold them all.

| Domain | New records |
| --- | --- |
| Budget | Review question, spending plan line, spending review, budget adjustment and revenue estimate |
| Acquisition | Purchase request item, evaluation factor, evaluation team member and proposal price |
| Contract administration | Contract line, contract milestone, contract receipt, issue step and invoice line |
| Grants | Document requirement, application document, award budget line and award goal. It also uses the shared funding confirmation. |

**A price is now apart from its proposal,** so someone can open one without the other. The FAR leaves it to each agency whether technical evaluators see prices.

**Budget's OMB decision is now a Budget decision,** and can come from any deciding body, such as the Congress, a governor or a council.

**Closeout has no record of its own.** Each item on its checklist is a task, as in the other domains.

To convert a 0.52.0 domain:

- Rename `passbackId` in Budget to `budgetDecisionId`, and add `body`, `authority`, `decidedAt`, `final` and `appealSentAt`. Add `fiscalYear` to the cost line.
- Move `price`, `priceAnalysis`, `priceReasonable`, `probableCost` and `finalProposalAt` from the proposal to a proposal price for each round.
- Move the solicitation's `factors` to evaluation factors, and rename `factor` on a finding to `factorId`.
- Move the registration and exclusion dates on the offeror, responsibility determination, contractor, option and grant risk review to eligibility checks.
- Move `responseDueAt` from a performance issue to its steps.
- Move `goal` and `budgetLines` from the award to award goals and award budget lines, and rename `budgetLine` on a payment request to `budgetLineId`.
- Set `formatVersion` to 0.53.0.

### A shared recusal, in 0.52.0

A judge and a federal employee both stay out of matters that involve certain people or organizations. The courts domain had a recusal, and the new Ethics domain needs the same one, so `record.recusal` now holds it.

**It never says why.** Whoever assigns work has to read the recusal, and the reason is often a private one, such as what a spouse owns. In Ethics, the reason stays on the conflict remedy, which points to the recusal. The recusal has no link back.

It covers every case. The conflict declaration in the conflicts pattern covers one case, and stays a record of its own.

To convert a 0.51.0 domain:

- Rename `judicialOfficer` to `recusedPerson` and `fromAt` to `startsAt` on the courts’ recusal. Remove `reason`, and add `conflictsWith`, `subject` and `endsAt`.
- Set `formatVersion` to 0.52.0.

### Eleven shared oversight records, in 0.51.0

One Office of Inspector General does audits and investigations, and sends one report on both. Audits and Investigations each kept half of the records, or kept them differently.

| Record | What changes |
| --- | --- |
| **Recommendation** (`record.recommendation`) | It now holds the money, which was on the finding, and why it closed. Investigations uses it for a weak control that a case reveals. |
| **Recommendation response** (`record.recommendationresponse`) | Each decision, new date or finished fix the agency sends, with the office's answer. Before, a change wrote over the last one. |
| **Recovery** (`record.recovery`) | Restitution, fines and money the agency recovers join disallowed costs. What was ordered is kept apart from what was paid. |
| **Oversight records request** (`record.oversightrequest`) | It was "Records request" in both, which is also what Benefit claims calls something else. |
| **Interference with the office** (`record.interference`) and **Serious problem report** (`record.seriousproblem`) | An audit can lead to either one. |
| **Peer review** (`record.peerreview`) and **Peer review case** (`record.peerreviewcase`) | Each sampled file has its own record. The review can be of this office or by it, because the report lists both. |
| **Office report** (`record.officereport`) and **Office report figure** (`record.officereportfigure`) | Each number is a record, with how it was counted. The report can cover any period, because Florida's agency inspectors general report once a year. |
| **Oversight referral** (`record.oversightreferral`) | Possible fraud, a weak control or a question between the two sides. The answer never names a case. |

**Both domains now follow the list Congress set in 2022.** The [public text of 5 U.S.C. 405](https://www.law.cornell.edu/uscode/text/5/405) shows that change only in its notes. The office no longer has to list reports the agency didn't comment on within 60 days, or important decisions that changed. It does list every earlier recommendation that isn't finished, not only the significant ones.

**Audits also gains four records of its own:** the template step, the engagement team member, the review note and the report statement.

To convert a 0.50.0 domain:

- Rename `requestId` in Audits and Investigations to `oversightRequestId`, and `semiannualId` in Investigations to `officeReportId`.
- Move `questionedCosts` and `betterUse` from the Audits finding to the recommendation.
- Move the Investigations report's counts to figures, and its period and due date to a Required report.
- Move `restitution` and `fines` from the prosecutive referral, and `amountRecovered` from the agency action, to recoveries.
- Add a Peer review case for each sampled file, and a Corrective action for each peer review recommendation to the office.
- Set `formatVersion` to 0.51.0.

### Eight more shared records, in 0.50.0

These are kinds of work that several domains do the same way. Each domain had its own version, or a few fields on another record.

| Record | What changes |
| --- | --- |
| **Corrective action** (`record.correctiveaction`) | One fix, with its cause, owner, dates and a check by someone else. FOIA's program review, Audits' quality checks and the Contact center's repeat causes each lead to one. |
| **Required report** (`record.requiredreport`) | A report the law asks for, with its period, due date and approval. FOIA's annual report, Audits' followup report and the EEO complaint data report are now this record. |
| **Time entry** (`record.timeentry`) | The same fields in Audits and Investigations. An approved entry is locked, and a second entry corrects it. |
| **Quality review error** (`record.qualityerror`) | One error from a quality review. Before, a review kept all its errors in one field, so nobody could say which had been corrected. |
| **Funding confirmation** (`record.funding`) | The budget office's answer. It was a record in Positions, and a date on something else in Acquisition, Contract administration and Personnel. |
| **Review request** (`record.reviewrequest`) | An opinion from another office, such as counsel. It keeps which version they saw. |
| **Disbursement** (`record.disbursement`) | One payment going out. A benefit paid every month now has a payment for each month, and a returned one can be replaced. |
| **Signing authority** (`record.signingauthority`) | What one person may sign, and up to how much. Three domains checked a limit that no record held. |

**Benefit claims now uses the decision appeal.** Its Decision review was the same thing under another name.

**Audits' Quality review is now the Quality check** (`qualityCheckId`). It covers the office's yearly check and the outside peer review, which isn't the shared quality review pattern.

To convert a 0.49.0 domain:

- Take `errors` and `correctedAt` off the Quality review record, and add a Quality review error for each error.
- Rename `reportId` in FOIA and EEO complaints, and `followupReportId` in Audits, to `requiredReportId`.
- Rename `reviewId` in Benefit claims to `decisionAppealId`, and `qualityId` in Audits to `qualityCheckId`.
- Move funds, counsel's review and payment fields off the records that held them, onto the new ones.
- Set `formatVersion` to 0.50.0.

### Payments and fee schedules are shared records, in 0.49.0

Two more records are shared, one is renamed, and a public records request keeps more about who asked.

**The payment received** (`record.payment`) is money that arrived, recorded once. Before, a payment was only an entry on one fee or one debt, so a check that covered two had no record of its own. Now each fee or debt it covers has an entry that points to the payment. The nine domains with a fee or a debt hold it. Its key is `paymentReceivedId`, because Grants uses `paymentId` for money going out.

**The fee schedule item** (`record.feescheduleitem`) is one charge on an agency's schedule, with its price, its unit, how much is free and the dates it applies. The three domains with a fee hold it. A price change is a new item, so an old bill still shows the price it used.

**The account entry is now the balance entry** (`record.balanceentry`). In many products an account is a business or a sign-in, so the old name misled. An entry now says which part of a debt it changes, the payment it came from and the entry it reverses.

**A debt** also says who it is owed to and where it stands in the order debts are paid.

To convert a 0.48.0 domain:

- Rename `accountEntryId` to `balanceEntryId`, title it Balance entry and give it the shared fields. Move `method`, `serviceRef` and `payer` to a new Payment received record.
- Link the payment to its entries with `paymentReceivedId`, and an entry to the one it reverses with `reversesId`.
- Where the domain has a fee, add the Fee schedule item and link it to the entry with `feeScheduleItemId`. Take a schedule field off the fee, as Appeals did with `scheduleVersion` and State court case management with `scheduleItem`.
- Where it has a debt, add `owedTo` and `payOrder`.
- End the opening of `req.fee` and `req.debt` with the new sentences of each pattern's rule.
- Set `formatVersion` to 0.49.0.

### Appeals, payments and waivers are shared records, in 0.48.0

Four more records are shared, beside the position.

**The decision appeal** (`record.appeal`) follows a challenge to a decision, whether another body decides it or an official inside the agency who took no part. Eight domains had their own version: five as a record and three as fields on something else. The domain that made the decision keeps the record and links it to the decision. The body that hears the appeal keeps its own case, so the Board of Appeals domain's Appeal, keyed `appealId`, is a different record.

**The account entry, the repayment plan and the waiver request** (`record.accountentry`, `record.repaymentplan` and `record.waiver`) are used by fees and debts alike. Fees and debts stay two patterns, because a fee is charged for a service and a debt is demanded, with rights and deadlines a fee doesn't have. But both are paid, refunded, waived and written off the same way. A domain leaves out a record it has no use for: Contract administration and Grants have no waiver request, and a fee has no repayment plan.

To convert a 0.47.0 domain:

- Rename an appeal record that follows a decision from `appealId` to `decisionAppealId`, title it Decision appeal and give it the shared fields. FOIA's `receivedAt` is `filedAt`, Position management's `filedWith` is `forum`, EEO's `orders` is `remedy`, Separations' `correctedAt` is `remedyDoneAt`, and `result` or `decision` is `outcome`.
- Move appeal fields kept on another record into a decision appeal, as Civil rights, Performance management and Hiring did, and Workplace misconduct for its resignation note. The last day to appeal can stay on the decision too, as in Civil rights and FOIA, because it matters before anyone files.
- Take `waiverRequestedAt`, `waiverRuling` and `ruledAt` off the fee, and `waiverRequestAt`, `waiverDecision`, `paymentPlan` and `offsets` off the debt. Add the shared records in their place. Appeals' `feeEntryId` is `accountEntryId`.
- End the opening of `req.fee` and `req.debt` with the new sentence of each pattern's rule, about dated entries.
- Set `formatVersion` to 0.48.0.

### Learning sources, in 0.47.0

A source can have the kind `learning`: a free course, guide, tool or dataset from government, a standards body, a nonprofit or a university that helps a reader go further. A source backs a claim, and a learning source helps a reader learn more, so its description says what it offers and who it helps. A capability, an outcome, a measure or a requirement cites it in its `sources`, as it cites law or guidance, and Details shows it under "Learn more" with that description, apart from the sources that back the item.

To convert a 0.46.0 domain, set `formatVersion` to 0.47.0. Nothing else is required.

### Architecture principles, in 0.46.0

The technical model can have an optional `principles` list: short sentences that give the shape of a good solution for the domain, such as "Each award is one record, from the funding announcement to closeout." Each principle should hold for the logical architecture the domain draws. The Components page shows them in Details under "Using this page", beside that architecture.

To convert a 0.45.0 domain, set `formatVersion` to 0.46.0. Nothing else is required.

### Capabilities, outcomes and measures cite their sources, in 0.45.0

A capability can have an optional `scope`, one or two sentences on when it applies in the domain and how it varies between agencies or programs, and optional `sources`, the IDs of the domain's own law or guidance it rests on. Details and the capability's page show both, and list the outcomes the capability serves: an outcome is served when one of the capability's requirements moves one of its measures. The build checks each source as it checks a requirement's, and fails on product documentation.

Copies of a shared capability now agree only on the `id`, `title` and `description`. Each domain's copy writes its own scope and cites its own sources, as each domain's copy of a shared pattern does, and `addCapability` copies only the shared part. Grants is the first domain to use the fields, with three capabilities named for its own work: applicant risk review, award closeout and award reporting.

An outcome and a measure can also list `sources`, checked the same way: the law that sets the result an outcome asks for, or the deadline or standard a measure checks. A measure's optional `reported` names where the agency already reports or publishes the figure, such as PaymentAccuracy.gov for the improper payment rate, so a reader can tell which numbers cost nothing new to collect. Details shows the sources and where the figure is reported, and an outcome's Details lists the capabilities that serve it.

To convert a 0.44.0 domain, set `formatVersion` to 0.45.0. Nothing else is required.

### Patterns without a record, in 0.44.0

A shared pattern's `record` is now optional. The caseload (`pattern.caseload`) is the first pattern without one: its requirement reads the cases a domain already keeps, because a saved copy of the counts could disagree with them. A requirement that adopts such a pattern lists the domain's records it reads in `entities`, and the build fails if it lists none.

To convert a 0.43.0 domain, set `formatVersion` to 0.44.0. Two requirements changed their IDs to adopt the pattern: Benefit claims’ `req.workload` and Appeals’ `req.aging` are both `req.caseload`.

### Requirements cite their sources, in 0.43.0

A requirement can list the law, regulation or guidance it rests on in an optional `sources`, by the IDs of the domain's own sources. Details and the requirement's page link to each one below the business rule, so a reader can check a rule such as the 25 percent limit on incentives against the regulation. The build checks that each source exists and isn't product documentation. A requirement that is good practice, with no published rule behind it, leaves `sources` out.

A shared pattern in `shared.json` has no sources. Each domain's copy of the requirement cites the domain's own, because the copies rest on different law: Contract administration collects a debt under the FAR, and Personnel administration under 5 CFR Part 550, Subpart K. Where the copies rest on the same rule, such as the debt collection standards in 31 CFR 901.2, each domain keeps its own copy of that source with the same ID, so a domain file still reads on its own.

In every core domain, most requirements cite their sources. A few cite none, often `req.task` and `req.recordsearch`, because the domain has no source behind them.

To convert a 0.42.0 domain, set `formatVersion` to 0.43.0. Nothing else is required.

### Steps that lead into several domains, and a pattern's home, in 0.42.0

A step's `leadsTo` is now a list, so one step can lead into steps in several domains. The contact center's "Pass it to the program office" step leads into the step in Benefit claims, Public records, Grants, Board of Appeals and Hiring where each program answers a contact passed to it, and into the Inspector General’s hotline for reports of fraud, which the contact center sends only with the caller’s consent and can’t read afterward. Each target step's page shows where work arrives from. Its manager’s service level report leads into the COR’s checks in Contract administration, where a contractor answers some queues, and a COR’s report of suspected contractor fraud leads into the Inspector General’s hotline. In Acquisition, signing the award or placing an order leads into nominating the COR in Contract administration, and a contracting officer’s decision on a contract’s option leads back into a new purchase request for the work that follows it. FOIA’s coordinator, sending search tasks, leads into the records search step of every other domain. In an Inspector General’s office, an auditor’s evidence of possible fraud leads into the hotline in Investigations, a final report that questions costs leads into the grants management specialist’s decision on an audit finding in Grants and the contracting officer’s decision on questioned costs in Contract administration, the list of open recommendations leads into the semiannual report there, and a hotline complaint the office screens leads into the audit risk assessment. The contact center also passes questions about a civil rights complaint to the Office for Civil Rights’ intake specialist, questions about a retirement to the retirement counselor in Federal retirement, and questions about a departure to the HR specialist in Separations and reductions in force, and a regional director’s decision to end a recipient’s funding leads into the grants management specialist’s change to the award in Grants. In the EEO office, a decision on relief after a finding of discrimination leads into the supervisor’s choice of corrective action in Workplace misconduct, and carrying out relief, such as a retroactive promotion, leads into the HR specialist’s corrections and retroactive actions in Personnel administration, as does a retirement coverage error found in Federal retirement. Personnel administration is the home of personnel actions: the final job offer in Hiring, carrying out a disciplinary action in Workplace misconduct certifying a classification in Position management, certifying a retirement package to payroll in Federal retirement and carrying out a removal for unacceptable performance in Performance management each lead into the HR specialist’s preparation of the action, and a denied reasonable accommodation leads into the request for resolution in EEO complaints. In Performance management, issuing a rating of record leads into the supervisor’s decision on a within-grade increase and their nomination for an award in Personnel administration, and a decision to remove an employee leads into filing an appeal in Board of Appeals and into the retirement counselor’s notice about disability retirement in Federal retirement. Its specialist’s supervisor training leads into setting required training in Learning and development, which assigns and tracks it. A step increase still denied after reconsideration leads into filing an appeal in Board of Appeals, and a temporary promotion or detail that needs competition leads into the request to hire in Hiring. A tentative job offer in Hiring leads into the supervisor’s request for a recruitment or relocation incentive, which must be approved before the person starts. Scheduling interviews in Hiring leads into the accommodation coordinator’s work there, for a candidate who asks for an accommodation, and a new employee’s first day leads into taking required courses in Learning and development. In Separations and reductions in force, an employee’s notice that they will retire leads into retirement counseling in Federal retirement, opening a separation case leads into the HR specialist’s preparation of the action in Personnel administration, settling the final pay leads into the check of an open service agreement in Learning and development and the settlement of an incentive’s service agreement in Personnel administration, an appeal of a reduction in force leads into filing an appeal in Board of Appeals, and registering a displaced employee for priority leads into the referral of priority candidates in Hiring. Carrying out a removal in Workplace misconduct and Performance management also leads into the supervisor’s confirmation of the last day there. Personnel vetting is the home of trust decisions: completing the checks for an offer in Hiring leads into the security specialist’s request there, designating a position’s risk in Position management leads into the added checks a holder needs, and opening a separation case leads into ending the person’s trust. In return, telling the office that asked leads into the final offer in Hiring, deciding a refusal leads into filing an appeal in Board of Appeals, and acting on an employee’s confirmed conduct leads into the manager’s choice of action in Workplace misconduct. Ethics hears about people who enter or leave a job that reports: the final offer in Hiring, preparing an action in Personnel administration and opening a separation case each lead into telling the ethics office. In return, deciding who reports leads into setting required training in Learning and development, a report that never arrives leads into passing on a report in Workplace misconduct, and a suspected violation leads into the Inspector General’s hotline. In Permits and plan review, sending the decision leads into filing the papers in State court case management, because a neighbor or an applicant can take a decision to court. Final approval there leads into listing the places in Inspections and enforcement, so a new restaurant gets its first visit. In return, a report of work without a permit leads into stopping unsafe work in Permits, and carrying out an order leads into suspending or ending a permit. Sending a decision on a penalty also leads into filing the papers in court. When a violation is the work of a licensed person, such as an electrician, choosing the next step in Inspections leads into taking in a complaint in Professional and business licensing. In return, a complaint there that belongs to the inspectors leads into taking in a report in Inspections, and a board’s decision on a license holder leads into filing the papers in court. Labor relations and grievances takes in disputes about other domains’ decisions: carrying out discipline in Workplace misconduct, carrying out an action for poor performance in Performance management, and a step increase still denied in Personnel administration each lead into filing a grievance. A decision to reduce the workforce in Separations leads into telling the union about a change, and establishing a position leads into marking its bargaining unit. In return, raising a problem there leads into a request for resolution in EEO complaints, a settlement or an award leads into the request for a personnel action in Personnel administration, and what disputes teach leads into setting required training in Learning and development. Executive correspondence takes in a letter that the contact center passes on for a leader to answer, an agency’s signed comments on a draft audit report, and a serious problem that an Inspector General makes the agency head report to Congress. In return, a letter that belongs elsewhere leads into logging a request in Public records, logging a complaint with the Inspector General or routing a contact in the Contact center. Legal matters takes in a claim for money that arrives as a letter to a leader, and a lawsuit that ends an EEO complaint. In return, a question about crime or fraud leads into logging a complaint with the Inspector General. A subpoena that is really a request for public records leads into logging it in Public records, and a court’s ruling can lead into reopening a request there.

A shared pattern can name a `home`: the slug of the domain that does the pattern's work for the agency as a whole. Public contact's home is the Contact center domain. The build checks that the home domain adopts the pattern. The pattern's page says which domain is its home, and another domain's copy of the requirement links to the home domain's copy, so a reader of Benefit claims can see where the agency's contact center takes the contact first.

The agency contact center is also a shared system component, `component.contactcenter`, which the program domains connect to from the record that keeps their contacts. The same connection carries each program’s notice of mailings, deadlines and payment dates expected to bring calls (`integration.notices`), which the contact center’s forecast takes in.

To convert a 0.41.0 domain, wrap each `leadsTo` in a list and set `formatVersion` to 0.42.0.

### Steps that lead into another domain, in 0.41.0

A step can name another domain's step where its work continues, in an optional `leadsTo` with the other domain's slug and step ID. A claimant who chooses a Board appeal in Benefit claims, for example, continues at File an appeal in Board of Appeals. The step's page shows where its work continues, and the other step's page shows where work arrives from, worked out from the same link, so the link is stored once. The build checks that the target is a step of another domain.

To convert a 0.40.0 domain, set `formatVersion` to 0.41.0. Nothing else is required.

### Deployments in every implementation, in 0.40.0

Every implementation now describes its deployment. The `hosting`, `zones`, `nodes` and `connections` that 0.38.0 made optional are required, and so is each binding's `node`. The build also checks that each deployment diagram can be read: no line passes behind a node, no two lines run along each other and no two connection numbers overlap.

To convert a 0.39.0 domain, set `formatVersion` to 0.40.0 and describe the deployment of each implementation, following Part B of [physical-architecture.md](physical-architecture.md).

### AI agents, in 0.39.0

An AI agent is a component in a new layer, `layer.agents`, with `kind: "agent"`. It carries capabilities, requirements and records like any other component, and adds six fields:

| Field | What it holds |
| --- | --- |
| `job` | `intake`, `research`, `drafting`, `review`, `monitoring` or `guide`. |
| `checkedBy` | The persona who accepts, changes or rejects its suggestions. |
| `limits` | What it never does, one sentence each. |
| `tools` | Each with a `title`, a `description` and the `component` it works through. |
| `skills` | Each with a `title` and a `description`: a procedure it follows. |
| `knowledge` | Each with a `title`, a `description` and an optional `source`: what it consults beyond the records. |
| `highImpact` | Optional, for an agent whose use OMB's memo M-25-21 presumes is high-impact: its `category` (`benefits`, `employment` or `law-enforcement`), the `reason` and a guidance `source`, the memo. |

A value model may name an agent in `agent`, to count the staff time it saves. Every agent except a public guide has exactly one such calculation, and it moves a measure of a process the agent's own requirements help with.

The build checks that only an agent sits in the agents layer and has these fields, that the person who checks it does a step one of its requirements helps with and is on staff unless the agent is a public guide, that each tool reaches another component that isn't an agent, and that every implementation builds it with a product. The AI agents page under Experience lists a domain's agents. [ai-agents.md](ai-agents.md) has the design.

To convert a 0.38.0 domain, set `formatVersion` to 0.39.0. Nothing else changes, because a domain may have no agents.

### Deployments, in 0.38.0

An implementation can now say where it runs. It gains four optional fields, and each of its bindings gains a `node`:

| Field | What it holds |
| --- | --- |
| `hosting` | One sentence: where the implementation runs and the authorization its data needs. |
| `zones` | The trust zones it uses, each with a label of its own: `public`, `cloud` (its own hosting), `provider`, `agency` and `partner`. |
| `nodes` | The deployable units, each with an `id` such as `node.dataverse`, a `title` and a `zone`. |
| `connections` | Each joins two nodes (`between`), says how they connect (`method`) and names the `integrations` that cross there. One with no integrations is how a node reads the data it shows. |

The build checks that a domain describes the deployment of all its implementations or of none, that every component runs on one node, that every integration between components on different nodes crosses exactly one connection, and that a public node connects only to the implementation's own hosting, or to Login.gov to sign people in. An implementation's page shows a Deployment tab beside its products. Position management is the first domain with deployments: [physical-architecture.md](physical-architecture.md) has the design.

To convert a 0.37.0 domain, set `formatVersion` to 0.38.0. Nothing else changes, because a domain may leave its deployments out.

### System components, in 0.37.0

Every domain connects to systems the agency or another organization already runs, such as the personnel and payroll system, USAJOBS or Pay.gov. These were only named in the text of interface components. A **system component** is now a component with a `kind` (`system`, `service` or `partner`) and an `owner`, in a new layer, `layer.systems` ("Systems and services"). It carries no capabilities or requirements, its `entities` are the records it is the authority for, and integrations connect it to the interface components the solution builds. [physical-architecture.md](physical-architecture.md) explains why a system is a component and not a kind of its own: an implementation can keep it or replace it.

An implementation binds a system component like any other. A binding with `existing: true` keeps the agency's current system and cites no source, and every binding of a `service` is existing. The Oracle implementation of Position management binds the personnel and payroll system to Oracle Fusion Cloud HCM instead.

`data/shared.json` now lists the system components that several domains connect to under `components`, and the catalog lists them under `shared.components`.

| System component | Kind | Held by |
| --- | --- | --- |
| `component.payroll`, Personnel and payroll system | system | Budget, EEO complaints, Ethics, Executive correspondence, Hiring, Investigations, Labor relations and grievances, Learning and development, Legal matters, Misconduct, Performance management, Personnel administration, Personnel vetting, Position management and classification, Retirement, Separations and reductions in force |
| `component.finance`, Financial management system | system | Acquisition, Audits, Budget, Contract administration, Ethics, Grants, Inspections and enforcement, Investigations, Learning and development, Legal matters, Permits and plan review, Professional and business licensing |
| `component.positionsystem`, Position management system | system | Budget, Hiring, Labor relations and grievances, Personnel vetting |
| `component.payservice`, Payment service | service | Appeals, Ethics, Public records |
| `component.contactcenter`, Agency contact center | system | Appeals, Benefit claims, Civil rights, Executive correspondence, Grants, Hiring, Personnel vetting, Public records, Retirement, Separations |
| `component.sam`, SAM.gov | service | Acquisition, Contract administration, Grants |
| `component.cpars`, Contractor Performance Assessment Reporting System | service | Acquisition, Contract administration |
| `component.fpds`, Federal Procurement Data System | service | Acquisition, Contract administration |
| `component.login`, Login.gov | service | Appeals, Benefit claims, Civil rights, Contact center, Hiring, Public records |

A domain keeps the shared title, kind, owner and description, and chooses its own entities and integrations. The build fails if a copy drifts or a shared system is held by fewer than two domains. It also fails if a component with a kind is outside the systems layer or one without is inside it, if a system component has capabilities or requirements or connects to no component, if an integration joins two systems, or if an existing binding is on a component the solution builds.

To convert a 0.36.0 domain, add the systems layer and a system component for each system an interface component reaches, with an integration and an existing binding in every implementation, and set `formatVersion` to 0.37.0. Investigations also gained an Employee records interface, `component.employees`, for the personnel details `req.screen` reads.

### Several lifecycles, in 0.36.0

A core domain may now have more than one lifecycle, one for each record whose states matter, but never two for the same record. Position management and classification became one domain in this release, and it tracks both the position, from proposal to abolishment, and each version of its description, from draft to replaced. The viewer already draws a lifecycle on the page of the record it tracks, so each record page shows its own.

To convert a 0.35.0 domain, set `formatVersion` to 0.36.0. Nothing else changes, because one lifecycle is still valid.

### Shared records, in 0.35.0

Some records are held by several domains that do different work with them. A position is the first: Budget projects what it costs, Classification sets its series and grade, and Hiring fills it. `data/shared.json` now lists these under `records`, beside the patterns, and the catalog lists them under `shared.records`.

| Record | Key | Fields every domain keeps | Held by |
| --- | --- | --- | --- |
| `record.position` | `positionId` | positionNumber, organization, title, series, payPlan, grade, status | Budget, Hiring, Labor relations and grievances, Position management and classification |
| `record.appeal` | `decisionAppealId` | forum, caseNumber, noticeAt, fileBy, filedAt, lateReason, meanwhile, outcome, decidedAt, remedy, remedyDoneAt | Benefit claims, Civil rights, EEO complaints, FOIA, Inspections and enforcement, Labor relations and grievances, Performance management, Permits and plan review, Personnel vetting, Position management and classification, Professional and business licensing, Separations and reductions in force, Workplace misconduct |
| `record.payment` | `paymentReceivedId` | receivedAt, amount, method, payer, serviceRef, unapplied, status, returnedAt | Appeals, Benefit claims, Contract administration, Ethics, FOIA, Grants, Inspections and enforcement, Learning and development, Permits and plan review, Personnel administration, Professional and business licensing, Separations and reductions in force, State court case management |
| `record.balanceentry` | `balanceEntryId` | kind, part, amount, recordedAt, paymentReceivedId, reversesId, reason | Appeals, Benefit claims, Contract administration, Ethics, FOIA, Grants, Inspections and enforcement, Learning and development, Permits and plan review, Personnel administration, Professional and business licensing, Separations and reductions in force, State court case management |
| `record.repaymentplan` | `repaymentPlanId` | debtId, kind, amount, frequency, startsAt, agreedAt, status | Benefit claims, Contract administration, Grants, Inspections and enforcement, Learning and development, Personnel administration, Professional and business licensing, Separations and reductions in force |
| `record.waiver` | `waiverId` | requestedAt, reason, decision, amountWaived, decidedBy, decidedAt, decisionReason | Appeals, Benefit claims, Ethics, FOIA, Inspections and enforcement, Learning and development, Permits and plan review, Personnel administration, Professional and business licensing, Separations and reductions in force, State court case management |
| `record.feescheduleitem` | `feeScheduleItemId` | schedule, charge, unit, unitAmount, freeQuantity, maximum, authority, appliesFrom, appliesUntil | Appeals, Ethics, FOIA, Inspections and enforcement, Permits and plan review, Professional and business licensing, State court case management |
| `record.correctiveaction` | `correctiveActionId` | problem, cause, source, office, plan, ownerId, firstDueAt, dueAt, status, completedAt, completedBy, checkedBy, checkedAt, checkResult | Audits, Contact center, Ethics, FOIA, Investigations, Legal matters |
| `record.requiredreport` | `requiredReportId` | authority, periodStart, periodEnd, frequency, recipient, dueAt, approvedBy, approvedAt, sentAt, lateReason, publishedAt, address, previousReportId | Audits, EEO complaints, Ethics, Executive correspondence, FOIA, Inspections and enforcement, Investigations, Labor relations and grievances, Permits and plan review, Professional and business licensing |
| `record.timeentry` | `timeId` | workedOn, hours, category, activity, approvedBy, approvedAt, correctsTimeId | Audits, Investigations, Labor relations and grievances, Legal matters |
| `record.qualityerror` | `qualityErrorId` | qualityId, kind, description, affectsPerson, sentTo, sentAt, correctedAt | Appeals, Benefit claims, Contact center, Ethics, Executive correspondence, Inspections and enforcement, Permits and plan review, Professional and business licensing, State court case management |
| `record.funding` | `fundingId` | program, fund, fiscalYear, amountThisYear, amountNextYear, result, availableFrom, confirmedBy, confirmedAt, declineReason | Acquisition, Contract administration, Grants, Personnel administration, Position management and classification |
| `record.reviewrequest` | `reviewRequestId` | kind, office, requestedBy, requestedAt, dueAt, question, version, answer, comments, answeredBy, answeredAt | Acquisition, Audits, Ethics, Executive correspondence, Investigations, Legal matters, Professional and business licensing, Workplace misconduct |
| `record.disbursement` | `disbursementId` | payee, payeeRef, amount, reason, fund, dueAt, approvedBy, approvedAt, status, sentAt, paidAt, serviceRef, returnedAt, returnReason, replacesId | Benefit claims, Contract administration, Grants, Legal matters |
| `record.signingauthority` | `signingAuthorityId` | person, kind, limit, otherLimits, grantedBy, grantedAt, startsAt, endsAt, document | Acquisition, Contract administration, Executive correspondence, Legal matters, Personnel administration |
| `record.recommendation` | `recommendationId` | number, text, addressee, issuedAt, decision, decidedAt, firstTargetDate, targetDate, questionedCosts, unsupportedCosts, betterUse, disallowed, betterUseAgreed, status, closureReason, closureEvidence, closedBy, closedAt | Audits, Investigations |
| `record.recommendationresponse` | `recommendationResponseId` | recommendationId, kind, decision, details, newTargetDate, document, respondedBy, sentAt, officeAnswer, officeComments, answeredBy, answeredAt | Audits, Investigations |
| `record.recovery` | `recoveryId` | debtor, kind, amount, agreedAt, receivableNumber, recordedAt, collected, offset, writtenOff, status, closedAt | Audits, Investigations |
| `record.oversightrequest` | `oversightRequestId` | office, items, sentAt, dueAt, newDueAt, delayReason, receivedAt, status, escalatedAt, reportedToHeadAt | Audits, Investigations |
| `record.interference` | `interferenceId` | kind, description, agencyReason, oversightRequestId, startedAt, endedAt, recordedBy, officeReportId | Audits, Investigations |
| `record.seriousproblem` | `seriousId` | problem, facts, draftedBy, sentToHeadAt, headComments, sendBy, sentToCongressAt, officeReportId | Audits, Investigations |
| `record.peerreview` | `peerReviewId` | direction, kind, otherOffice, periodStart, periodEnd, closedFiles, sampledFiles, exceptions, rating, openRecommendations, issuedAt | Audits, Investigations |
| `record.peerreviewcase` | `peerReviewCaseId` | peerReviewId, exception, details | Audits, Investigations |
| `record.officereport` | `officeReportId` | requiredReportId, status, mainProblems, retaliationOutcomes, peerReviewId, signedBy, signedAt, dueToHeadAt, sentToHeadAt, headComments | Audits, Investigations |
| `record.officereportfigure` | `officeReportFigureId` | officeReportId, code, section, count, amount, method, countedAt, checkedBy | Audits, Investigations |
| `record.oversightreferral` | `oversightReferralId` | kind, sentTo, details, sentBy, sentAt, neededBy, answer, checkAgainAt, answeredBy, answeredAt | Audits, Investigations |
| `record.recusal` | `recusalId` | recusedPerson, conflictsWith, subject, startsAt, endsAt | Ethics, Legal matters, State court case management |
| `record.eligibilitycheck` | `eligibilityCheckId` | checked, kind, source, result, details, checkedBy, checkedAt, validUntil | Acquisition, Contract administration, Grants |
| `record.site` | `siteId` | address, parcelNumber, mapPoint, use, description, parentSiteId | Inspections and enforcement, Permits and plan review, Professional and business licensing |
| `record.inspectiontype` | `inspectionTypeId` | code, title, office, description, authority, usualMinutes, effectiveAt, endsAt | Inspections and enforcement, Permits and plan review |
| `record.checklistitem` | `checklistItemId` | inspectionTypeId, number, section, whatToCheck, rule, usualSeverity, usualDaysToFix, isRequired, effectiveAt, endsAt | Inspections and enforcement, Permits and plan review |
| `record.inspection` | `inspectionId` | inspectionTypeId, siteId, followsInspectionId, reason, scheduledFor, inspectorId, otherInspectors, entryResult, startedAt, finishedAt, result, summary, personMet, reportGivenAt | Inspections and enforcement, Permits and plan review |
| `record.inspectionresult` | `inspectionResultId` | inspectionId, checklistItemId, text, result, whatWasSeen, photos | Inspections and enforcement, Permits and plan review |
| `record.violation` | `violationId` | inspectionId, inspectionResultId, repeatsViolationId, rule, whatWasSeen, severity, foundAt, firstDueAt, dueAt, newDateReason, newDateAllowedBy, howFixed, reportedFixedAt, confirmedBy, confirmedAt, status | Inspections and enforcement, Permits and plan review |
| `record.regulatoryhold` | `regulatoryHoldId` | heldParty, effect, office, whoToCall, placedBy, startsAt, liftedBy, liftedAt | Inspections and enforcement, Permits and plan review, Professional and business licensing |
| `record.authorizationtype` | `authorizationTypeId` | code, title, kind, organization, decidedByBody, authority, termMonths, renewalOpensDays, continuesWhileRenewing, inPublicLookup, effectiveAt, endsAt | Permits and plan review, Professional and business licensing |
| `record.authorizationrequirement` | `authorizationRequirementId` | authorizationTypeId, kind, stage, requestType, instructions, isRequired, requiredAmount, obtainedBy, goodForMonths, authority, effectiveAt, endsAt | Permits and plan review, Professional and business licensing |
| `record.regulatorydeadline` | `regulatoryDeadlineId` | organization, kind, appliesWhen, days, dayCount, holidayCalendar, clockStart, extensionDays, lateResult, authority, effectiveAt, endsAt | Inspections and enforcement, Permits and plan review, Professional and business licensing |
| `record.regulatoryapplication` | `regulatoryApplicationId` | authorizationTypeId, authorizationId, regulatoryDeadlineId, organization, number, requestType, applicantName, applicantEmail, applicantPhone, applicantAddress, receivedAt, receivedMethod, completeAt, firstDueAt, dueAt, extraDays, extraDaysReason, applicantAgreedAt, daysCounted, status, decision, decidedBy, decidedAt, decisionReasons, decisionSentAt | Permits and plan review, Professional and business licensing |
| `record.applicationparty` | `applicationPartyId` | regulatoryApplicationId, role, name, email, phone, licenseNumber, licenseCheckedAt, isMainContact, preferredMethod, preferredLanguage | Permits and plan review, Professional and business licensing |
| `record.applicationitem` | `applicationRequirementId` | regulatoryApplicationId, authorizationRequirementId, text, organization, askedAt, dueAt, status, receivedAt, document, checkedBy, checkedAt, notes, goodUntil | Permits and plan review, Professional and business licensing |
| `record.applicationpause` | `applicationPauseId` | regulatoryApplicationId, reason, startsAt, endsAt, whatWasAsked, waitingOn, warnedAboutDelay | Permits and plan review, Professional and business licensing |
| `record.authorization` | `authorizationId` | authorizationTypeId, number, holder, firstIssuedAt, startsAt, expiresAt, lastRenewedAt, certificateAt, status, statusAt | Permits and plan review, Professional and business licensing |
| `record.authorizationcondition` | `authorizationConditionId` | regulatoryApplicationId, authorizationId, source, number, text, howOften, dueAt, repeats, status, confirmedBy, confirmedAt, proof | Permits and plan review, Professional and business licensing |
| `record.financialassurance` | `financialAssuranceId` | authorizationId, regulatoryApplicationId, kind, amount, issuer, number, coveredParty, startsAt, endsAt, releasedAt | Permits and plan review, Professional and business licensing |
| `record.regulatorycomplaint` | `regulatoryComplaintId` | number, receivedAt, method, whatHappened, happenedAt, someoneHurt, immediateDanger, noName, firstPriority, priority, priorityReason, firstStep, firstStepReason, sentToOffice, receivedByOfficeAt, result, personToldAt, status | Inspections and enforcement, Professional and business licensing |
| `record.reporterdetails` | `reporterDetailsId` | regulatoryComplaintId, name, email, phone, address, connection, keepPrivate, agreedToShareAt, preferredLanguage | Inspections and enforcement, Professional and business licensing |
| `record.enforcementcase` | `enforcementCaseId` | number, kind, openedAt, ownerId, emergency, proposedAt, answerDueAt, answer, answeredAt, settlementTerms, settledAt, settlementApprovedBy, decidedBy, decidedAt, outcome, reasons, onHoldSince, status | Inspections and enforcement, Professional and business licensing |
| `record.sanction` | `sanctionId` | enforcementCaseId, kind, howWorkedOut, amount, amountHeldBack, heldBackUntil, terms, startsAt, endsAt, status | Inspections and enforcement, Professional and business licensing |
| `record.dailycloseout` | `closeoutId` | counter, businessDate, cashCounted, recordedTotal, processorTotal, bankTotal, difference, explanation, countedBy, checkedBy, checkedAt | Inspections and enforcement, Permits and plan review, Professional and business licensing |
| `record.staffnote` | `staffNoteId` | text, writtenBy, writtenAt | Benefit claims, Inspections and enforcement, Labor relations and grievances, Legal matters, Permits and plan review, Professional and business licensing |
| `record.serviceagreement` | `serviceAgreementId` | employee, kind, status, signedAt, serviceStartsAt, startDelayReason, serviceEndsAt, requiredArea, amountCovered, document, endedAt, endReason, endNoticeAt, amountEarned, amountOwed | Learning and development, Personnel administration, Separations and reductions in force |
| `record.performancerating` | `performanceRatingId` | employee, kind, periodStart, periodEnd, scale, level, issuedBy, issuedAt, positionTitle, ratingAgency, replacesRatingId, changeReason | Performance management, Personnel administration, Separations and reductions in force |
| `record.adverseaction` | `adverseActionId` | number, basis, employee, position, bargainingUnit, status, proposedPenalty, proposedBy, proposedAt, authority, deliveredAt, deliveryMethod, shortNoticeReason, workDuringNotice, replyDueAt, newReplyDueAt, decisionDueAt, decidedBy, concurredBy, decidedAt, decidedPenalty, suspensionDays, salaryReduction, salaryReductionEndsAt, paidInsteadOfNotice, penaltyFactors, reasons, effectiveAt, reprimandRemoveAt, appealRights, withdrawnReason, closedAt | Performance management, Workplace misconduct |
| `record.adverseactionground` | `groundId` | adverseActionId, number, summary, details, firstEventAt, lastEventAt, result | Performance management, Workplace misconduct |
| `record.adverseactionmaterial` | `materialId` | adverseActionId, document, addedAt, disclosedAt | Performance management, Workplace misconduct |
| `record.adverseactionreply` | `replyId` | adverseActionId, receivedAt, written, oralReplyAt, oralSummary, heardBy, representative, designatedAt, representativeRefusedFor, medicalConditionRaised | Performance management, Workplace misconduct |
| `record.medicaldocumentation` | `medicalId` | person, purpose, asked, requestReason, requestedAt, dueAt, newDueAt, receivedAt, document, reviewer, reviewedAt, result, missing, validUntil | Performance management, Personnel administration, Retirement, Workplace misconduct |
| `record.workforceaudience` | `audienceId` | kind, leavesOut, organization, includesUnitsBelow, position, series, grade, personnelType | Learning and development, Performance management |
| `record.placementpriority` | `placementId` | person, program, series, highestGrade, area, organization, startsAt, endsAt, seniorityDate, status, removedReason | Hiring, Separations and reductions in force |
| `record.trainingassignment` | `trainingAssignmentId` | person, requirement, assignedAt, dueAt, status, completedAt, statusReason | Learning and development, Performance management, Retirement, Workplace misconduct |
| `record.classsession` | `classSessionId` | title, startAt, endAt, location, room, delivery, instructor, seats, status, changedAt, cancelledAt | Learning and development, Retirement |
| `record.trainingenrollment` | `trainingEnrollmentId` | classSessionId, person, status, enrolledAt, waitlistPosition, confirmedAt, withdrawnAt, withdrawnReason, attended | Learning and development, Retirement |
| `record.credentialheld` | `credentialHeldId` | person, credential, number, issuedBy, issuedAt, expiresAt, status, statusAt, statusReason | Learning and development, Retirement |
| `record.bargainingunit` | `bargainingUnitId` | code, name, union, organization, covers, leavesOut, recognizedAt, status, statusAt | Labor relations and grievances, Position management and classification |
| `record.caseparty` | `casePartyId` | name, role, speaksFor, email, phone, startsAt, endsAt | Civil rights, Inspections and enforcement, Legal matters, Professional and business licensing |

A shared record has an `id`, such as `record.position`, the record's `key`, `title` and `fields`, and a `description`. Unlike a pattern, it names no requirement, because each domain uses the record for its own work. A domain whose record has the same key keeps the shared title and every shared field, and may add fields of its own, such as Budget's annual pay or Hiring's risk level. The build fails if a copy drifts, or if a shared record is held by fewer than two domains. The viewer gives each shared record a page at `#shared/record.position`, and each domain's copy links to it.

To convert a 0.34.0 domain, give any record keyed `positionId` the title Position and the shared fields, and set `formatVersion` to 0.35.0. Budget's Position record gains positionNumber, organization, series and payPlan. Hiring gains a Position record, and its Hiring request now points to it with `positionId` in place of its own description, series, grade and risk level fields.

### Shared patterns, in 0.34.0

Some requirements recur across domains with the same purpose and the same record. `data/shared.json` (with `data/shared.schema.json`) now defines each such pattern once, and the catalog lists them under `shared`. There are twelve:

| Pattern | Requirement | Record | Adopted by |
| --- | --- | --- | --- |
| `pattern.letters` | `req.correspond` | Message | Acquisition, Appeals, Audits, Benefit claims, Civil rights, Contract administration, EEO complaints, Ethics, Executive correspondence, FOIA, Grants, Hiring, Inspections and enforcement, Investigations, Labor relations and grievances, Learning and development, Legal matters, Performance management, Permits and plan review, Personnel administration, Personnel vetting, Position management and classification, Professional and business licensing, Retirement, Separations and reductions in force, State court case management, Workplace misconduct |
| `pattern.fees` | `req.fee` | Fee | Appeals, Ethics, FOIA, Inspections and enforcement, Permits and plan review, Professional and business licensing, State court case management |
| `pattern.conflicts` | `req.conflict` | Conflict declaration | Acquisition, Appeals, Audits, Civil rights, EEO complaints, Contract administration, Grants, Hiring, Investigations, Legal matters, Professional and business licensing, Workplace misconduct |
| `pattern.release` | `req.release` | Public release | Appeals, Audits, Budget, Civil rights, Contact center, FOIA, Hiring, Investigations |
| `pattern.tasks` | `req.task` | Task | Acquisition, Appeals, Audits, Benefit claims, Civil rights, Contact center, Contract administration, EEO complaints, Ethics, Executive correspondence, FOIA, Grants, Hiring, Inspections and enforcement, Investigations, Labor relations and grievances, Legal matters, Permits and plan review, Personnel administration, Personnel vetting, Position management and classification, Professional and business licensing, Workplace misconduct |
| `pattern.caseload` | `req.caseload` | None: it reads the domain's own | Appeals, Benefit claims, Civil rights, EEO complaints, Ethics, Executive correspondence, Inspections and enforcement, Investigations, Labor relations and grievances, Legal matters, Performance management, Permits and plan review, Personnel vetting, Professional and business licensing, Retirement, State court case management |
| `pattern.quality` | `req.sample` | Quality review | Appeals, Benefit claims, Contact center, Ethics, Executive correspondence, Inspections and enforcement, Permits and plan review, Professional and business licensing, State court case management |
| `pattern.contact` | `req.contact` | Contact | Contact center, its home, and Appeals, Benefit claims, Civil rights, FOIA, Grants, Hiring, Inspections and enforcement, Permits and plan review, Personnel vetting, Professional and business licensing, Retirement, Separations |
| `pattern.retention` | `req.retain` | Retention | Every core domain: Acquisition, Appeals, Audits, Benefit claims, Budget, Civil rights, Contact center, Contract administration, EEO complaints, Ethics, Executive correspondence, FOIA, Grants, Hiring, Inspections and enforcement, Investigations, Labor relations and grievances, Learning and development, Legal matters, Performance management, Permits and plan review, Personnel administration, Personnel vetting, Position management and classification, Professional and business licensing, Retirement, Separations and reductions in force, State court case management, Workplace misconduct |
| `pattern.search` | `req.recordsearch` | Records search | FOIA, its home, and every other federal core domain. Permits and plan review, Inspections and enforcement, and Professional and business licensing use it for requests under a state’s public records law. State court case management leaves it out, because state courts aren't under FOIA and decide public access under their own rules. |
| `pattern.debt` | `req.debt` | Debt | Benefit claims, Contract administration, Grants, Inspections and enforcement, Learning and development, Personnel administration, Professional and business licensing, Separations and reductions in force |
| `pattern.assist` | `req.assist` | Suggestion | Acquisition, Appeals, Audits, Benefit claims, Budget, Civil rights, Contact center, Contract administration, EEO complaints, Ethics, Executive correspondence, FOIA, Grants, Hiring, Inspections and enforcement, Investigations, Labor relations and grievances, Learning and development, Legal matters, Performance management, Permits and plan review, Personnel administration, Personnel vetting, Position management and classification, Professional and business licensing, Retirement, Separations and reductions in force, State court case management, Workplace misconduct |

A pattern has an `id`, such as `pattern.letters`, a `title`, a `description` and the parts every adopting domain keeps the same:

- `capability`, the shared capability the requirement uses, which conflicts of interest, staff tasks and the caseload leave out because each domain uses its own;
- `requirement`, with the requirement's `id`, its `title` and the `rule` its own business rule opens with;
- `record`, optional since 0.44.0, with the data record's `key`, `title` and `fields`;
- `control`, optional, with the security control's `id`, `title` and `family`. Each adopting domain keeps a control with that ID, title and family, with its own description, threat, components and check;
- `everyAgent`, optional. When it is true, every AI agent except a public guide carries the pattern's requirement, and the pattern's control names each one.

AI assistance (`pattern.assist`, since 0.39.0) is the first pattern with a control and the first for every agent. Its requirement, "Keep people in charge of AI suggestions", sits on the step where the domain's main checker reviews suggestions, a suggestions part on that person's screen shows them, and `control.oversight`, "Human review and testing of AI agents", protects the component that keeps them and every agent. Since December 2026 the control also tests each agent before use and after every change against cases the agency keeps and the vendor never sees, compares its results across the groups of people it affects, reports serious incidents within 72 hours and forbids vendors to train on the agency’s records without approval. GSA’s draft work statement for AI in its contact center, which cites OMB M-25-21, asked for these first. The control kept its ID, so the change needed no new format, and every domain’s copy took the new title.

Public contact (`pattern.contact`, added in December 2026, adopted first by Benefit claims and then by FOIA, Grants, Appeals and Hiring) records each question, request or problem a person raises by phone, chat, email, mail or in person: its channel, its kind (a general question, a question about the person’s own case, a change or a problem), how the person’s identity was checked, who or what answered and how it ended. Its rule makes every channel give the same answer, and shows or changes nothing about a case until the person’s identity is checked to the level that needs. Call routing, voice menus and chat software belong to the product. Since 0.42.0 the Contact center domain is the pattern’s home. It takes contacts for all the agency’s programs, with the agents, the public help assistant, routing, callbacks, the knowledge base and the surveys, and measures contacts resolved the first time. A program domain adopts the pattern for the part only its own staff can do, such as answering a contact the contact center passes on, and its copy of the requirement links to the home domain’s. Benefit claims first had its own contact center workspace and help assistant, which moved to the Contact center domain. In Appeals it replaced the inquiry: `req.inquiry` became `req.contact` and its Inquiry record (`inquiryId`) became the Contact record (`contactId`). FOIA’s copy gives every requester who asks an estimated date of completion, Grants’ copy posts every answer about a funding opportunity for all applicants, and Hiring’s amends the announcement when every applicant needs an answer and never discusses another applicant’s rating.

Records retention (`pattern.retention`, added in December 2026) keeps each closed file for the period its approved records schedule sets, counted from a cutoff such as the day a case closes or a contract’s final payment. A hold, such as for litigation, an audit, an appeal or a records request, stops disposal until it is lifted, and an authorized person approves destroying the file or transferring a permanent record to the National Archives. Its rule records each disposal with the schedule item it followed, and its control, `control.retention`, "Records schedule", tags each file with its schedule and blocks disposal while a hold is open. Seven domains had described retention in their own words: Appeals and Hiring in a control of their own, Benefit claims and the Contact center inside their recovery and privacy controls, and Contract administration, Investigations and Audits in their closing requirements. Each now adopts the pattern on the step where its file closes, and its other text no longer repeats it. The other six then adopted it with the periods the National Archives’ General Records Schedules set: Acquisition keeps a canceled solicitation’s file six years (FAR 4.805), Budget keeps each year’s records six years after the fiscal year closes (GRS 1.3), FOIA keeps a request file six years after the final response and holds the records a request names while it is open (GRS 4.2), Grants keeps an award file ten years after closeout (GRS 1.2), Workplace misconduct keeps a harassment case seven years and an action file for the agency’s fixed period of four to seven years (GRS 2.3), and Position management keeps a superseded description two years and an appeal’s file three (GRS 2.1). The rules come from 36 CFR part 1226: approved schedules are mandatory, a retention period can be extended for special circumstances such as litigation, and permanent records go to the National Archives. A hold placed when a file is searched for a records request stops its disposal too.

Records searches and holds (`pattern.search`, added in December 2026) is the work of the office that keeps the records when someone asks for them: a FOIA or Privacy Act request, agency counsel’s litigation hold or discovery request, or an auditor’s or investigator’s document request. The person who keeps the files places a hold on the records the request names, searches each place they could be, records where they looked, the terms used and what they found, even when nothing, and returns the records. The FOIA office is the pattern’s home, and its requirement, renamed from `req.search` to `req.recordsearch` because Appeals already used that ID for searching scanned evidence, is the records custodian’s search. Every other domain has a one-step process, "Answer a records request", done by the person who keeps its files, such as the records specialist in Appeals, the claims processor in Benefit claims and the contracting officer in Contract administration. FOIA’s "Send search tasks" step leads into each of them.

Debts owed to the agency (`pattern.debt`, added in December 2026) sets up each amount someone owes, such as a benefit overpaid, a grant cost disallowed or a contract cost repaid, and demands it promptly in writing with its basis, the date to pay, the interest, penalty and costs that apply and the debtor’s rights. A debt still unpaid is offset against later payments or transferred to Treasury’s Cross-Servicing program, by 120 days delinquent for an agency that relies on Treasury for offset and 180 days otherwise, unless a review is still open. Those are federal rules. Inspections and enforcement, for a city or a state, follows its own law, which can allow a lien on the property. In Professional and business licensing, an unpaid fine can stop a renewal where the law allows it. The rules come from the Federal Claims Collection Standards (31 CFR 901.2 and 901.9) and 31 CFR 285.12. Contract administration’s demand for payment became the pattern’s requirement, with the installments, deferment and withholding of FAR 32.606 and 32.607-2. Grants gained a step where the grants management specialist collects disallowed costs, apart from the recipient’s correction. Benefit claims records an overpayment as a debt and sends VA’s notice of indebtedness with its rights, including a waiver asked for within one year, and leaves the collection itself to the agency’s debt management center. Personnel administration collects the part of an incentive an employee didn’t earn, with the 30 days’ notice, the hearing and the limit on deductions from pay that 5 CFR Part 550, Subpart K requires.

The caseload (`pattern.caseload`, added in December 2026) shows the manager of an office every open case by stage and age, who has it and what it is waiting for, so they can move a stuck case, add help or press whoever it is waiting for. Its rule takes every count from the case files, moves a case's open tasks with it and keeps the reason, and shares no count that lets a reader identify a person. Five domains had their own version, and each lacked something another had. Adopting the pattern gave EEO complaints and Appeals the owner, what each case waits for and the move, gave Benefit claims the move, and gave Civil rights the reason for one. Appeals keeps its rule that each task counts once at a cutoff. A report on results, such as Workplace misconduct's `req.program`, FOIA's annual report or Hiring's time to hire, isn't a caseload: no one uses it to act on a stuck case.

Quality review (`pattern.quality`, added in December 2026) checks a random sample of finished work. Its rule has the system pick the sample, keeps reviewers away from work they took part in, sends every error that affects a person to be corrected, and counts work with several errors once. Three domains had their own version. Appeals gained the most: the random choice, the independent reviewer and the correction. Its quality reviewer sends an error to the board, because only the board can correct a signed decision, as 38 U.S.C. 7103 shows for the Board of Veterans' Appeals. The Contact center gained the rule on who may review and the count, and Benefit claims gained the count. Each keeps its own checklist and sample size, and its own way to act on the lessons, such as training in Benefit claims and coaching in the Contact center. Audits' `req.quality` stays outside, because its sample isn't random and its record also serves the outside peer review and the yearly evaluation of the whole office. So does Position management's, which checks a classification before it is final. That is why the pattern's requirement is `req.sample` and not `req.quality`.

Adding the pattern needed no new format, but several IDs changed. `req.quality` in Appeals and Benefit claims and `req.score` in the Contact center are now `req.sample`. Appeals' Quality sample record `sampleId` is now the Quality review record `qualityId`. The field `accurate` in Benefit claims and `score` in the Contact center is now `result`.

A requirement adopts a pattern by naming it in `pattern`. Its step, measure, problem, statement, story, acceptance criteria and the rest of its rule are the domain's own, so each domain names its own kinds of letter. Its record may add fields of its own, such as links to the domain's other records. The domain file keeps its own copy of everything, so it still reads on its own, and the build fails if a copy drifts from the pattern or if a domain has the pattern's requirement without adopting it.

The viewer gives each pattern a page at `#shared/pattern.letters`, which lists every domain's requirement, and an adopting requirement links to it. To convert a 0.33.0 domain, add `pattern` to each requirement a pattern names, open its rule with the pattern's rule, give its record the pattern's title and fields, and set `formatVersion` to 0.34.0. Several IDs changed so that each pattern has one: FOIA's `req.fees` is `req.fee` and its `req.post` is `req.release`, Appeals' `req.recusal` is `req.conflict`, and Budget's `req.publish` is `req.release`, whose record `publicationId` is now `releaseId`. Appeals’ `req.route` is `req.task`, and FOIA’s Search task record `searchId` is the Task record `taskId`, whose `custodian` and `dueDate` are now `ownerId` and `dueAt`.

### Screen layouts, in 0.33.0

A screen may have a `layout`, which the viewer draws as a clickable mockup at the top of the screen's page. The viewer draws the frame from the model: a top bar with the screen's component and the first person who uses it, and a menu of the component's screens. The layout fills up to four regions, `header`, `main`, `aside` and `footer`, each a list of parts drawn top to bottom. A screen with no `aside` has a full-width main column.

Each part has `ui`, which says what to draw: `heading`, `text`, `form`, `table`, `list`, `buttons`, `tabs`, `steps`, `checklist`, `notice`, `upload`, `document`, `search`, `metric`, `chart`, `calendar`, `timeline` or `suggestions`. It may have a `label`, and `items` for what it lists: table columns, list rows, form fields, tabs, steps, checklist items, a document's lines, a search's filters or buttons. A metric, chart bar, calendar event or timeline event is written "value · label", such as `412 · Open appeals`, `Received · 142`, `24 · BA-026` (the day first) or `May 4 · Appeal filed`. A button is either a label or `{label, to}`, where `to` names the screen it opens. `current` picks the selected step or tab, or says how many checklist items are ticked, counted from 0. `requirement` names the requirement the part carries out, which must be one of its screen's, and the mockup marks the part with a link to it. A button's screen must be used by at least one of the same people.

A `suggestions` part shows an AI agent's suggestions to the person who checks them. It names the agent in `agent`, and each item is `{label, basis}`: the suggestion and what it rests on. The mockup shows the agent's name, each suggestion with "Why:" and its basis, and Accept, Change and Reject buttons that mark it. The build checks that the agent's `checkedBy` uses the screen, that the part carries out a requirement the agent carries, and that only a suggestions part names an agent or gives a basis. A part that carries out the AI assistance requirement is always a suggestions part.

A screen with a layout shows each of its requirements on at least one part. Layouts are optional, but every screen in Appeals, Budget and Grants has one. A 0.32.0 domain converts by setting `formatVersion` to 0.33.0.

### Screens belong to components, in 0.32.0

`referenceModels.experience.workspaces` is gone. Since 0.30.0 each workspace matched one experience component, and it repeated that component: the same title, a second description, people that were exactly its screens' people, and a home screen. Now each screen names its experience component in `component`, in place of `workspace`. A component's people are its screens' people, and it opens on its first screen, so the screens are listed with each component's opening screen first. The build checks that every screen belongs to an experience component, every experience component has screens, and each carries out exactly its screens' requirements.

The Screens page's site map groups the screens by component, and an experience component's page opens with a clickable prototype of its screens, above its technical details. The Workspaces page lists the experience components, and old workspace and Information architecture addresses open it.

To convert a 0.31.0 domain, rename each screen's `workspace` to `component` and give it the workspace's component, put each component's opening screen first, remove `workspaces` and set `formatVersion` to 0.32.0.

### Journeys fold into the processes, in 0.31.0

`referenceModels.experience.journeys` is gone. A journey described one persona's path through the service, but most of its stages were moments the processes left out, because the processes only described the agency's work. Now the people a service is for have steps of their own in the processes, such as the appellant's Read the acknowledgment, Attend the hearing and Read the decision, so they appear in their own lane of each swimlane. A persona's page lists their steps in order, which is the path a journey used to show, for every persona instead of one. The journey's thoughts, feelings and opportunities are not kept. The `packs-v1` tag and the 0.30.0 history hold journey maps for anyone who wants to restore them.

The viewer drops the Journeys page. The domain overview follows the first party to the work instead, and an old journey address opens its persona's page.

To convert a 0.30.0 domain, add a step for each journey stage that no step covers yet, remove `journeys` and set `formatVersion` to 0.31.0.

### Workspaces built by components, in 0.30.0

Each workspace in `referenceModels.experience.workspaces` now names, in `component`, the experience component in the Technical model that builds it. The link is one to one: each experience component builds exactly one workspace. The component carries out exactly the requirements of its workspace's screens, so a reader can go from a screen to its requirements, to the component and to the product each implementation uses for it. The build checks all three.

A journey stage can name the `screens` it happens on, which must be screens the journey's persona uses. Its `touchpoint` is now for what happens outside the screens, such as a letter, an email or a call. A stage needs at least one of the two.

The example domains changed to fit. Appeals gained hearing, management and public decision components, so every one of its six workspaces has its own. Budget's leadership view joined the budget office workspace. Grants split its office workspace into intake and award workspaces, and gained an applicant portal component. The new components have a product in every implementation.

The viewer's Experience pages become Journeys, Workspaces and Screens. The Screens page draws the site map on its Map tab, each workspace with its screens, and holds the screen cards on its List tab. A Persona choice highlights the screens a person uses and keeps only those cards. A workspace's own page draws its screens and names its component and how each implementation builds it. A journey's own page draws its journey map, where each stage links its screens. The old Information architecture and Screen inventory addresses open the new pages.

To convert a 0.29.0 domain, add `component` to each workspace, make the experience components match the workspaces one to one, add `screens` to the journey stages that happen on a screen and set `formatVersion` to 0.30.0.

### Vendor implementations, in 0.29.0

`referenceModels.technical.implementations` brings back vendor designs in a smaller form. Each implementation is one way a vendor's products could build the whole logical architecture: an `id` starting with `impl.`, the `vendor`, a `title`, a `description` of how the products work together and a `consideration` that says what the agency would weigh. Its `bindings` name one product for every component, with a sentence on how to build it and a `source` that points to the product's documentation in the domain's `sources`. A vendor can have several implementations, such as a Power Platform design and a custom Azure one, so the IDs are unique and the vendors need not be.

The build checks that every implementation builds each component exactly once and cites product documentation. The capability mappings, deployment environments, decision records and platform limitations of the old `vendorModels` stay in the `packs-v1` tag.

The viewer adds an Implementations page to the Technical model, with a card for each implementation under its vendor. An implementation's own page draws the logical architecture with the product for each component, then says how to build each one. A component's Details compares how every implementation builds it.

To convert a 0.28.0 domain, add `implementations` if the domain has any, and set `formatVersion` to 0.29.0.

The same release renames the Data records page to Data model. Its Map tab draws every record and the references between them, with each record to the right of the records it refers to. Each record's own page draws it with the records it links to, which replaces the record picker and the Center in diagram button. These are viewer changes, with no change to the data.

### Simpler Technical model, in 0.28.0

An integration names its two ends only as components, `fromComponent` and `toComponent`, and a viewer titles it with their names. The free-text `from` and `to` are gone. The empty `vendorModels` list is gone too, and a core domain no longer has the top-level `architecture` list, which repeated its components. An overview domain keeps `architecture`, since it has no components.

The viewer's Technical pages become Components, Data records and Security and privacy. Components draws the logical architecture on its Map tab, where a Process choice fills the components the process relies on: those that support one of its capabilities or carry out one of its requirements. Its List tab holds the component cards by layer, then the integrations. Data records draws the relationship diagram on its Map tab and holds the record cards on its List tab. Security and privacy maps the controls by family, and a Process choice keeps the controls that protect the process's components. The old Architecture and Entity relationships addresses open the new pages.

To convert a 0.27.0 domain, remove `from` and `to` from each integration, remove `vendorModels`, remove `architecture` from a core domain and set `formatVersion` to 0.28.0.

### Simpler processes, in 0.27.0

A process with steps no longer lists its `personas`: its people are the personas who do its steps. Only an overview process, which has no steps, lists them. Each process has one `description`, the former `summary`, and the free-text `record` is gone. Where the old `description` followed one running case, as in the appeals domain, it becomes the optional `example`.

The same release replaces the user story map, the traceability matrix and the Lifecycles page with one Requirements page, which groups the requirements by process. Each lifecycle is now drawn on its data record's page. These are viewer changes, with no change to the data.

To convert a 0.26.0 domain, move `summary` to `description` (keeping a running case as `example`), remove `record`, remove `personas` from every process with steps, make sure every persona does at least one step, and set `formatVersion` to 0.27.0. The Processes page now opens with a map of every process and its steps, and the Personas page with a map of the personas by kind.

### Outcome categories, in 0.26.0

Every outcome has a `category`, one of three that every domain shares, so outcomes can be compared across agencies:

| Category | Meaning |
| --- | --- |
| `service` | People can use the service easily and get a timely answer. |
| `quality` | The agency reaches the right result and explains it. |
| `stewardship` | The agency uses public resources as intended and can show what they achieved. |

To convert a 0.25.0 domain, give each outcome a category and set `formatVersion` to 0.26.0. The Outcomes page draws the outcomes by category, in a map like the capability map. The KPI catalog and challenges pages have the same kind of map, drawn from links the data already has: measures under their outcomes, and requirements under the challenge they answer.

### Benefit calculations in their value models, in 0.25.0

Each value model now holds everything its calculator needs, so `referenceModels.business.benefit` is gone. A core domain has at least one value model, and each one uses one of two operations:

| Operation | Formula | Fits a measure of |
| --- | --- | --- |
| `time_saved` | (`baseline` − `future`) × `volume` × `adoption` | How long a task takes |
| `rework_avoided` | `volume` × (`baseline` − `future`) × `fix` | How often work has to be done again, such as filings returned for correction |

| Field | What changed |
| --- | --- |
| `valueModels[].lever`, `method` | Moved from `business.benefit`. |
| `valueModels[].inputs[].label`, `example` | New. The calculator's label for the input and its example value. `example` replaces `business.benefit.defaults`. A share is a fraction from 0 to 1. |
| `valueModels[].operation` | `time_saved` replaces `time_delta_times_volume_times_adoption`, and `rework_avoided` is new. |

The build checks that each value model has its operation's inputs in order, compares the same unit before and after, and gives every share as a fraction from 0 to 1. To convert a 0.24.0 domain, copy `lever`, `method` and each default onto the value model, label each input, rename the operation and remove `business.benefit`. Appeals, Budget and Grants each add a rework calculation: filings returned for correction, comparisons rebuilt after a late change and applications missing documents.

### Business Value joins Business, in 0.24.0

The reference models are now four. Business says why the work exists: outcomes, measures, capabilities, challenges and the benefit calculation. Functional follows the work itself: processes, their steps and personas, requirements and lifecycles. Outcomes, measures, processes and personas were already shared records at the top of a domain, so only the benefit calculation moves in the data.

| Field | What changed |
| --- | --- |
| `referenceModels.business.benefit` | Replaces `referenceModels.businessValue`, with the same `valueModel`, `lever`, `method` and `defaults`. |

To convert a 0.23.0 domain, move `referenceModels.businessValue` to `referenceModels.business.benefit` and set `formatVersion` to 0.24.0. A catalog entry's `sections` now lists four models. The outcome map became the Outcomes page, and each outcome's own page draws its driver tree. Old addresses such as `#grants/businessValue/calculator`, `#grants/outcomemap` and `#grants/visuals/drivers/outcome.fair` open the new pages.

### Use cases merged into requirements, in 0.23.0

Every use case had exactly one requirement, with a matching ID, and the requirement's user story already said what the use case did. Format 0.23.0 removes `business.useCases`. Each requirement takes over its use case's place in the work:

| Field | What changed |
| --- | --- |
| `functional.requirements[].title` | New. A short name for lists and cards. It was the use case's title. |
| `functional.requirements[].step`, `capability`, `measure` | New. The step the requirement helps with, the capability it uses and the measure it should move. The step gives its process and persona. |
| `functional.requirements[].problem` | New. The situation that makes the requirement necessary. It was the use case's `challenge` text. |
| `functional.requirements[].useCase` | Removed. |
| `business.challenges[].requirements` | Replaces `useCases`. Every requirement responds to exactly one challenge. |
| `processes[].steps[].tasks` | New and optional. The smaller tasks a persona does in the step, in order. They were the use case's `tasks`. |

To convert a 0.22.0 domain, copy each use case's title, step, capability and measure onto its requirement, and its challenge text into `problem`. Move its tasks onto its step, change each challenge's `useCases` to the matching requirement IDs, and remove `business.useCases` and each requirement's `useCase`. The use case's `action` has no new home, because the requirement's statement and user story say the same thing. [The merge plan](merge-use-cases.md) explains the choice and what would bring use cases back. Old addresses such as `#appeals/usecases/use.match` open the matching requirement.

### Enhancement packs removed, in 0.22.0

Format 0.22.0 removes the enhancement packs. Each published domain is its core and nothing more: the five reference models in [the core models](core-models.md). The format drops the domain's `packs` list, the agency `profiles` and every field a pack owned, from value streams and decision tables to wireframes and the interactive demo. `vendorModels` stays in the format but must be empty. The `packs` field also leaves the catalog, along with each domain's `implementations` and `profiles`.

A domain written for 0.21.0 without packs needs only two changes: set `formatVersion` to 0.22.0 and remove `"packs": []`. The schema, build rules, pack files and pages for every pack are in the `packs-v1` tag. [The full model](full-model.md) and [the backlog](backlog.md) describe what could come back, and how.

The sections below describe earlier format changes in turn. Many of the fields they describe belonged to a pack, or to use cases, and are no longer in the format.

### Value streams become a pack, in 0.21.0

Format 0.21.0 moves `business.paths` out of the core and renames it `business.valueStreams`, owned by the new Value streams pack (`value-streams`). Each value stream keeps its `title`, `trigger`, `result`, `measure` and `steps`, and its ID changes from `path.*` to `stream.*`. No core record referred to a path, so nothing else changes. The swimlane diagram now draws every step of every process in order, so it needs no path, and the value stream diagram appears only for a domain with the pack.

To convert a 0.20.0 domain, move `business.paths` to `business.valueStreams`, rename each `path.` ID to `stream.`, and list `value-streams` in the domain's `packs`. A core domain without the pack drops the field.

The swimlane now draws one process, on that process's own page, so the catalog's `diagrams` object has one swimlane for each process, keyed by `swimlanes.` and the process ID, such as `swimlanes.process.file`. The single `swimlanes` key is gone.

### The domain overview reads as text, in 0.20.0

Format 0.20.0 adds `business.domain.background`, two or more paragraphs that explain the work to a reader new to it. Each paragraph lists the `sources` that support it, and each source must be one of the domain's own sources and not a vendor page. `includes` and `excludes` change from lists of phrases to one paragraph each, so the scope reads as sentences that say where the model starts and stops.

### Value streams and driver trees fold in, in 0.19.0

Format 0.19.0 removes `business.valueStreams` and `businessValue.driverTrees`. Both were separate structures that described things the format now models directly.

| Field | How to use it |
| --- | --- |
| `business.paths[].trigger`, `result`, `measure` | Every path now says what starts it, the result it delivers and the measure that shows whether it does. A path is a value stream: the Value streams view draws it stage by stage, one stage for each process its steps pass through, and the swimlane draws the same path step by step. |
| `businessValue.opportunities[].measure` | The measure an opportunity would move. It replaces `driver` and is required. |
| `businessValue.opportunities[].requirements` | Optional. The requirements that specify the opportunity. An opportunity without them is still a hypothesis. Each requirement's use case must use one of the opportunity's capabilities. |

A driver tree is now drawn from an outcome: its result measures, its driver measures, the use cases that move each measure, and the opportunities that would. The view needs only core data, so every core domain has it, and the Value case adds the opportunities. Each benefit must track its opportunity's measure.

To convert a 0.18.0 domain, copy each value stream's trigger, result and measure onto the path that follows it, or write them for a path with no stream. Turn each driver tree lever into an opportunity unless a use case already specifies it or an opportunity already describes it. Replace each opportunity's `driver` with that driver's measure. The catalog keys the new diagrams by `streams.` and a path ID, and by `drivers.` and an outcome ID.

### Outcomes, measures and process steps in 0.18.0

Format 0.18.0 separates four ideas that earlier formats mixed together. [From mission outcomes to screens](item-types.md) explains the reasons.

| Field | How to use it |
| --- | --- |
| `outcomes[]` | Mission outcomes, `outcome.*`, each with a `title` and a `description`. A core domain has at least one result measure for every outcome. |
| `measures[]` | Measures, `measure.*`. Each names its `outcome` and its `kind` (`result` or `driver`), and keeps the fields an outcome had before: `title`, `measure`, `method`, `process`, `owner` and, in a core domain, `formula`, `unit`, `direction`, `frequency` and `records`. |
| `processes[].steps[]` | Steps, `step.*`, each with a `persona` who takes part in the process, a `title` and a `handoff`. Every process in a core domain has steps. |
| `business.useCases[].step` | The step the use case happens in. A use case no longer names its process and persona, because its step gives both. |
| `business.useCases[].measure` | The measure the use case should move. It replaces `outcome`. |
| `business.paths[]` | A path is now a `title` and a list of step IDs in process order. The core has one path, and Business depth adds the others. |

Every other field that pointed at an outcome now points at a measure and is renamed to match: `valueModels[].measure`, `business.valueStreams[].measure` and its stages' `measure`, `businessValue.driverTrees[].drivers[].measure`, `businessValue.baseline[].measures`, `businessValue.benefits[].measure` and `functional.reports[].measures`. Format 0.18.0 removes `businessValue.objectives`, because the new outcomes take their place, and removes Appeals' `processes[].activities`, because steps take their place. Workflow step IDs change from `step.*` to `flowstep.*`, so `step.` means a process step everywhere.

To convert a 0.17.0 domain, turn each objective into an outcome and each old outcome into a driver measure of that outcome, then write at least one result measure for each outcome. Write each process's steps, point each use case at its step and measure, and rewrite each path as a list of steps.

### Core and enhancement packs in 0.17.0

Format 0.17.0 splits each full domain into a core and seven optional enhancement packs. [The core models](core-models.md) explains the choice, and `scripts/packs.mjs` listed the fields each pack owned. Both files are in the `packs-v1` tag.

| Field | How to use it |
| --- | --- |
| `level` | `overview` for a domain with only personas, processes, capabilities, outcomes and sources. `core` for a domain that adds the core of all five reference models. |
| `packs[]` | The enhancement packs a core domain has: `business-depth`, `value-case`, `behavior`, `architecture-depth`, `patterns`, `experience-design` and `demonstration`. |

A core domain now needs `business.domain`, `business.challenges`, `functional.lifecycles`, `experience.workspaces`, `experience.screens` and `experience.journeys`, and every outcome needs a complete KPI. The demo fields (`experience.title`, `mode`, `requirement`, `journey` and `demo`), `technical.flows` and `businessValue.realization` became optional, because they belong to packs. An event's `transition` also became optional, because the lifecycles other than the main record's belong to the Behavior pack.

The build fails when a listed pack is missing one of its fields, or when a field from an unlisted pack is present. Without Behavior a domain has one lifecycle, and without Experience design one journey. The published domains have no packs.

Each pack file in `test/fixtures/` held all seven packs for one domain, as additions to its published core: new fields, new records and fields added to existing records, matched by ID. `applyPacks` merged a pack file onto the published domain to give the full domain, and the tests checked both. Format 0.22.0 removed the packs and the pack files.

### Delivery and Commercial removed in 0.16.0

Format 0.16.0 removes the Delivery and Commercial Reference Models. How a team plans, staffs, schedules and prices an implementation depends on who does the work, so the library leaves those decisions to each implementor. A file that still has `referenceModels.delivery` or `referenceModels.commercial` fails the schema, so delete both. Two other fields change with them.

| Field | What changed |
| --- | --- |
| `businessValue.benefits[].horizon` | Replaces `phase`. It says when the benefit should appear once people start using the solution: `months`, `year` or `longer`. |
| `businessValue.investment` | No longer reads costs from other models. The viewer asks the reader for implementation and running costs. Until they enter them, it shows the most an implementation could cost over the period and still pay back. |

Where a domain lists accessibility needs, the build now requires an accessibility target among the nonfunctional requirements instead of an accessibility test. The traceability matrix shows the screens that support each requirement in place of delivery work, and the user story map no longer has release rows.

### Experience records in 0.15.0

Format 0.15.0 completes the Experience Reference Model. Every new field is optional, and the viewer hides the matching page when a domain lacks it.

| Field | How to use it |
| --- | --- |
| `experience.journeys[]` | One persona’s `goal` and `stages`. Each stage names its `process`, what the persona is `doing`, the `touchpoint`, what they are `thinking`, their `feeling` and an optional `opportunity` and `requirement`. |
| `experience.workspaces[]` | An area of the solution with its `purpose`, the `personas` who use it and the `home` screen it opens on. |
| `experience.screens[]` | A screen in a `workspace`, with its `type`, `purpose`, `personas` and the `requirements` it supports. A screen can add a `wireframe` of blocks in a `main` and an optional `aside` area. A dashboard screen lists its `widgets`, each with what it `shows`, the `decision` it supports and an optional `report`. |
| `experience.screenFlows[]` | The `steps` one `persona` takes through screens to finish a task, each with the `action` taken there and an optional `branch` to another screen. |
| `experience.interactionPatterns[]` | A reusable pattern with its `problem`, `solution`, `guidance` and the `screens` that use it. |
| `experience.accessibility[]` | An inclusive design need with `who` it affects most, `guidance`, the WCAG success `criteria` that apply, the `screens` involved and how to `check` it. |
| `experience.scenarios[]` | A demonstration for an `audience`, with its `duration`, the fictional data it uses (`setup`) and `steps` that each `show` a page and give a talking point (`say`). |

The build checks the rules the schema cannot express. Each persona has at most one journey, and every persona uses at least one workspace. A screen serves only people who use its workspace, and together the screens support every requirement. Dashboards, and only dashboards, list widgets. A screen flow sends its person only to screens they use. An accessibility need requires an accessibility target among the nonfunctional requirements. The viewer test opens every scenario step.

### Technical records in 0.13.0

Format 0.13.0 completes the Technical Reference Model. Every new field is optional, and the viewer hides the matching page when a domain lacks it.

| Field | How to use it |
| --- | --- |
| `technical.context` | The system context: a `summary`, the `channels` people use (each an experience component and its personas) and the outside `systems` the solution exchanges information with. Each system names its `owner`, what crosses the boundary (`exchange`), the `components` it connects through and any `users` who reach the work through it. |
| `technical.integrations[].id`, `style`, `trigger`, `failure`, `system` and `event` | The integration architecture. The style is `request`, `event` or `batch`. An integration may name the outside system it reaches and the business event it carries. |
| `technical.events[]` | A business event: the lifecycle `transition` it announces, the `publisher` component, the `subscribers` and the record identifiers it carries (`data`). |
| `technical.retention[]` | A retention schedule: its data `records`, the `trigger` that starts the clock, the `period`, the `disposition` (`destroy`, `transfer` or `review`) and the `authority`. |
| `technical.identity` | How the solution decides what a signed-in person may do (`authorization`), and the sign-in `realms`. Each realm names its sign-in `system`, `assurance`, `proofing`, `provisioning`, access `review` and `personas`. |
| `technical.controls[].id`, `family`, `threat`, `components` and `check` | A security control: its family (`access`, `audit`, `integrity`, `protection`, `privacy` or `recovery`), what goes wrong without it, where it applies and how to test it. |
| `technical.privacy` | The privacy `statement` and the `personal` information the records hold: its category, records, purpose and who may see it. |
| `technical.quality[]` | A nonfunctional requirement: its `category`, a measurable `target`, how to `measure` it and the components it applies to. |
| `technical.operations` | The lines of `support` and the `monitors`: what each watches (`signal`), when it alerts (`threshold`), the `responder`, the `response` and the quality target it protects. |
| `vendorModels[].deployment`, `decisions` and `limitations` | Where an implementation runs and its environments, its architecture decision records, and the platform limitations a team should plan for. |

The build checks the rules the schema cannot express. Each experience component is exactly one channel, and every persona reaches the work through a channel or an outside system. Once one integration has a style, every integration is complete, and an integration touches the outside system it names and carries its event from publisher to subscriber. Each transition has at most one event. Every data record follows exactly one retention schedule, and every persona belongs to exactly one realm. Once one control has an ID, every control is complete. A record appears in at most one privacy category. Every availability and performance target has a monitor. Once one vendor implementation records its deployment, decisions and limitations, every implementation in the domain does.

### Business Value records in 0.12.0

Format 0.12.0 completes the Business Value Reference Model. Every new field is optional, and the viewer hides the matching page when a domain lacks it.

| Field | How to use it |
| --- | --- |
| `businessValue.objectives[]` | A strategic objective and the `outcomes` that show progress toward it. The outcome map draws one column per objective. |
| `outcomes[].formula`, `unit`, `direction`, `frequency` and `records` | The KPI for an outcome: exactly how to calculate it, its unit, whether `lower` or `higher` is better, how often to measure it and the data records it reads. |
| `businessValue.opportunities[]` | A place where a change could create a benefit. It answers one business `challenge`, uses `capabilities`, may move a value `driver`, and records an `impact`, a `confidence` and the `evidence` that would test it. |
| `businessValue.baseline[]` | Information to gather before a change: what to `collect`, its `source`, the `period` to measure and the `outcomes` it establishes. |
| `businessValue.benefits[]` | An expected benefit from one `opportunity`, measured by one `outcome`. It gives the `horizon` in which it should appear, when it is `expected`, the `verifier` and the `evidence` they compare with the baseline. |
| `businessValue.investment` | The value of a staff hour (`hourlyCost`), the `years` to compare, a `note` on what the analysis leaves out and the `scenarios`. Each scenario multiplies adoption, time saved and implementation cost. Time saved comes from `businessValue.defaults`. The reader supplies the implementation and running costs. |
| `businessValue.maturity` | Three to five `levels` and the `dimensions` of the work. Each dimension names a capability and describes one observable practice per level. |

The build checks the rules the schema cannot express. Every outcome belongs to exactly one objective. Once one outcome has a formula, every outcome has a complete KPI that reads known records. Opportunities name known challenges, capabilities and drivers. The baseline covers every outcome, and every opportunity has at least one benefit. An investment analysis needs the benefit calculation and exactly one expected scenario, with every factor at 1. Each maturity dimension has one practice per level.

### Business records in 0.11.0

Format 0.11.0 completes the Business Reference Model. Every new field is optional, and the viewer hides the matching page when a domain lacks it.

| Field | How to use it |
| --- | --- |
| `business.domain` | The domain overview: a `mission`, `background` paragraphs that explain the work and cite the domain's `sources`, a paragraph each on what the model `includes` and `excludes`, the `environment` that shapes the work and a `glossary`. A glossary term can name the data `record` that holds it. |
| `business.processAreas[]` | The top level of the process hierarchy. Each area groups consecutive `processes`. |
| `business.useCases[].tasks` | The lowest level of the hierarchy: the tasks a person performs, in order, to complete the use case. |
| `personas[].kind`, `goals` and `painPoints` | The persona catalog. The kind is `staff`, `party`, `partner` or `public`. |
| `business.challenges[]` | A recurring operational problem, its `causes` and the `useCases` that respond to it. |
| `business.rules[]` | A business rule with a `category`, an `owner`, the `requirements` that put it into effect, an optional `decisionTable` and an optional published `source`. |
| `business.concepts[]` | The business information model. Each concept has a `plural`, a `definition`, the data `records` that hold it and `relations` that read as sentences. A relation marked `many` names the other concept in the plural. |
| `business.operatingModel` | The organizational `units` and their staff, the governance `forums` and the `decisions`, each with who decides, who is consulted and who is informed. |
| `business.variations[]` | A point where agencies differ, with its `question`, the `options` seen in practice, the agency `profiles` that follow each option, and the `processes` and `requirements` it affects. |

The build checks the rules the schema cannot express. Process areas cover every process once, in order, and once a domain has areas every use case lists its tasks. Once one persona has goals, every persona has a kind, goals and pain points. Once a domain lists challenges, every use case answers exactly one. A rule's decision table expands one of the rule's requirements. Every data record belongs to exactly one concept, and every concept takes part in a relationship. Every staff persona belongs to exactly one unit, and only staff belong to units. The person who decides is neither consulted nor informed. A profile follows at most one option in each variation.

The use case catalog has no field of its own. It reads the existing use cases.

### Functional records in 0.10.0

Format 0.10.0 adds five optional arrays and one object under `functional`, which complete the Functional Reference Model. As in 0.9.0, a file without them still passes the schema, and the viewer hides the matching views.

| Field | How to use it |
| --- | --- |
| `functional.permissions` | The roles and permissions matrix. Each of its `actions` names a `process`, an optional `rule` and an optional `requirement` that tests it. Its `grants` list each `persona` who may take the action and the `scope` that limits them. The `note` explains that the matrix illustrates a design rather than a policy. |
| `functional.decisionTables[]` | A decision table answers one `decision` for an `owner` and expands the rule in one `requirement`. Each of its `inputs` has a `key` and the `values` it can take. Each rule's `when` object gives the value each input must have, and an input left out matches any value. The rule gives a `result`, an `example` and an optional lifecycle `transition`. |
| `functional.workflows[]` | A workflow moves one `lifecycle`'s record, beginning in the `start` state. Each step names an `assignee`, an optional permitted `action`, the `routing` that finds a person, when it is `due` and an optional `escalation`. Each of its `outcomes` leads to the `next` step or ends the workflow, and may make a `transition`. |
| `functional.notifications[]` | A notification is sent to its `recipients` when its `transition` happens. It gives the `channel`, the `timing` and a sample `message`. An optional `requirement` tests it. |
| `functional.reports[]` | A report answers one `decision` question for its `audience`. It measures model `outcomes` from the data `records` it names, with the `filters` people use and a `refresh` schedule. An optional `requirement` tests it. |

The build checks the rules the schema cannot express. A persona holds each action once, and an action's requirement must be tested by a persona the action grants. Every combination of a decision table's input values matches exactly one rule, so the table has no gaps or conflicts. The build walks each workflow from its start state: every outcome's transition must leave the state the record is in at that step, every step is entered in a single state and is reachable, and at least one outcome ends the workflow. A step's action must be granted to its assignee, and nobody escalates to themselves. Notifications fire on known transitions, and reports read known outcomes and records.

The Requirements page has no field of its own. The viewer groups each requirement under the process of the step it helps with.

### New optional records in 0.9.0

Format 0.9.0 adds eight optional arrays. A file without them still passes the schema, and the viewer hides the matching views. The paths below start at `referenceModels`.

| Field | How to use it |
| --- | --- |
| `business.valueStreams[]` | Removed in 0.19.0, when paths took its place. A value stream follows one request from its `trigger` to the `result` its `beneficiary` receives. Its `outcome` measures the whole stream. Read `stages` in order. Each stage names a `lead` persona, the `processes` it covers, its `contribution` to the result and the `handoff` to the next stage. A stage can name its own `outcome`. |
| `functional.lifecycles[]` | A lifecycle gives one record type, identified by `entity`, its `states` and the `transitions` between them. Work starts in the `initial` state. A state marked `final` has no way out. Each transition names its `event`, the `actor` who moves it, the `condition` that allows it and the `result`. A short `label` names it in diagrams. An optional `requirement` names the requirement whose acceptance criteria test it. |
| `businessValue.driverTrees[]` | Removed in 0.19.0, when outcomes and their measures took its place. A driver tree breaks one `result` into `drivers`. Each driver has an `explanation`, an `outcome` that measures it and an optional `valueModel` that estimates its value. Each driver has `levers`, and each lever states a `hypothesis`, the `capabilities` it relies on and the `requirements` that specify it. A lever with no requirements is a hypothesis the library has not yet specified. |
| `functional.functions[]` | A function breaks a `capability` into behavior a team can specify and test. A subfunction names its top-level function in `parent`. The `requirements` list names the requirements whose acceptance criteria test the function. An empty list marks behavior the library has not yet specified. |
| `experience.blueprints[]` | A service blueprint follows one `persona` through a `scenario`. Read `moments` in order. Each moment names its `process`, the `evidence` the person sees, their `action`, the optional `frontstage` staff action they see, the `backstage` staff actions they do not see, the supporting `systems` and an optional `requirement` that tests the moment. |
| `technical.patterns[]` and `technical.patternUses[]` | A pattern explains when it `fits`, when to `avoid` it, its `participants`, the `interaction` between them, the `failures` to plan for and the `tradeoffs`. A domain lists only the patterns it uses. Each use gives a `note` and `bindings` that name the component playing each participant. Every copy of a pattern is identical across domains, so `pattern.case` means the same thing in Appeals and Budget. |

The build checks the rules the schema cannot express. Stages follow the domain’s process order, and each stage’s lead takes part in at least one of its processes. Every lifecycle names a known entity, and no entity has two lifecycles. Every state is reachable from the initial state, only final states lack a way out, and a linked requirement must cover the lifecycle’s entity. A driver’s value model measures the driver’s outcome, and each lever’s requirements exercise one of its capabilities. Functions nest two levels under one capability, every top-level function has subfunctions, and a function’s requirement runs on a component that supports the capability. Blueprint moments follow process order, every moment has staff from its process on at least one side of the line of visibility, and a moment’s requirement runs on one of its systems. Each pattern use binds every participant exactly once. All of these records share the domain’s single ID space.

Each requirement's Details traces it through existing links: its step, persona, process, capability and measure, the challenge it answers, the components that carry it out and the records it reads. The traceability matrix that showed the same links as a table was removed in 0.27.0. An application can rebuild those rows from the domain file. A lifecycle is drawn on the page of the data record it tracks.

In Appeals, the issue lifecycle shows why one issue can be resolved while another is remanded, and the task lifecycle shows that follow-up work outlives the decision. Budget and Grants each have every addition, which shows the format working on domains with only three requirements.

### Visual guide in 0.8.0

Each full domain now requires two new fields in its business model and two in its technical model. Older files need these additions before they can pass the new schema. The paths below start at `referenceModels`.

| Field | How to use it |
| --- | --- |
| `business.capabilityGroups[]` | Each group contains an ordered list of capability IDs. Each domain capability belongs to one group. A process can use capabilities across groups. Read its `capabilities` array to highlight them. |
| `business.paths[]` | The first path is the default example. Follow `steps` in order. Each step names a `process` and a participating `persona`. Its short `title` labels the step and its `handoff` explains what happens. Several people can contribute consecutive steps to the same process. |
| `technical.focusEntity` | This key identifies the initial record in the relationship view. A user can choose any other entity in the domain. |
| `technical.relationships[]` | Each edge identifies a field on the child that refers to the parent’s key. Both `child` and `parent` identify entities by key. The pair of `child` and `field` is unique. A reference may point to a different record of the same type. |

For example, the Appeals model uses `{"child":"changeId","field":"predecessorId","parent":"issueId"}` to identify the earlier issue. A second edge uses `successorId` for the later issue. Use explicit edges to traverse the graph. Matching field names alone can be misleading. These links leave optionality, cardinality and physical constraints open for implementation.

The catalog’s `diagrams` object gives paths relative to the catalog. It has one SVG for each of the two default kinds, `capabilities` and `relationships`, and one swimlane for each process, keyed by `swimlanes.` and the process ID, such as `swimlanes.process.file`. Since 0.9.0 it also has one SVG for each value stream, lifecycle, driver tree and service blueprint, keyed by that record’s ID, such as `stream.written` or `life.issue`. Each decomposed capability has one too, keyed by `functions.` and the capability ID, such as `functions.cap.index`. Run `npm run build` from the project root to rebuild them with the site. The tests check step participation, group coverage and reference integrity.

### Logical architecture and implementation models in 0.7.0

The catalog lists an architecture ID and available implementation IDs for each full domain. A consumer can read `referenceModels.technical` without selecting a product. A domain can have zero or more `vendorModels`. The older top-level `architecture` array remains a short narrative for readers of domain overviews.

| Record | How a reader can use it |
| --- | --- |
| `technical.layers` | Display experience, service, record and integration responsibilities in the supplied order. Layer order describes organization. It does not establish dependencies or deployment units. |
| `technical.components` | Resolve the layer, business capabilities, functional requirements and technical entity keys for each logical responsibility. Component IDs are scoped to the domain and release. |
| `technical.integrations` | The text labels identify specific endpoints. The component IDs connect those endpoints to their broader responsibilities in the layer diagram. Format 0.28.0 removed the text labels. |
| `technical.flows` | Walk the ordered steps using their source, destination and exchange. Every step begins at the preceding destination. Each flow ends with a design check. |
| `technical.controls` | Review access, traceability and recovery expectations across all layers. |
| `vendorModels[].bindings` | Select a proposal whose architecture ID matches. Resolve each binding to its logical component and its source. The same product can appear in several bindings. The source documents the product. The implementation text is a proposal. |

In 0.6.0, `technical.components` contained product examples. In 0.7.0 those examples live in `vendorModels[].capabilityMappings`. Consumers should use `bindings` for a complete implementation view and treat the capability examples as supplementary material. Each proposed implementation maps every logical component once. The reader can open the logical diagram when no implementation has been authored.

Vendor implementations later became part of the Patterns and implementations pack, which format 0.22.0 removed. Format 0.29.0 brought a smaller form back into the core as `technical.implementations`.

### Reading the appeals example

Processes can carry an `optional` or `ongoing` flag. A consumer should branch around a hearing for written reviews and show workload oversight throughout.

A requirement can link to technical records through `entities`, using the key of each entity. For example, Budget's `req.compare` links to `use.compare`, which names its process step and the measure it moves. The traceability matrix lists the same requirement with the components, records and screens that support it. Join the records by their IDs within one domain release.

The [earlier editorial assessment](ai2s-review.md) compares the archived 0.4.0 draft. Keep its classifications separate from the current public model. Validate earlier drafts against their matching schema.

Each featured domain includes a time calculation. The operation `time_delta_times_volume_times_adoption` multiplies the difference between baseline and expected hours by annual task volume and the fraction using the new process. Adoption is between zero and one. Missing inputs leave the result unknown. A negative value means the work would take longer. The result measures available staff time. A budget reduction requires separate evidence. Studio should implement known operations locally and keep agency inputs private.

## Updating the prototype

The editable files are `data/federal-*.json` and `data/state-*.json`. Each filename is its level of government followed by one lowercase domain slug, and a slug is unique across both levels. The build script discovers these files and writes the catalog, the generated diagrams and the site into `dist/`. It embeds a copy of every model in `dist/index.html`, so the page opens directly from disk. The page is assembled from [the template](../site/index.template.html), [the site styles](../site/site.css), [the reference model styles](../site/models.css), [the viewer](../site/models.js), [the architecture explorer](../site/architecture.js), [the traceability matrix](../site/traceability.js) and the SVG generators for [architecture](../site/architecture-svg.mjs) and [other diagrams](../site/visuals.mjs). Edit those source files. Git ignores `dist/`. After editing, run these commands from the project root.

```sh
npm ci --ignore-scripts
npm test
npm start
```

The tests validate the schema, identifiers, references and shared definitions, and check that every file the page and catalog link to was built. Deliberately incorrect copies of the Appeals and Budget domains test rejection of missing links, duplicate IDs, unknown fields, changed units, vendor sources in the domain background, unreachable or dead-end states and incomplete measures. The viewer test renders the built page in memory and checks cross-model destinations. The editor still needs to check accuracy, writing quality and permission to publish.

## Proposed release and import workflow

1. Publish a catalog under the GitHub Pages project path. Each release should include an immutable manifest, schemas, domain files and change notes. Resolve paths relative to the file that declares them. Keep the format version independent from the release number.
2. Give each file a SHA-256 digest in the manifest. A reader selects a trusted origin, verifies the original bytes, validates each domain against its schema and resolves all links before saving the import. A damaged or unsupported release leaves the last working copy intact.
3. Studio keeps the selected release and its original files. Local processes, organization charts, application inventories, costs, design decisions and customer documents stay in the engagement. Comparisons with a new request happen there.
4. On update, Studio shows which roles, processes, measures or models changed and which private decisions refer to them. An architect can adopt changes in a working revision. The original design remains reproducible.
5. Before a production release, give individually addressable records and architecture components stable IDs where consumers need to refer to them separately. Add source links at the claim level for statements that depend on a particular edition or provision. Keep retired IDs and point to their replacements.

To test portability, import a budget model, save a local decision and then update the public model’s proposed Microsoft design. The old decision should still open with its original context offline. A new engagement should be able to use the revision without seeing the first agency’s work.
