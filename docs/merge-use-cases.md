# Plan: merge use cases into requirements

[Library overview](../README.md) · [Core models](core-models.md) · [Data guide](contract.md) · [Backlog](backlog.md)

**Proposed and done December 13, 2026 · format 0.23.0**

## Why

The library's goal for now is the simplest model that can still trace a piece of work end to end, from the outcome it serves to the screen that carries it out. The next step is to test that model against several real requests for information (RFIs). Until then, every kind of item should earn its place, and two kinds that say the same thing should become one.

Use cases and requirements say almost the same thing today.

- Every use case has exactly one requirement, in every domain: 34 of 34 in Appeals, 3 of 3 in Budget and 3 of 3 in Grants. Each pair even shares its ID, such as `use.match` and `req.match`.
- The requirement's user story already names the person, what they want and why. For example, "As an administrator, I want to move work without losing its age so that the oldest tasks remain visible." That sentence is the use case.
- The use case is the only item in the Business Reference Model that talks about the solution. Without it, Business describes only the work, and Functional describes what the solution must do for each step of that work.

A reader can think of the model as work that has to be done, at three levels: a process, one person's step in it, and the requirements that say what the software must do to help with that step. Everything else answers a question about that work: who does it (personas), what the agency is able to do (capabilities), why it matters (outcomes, measures and challenges), what it uses (data records and lifecycles) and where it happens (components, workspaces and screens).

## What changes

### The requirement takes over the use case's links

A requirement keeps its statement, user story, rule, acceptance criteria and data records, and gains the fields that placed its use case in the work.

| Requirement field | Comes from | Notes |
| --- | --- | --- |
| `title` | The use case's `title` | A short name for lists and cards, such as "Match incoming mail to a case." Today the site borrows the use case title for this. |
| `step` | The use case's `step` | The process step it supports. The step gives the process and the persona, as it does for use cases now. |
| `capability` | The use case's `capability` | The capability it uses, which must be one its step's process uses. |
| `measure` | The use case's `measure` | The measure it should move. See the open question below. |
| `problem` | The use case's `challenge` text | The situation that makes the requirement necessary, such as "One notice disputes two expenses." The new name avoids a clash with the Challenge kind. |

The requirement loses `useCase`. Two use case fields don't move to the requirement:

- `action` says what the person does, which the user story and the statement already cover.
- `tasks` lists the smaller steps inside the use case. Every use case has them (40 in all). They are what a person does, not what the software does, so they move onto the process step, and the step's page lists them. A step with several use cases takes all their tasks, in order.

A challenge lists the requirements that respond to it (`requirements`) instead of its use cases. Because the IDs match, the conversion is mechanical: `use.x` becomes `req.x`.

Six Appeals steps have more than one use case, so those steps will have more than one requirement. That is expected.

### The rules the build checks

The rules for use cases move to requirements:

- Every requirement names a process step, a capability its process uses and a measure.
- Every requirement responds to exactly one challenge.
- At least one component carries every requirement, and at least one screen supports it (unchanged).

The rejection tests that corrupt a use case corrupt the requirement instead. The rule that every use case has a requirement goes away.

### The kinds and the About page

The use case kind leaves `site/kinds.mjs`. The requirement takes over its links:

- A requirement supports a process step.
- A requirement uses a capability.
- A requirement moves a measure.
- A requirement reads a data record (unchanged).
- A challenge is addressed by a requirement.

The About page diagram loses a box and needs a new layout, with the requirement where the use case was, between the step, the capability and the measure. The build already fails if a diagram line passes behind a box, or if the links in `kinds.mjs` don't match the data.

### The pages

| Page | Change |
| --- | --- |
| Use cases (Business) | Removed. The Business sidebar keeps the domain overview, capabilities, processes, personas and challenges. |
| User story map (Functional) | Becomes the one place that lists requirements, under each process and step. Its cards show the requirement's own title. |
| Requirement page and preview | Show the problem, the step, the persona, the capability and the measure, which the use case page shows today. |
| Step, persona, capability, measure and challenge pages | List requirements where they list use cases now. |
| Value driver tree | Shows the requirements that move each measure. |
| Traceability matrix | Drops the use case column. Each row is already a requirement. |
| Search | Finds requirements by their title. |

Old addresses keep working. `#appeals/usecases/use.match` and `#appeals/business/use.match` move to `#appeals/functional/req.match`, and `#appeals/usecases` moves to the user story map.

### The format

This is format 0.23.0. The data guide gets a section that says how to convert a 0.22.0 domain: copy each use case's title, step, capability, measure and challenge text onto its requirement, change each challenge's `useCases` to `requirements`, and remove `business.useCases`.

## Open question: where the measure belongs

A use case names the measure it should move, so the plan moves the measure onto the requirement. That keeps the driver tree working and needs no new writing. But a measure really belongs to the work, not to a software feature. "Applications ready for review" is moved by checking completeness, the step, more than by the checklist screen that helps with it.

The alternative is to put the measure on the process step instead, and let a requirement inherit it from its step. Steps would then need a measure each, which is new writing for the 63 steps across the three domains, and two requirements on one step could no longer move different measures.

Keep the measure on the requirement for now, and look at it again in the RFI analysis.

## How to do it

1. Write a one-off conversion script in the scratchpad, not the repository. It converts the three core domains and the schema, and checks that nothing was lost: every use case field that stays ends up on exactly one requirement.
2. In one commit, change the schema, data, build rules, rejection tests, kinds, pages and viewer tests together, because the site can't show the old data or the new data halfway. Run `npm test` and check the site in the browser.
3. In a second commit, update the docs: [the core models](core-models.md), [the data guide](contract.md), [the full model outline](full-model.md), [the backlog](backlog.md), [the curation guide](curation.md), the README and CLAUDE.md. [The item types proposal](item-types.md) is a record of an earlier decision, so it gets a note rather than a rewrite.

The work is moderate: about 15 code files and 8 docs, with no new content to write.

## What to watch for in the RFI analysis

The merge is right as long as one user task and one requirement stay the same size. Signs that the model needs use cases back:

- An RFI lists user tasks separately from system features, and one task needs several features.
- Several requirements on one step repeat the same capability, measure and problem.
- Readers who don't build software, such as program managers, need a list of what the solution helps people do, without the user stories and acceptance criteria.

If those show up, restore use cases as a level between steps and requirements. The conversion is easy to reverse while requirements stay one to one.
