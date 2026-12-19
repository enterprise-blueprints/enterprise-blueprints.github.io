# Editing the domain data

`scripts/lib/model.mjs` holds helpers for changing `data/*.json`. A change script imports them, opens the domains it changes, makes its edits and saves. Each helper puts a record everywhere the build expects to find it, so the script says what to add, not every list its ID must join. A helper throws as soon as something it needs is missing, with a message that says what to pass, and nothing is written until `save()`.

Write a change script in your scratchpad, run it from the repository root, then run `npm test`. Commit the data, not the script. `scripts/test-model-lib.mjs`, part of `npm test`, checks the helpers on a copy of the data.

```js
import { open, shared, everyDomain, setPatternRule } from "./scripts/lib/model.mjs"
const d = open("hiring")
// ...edits...
d.save()
```

To try a change on a copy first, set `BLUEPRINTS_DATA` to a folder holding copies of the JSON files.

## Finding and changing text

| Helper | What it does |
| --- | --- |
| `d.find(id)` | Returns the one record with this ID anywhere in the domain, or the entity with this key, such as `contactId`. Throws if there is none or more than one. |
| `d.has(id)` | Whether the domain has the record. |
| `d.processOf(stepId)`, `d.steps` | The process a step belongs to, and every step. |
| `d.node(implId, nodeId)`, `d.nodeOf(implId, componentId)` | A node of an implementation, and the node a component is bound to there. |
| `d.append(id, field, text)` | Adds a sentence to the end of a text field. |
| `d.replace(id, field, from, to)` | Replaces text that occurs exactly once in the field. |

The lists themselves are there too: `d.requirements`, `d.components`, `d.integrations`, `d.entities`, `d.controls`, `d.implementations`, `d.screens`, `d.challenges`, `d.capabilityGroups` and `d.glossary`, and `d.data` is the whole file.

## Adding records

Every adding helper takes `{ after }`, the ID of the record to insert after. Without it the record goes at the end.

| Helper | What it wires |
| --- | --- |
| `d.addCapability(capOrId, { group })` | Adds the capability and maps it into its group. Give the ID of a shared capability to copy it unchanged from the first domain that has it. A new capability whose ID another domain uses with a different meaning is refused. |
| `d.addProcess(process)`, `d.addStep(processId, step)` | Adds a process or a step. |
| `d.addMeasure`, `d.addSource`, `d.addTerm`, `d.addControl`, `d.addEntity` | Adds the record, refusing an ID or key that exists. |
| `d.addRequirement(req, { challenge, components, screen })` | Adds the requirement to its one challenge, adds its capability to its step's process, and makes each listed component carry it, with its capability and records. `screen: { id, part, region }` lays out a part naming it on that screen, in `main` unless `region` says otherwise, and the screen's component carries it. |
| `d.layOut(screenId, reqId, part, region)` | Puts a part naming an existing requirement on a screen, and wires the screen and its component. |
| `d.addScreen(screen)` | Adds a screen. Its component carries each requirement the screen lists, and each must be named by a part of its layout. |
| `d.carry(componentId, req)` | A component carries a requirement, its capability and its records. A component in the systems layer can't, but an AI agent can. |
| `d.addIntegration(integration)` | Adds an integration after checking both components exist. |

Relationships and lifecycles have no helper. Add them to the lists directly:

```js
d.data.referenceModels.technical.relationships.push({ parent: "incentiveId", child: "debtId", field: "incentiveId" })
d.data.referenceModels.functional.lifecycles.push({ id: "life.incentive", entity: "incentiveId", /* initial, states, transitions */ })
```

The child entity's `fields` must include the relationship's `field`. Each transition names a requirement, which must list the lifecycle's entity in its `entities`.

## Shared patterns and systems

`d.adoptPattern(patternId, own, options)` adopts a pattern from `data/shared.json`. It keeps the pattern's requirement ID and title, opens the rule with the pattern's rule and copies the shared capability. `own` holds the domain's own part: `step`, `measure`, `problem`, `statement`, `story`, `acceptance`, extra `entities`, `ruleExtra`, the sentence that follows the pattern's rule, `sources`, the domain's own sources its copy rests on, and `capability`, one of the domain's own, for a pattern that names none, such as tasks, conflicts and the caseload. A pattern without a record, such as the caseload, needs `entities`, the domain's records it reads. The options take what `addRequirement` takes, plus:

- `group`, the capability group for the pattern's capability;
- `record: { fields, relationship, after }`, when the domain doesn't keep the pattern's record yet: the fields after the pattern's own;
- `control: { description, threat, components, check }`, when the pattern brings a control the domain lacks.

`d.addSharedSystem(id, { integrations, deploy })` adds a system component that `data/shared.json` lists, with its title, kind, owner and description unchanged, and its integrations. `deploy` names every implementation, each with `{ zone, node, title, connectTo, method, product, implementation }`. The helper adds the node, after the last node in its zone, a connection to `connectTo` that carries the integrations, and a binding marked `existing`. If the two nodes are already connected, the integrations join that connection and `method` is ignored.

Lower-level helpers do one piece each: `d.addNode(implId, node)`, `d.connect(implId, a, b, integrationIds, method)`, `d.bind(implId, binding)` and `d.deploySystem(implId, componentId, deploy)`.

## Across domains

| Helper | What it does |
| --- | --- |
| `d.addLeadsTo(stepId, { domain, step })` | The step leads into a step of another domain, after checking that step exists. |
| `everyDomain(d => …)` | Runs the function on every domain and saves each one it returns `true` for. Returns the slugs it saved. |
| `setPatternRule(patternId, rule)` | Changes a pattern's rule in `data/shared.json` and the opening of every adopting domain's rule. |
| `shared()` | `data/shared.json`, with `pattern(id)`, `system(id)` and `save()`. |
| `capabilityClashes(capabilities, { except })` | Lists each capability whose ID another domain uses with a different title or description. A generator that writes a whole new domain calls it before writing, with `except` set to the new slug. |

## Example

Hiring's adoption of public contact, from December 2026, takes these calls. The process, measure and screen come first, because the requirement names them.

```js
const h = open("hiring")
h.addProcess({ id: "process.questions", /* … */ }, { after: "process.apply" })
h.addMeasure({ id: "measure.firstcontact", /* … */ })
h.addScreen({ id: "screen.questions", component: "component.hr", requirements: [], /* … */ }, { after: "screen.tasks" })
h.adoptPattern("pattern.contact",
  { step: "step.answer", measure: "measure.firstcontact", problem: "…", statement: "…", story: "…", ruleExtra: "…", acceptance: ["…"], entities: ["vacancyId", "applicationId", "taskId"] },
  { group: "group.attract", after: "req.correspond", challenge: "challenge.silence",
    record: { fields: ["vacancyId", "applicationId"], relationship: "…", after: "messageId" },
    screen: { id: "screen.questions", part: { ui: "form", label: "Answer", items: ["…"] } } })
h.addSharedSystem("component.contactcenter", {
  after: "component.payroll",
  integrations: [{ id: "integration.contactcenter", fromComponent: "component.contactcenter", toComponent: "component.case", exchange: "…" }],
  deploy: { "impl.power-platform": { zone: "agency", node: "node.contactcenter", connectTo: h.nodeOf("impl.power-platform", "component.case"), method: "…", implementation: "…" }, /* every implementation */ } })
h.save()
```

The helpers don't place nodes to keep the deployment diagram readable, write the prose or decide which challenge a requirement answers. `npm test` still fails on a diagram that can't be read: reorder the nodes or connections, as the authoring guide says.
