# Design: AI agents in the reference models

[Library overview](../README.md) · [Core models](core-models.md) · [Data guide](contract.md) · [Backlog](backlog.md)

**Proposed December 15, 2026, and built the same day in format 0.39.0**

## Why

AI already appears in three domains, each in its own words.

- **Appeals** has the most. It has a challenge, "Automated suggestions are hard to check", a capability for assisted review, a measure of checked suggestions, the requirement `req.assist`, a Suggestion record, the control `control.oversight`, and a "Suggested tags" checklist on the Evidence reader screen. All of it came from the Department of Veterans Affairs' AI2S request for information, which had 22 items about AI.
- **Public records** has a tool that suggests personal information to redact, and a portal guide that suggests the office that holds the records.
- **Position management** suggests a title, series and grade from the duties, and names OPM's USA Class as an AI-assisted tool for drafting position descriptions.

All three say the same rule in different words: a tool suggests, a named person accepts, changes or rejects, and no tool decides. This is the third copy, so it is time for a shared design.

There are three more reasons.

1. **Procurements ask for AI.** VA's Board of Veterans' Appeals wants AI to sort evidence, find duplicates, build a chronology and suggest routes, within firm limits. The Marine Corps' classification RFI asks for AI that drafts and classifies descriptions. The VA Inspector General's RFI leaves room for it. FRTIB asks for search, classification and summarization.
2. **Agencies must govern it.** OMB Memorandum M-25-21 (April 2025) requires minimum risk management practices for high-impact AI: AI whose output is a principal basis for a decision with a significant effect on a person's rights, benefits or employment. The practices include testing before deployment, an impact assessment, ongoing monitoring, human oversight with the ability to intervene, trained operators and a way for people to appeal. Hiring, discipline, appeals and grant decisions are exactly that kind of decision.
3. **Readers can't compare.** Nothing shows which work in a domain an agent could take on, who checks it or what it's worth. Without that, a reader can't compare one domain's agents with another's.

## Principles

- **An agent assists, and a named person decides.** Every agent's output is a suggestion until a person acts on it. That person is a persona in the model, never "the system".
- **Each suggestion shows its basis.** A suggestion shows its sources, the agent and version that made it, and what the person did with it.
- **An implementor can see what to build.** Each agent lists the tools it uses, the skills it follows and the knowledge it consults, so a team can plan one from the model.
- **No new kind of item.** As with system components, agents fit a kind the model already has.

## The design

Format 0.39.0 built this design. An agent is a component in a layer of its own, and the AI agents page under Experience shows every agent in a domain, the way the Workspaces page shows its workspaces.

### An agent is a component

Each domain's Technical model gains a layer, `layer.agents` ("AI agents"), after the experience layer. An agent is a component in that layer with `kind: "agent"`. Being a component gives it most of what it needs at once:

- It supports capabilities, carries out requirements and keeps records, like any other component. Its requirements are the domain's own, such as matching incoming mail to a case, so a reader sees which work it helps with.
- Each implementation builds it with a named product, such as Microsoft Copilot Studio or Amazon Bedrock AgentCore, and a deployment puts it on a node.
- It appears in the logical architecture, in a band of its own, and its tile names the person who checks it.

An agent component adds six fields:

| Field | What it holds |
| --- | --- |
| `job` | One of the six jobs below: intake, research, drafting, review, monitoring or guide. |
| `checkedBy` | The persona who accepts, changes or rejects its suggestions, such as the case analyst. |
| `limits` | What it never does, such as deciding whether evidence is enough. |
| `tools` | What it can do, each through another component, such as "Search the case register" through the case register. |
| `skills` | The procedures it follows, such as building a chronology with a citation for each fact. |
| `knowledge` | What it consults beyond the records, such as the rules of practice or a decision template, with a source where one is public. |
| `highImpact` | Optional. For an agent whose use OMB's memo M-25-21 presumes is high-impact: the memo's `category` (benefits, employment or law enforcement), the `reason` it applies, and the memo as its `source`. |

The person who works with an agent comes from its requirements: each requirement names a step, and each step names its persona.

**Rules the build checks**

- An agent sits in the agents layer, and only an agent does. Only an agent has the six fields.
- An agent's `checkedBy` does a step that one of its requirements helps with. That person is on staff, except for a public guide, whose suggestions the member of the public weighs for themselves.
- Each tool reaches another component of the solution, never the agent itself or another agent.
- Every implementation builds every agent with a product. An agent is never an existing system the agency keeps.

### Experience: the AI agents page

The AI agents page lists a domain's agents as cards. An agent's details say who checks it and who it works with, what it never does, and then its tools, skills and knowledge. Its page adds how each implementation builds it.

### Shared: the assistance pattern

Appeals' assisted review became the shared pattern `pattern.assist` in `data/shared.json`, beside letters and fees, and every domain with agents adopts it:

- **Capability** `cap.assist`, "Assisted work".
- **Requirement** `req.assist`, "Keep people in charge of AI suggestions". Its rule: a suggestion stays marked as one until a named person accepts, changes or rejects it, and only that person's action changes a record, a route or a deadline. Each domain puts it on the step where its main checker reviews suggestions, such as marking withholdings in Public records.
- **Record** Suggestion, with what it applies to, its kind, its basis, the agent and version that made it, when it was made, its status, and the reviewer and when they decided. Each domain links it to its own main record, such as the request or the case.
- **Control** `control.oversight`, "Human review and testing of AI agents", on the component that keeps suggestions and on every agent. Since December 2026 it also tests each agent before use and after every change, against cases the agency keeps and the vendor never sees, compares its results across the groups of people it affects, reports serious incidents within 72 hours and forbids vendors to train on the agency’s records without approval. It is the first control a pattern fixes.

Every agent except a public guide carries the requirement, so the build fails if a new agent leaves it out. A public guide's suggestions go to the member of the public, who weighs them for themselves. Each domain also has a challenge, "AI suggestions are hard to check", and a measure, "Checked suggestions", and shows suggestions on its checker's screen.

### Experience: the suggestions part

A screen layout part, `ui: "suggestions"`, shows an agent's suggestions to the person who checks them. It names the agent, and each suggestion gives its basis, such as "Exhibit 14, the invoice, carries the subject's approval stamp dated March 3." The mockup shows the agent's name with its icon, then each suggestion with "Why:" and its basis, and Accept, Change and Reject buttons that mark it. Every domain has one, on the screen where its assistance requirement sits, such as the case analyst's Evidence reader in Appeals.

The build checks that the person who checks the agent uses the screen, and that the assistance requirement always appears as suggestions, so agent output looks the same in every domain.

### Business: value and risk

An agent's value comes from the measures it moves, such as days from intake to assignment or hours per case. Those measures are already in the domain.

Every agent except a public guide also has a benefit calculation of the staff time it saves: a value model with `agent`, using `time_saved`. Its inputs are the hours per item today, the hours with the assistant, including the time to check its suggestions, the items per year and the share that use the assistant. The calculation moves a measure of a process the agent's own requirements help with, such as Hiring's time to notify applicants for the qualifications review assistant. The benefit calculator lists these after the solution's own calculations, each with "Saved by" and the agent, and the agent's details link to it. A public guide saves the public's time, not staff time, so it has none.

## Six agents that repeat

Across the eight domains, agents do six jobs, and the same job recurs in domain after domain. Naming the jobs keeps titles and limits alike everywhere.

| Agent | What it suggests | What it never does |
| --- | --- | --- |
| **Intake assistant** | Reads what comes in, fills in its fields, separates its parts, finds duplicates and related cases, and proposes a route. | Rejects a filing or closes a complaint. |
| **Research assistant** | Summarizes a record, builds a chronology of facts and finds the evidence or rule for each issue, with a citation to the page. | Decides whether evidence is enough. |
| **Drafting assistant** | Drafts letters, decisions, descriptions and reports from the accepted facts and the domain's templates. | Signs or sends anything. |
| **Review assistant** | Checks a draft or a submission against rules: missing items, figures that don't add up, personal information to redact. | Approves or rejects the submission. |
| **Monitoring assistant** | Watches deadlines, stalled cases and patterns in the data, and raises leads and alerts. | Opens a case or takes an action. |
| **Public guide** | Answers a member of the public's questions from what the agency publishes, and helps them file the right thing in the right place. | Decides eligibility, or stops a person from filing. |

## Scenarios by domain

Each domain has these agents in format 0.39.0, and its AI agents page shows them. Each scenario names its agent, the person who checks it, and the measure it should move. The **Started** column says where the domain already has something.

| Domain | Agent and scenario | Checked by | Value | Started |
| --- | --- | --- | --- | --- |
| Appeals | Intake assistant matches a new filing to its case and sorts the evidence by issue, flagging duplicates. | Intake specialist | Days from filing to docketing | Partly: case matching and suggested tags |
| Appeals | Research assistant builds a chronology of facts for each issue, citing each page. | Case analyst | Hours per case before the panel | No |
| Appeals | Drafting assistant drafts a decision's sections from the accepted findings and citations. | Decision writer | Days from hearing to decision | No |
| Public records | Public guide suggests the agency and office, and shows records already released. | Requester, who chooses | Requests sent to the wrong place | Yes: the portal guide |
| Public records | Review assistant suggests personal information to withhold, with the exemption for each item. | Disclosure specialist | Pages reviewed per hour | Yes: suggested redactions |
| Public records | Research assistant removes duplicate copies and ranks the records a search found by how responsive they are. | Records custodian | Days to respond | No |
| Grants | Public guide answers eligibility questions from the funding notice, and checks the applicant's SAM.gov registration. | Applicant, who decides to apply | Ineligible applications | No |
| Grants | Review assistant checks each application for missing parts and budget arithmetic before merit review. | Grants management specialist | Applications returned for fixes | No |
| Grants | Monitoring assistant flags late reports and drawdowns that don't match the budget. | Program officer | Late reports | No |
| Hiring | Drafting assistant drafts a job announcement and assessment questions from the position description. | Human resources specialist | Days to post | No |
| Hiring | Review assistant suggests whether each applicant meets the minimum qualifications, with the evidence from the résumé. Presumed high-impact under M-25-21. | Human resources specialist, who decides | Days from close to certificate | No |
| Position management | Drafting assistant drafts a description from the manager's duties, using descriptions across government. | Manager, then the classification specialist | Days to an approved description | Yes: USA Class |
| Position management | Review assistant suggests the title, series and grade from the duties and factor levels. | Classification specialist | Days to classify | Yes: suggested grade |
| Budget | Drafting assistant drafts the narrative justification from the figures and last year's text. | Budget analyst | Days to submit | No |
| Budget | Monitoring assistant explains variances between spending and plan, and flags positions the budget can't fund. | Budget analyst | Unexplained variances | No |
| Investigations | Intake assistant separates a complaint into allegations, finds related complaints, and flags senior officials and reprisal. | Hotline analyst | Days from complaint to disposition | Partly: related complaints |
| Investigations | Monitoring assistant finds patterns in payment, contract and grant data beyond fixed rules. | Data analyst | Leads that become cases | Partly: rule-based leads |
| Investigations | Research assistant transcribes interview recordings and builds a timeline from the evidence. | Special agent | Days from opening to the draft report | No |
| Investigations | Drafting assistant drafts the report of investigation from the accepted facts, linking each fact to its exhibit. | Special agent, then the special agent in charge | Days from opening to the draft report | No |
| Misconduct | Intake assistant sorts reports of harassment and flags any that need protection right away. | Anti-harassment coordinator | Days to start an inquiry | No |
| Misconduct | Review assistant checks that the facts in the record support a proposed penalty. | Employee relations specialist | Penalties upheld on appeal | No |

### High-impact agents

M-25-21 defines high-impact AI as AI whose output is a principal basis for a decision or action with a significant effect on a person's rights, access to programs or services, or safety. Its section 6 lists uses presumed to be high-impact, and a determination is possible whether or not a person oversees the decision. An agency that finds a presumed use isn't high-impact, because the AI's output isn't a principal basis for the decision, documents why for its Chief AI Officer.

Five agents fall in a presumed category, and each is marked with `highImpact`:

| Agent | Category in section 6 | Why |
| --- | --- | --- |
| Appeals' evidence research assistant | (m) Adjudicating requests for federal benefits and services | Its chronology and the evidence it flags as missing feed the panel's findings. |
| Hiring's qualifications review assistant | (n) Federal employment: pre-employment screening | It suggests whether each applicant qualifies. OPM's hiring memo says this generally isn't high-impact while the specialist reviews each record independently. |
| Position management's classification review assistant | (n) Federal employment: pay | Its suggested series and grade set the position's pay. |
| Misconduct's penalty review assistant | (n) Federal employment: recommending disciplinary action | Its review of a proposed penalty bears on the action. |
| Investigations' fraud pattern monitoring assistant | (j) Law enforcement: identifying criminal suspects | Its leads can name a person as a possible wrongdoer, and it looks for fraudulent use of programs, which (m) also lists. |

The drafting assistants write only from findings people have already made, and the other agents' work isn't in a presumed category, so they aren't marked. Grants' application review is the closest call: it checks applications for missing parts, but the memo's benefits category names critical services and loans, not discretionary grants, and the assistant never rejects an application.

A marked agent's details explain the category and the reason, and list the memo's minimum practices: testing before use, an impact assessment, ongoing monitoring, trained reviewers, human oversight, a way for people to seek a remedy, and feedback from users and the public. The AI agents page lists marked agents first.

## Order of work

1. **Agents in every domain.** Done in format 0.39.0: the agents layer, the AI agents page and the agents in the table above, each with its tools, skills and knowledge and a product in every implementation.
2. **The assistance pattern.** Done in 0.39.0: every domain with agents adopts `pattern.assist`.
3. **The suggestions part.** Done in 0.39.0: every domain shows its agents' suggestions the same way.
4. **High-impact marks.** Done in 0.39.0: five agents in presumed categories carry `highImpact`.
5. **Agent value.** Done in 0.39.0: every agent except a public guide has a calculation of the staff time it saves.
6. **Test against procurements.** Done in December 2026. 21 of VA's 22 AI items now fit, after three fixes: the intake assistant suggests a docket, the research assistant summarizes key passages, and a Suggestion keeps a rating ([rfi-analysis-appeals.md](rfi-analysis-appeals.md)). The Marine Corps' item 3b lands on Position management's two agents, FRTIB's AI item on FOIA's, and the VA Inspector General's room for AI on Investigations'. Look for AI items in each procurement we read next.

## Questions settled and open

- **A persona, or a component?** Settled: a component. The first proposal made an agent a kind of persona, which would have given it a lane in each swimlane. A component gives an implementor more: a product in each implementation, a node in each deployment, and links from its tools to the components they reach.
- **One agent per job, or one per domain?** Settled: one per job a domain uses, named from the six above, so a reader can compare the same job across domains.
- **Whether to mark high-impact scenarios in the data.** Settled: an agent in a presumed category of M-25-21 has `highImpact`, with the category and the reason.
- **Whether the public guide needs a screen part of its own.** Open. A guide answers questions in a conversation, which the `suggestions` part wouldn't draw.
- **Agents that act, not only suggest.** Open. Some agent products can take actions, such as sending a letter or updating a record. This design allows only suggestions. Routine actions that a person has approved in advance, such as sending an acknowledgement letter, could come later, each under its own control.

## Sources

- [OMB Memorandum M-25-21, Accelerating Federal Use of AI through Innovation, Governance, and Public Trust](https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf), April 2025
- [OPM, Use of Artificial Intelligence in the Federal Hiring Process](https://www.opm.gov/chcoc/latest-memos/use-of-artificial-intelligence-in-the-federal-hiring-process.pdf)
- [rfi-analysis-appeals.md](rfi-analysis-appeals.md), on VA's AI2S request for information
- [rfi-analysis-classification.md](rfi-analysis-classification.md), on OPM's classification request for information
