# From mission outcomes to screens: the item types, top to bottom

Proposal · December 13, 2026 · adopted in formats 0.18.0 and 0.19.0

Format 0.18.0 adopts the outcomes, measures, process steps and the use case's link to its step and measure. Format 0.19.0 folds value streams into paths, which gain a trigger, a result and a measure, and folds driver trees into outcomes and their measures. Levers that a use case already specifies were dropped, the rest became opportunities, and opportunities now name the measure they would move. The `beneficiary` fields on outcomes and value streams were dropped: the text names who benefits.

The library has grown about 18 kinds of linked item, and readers have trouble telling several of them apart. A process, a swimlane step, an activity and a use case all describe someone doing something. An outcome reads like a mission result, but each one is really a single measure taken in a single process. This proposal walks the types from the top, starting with the agency's mission, and keeps only the ones a reader needs to follow a need from the mission down to the screen that meets it.

In short:

- **Outcomes become the agency's mission drivers.** A domain has two to five of them, each written from the public's point of view.
- **Measures become their own type.** Each outcome has measures, and today's outcomes become those measures. Nothing is lost: every current outcome already belongs to exactly one Value case objective, and those objectives become the new outcomes.
- **Process steps become their own type.** A step is one persona's part in a process, with the handoff to the next person. Steps replace swimlane path steps, Appeals' activities and value stream stages.
- **A use case belongs to a step and says which measure it moves.** It no longer repeats the process and persona, because its step gives both.

Two types are added (measure and step), one changes meaning (outcome), and five structures fold into them: objectives, driver tree drivers, value stream stages, swimlane path steps and activities.

## What the data shows today

**Outcomes are measures.** Appeals has 28 outcomes. Each is a narrow operational result with exactly one KPI (formula, unit, direction and frequency), one process and one owner. For example, "Parties know that the board received their appeal" is measured by "Time to acknowledgment," which the docket clerk takes when registering a case. These work as measures of how a process performs, not as mission results. The mission level exists three times, in three different packs:

| Structure | Pack | In Appeals | What it says |
| --- | --- | --- | --- |
| Objectives | Value case | 5 objectives, such as "Resolve appeals without unnecessary delay" | Groups outcomes. Every outcome belongs to exactly one objective. |
| Driver trees | Value case | 1 tree with 3 drivers | Names a result and the outcomes that drive it. |
| Value streams | Business depth | 4 streams, each with one outcome | Names a trigger, a beneficiary and a result, then stages that lead to it. |

Grants has the same pattern on a smaller scale: 2 objectives over 3 outcomes. The published core has none of these, so a reader of a core domain sees measures with no mission above them.

**Eight structures describe the order of the work.** Each was added for a different view, and they overlap:

| Structure | Level | What one entry holds | Overlaps with |
| --- | --- | --- | --- |
| Process order | Core | A process, in sequence | — |
| Swimlane path steps | Core | A process, a persona, a title and a handoff | Value stream stages, activities |
| Activities (Appeals only) | Core | A use case, an input and an output | Use cases: all 34 activities name a different use case in the same process |
| Use case tasks | Core | Three or so sentences of what the persona does | Swimlane steps, at a finer grain |
| Journey stages | Core | A process, what the persona does, thinks and feels | Processes, from one persona's view |
| Process areas | Business depth | A group of processes | — |
| Value stream stages | Business depth | A lead persona, processes and a handoff | Swimlane path steps |
| Workflow steps | Behavior | An assignee, a system action and routing | The software's version of a swimlane step |

**Use cases and steps don't connect.** A use case names a process and a persona, and so does a swimlane step, but neither points at the other. In Grants, only one of six steps on the main path matches a use case. The grants specialist's use case "Prepare applications for review" sits in a process where the path shows only the applicant's step.

## The proposed chain

Read from the top: an outcome says why the agency exists, measures say how it knows, processes and steps say how the work gets done and by whom, use cases pick the tasks worth designing for, and requirements say what the solution must do.

```mermaid
flowchart TD
  O["Outcome<br>why"] --- M["Measure<br>how we know"]
  M --- P["Process<br>when, in order"]
  P --- S["Step<br>who does what, and hands to whom"]
  S --- R["Persona<br>who"]
  U["Use case<br>a task worth designing for"] --> S
  U --> M
  U --> C["Capability<br>what the agency must be able to do"]
  P --> C
  Q["Requirement<br>what the solution must do"] --> U
  X["Component, screen<br>how it's built and used"] --> Q
```

| Type | Answers | Example from Grants | Points at | Rule of thumb |
| --- | --- | --- | --- | --- |
| **Outcome** | Why does this service exist? | Fund the strongest projects fairly | A beneficiary persona | 2 to 5 per domain, written from the public's view |
| **Measure** | How do we know it's working? | Applications ready for review: the share complete at the end of intake | Its outcome, the process it's taken in, its owner and the data it counts | At least one result measure per outcome, plus driver measures |
| **Capability** | What must the agency be able to do? | Submission and intake | — | Stable across agencies, no order and no owner |
| **Process** | What stage of the work is this? | Prepare and submit applications | Capabilities | Ordered, 5 to 15 per domain |
| **Step** | Who does what in that stage, and what do they hand on? | The grants specialist checks each application against the announcement's document list | Its process and persona | 1 to 4 per process, in order |
| **Persona** | Who takes part? | Grants management specialist | — | Unchanged |
| **Use case** | Which task needs the solution's help, and why? | Prepare applications for review | Its step, the measure it moves and the capability it uses | Only where software makes a real difference, so not every step has one |
| **Challenge** | What goes wrong today? | Incomplete applications slow review | The use cases that address it | Unchanged |
| **Requirement** | What must the solution do? | The workspace lists each expected document and shows whether it arrived | Its use case and the data it reads | One or more per use case |

Everything below the requirement stays as it is: data records, lifecycles with their states and transitions, components, integrations, security controls, workspaces, screens, persona journeys and glossary terms.

### How the confusing pairs differ

- **Capability and process.** A capability is an ability with no order and no owner, such as intake. A process is a stage in the sequence of work. Many processes use one capability, and one process uses several.
- **Process and step.** A process is a stage of the work. A step is one person's part in it. "Prepare and submit applications" is a process with two steps: the applicant submits, and the specialist checks completeness.
- **Step and use case.** Every step is part of the flow, including routine handoffs. A use case is a step's task that the solution must support, told as a problem, an action and a result. A step can have none, one or several use cases.
- **Use case and requirement.** A use case describes the task in the persona's terms. A requirement says what the solution must do for it, with a user story and acceptance criteria that test it.
- **Outcome and measure.** An outcome is the result the public should see. A measure is a number the agency tracks to know whether it's getting there. "Let anyone bring an appeal and take part" is an outcome. "Time to acknowledgment" is one of its measures.

### Measures: results and drivers

Each measure is one of two kinds:

- **A result measure** shows the outcome itself, such as the share of appeals decided within the target time.
- **A driver measure** shows something a process controls that moves a result, such as queue age by task.

Most of today's outcomes are driver measures. Every new outcome needs at least one result measure, and those are mostly new content. For example, Grants' "Show what the funding achieved" has one measure, the share of closed awards whose final report compares results with goals. That shows whether the agency can tell what projects achieved, but not how many met their goals.

This replaces the driver trees: an outcome with its result and driver measures is the tree. Driver tree levers become Value case opportunities, which they already resemble.

## What folds into what

| Today | Becomes | How much work |
| --- | --- | --- |
| Objectives (Value case pack) | Outcomes, in the core | Mechanical. Every current outcome belongs to exactly one objective. |
| Outcomes | Driver measures, keeping the formula, unit, direction, frequency, owner, process and data. The old title says what the measure shows. | Mechanical, plus a new `outcome` link and kind |
| — | Result measures | New content: at least one per outcome |
| Driver trees | The outcome's measures. Levers move to opportunities. | Mechanical |
| Swimlane path steps | Steps, each owned by its process | Mechanical, after removing duplicates across paths |
| Appeals activities | Gone. Each named a use case in the same process, which the use case's step now records. Inputs and outputs become step handoffs. | Mechanical |
| Value stream stages | Steps, and a value stream becomes a path: a named route through steps with a trigger, a result and an outcome | Some editing, because stage text is broader than step text |
| A use case's process and persona | Its step, which gives both | Each use case needs a step. Some steps are new content, such as the grants specialist's completeness check. |
| A use case's outcome | The measure it moves | Mechanical: the old outcome is now a measure |
| Benefits and baselines (Value case) | Point at measures | Mechanical |
| Use case tasks | Stay, as optional detail inside a use case | None |
| Workflow steps (Behavior) | Stay. Each can name the business step it automates. | Optional |
| Journey stages | Stay, pointing at processes | None |
| Process areas | Stay, as an optional grouping for large domains | None |

## The core after the change

The core would have these types, two more than today:

- **Business Value:** outcome and measure.
- **Business:** persona, capability (with its groups), process, step, use case, challenge and glossary term.
- **Functional:** requirement and lifecycle, with its states and transitions.
- **Technical:** data record, component, integration and security control.
- **Experience:** workspace, screen and persona journey.

A core domain would then add 2 to 5 outcomes, one or two result measures for each, and a step for each persona's part in each process. For Grants, that's 2 outcomes, about 5 measures (today's 3 plus a result measure for each outcome) and about 12 steps. Its two swimlane paths already hold 12 steps.

### What a reader can trace

- **Why does this screen exist?** Screen, requirement, use case, measure, outcome.
- **What drives timeliness?** The outcome's driver measures, the processes they're taken in, and the use cases that move them.
- **Where does the solution not help yet?** Steps with no use case, and measures that no use case moves.
- **Who hands work to whom?** The steps of each process, in order.
- **What must the agency be able to do?** Capabilities, with the processes and use cases that use them.

### Rules the build would check

- Every outcome has at least one result measure, and every measure belongs to one outcome.
- Every measure names the process it's taken in, an owner and the data it counts.
- Every process has at least one step, and every step names a persona who takes part in its process.
- Every use case names a step, a measure and a capability, and its persona is the step's persona.
- Every requirement belongs to one use case.

## Decisions to make

1. **Measure kinds.** Should a measure be marked as a result or a driver, or should the format only require each outcome to name one headline measure? Marking each one is clearer. A headline measure is lighter.
2. **Value streams.** Fold them into named paths through steps, as proposed, or keep them as a separate view in Business depth?
3. **IDs.** Today's `outcome.` IDs would name measures. Renaming them to `measure.`, and the objectives to `outcome.`, makes the data match the words but changes every reference. Keeping the old IDs avoids churn but leaves `outcome.receipt` meaning a measure.
4. **Order of work.** Do Grants first, since it's small, then Budget and Appeals, then update the About page diagram and the packs. This would be format 0.18.0.
