# Authoring guide for coding agents

This guide is for an agent that adds or changes a domain in a later session. It gives the order of work and the traps that cost time. The rules themselves live elsewhere, so read these first:

- `CLAUDE.md`: the layout, the viewer conventions and the commands.
- [core-models.md](core-models.md): what a core domain holds and the rules the build checks.
- [contract.md](contract.md): the data format, the shared patterns and records, and what changed in each format version.
- [curation.md](curation.md): how to research a domain and how to write for a reader new to it.
- [backlog.md](backlog.md): the domains to build next and the work left on existing ones.
- [editing.md](editing.md): the helpers in `scripts/lib/model.mjs` for changing the data.

Two project skills walk through the work step by step: `new-domain` in `.claude/skills/new-domain/` and `rfi-test` in `.claude/skills/rfi-test/`.

## Working rules

- Run `npm test` after every change. It validates every model, builds `dist/`, opens every page in a fake DOM and checks the built files.
- Commit each finished, tested piece on `main` without asking. Never push unless the maintainer says so in that turn.
- End commit messages with the co-author line the session gives you.
- After a commit, suggest one to three next enhancements to the models.
- Show information once. Pages use simple cards, which show the first five lines of a description, so open each description with the sentence that matters most. Use a table in the site only when asked. Docs may use tables.
- When a third domain copies the same requirement or record, propose a shared pattern or record in `data/shared.json` before you write the third copy.

## Adding a domain

1. **Research.** Start with the statute, the government-wide standard and one or two agency guides. Give each claim in the domain's background a source. Read PDFs locally with `pdftotext -layout` (prefix `timeout 60`). A web-fetch agent returns a PDF's raw bytes, so copy the file it saved and extract it yourself.
2. **Generate the file with a script.** Write a Node script in your scratchpad that builds `data/federal-<slug>.json` (or `data/state-<slug>.json` for a state domain) and writes it with `JSON.stringify(d, null, 2) + '\n'`. Copy the top-level shape, `formatVersion`, `release` and the technical `layers` from the newest domain. Commit only the JSON, not the script. Once the file exists, use the helpers in [editing.md](editing.md) for the shared parts and for every later change.
3. **Write the parts in this order,** because each one names the ones before it: sources, personas, processes and their steps, capabilities, outcomes, measures, value models, requirements, challenges, glossary, lifecycles, entities and relationships, components, system components, integrations, controls, implementations and screens. Give each requirement the `sources` it rests on as you write it, while you have the rule in front of you. Cite a source only when it says what the requirement says, and leave `sources` out when the requirement is good practice with no published rule.
4. **Reuse what exists.** Copy a shared capability from another domain with `structuredClone`, because the build fails if two copies differ. Take a system component that `data/shared.json` lists, such as `component.payroll`, with its title, kind, owner and description unchanged, and connect it to the interface that reaches it. Adopt a shared pattern by keeping the pattern's requirement ID and title, starting the rule with the pattern's rule, setting `pattern`, and including the pattern's record fields. The domain's statement, step, measure and sources are its own. When another domain already lists a source you need, copy it with its ID unchanged.
5. **Register the domain in the site.**
   - `site/index.template.html`: add the slug to the `domains` array, a badge to the badge map and a title to the overview title map.
   - `site/site.css`: add a color class such as `.investigations { --dc: var(--c-rose); --dc-bg: var(--c-rose-bg); }`. Reuse a color token. Don't add a hex color.
6. **Update the docs.**
   - `README.md`: the list of domains in the opening paragraph and the domain table.
   - `docs/core-models.md`: the table of levels.
   - `docs/contract.md`: the "Adopted by" column for each pattern the domain uses.
   - `docs/backlog.md`: the domain's status.
7. **Check it in the browser.** `npm start` serves `dist/` at http://localhost:4330/. Reload the page after every build, because moving to another `#` address doesn't load the new data. Look at the overview, a process swimlane, a screen mockup, the main record's page with its lifecycle, and the implementation diagram. Close any tab you open, and leave the maintainer's own tabs alone.
8. **Commit,** then test the domain against procurements.

## Adding a line of work to a domain

A new kind of request or case in an existing domain, such as incentives in Personnel administration, touches more than its process. Start with the parts the build checks:

- **The work:** the process with its steps, the capability, the measures and, if none fits, an outcome and a challenge.
- **The record:** its entity, relationships and, when its states matter, a lifecycle.
- **The screens:** a screen for each person's part, and a button that leads to it from the screen where they start.

The build can't tell when you miss any of these, so work through them by hand:

- **The shared requirements it now falls under.** `req.retain` needs its records schedule item, `req.task` its deadlines and `req.correspond` its letters. Adopt any pattern it newly needs, such as debts.
- **The people.** Add what each persona now does to their `responsibility`.
- **The components.** Update the descriptions, the implementations' bindings and what the integrations exchange. Retitle a service that now does more, and keep its ID.
- **The domain's own text.** Update `summary`, `overview`, `includes`, `excludes`, the background and the glossary.
- **Other domains.** Add a `leadsTo` link where their work starts or continues this one.
- **The docs.** Update the domain's rows in `README.md` and the backlog, the pattern and `leadsTo` text in `contract.md`, and any analysis that said the work was left out.

## Designing screens

- Give a screen one job. When it would hold four or more forms, split it, or make it a list of what is due with a button to each task.
- Use a `list` part for what a person reads and a `form` part only for what they fill in. Each item of a form is drawn as an empty field, so a fact such as "Payments · $12,000" looks wrong there.
- Give every screen a button back to the one it came from. A button can only open a screen that shares a persona with it.
- Make example figures follow the rule they illustrate. Work each one out, and use the same figures in the requirement and on its screen.

## Page addresses

An address is `#<slug>/<page>/<record ID>`, and a wrong page name opens the model's front page without an error. Use these:

| Record | Address |
| --- | --- |
| Process or step | `#personnel/processes/process.incentive`, `#personnel/processes/step.pay-incentive` |
| Persona | `#personnel/personas/role.officer` |
| Requirement | `#personnel/functional/req.incentivepay` |
| Screen | `#personnel/screens/screen.incentives` |
| Data record, with its lifecycle | `#personnel/technical/data-incentiveId` |
| Component | `#personnel/technical/component.awards` |
| Capability | `#personnel/capabilities/cap.incentives` |

## Build failures that are easy to cause

| Message or symptom | Cause |
| --- | --- |
| `Unknown reference field` | A relationship's `field` isn't in the child entity's `fields`. Renaming a field breaks every relationship that uses it. |
| `must adopt pattern.…` | A requirement uses a pattern's ID, such as `req.task`, without setting `pattern`. |
| `needs one benefit calculation of the staff time it saves` | A new agent other than a public guide has no value model naming it in `agent`. |
| `isn't a measure of a process … works in` | An agent's value model moves a measure of a process none of the agent's own requirements help with. |
| `is an AI agent, so it carries req.assist` | A new agent other than a public guide leaves out the AI assistance requirement, or `control.oversight` doesn't name it. |
| `uses a capability its process does not` | The requirement's capability isn't in the capabilities of its step's process. |
| `must carry out exactly the requirements of its screens` | An experience component's `requirements` differ from the union of its screens' requirements. |
| `lays out no part for …` | A screen lists a requirement, but no part of its layout names it. |
| `opens …, which none of its people use` | A button's `to` screen shares no persona with the screen the button is on. |
| `… does not cover …` | A lifecycle transition's requirement doesn't list the lifecycle's entity in `entities`. |
| `cites …, a vendor source` | A requirement's `sources` names product documentation. Cite the law or guidance behind the rule. |
| `Every requirement must respond to exactly one challenge` | A requirement is in no challenge, or in two. |
| `charts "…", which is not written "label · number"` | A chart item has a unit or a currency symbol in its number. |
| `Map each capability once` | A capability is missing from the capability groups or appears in two. |
| `Shared capability differs across domains` | A copied capability was edited. Give the domain its own capability instead. |
| `has a kind, so it belongs in the systems layer` or `needs a kind` | Only components with a `kind` go in `layer.systems`, and every component there needs one. |
| `is a system component, so it carries no capabilities or requirements` | A requirement belongs to the interface component that reaches the system, not to the system. |
| `connects to no component` | A system component needs an integration with a component the solution builds. |
| `must keep the service … as it is` | A government-wide service, such as USAJOBS, is bound `existing: true` in every implementation. |
| `must keep the … that data/shared.json gives it` | A shared system component's title, kind, owner or description was edited. |
| `must carry … over exactly one connection` | Two components on different nodes have an integration that no connection names, or that two connections name. Moving a component to another node changes which integrations cross. |
| `carries … between nodes its components don't run on` | A connection names an integration whose components run on other nodes. |
| `connects the public zone to …` | A public site connects straight to a provider, the agency or a partner. Connect it to the implementation's own hosting instead. Only Login.gov (`component.login`) can connect to it directly, to sign people in. |
| `needs hosting, zones, nodes and connections` | Every implementation describes its deployment. Add the four fields, and a `node` on every binding. |
| `title is too long for its swimlane box` | A step's title needs more than three lines in its box on the process's swimlane, or has a word wider than the box, such as “accommodation”. Shorten it, or use a shorter word, and keep the detail in the step's description. |
| `draws line … behind a node`, `runs lines … along each other` or `puts two connection numbers in one place` | The deployment diagram can't be read. Reorder the nodes in a zone or the connections: the diagram places nodes and numbers connections in the order they are listed. |

The schema's lists of values are short. A persona's `kind` is staff, party, public or partner. A screen's `type` is queue, list, detail, form, reader, review, dashboard, search or calendar. A source's `kind` is overview, agency-example, vendor or guidance, and only vendor sources can back an implementation. A control's `family` is access, audit, integrity, protection, privacy or recovery. A component's `kind`, set only for a system component, is system, service or partner.

## Testing against procurements

The goal is to find what real buyers ask for that the model can't hold, then fix the model where the request belongs to the work.

1. **Find documents.** Search for requests for information, statements of work and bids from at least two different kinds of buyer, such as a federal agency and a state office. [rfi-sources.md](rfi-sources.md) lists the ones already used.
2. **Get SAM.gov attachments.** SAM.gov needs a browser. On a notice's page, run `fetch('/api/prod/opps/v3/opportunities/<notice id>/resources')` in the page to list attachments with their `resourceId`, then download `https://sam.gov/api/prod/opps/v3/opportunities/resources/files/<resourceId>/download`. To find a notice by number, use `/api/prod/sgs/v1/search/?index=opp&q=<number>`. Don't use a file marked Controlled Unclassified Information, even when it is public.
3. **Score every item** as Fits, Awkward, Nowhere or Platform, using the definitions in any `docs/rfi-analysis-*.md`. Record the verdict for the model as it stood before the test. Before you write that something is missing, search the whole domain file and its neighbors for the plain word, and read the domain's `includes` and `excludes`. An absence is easy to claim from a search that was too narrow.
4. **Change the model** for Awkward and Nowhere items that describe the work. Write the changes as a patch script that uses the helpers in [editing.md](editing.md), and run `npm test`.
5. **Write `docs/rfi-analysis-<slug>.md`** with the same sections as the others: the verdict definitions, Summary, What we changed, an item-by-item table for each document, Left out and Sources. Check that the counts add up and that every item number in "What we changed" matches the tables.
6. **Update [rfi-sources.md](rfi-sources.md)** with a section for the domain and a line in "Suggested order", and update the backlog.

## Reading rules and downloads

- **Federal regulations.** eCFR's pages are long and sometimes return 503. From an open ecfr.gov tab, fetch one subpart as XML with `/api/versioner/v1/full/<date>/title-5.xml?part=575&subpart=A`. Record the date you read it, because the rules change.
- **Records schedules and guides.** The General Records Schedules and OPM's guides are PDFs. Extract them once and search the text.
- **A refused download.** When a site blocks automated downloads, stop and find the document elsewhere, or ask the maintainer to download it. Don't retry with headers that imitate a browser.

## Windows traps

- The shell refuses a very long command. Write a script of more than about a hundred lines with the file tool, then run it.

- `unzip` can hang in Git Bash. Read a `.docx` by opening it with Node and reading `word/document.xml`.
- Some docs and `site/site.css` have CRLF line endings in the working copy. Read a file's line endings before a multi-line replacement, and keep them as they are.
- Paths inside Node scripts run from Git Bash need a drive path such as `C:/...`, not `/c/...`.
- Versioned Oracle documentation URLs often redirect to a landing page. Use the unversioned address.
