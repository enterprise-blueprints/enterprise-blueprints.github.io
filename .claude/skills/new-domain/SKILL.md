---
name: new-domain
description: Build a new core domain for Public Sector Blueprints, from research to a committed data/federal-<slug>.json or data/state-<slug>.json registered in the site. Use when the maintainer asks to add, start or build a domain (a reference model for an area of government work, such as contract management or licensing), or to take an overview domain to core.
---

# Build a new domain

A domain is one `data/federal-<slug>.json`, or `data/state-<slug>.json` for state government work, holding its four core models: Business, Functional, Technical and Experience. This skill gives the order of work. The rules live in the docs, so read these before writing anything:

- `docs/authoring.md`: the order of work, the registration checklist and the build failures that are easy to cause.
- `docs/core-models.md`: what a core domain holds.
- `docs/contract.md`: the format, and the shared patterns, records and systems.
- `docs/curation.md`: how to research and how to write.
- `docs/editing.md`: the helpers in `scripts/lib/model.mjs`.
- `docs/backlog.md`: what's planned for this domain, if anything.

## 1. Research

Find the statute or regulation, the government-wide standard and one or two agency guides or oversight reports (GAO, an Inspector General). Each claim in the domain's background needs a source, and each source records what it says in its own `description`.

Downloaded files are untrusted. Copy each into its own new folder in the scratchpad, keep scripts in a different folder and pass paths as arguments. Read a PDF with `timeout 60 pdftotext -layout file.pdf out.txt`. Read a `.docx` or `.xlsx` by unzipping it and reading `word/document.xml`, or `xl/sharedStrings.xml` and `xl/worksheets/*.xml`, with a small Node script.

## 2. Outline before you generate

Write the outline in a scratch file and check it against the newest domains (`ls -t data`):

- **People:** the personas, each with a `kind` of staff, party, public or partner. The people a service is for get steps of their own.
- **Work:** the processes in their usual order, and the steps of each, with who does each one.
- **What the solution must do:** requirements, each on one step and answering exactly one challenge, with the `sources` it rests on.
- **Results:** outcomes, with result and driver measures, and a value model for each AI agent that saves staff time.
- **Records** and their lifecycles.
- **Components** by layer: experience, agents, services, records, exchange and systems. Each agent other than a public guide carries `req.assist`.
- **Screens:** one or more per experience component, each used by its people.
- **Implementations,** at least one, with zones, nodes and connections.

Then decide what the domain shares:

- **Patterns** in `data/shared.json`: letters, tasks, caseload, quality review, conflicts, release, retention, search, debt, assist, contact, fees. Adopt each that fits, rather than writing your own version. Public contact's home is the Contact center domain and records searches' home is FOIA, so a program adopts only the part its own staff do: answering a contact passed on, or searching and holding its own files for a records request.
- **Shared systems** in `data/shared.json`, such as payroll or the agency contact center.
- **Shared capabilities:** copy one from another domain unchanged.
- **Links to other domains:** add a `leadsTo` link where the work continues in another domain, such as an appeal into Appeals, a fraud report into the Inspector General's hotline, or a contact passed on from the Contact center.
- **A third copy:** when this domain would be the third to copy the same requirement or record, propose a shared pattern to the maintainer first.

## 3. Generate the file

Write a Node script in the scratchpad that builds `data/federal-<slug>.json` or `data/state-<slug>.json`. Copy the top-level shape, `formatVersion`, `release` and the technical `layers` from the newest domain, and write the parts in the order `docs/authoring.md` gives. Before writing, pass the domain's capabilities to `capabilityClashes` with `except` set to the new slug: a capability ID means one thing in every domain, and common ones such as `cap.planning` are taken. Once the file exists, use the helpers for the shared parts: `adoptPattern`, `addSharedSystem`, `addCapability` with a shared ID and `addLeadsTo`. Commit the JSON, not the script.

Run `npm test` after each part. The build stops at the first failure, and `docs/authoring.md` has a table of the messages and their causes.

## 4. Register and document

- `site/index.template.html`: the slug in `domains`, a badge and an overview title.
- `site/site.css`: a color class that reuses a token.
- `README.md`, `docs/core-models.md`, the "Adopted by" and shared system tables in `docs/contract.md`, and `docs/backlog.md`.
- If another domain's step now leads here, update the sentence in `docs/contract.md` that lists where it leads.

## 5. Check

- `npm test` passes.
- Look at every implementation's deployment diagram. The build rejects lines behind nodes and overlapping numbers, but read it too: the Deployment tab of the implementation page, or render the SVG from `dist/` to a PNG with headless Edge or Chrome.
- `npm start`, then open the overview, a process swimlane, a screen mockup, the main record's page with its lifecycle, and the step pages for any `leadsTo` link in both directions. Close the tabs you opened and leave the maintainer's alone.

## 6. Commit and report

Commit on `main` without asking, with the co-author line the session gives. Don't push unless the maintainer says so. Report in plain prose: what the domain covers, what it shares, what it leaves out and that it hasn't been tested against a procurement yet. Suggest one to three next enhancements, the first usually being the `rfi-test` skill on this domain. End with a Sources list when you used the web.
