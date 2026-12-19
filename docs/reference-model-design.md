# Designing the domain reference library

[Library overview](../README.md) · [Domain catalog](https://enterprise-blueprints.github.io/data/catalog.json) · [Core models](core-models.md) · [Data guide for Architect Studio](contract.md) · [Editorial and publishing plan](curation.md)

**Design proposal · December 12, 2026 · revised December 13, 2026**

A reader should be able to start with an everyday question, such as “How does a clerk prepare an appeal for review?” and follow the answer across all five reference models. The same library should help an architect find the supporting systems, a designer see what each person does on screen and an analyst estimate how much staff time a change could recover.

## How the library fits together

Each **domain** describes a service or area of work. Its five **reference models** answer different questions about that work. Each model contains reusable **artifacts** such as a process, a decision table or a wireframe. A **view** lets readers explore those artifacts together.

For example, a clerk has one persona record. A swimlane shows when the clerk acts, a permissions matrix shows which tasks the clerk can perform and a service blueprint shows what the appellant sees as a result. All three views open the same persona in the inspector. Changing the role description updates every place that displays it.

Start each domain with the work people do most often. Explain variations alongside the steps they change. A public agency example can illustrate a variation, and a request for information can suggest a gap to investigate. Editors should check examples against public sources before treating them as common practice. Agency-specific designs, assumptions and private data belong in the future Architect Studio workspace.

The library describes the work and the solution, not the project that builds it. Delivery plans, staffing, estimates, pricing, licensing and contracts depend on who does the work, so each implementor supplies their own. Earlier drafts included Delivery and Commercial Reference Models. Release 0.16.0 removed them.

### What the prototype already covers

[Board of Appeals](https://enterprise-blueprints.github.io/#appeals), [Federal Budget Formulation and Execution](https://enterprise-blueprints.github.io/#budget) and [Grants Management](https://enterprise-blueprints.github.io/#grants) have the core of all five models, described in [the core models](core-models.md). The viewer supports every enhancement pack, and full versions with every pack are kept as test fixtures. Hiring and public records have shorter overviews.

| Model | Available today |
| --- | --- |
| Business | The [capability map](https://enterprise-blueprints.github.io/#appeals/visuals/capabilities) and [process swimlanes](https://enterprise-blueprints.github.io/#appeals/processes/process.file) connect the work to roles and use cases. |
| Business Value | A [KPI catalog](https://enterprise-blueprints.github.io/#appeals/kpis) defines every measure, and an adjustable calculation estimates staff time. |
| Functional | Each requirement brings a user story, rule and acceptance criteria together. The [traceability matrix](https://enterprise-blueprints.github.io/#appeals/traceability) follows each one from outcome to screen. |
| Technical | Readers can explore [the components in their layers](https://enterprise-blueprints.github.io/#appeals/components), [the data records and their relationships](https://enterprise-blueprints.github.io/#appeals/records) and the security controls that protect the components. |
| Experience | A [persona journey](https://enterprise-blueprints.github.io/#appeals/journeys) follows the appellant, and the [screen inventory](https://enterprise-blueprints.github.io/#appeals/screens) shows where each task happens. |

The following sections describe the target collection. Some additions give existing material its own view. Others require new records and relationships. The [data guide](contract.md) describes what an application can read today.

## The five reference models

### 1. Business

**How does the organization deliver its service, and who is responsible?**

| Content area | What readers should learn |
| --- | --- |
| Domain overview and glossary | Explain the mission, boundaries, operating environment and terms that practitioners use. |
| Value streams | Follow a request from the initial need to the result the recipient receives. Identify who benefits and what each stage contributes. |
| Capability map | Describe what the organization must be able to do and show which processes rely on each capability. |
| Process hierarchy and swimlanes | Break a process into subprocesses, activities and tasks. Show how responsibility changes hands and what information travels with the work. |
| Personas and use cases | Describe each role’s responsibilities, goals and frustrations. Pair common tasks with their starting conditions and expected results. |
| Business challenges and rules | Explain why work slows down or produces inconsistent results. Identify the decisions that govern the work and who owns each rule. |
| Business information model | Define the information people create, exchange and use. Explain how terms relate before introducing database fields. |
| Operating model | Show who owns the service, makes decisions, resolves disagreements and reviews performance. |
| Domain variations | Compare documented practices with the common process. Explain which stages, responsibilities or decisions change. |

For Appeals, distinguish an **appeal** from the **issues** it raises and the **work items** assigned to staff. A board may have decided an issue while a clerk still needs to send a notice. Keeping those concepts separate helps readers understand why a decision date and a completion date can differ.

### 2. Business Value

**What improvement matters, and how would the organization know it happened?**

An **outcome map** connects the people who benefit to the results they need. A **value driver tree** breaks one result into improvements the team can investigate. The leaves below are hypotheses to test.

```text
Improve timely resolution of appeals
├── Reduce preparation time
│   ├── Classify incoming documents automatically
│   ├── Check whether the record is complete
│   └── Build an evidence index
├── Reduce avoidable rework
│   ├── Apply rules consistently
│   ├── Check decision quality
│   └── Validate citations
└── Distribute work more evenly
    ├── Match assignments to staff skills
    ├── Make queues visible to supervisors
    └── Forecast available capacity
```

Each branch should link to the capabilities and requirements that could affect it, the measures that would show a change and the calculations that estimate its value.

| Content area | What it should contain |
| --- | --- |
| KPI catalog and baseline assessment | Define the formula, unit, owner, source and collection frequency for each measure. Document the comparison period, population and data gaps. |
| Value opportunities and benefit calculations | Explain how a proposed change could improve an outcome. Let readers adjust volume, adoption and time per task while seeing units and assumptions. |
| Benefits realization roadmap | Assign an owner and review date to each expected benefit. Specify what evidence would justify expanding, revising or stopping a pilot. |
| Investment analysis | Compare implementation and operating costs with expected benefits. Show how payback changes when the underlying assumptions change. |
| Maturity assessment | Describe observable practices at each level and the evidence a team could use to choose its next improvement. |

Measure preparation time alongside the accuracy of page references. A faster process that produces an unreliable index would undermine the outcome. Report recovered hours as capacity. Count financial savings only when the team can explain which expense would fall.

### 3. Functional

**What must the service allow people and systems to do?**

| Content area | What it should contain |
| --- | --- |
| Functional decomposition | Break a capability into functions that a team can specify and test. Evidence indexing includes checking filings, assigning page ranges and generating an index. |
| Requirements catalog and user story map | Group behavior by the user’s goal and stage of work. Show which stories form a usable first release. |
| Decision tables | Record the inputs, conditions and result of each decision. Link each row to its business rule and an example. |
| Lifecycle and state models | Give each type of record its own states. Show the event, actor, conditions and result of each permitted transition. |
| Workflow definitions | Explain routing, approvals, handoffs and escalations, including what happens when a check fails. |
| Roles and permissions matrix | Show which actors may take each action and the conditions that limit their access. |
| Notification and reporting catalogs | Define the event, recipient, channel and message for a notice. For reports, identify the audience, decision, filters and refresh schedule. |
| Acceptance criteria and traceability matrix | Show observable results for ordinary and boundary cases. Trace each need through its use case, requirement and test to the planned release. |

#### Example permissions matrix for Appeals

This fictional scenario assumes that a clerk can submit on someone’s behalf. Staff actions concern assigned cases, and an appellant can see their own issued decision. A check marks an action in the scenario. A dash leaves the action outside the example. “Review evidence” means assessing its merits. The clerk checks the filing details separately.

| Action | Clerk | Analyst | Board member | Appellant |
| --- | --- | --- | --- | --- |
| Submit an appeal | ✓ | — | — | ✓ |
| Register an appeal | ✓ | — | — | — |
| Prepare the record | ✓ | ✓ | — | — |
| Review evidence | — | ✓ | ✓ | — |
| Authorize a decision | — | — | ✓ | — |
| View an issued decision | ✓ | ✓ | ✓ | ✓ |

Selecting a check should reveal the scope, rule and test behind it. For example, an access test could verify that the appellant sees their own issued decision and cannot open another person’s case.

### 4. Technical

**Which responsibilities must the architecture support, and what choices does an implementation team have?**

Organize the model in three parts. Readers should be able to understand the service before choosing a platform.

| Part | Proposed content |
| --- | --- |
| Logical architecture | Show the system boundary, external actors and systems, layers, components and responsibilities. Connect the data model to flows, interfaces, events and messages. Describe information retention, identity, access, privacy and security. Specify measurable performance, availability and recovery expectations and how operators would monitor them. |
| Reusable architecture patterns | Cover case management, document and records management, workflow orchestration, rules engines, search and knowledge retrieval, correspondence, signatures, analytics, human review of AI suggestions and legacy modernization. Each pattern explains when it fits, how components interact, what can fail and what tradeoffs a team accepts. |
| Vendor implementations | Map products to the same logical components, then show deployment options, configuration choices, limitations and unresolved decisions. Extend the prototype’s Microsoft examples and the Appeals AWS example as evidence supports additional options. |

For example, a document processing pattern could suggest a filing type and show the source document beside the suggestion. A clerk confirms or corrects the classification before the index uses it. Each vendor implementation should explain how it supports that review and preserves the correction history. Readers should be able to switch vendors without losing their place in the logical diagram.

### 5. Experience

**What do people see and do, and what work makes that experience possible?**

| Content area | What it should contain |
| --- | --- |
| Persona journeys and service blueprints | Follow each person’s goals, actions and questions. Align the visible touchpoints with staff work behind the scenes, supporting systems and handoffs. |
| Information architecture and screen inventory | Explain how people find information. Identify the purpose, audience, actions and data for each screen. |
| Screen flows and wireframes | Show how users move between vendor-neutral screens, including empty, incomplete, successful and error states. |
| Dashboard gallery and design patterns | Explain which decision each dashboard supports. Reuse patterns for queues, record comparison, review and confirmation. |
| Accessibility considerations | Describe keyboard interaction, focus order, understandable errors and text equivalents for diagrams. Link these expectations to acceptance tests. |
| Interactive demos and scenarios | Supply fictional records, a starting state, a short script, expected results and talking points. Let readers reset and repeat a scenario. |

For Appeals, show how the same record looks to an appellant tracking progress, a clerk preparing the index, an analyst reviewing evidence and a board member following a citation. The service blueprint should make clear which staff activities the appellant can see.

## Navigation and inspection

Keep the five models in a stable order in the left sidebar. Selecting a parent opens its overview and expands its child views. Keep both the parent and the active child highlighted. On smaller screens, **Models** opens the same hierarchy. **Browse** remains a shortcut to shared records and sources.

The proposed outline groups related content into a manageable set of views. Every parent starts with **Overview**. Add a dedicated child when readers need to compare, follow or manipulate records together. Keep supporting details in the inspector until they need a view of their own.

| Parent | Child views after Overview |
| --- | --- |
| Business | Value streams · Capability map · Processes · Process swimlanes · Personas · Use cases · Operating model · Domain variations |
| Business Value | Outcome map · Value driver tree · KPI catalog · Benefit calculator · Value opportunities · Baseline assessment · Benefits realization · Investment analysis · Maturity assessment |
| Functional | Functional decomposition · Requirements · User story map · Decision tables · Lifecycle models · Permissions matrix · Traceability matrix |
| Technical | Logical architecture · System context · Data model · Data flows · Integrations · Events · Information lifecycle · Identity and access · Security and privacy · Nonfunctional requirements · Operations · Architecture patterns · Implementation decisions |
| Experience | Persona journeys · Service blueprint · Information architecture · Screen inventory · Screen flows · Wireframes · Dashboards · Design patterns · Accessibility · Interactive demo · Demonstration scenarios |

Selecting an item in a diagram, catalog or search result opens the inspector on the right, or from the bottom on a phone. Keep the current view, zoom, filters and scroll position intact. Let readers follow related items and use **Back** within the inspector. **Open full page** explicitly changes the main view. Closing the inspector returns focus to the selected item.

## One example across all five models

The [Appeals domain file](../data/federal-appeals.json) already describes a clerk checking five filings to prepare a panel index. Use that ordinary task to test whether the library connects the models in a way a reader can follow.

| Model | Starting point in the prototype | Proposed extension |
| --- | --- | --- |
| Business | The clerk (`role.clerk`) prepares the record (`process.prepare`) and builds the index (`use.index`) using `cap.index`. | Place this work in the value stream and show when the panel receives a usable record. |
| Business Value | `outcome.ready` pairs preparation time with a second clerk’s check of page references. | Estimate recovered hours per year and show whether citation accuracy holds steady. |
| Functional | `req.index` keeps the index in draft when only four of five filings have been checked. | Show the transition from draft to ready, who can trigger it and the tests for both four and five checked filings. |
| Technical | The requirement refers to `recordId`, `entryId` and `filingId`. | Connect document processing, metadata, search and review to the same records. Preserve the clerk’s ability to correct suggested classifications. |
| Experience | The requirement points to the `index` exercise. | Show how the clerk verifies the index and how a board member opens the cited page. |

### How Architect Studio could use the records

1. Import a specific library release and retain the domain ID, release version and source record IDs. For example, `us.federal.appeals#use.index` identifies the use case within its domain.
2. Follow explicit relationships from the use case to its outcome, requirement, tests, records and screens. Generate diagrams and tables from those relationships so the same facts appear in every view.
3. Detect gaps. For example, if a proposed transition has no acceptance test or a requirement has no screen, show the missing link and the person who can resolve it.
4. Keep local decisions and estimates in the private design. When a new public release appears, compare changed source records with local choices before adopting updates.

New artifact types need stable identifiers if other records refer to them. Define their relationship types, units, source references and validation rules in the schema and data guide as they are introduced. Preserve the distinction between a sourced practice, an illustrative design and an adjustable assumption.

## Recommended build order

Start with Appeals. Use the same example through each step so readers can judge whether the new view answers a question the previous one left open.

| Order | Addition | A reader should be able to… |
| --- | --- | --- |
| 1 | Value streams | Follow a routine appeal from submission through notice and identify what each stage delivers. |
| 2 | Lifecycle and state models | Explain why an issue can be decided while a related work item remains open. |
| 3 | Value driver trees | Trace faster preparation to a capability, a time measure and an accuracy check. |
| 4 | Functional decomposition | Expand evidence indexing into independently testable functions. |
| 5 | Traceability matrix | Follow `use.index` to its requirement, tests and screens, and spot missing links. |
| 6 | Service blueprints | Compare what an appellant sees with what the clerk, panel and supporting systems do. |
| 7 | Architecture pattern catalog | Reuse the document review pattern in another domain and compare implementation options. |

**Status in release 0.16.0-draft.1, now kept in the `packs-v1` git tag.** All seven additions are in the library for Appeals, and Budget tries each of them. Appeals has four value streams, lifecycles for the appeal, issue, task and decision, the driver tree above, decompositions of case record preparation and work assignment, and a blueprint that follows the appellant. Grants has every addition as well: a stream from announcement to closeout, lifecycles for the application, review and award, a driver tree, a decomposition of review and assessment, and a blueprint that follows the applicant. Four architecture patterns cover case management, human review of AI suggestions, versioned records and financial system integration, and each full domain applies two or three of them. The traceability matrix flags four Appeals requirements that cover a task or decision without testing any of its transitions. Budget and Grants show no gaps. The hiring and public records overviews have none of the additions. Release 0.10.0 also completes the Functional Reference Model from [the full model outline](full-model.md) in all three full domains: a user story map, workflow definitions, decision tables, notifications, reports, and a roles and permissions matrix. Release 0.11.0 completes the Business Reference Model in the same three domains, release 0.12.0 completes the Business Value Reference Model, release 0.13.0 completes the Technical Reference Model, apart from more vendor implementations, and release 0.15.0 completes the Experience Reference Model. Release 0.16.0 removes the Delivery and Commercial Reference Models and leaves them to implementors. Release 0.17.0 publishes only [the core](core-models.md) and keeps everything above in the test fixtures as enhancement packs. [The backlog](backlog.md) tracks the remaining areas.

Before extending each view across the library, try it with a second domain. For example, a budget analyst assembling program submissions also checks completeness and prepares material for review. Reuse the review pattern while keeping the budget vocabulary, decision authority and measures specific to that domain.
