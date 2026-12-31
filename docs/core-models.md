# The core reference models

[Library overview](../README.md) · [Full model outline](full-model.md) · [Design proposal](reference-model-design.md) · [Data guide](contract.md) · [Backlog](backlog.md)

**Adopted December 13, 2026 · format 0.17.0 · enhancement packs removed in format 0.22.0**

Appeals, Budget and Grants grew to more than 80 views each across what were then five reference models. That breadth helps readers, but it makes a new domain expensive to write. The library now publishes only a **core**: the smallest set of artifacts across all four models that still tells a complete, connected story. Each new domain starts with the core, and every published domain is a core today. Depth beyond the core comes later, one addition at a time, when readers ask for it.

A core artifact meets three tests.

1. **A reader new to the domain needs it.** Without it, they can't answer a basic question about the work, the value, the system or the screens.
2. **It sits on the trace.** It links a requirement back to the outcome it serves and forward to the system and screens that carry it out, or it names the people and work those links depend on.
3. **Other artifacts build on it.** Enhancements add detail to core records. They don't introduce new chains of their own.

## The trace that holds the models together

The data shows which records do the connecting. In Appeals, 19 other record types point at requirements, 17 at personas, 9 at processes, 8 at capabilities, 8 at data entities, 7 at outcomes and 7 at components. Requirements are also the only record that joins a process step, a capability and a measure. The step gives the person and the process, and the measure leads to the outcome it shows progress toward. Together these records form a chain that runs through every model.

```mermaid
flowchart LR
  O["Outcome<br>Business"] --- M["Measure<br>Business"]
  M --- R["Requirement<br>Functional"]
  R --- P["Process step and persona<br>Functional"]
  R --- K["Capability<br>Business"]
  R --> E["Data entities<br>Technical"]
  C["Components<br>Technical"] --> R
  S["Screens<br>Experience"] --> R
```

For example, `req.index` asks for a panel index that stays in draft until every filing is checked. It helps the docket clerk (`role.clerk`) prepare the panel index (`step.prepare-the-panel-index`) during record preparation (`process.prepare`). It uses indexing (`cap.index`) and moves the readiness measure (`measure.ready`), which shows progress toward fair decisions (`outcome.fair`). It reads `recordId`, `entryId` and `filingId`. Two components (`component.review` and `component.files`) carry it out, and the clerk does the work on the Record builder screen (`screen.record`). A reader can start at any of those records and walk to the others.

## The core set

| Model | Core artifacts | What a reader can answer |
| --- | --- | --- |
| Shared records | Personas, processes in their usual order with their steps, capabilities, mission outcomes with their measures, and sources | Who does the work, in what order, using which abilities, what the agency exists to deliver and how anyone knows it went well. |
| Business | Domain overview with its glossary, capabilities and challenges; at least one result measure for every outcome; a complete KPI for every measure (formula, unit, direction, frequency and the records it reads); and at least one benefit calculation | Why the work exists, what the agency must be able to do, what problems people face, how to measure progress and how much staff time a change could free up. |
| Functional | Processes with their steps and personas; requirements, each tied to the process step it helps with, with a user story, business rule and acceptance criteria; and the lifecycle of the domain's main record | Who hands work to whom, what the solution must do, how to test it, and which states the main record moves through. |
| Technical | Logical architecture (layers and components), the data model (entities and relationships), integrations (who sends what to whom), cross-cutting security controls and the systems the agency already runs, and vendor implementations (a product for each component, or the system the agency keeps) | Which parts of a system carry each requirement, what data they keep and how the solution stays accountable. |
| Experience | Screens, each belonging to an experience component, with an optional layout drawn as a clickable mockup | Where people go to do each task and which part of the system serves them there. |

Several views need no extra content once the core exists. The viewer builds the Requirements page and its map, the capability map, a swimlane for each process, a driver tree for each outcome, entity relationship diagram, layer diagram, process and persona pages and the benefit calculator from core records alone.

For Budget and Grants, the core is about a third of the earlier content (36% and 31%). A typical core domain has about 5 personas, 6 processes with 11 to 14 steps, 8 capabilities, 2 outcomes with 5 measures, 3 requirements, 12 components, 5 entities and 10 screens. Appeals is the deep example: it has 44 requirements, so its core is closer to half of the file.

### The rules the build checks for a core domain

- Every process has steps, and each step's persona takes part in the process.
- Every requirement names a process step, a capability its process uses and a measure, and responds to exactly one challenge.
- Every requirement names the data it reads and has acceptance criteria.
- At least one component carries every requirement.
- An implementation describes its deployment: every component runs on one of its nodes, each node is in a zone, and every integration between components on different nodes crosses exactly one connection.
- A system component, which the agency or another organization already runs, sits in the systems layer, names its owner, carries no capabilities or requirements and connects to at least one component the solution builds. An implementation keeps it as existing or names a product that replaces it.
- At least one screen supports every requirement, and every persona uses at least one screen.
- Each screen belongs to an experience component, and each experience component has screens and carries out exactly their requirements.
- A part of a screen's layout carries out one of the screen's requirements, and a button in it opens a screen that one of the same people uses.
- Every outcome has at least one result measure, and every measure has a complete KPI that reads known data.
- Every capability is used by at least one process, and every process names who takes part.
- A core domain has a lifecycle for its main record, and may add one for another record whose states matter, but never two for one record. Position management and classification tracks both the position and its description. The lifecycle reaches every state. The lifecycle is drawn on that record's page. A transition that no requirement tests is allowed and is not a build failure.

## Beyond the core

The library once kept seven **enhancement packs** beside the core: extra artifacts for Appeals, Budget and Grants that the site didn't publish. Keeping them meant keeping the code, schema and checks for every pack, so format 0.22.0 removed them to let the core grow on its own first. The `packs-v1` git tag of the private `public-sector-blueprints` repository, where this library was built before December 2026, holds all of it: the pack files, the schema, the build rules and the pages. To bring one back, restore its part from that tag and run `npm test`.

| Pack | Adds | The question it answers |
| --- | --- | --- |
| Business depth | Process hierarchy, business rules, information model, operating model, domain variations and agency profiles | How does this work differ between agencies, and what does each stage deliver? |
| Value streams | Named routes through the steps, each from what starts it to the result it delivers and the measure that shows whether it does, with the value stream diagram | Which steps does one kind of case pass through, and how do we know it delivered? |
| Value case | Value opportunities, baseline assessment, benefits realization, investment analysis and maturity assessment | Is a change worth making, and how would we know it worked? |
| Behavior | Functional decomposition, lifecycles for other records, workflows, decision tables, notifications, reports and the permissions matrix | Exactly how does the solution decide, route, notify and restrict? |
| Architecture depth | System context, data flows, integration styles and failure paths, events, information lifecycle, identity and access, personal information, nonfunctional requirements and operations | How does the solution fit its surroundings, protect information and stay running? |
| Patterns and implementations | Architecture pattern uses, and the deployment, decision records and limitations of each vendor implementation | Which proven designs apply, and how would a given product deliver them? |
| Experience design | Journey maps with what each person thinks and feels, a service blueprint, screen flows, wireframes, dashboards, design patterns and accessibility needs | What does each person see and do, step by step, and does it work for everyone? |
| Demonstration | The interactive demo, demonstration scenarios and practice guides | Can someone try the work and show it to others? |

The Demonstration pack is the only one that needed code as well as content. Each demo mode (`index`, `compare` and `score`) was custom code in the viewer.

## A content strategy

A new domain moves through three stages. Public records and hiring reached the second in December 2026, and position management and classification started there, so every domain is now core.

1. **Overview.** Gather public sources, then describe the personas, processes, capabilities, outcomes and their measures in plain language. A reader can learn what the work is.
2. **Core.** Write the core in trace order: process steps, result measures, requirements, then the KPI for each measure, data entities, components, screens, the main record's lifecycle and the benefit calculation. Give the people the service is for steps of their own, such as reading a decision, so the processes show what they go through. Review it by reading the traceability matrix. A domain is core-complete when the matrix has no unexplained gaps.
3. **Depth beyond the core,** chosen by the questions readers ask. Without a reason to do otherwise, this order adds the most for the effort: Experience design, Value case, Behavior, Architecture depth, Business depth, Patterns and implementations, then Demonstration.

| Domain | Level today |
| --- | --- |
| Board of Appeals | Core |
| Budget formulation and execution | Core |
| Grants management | Core |
| Federal hiring | Core |
| Public records requests | Core |
| Federal position management and classification | Core |
| Federal Inspector General investigations | Core |
| Federal workplace misconduct and discipline | Core |
| Federal benefit claims | Core |
| Federal contact center | Core |
| Executive correspondence and tasking | Core |
| Legal matters | Core |
| Federal acquisition | Core |
| Federal contract administration | Core |
| Federal Inspector General audits, inspections and evaluations | Core |
| Federal civil rights complaints and compliance | Core |
| Federal EEO complaints | Core |
| Federal personnel administration | Core |
| Federal retirement | Core |
| Federal performance management | Core |
| Federal learning and development | Core |
| Labor relations and grievances | Core |
| Federal separations and reductions in force | Core |
| Federal personnel vetting | Core |
| Federal ethics and financial disclosure | Core |
| Permits and plan review | Core |
| Inspections and enforcement | Core |
| Professional and business licensing | Core |
| State court case management | Core |

Public records was the first domain taken from overview to core this way. Its core took one working session, including testing it against three procurements ([rfi-analysis-foia.md](rfi-analysis-foia.md)). Hiring followed the same way and adopted the shared letters, conflicts of interest and public release patterns from the start, and was tested against three procurements ([rfi-analysis-hiring.md](rfi-analysis-hiring.md)). Position classification, which the VA buys with its hiring system, was written straight to core in December 2026 from OPM’s standards and the law, with the shared letters and tasks patterns, and was then tested against four procurements ([rfi-analysis-classification.md](rfi-analysis-classification.md)). Position management followed the same month, written from OPM’s staffing plan guidance, OMB’s definition of full-time equivalents and the IRS and Defense position management rules, and the two were then merged into one domain, because agencies run them as one function. It holds the shared Position record that Budget and Hiring keep copies of. Its planning and position control half was then tested against OPM's and Alameda County's procurements ([rfi-analysis-positions.md](rfi-analysis-positions.md)). The contact center was written straight to core in December 2026 from OMB Circular A-11 Section 280, NIST’s identity proofing guidelines, GSA’s shared contact center and the oversight reports on the IRS and Social Security phone lines. It is the home of the shared public contact pattern, so it takes contacts for every program and passes on what only a program office can resolve.
