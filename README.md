# Public Sector Blueprints

[Open the library](https://enterprise-blueprints.github.io/) · [Explore the catalog](https://enterprise-blueprints.github.io/data/catalog.json) · [Reference model design](docs/reference-model-design.md) · [Core models](docs/core-models.md) · [Editorial and publishing plan](docs/curation.md) · [Data guide for Architect Studio](docs/contract.md) · [Backlog](docs/backlog.md)

A domain reference model explains how people work together to deliver a service or run part of an agency. A reader who is new to budgeting should be able to follow the annual cycle, understand what a budget analyst does and see how the agency uses the information that person prepares.

The library is a static site published with GitHub Pages at [enterprise-blueprints.github.io](https://enterprise-blueprints.github.io/). To run it locally, see [Build and run the site](#build-and-run-the-site). The draft models describe common work in U.S. federal agencies and, starting with court case management, in state government. Their examples, personas, measures and system designs are illustrative. Each model links to further reading.

## Explore the four reference models

[Board of Appeals](https://enterprise-blueprints.github.io/#appeals), [budget formulation and execution](https://enterprise-blueprints.github.io/#budget), [grants management](https://enterprise-blueprints.github.io/#grants), [federal hiring](https://enterprise-blueprints.github.io/#hiring), [public records requests](https://enterprise-blueprints.github.io/#foia), [federal position management and classification](https://enterprise-blueprints.github.io/#positions), [Inspector General investigations](https://enterprise-blueprints.github.io/#investigations), [workplace misconduct and discipline](https://enterprise-blueprints.github.io/#misconduct), [federal benefit claims](https://enterprise-blueprints.github.io/#claims), the [federal contact center](https://enterprise-blueprints.github.io/#contact), [federal acquisition](https://enterprise-blueprints.github.io/#acquisition), [federal contract administration](https://enterprise-blueprints.github.io/#contracts), [Inspector General audits, inspections and evaluations](https://enterprise-blueprints.github.io/#audits), [civil rights complaints and compliance](https://enterprise-blueprints.github.io/#civilrights), [federal EEO complaints](https://enterprise-blueprints.github.io/#eeo), [federal personnel administration](https://enterprise-blueprints.github.io/#personnel), [federal retirement](https://enterprise-blueprints.github.io/#retirement), [federal performance management](https://enterprise-blueprints.github.io/#performance), [federal learning and development](https://enterprise-blueprints.github.io/#learning) [federal separations and reductions in force](https://enterprise-blueprints.github.io/#separations) and [state court case management](https://enterprise-blueprints.github.io/#courts) each have the core of four connected reference models. How a team plans, staffs and prices an implementation is left to each implementor.

The core is the smallest set of artifacts that still links every requirement back to the outcome it serves and forward to the system and screens that carry it out. [The core models proposal](docs/core-models.md) explains the choice. Everything else, such as value streams, workflows, data flows, vendor implementations, wireframes and interactive demos, can come later, when readers need it. Earlier drafts held that depth as enhancement packs, and the `packs-v1` git tag keeps them as a starting point. [The item types](docs/item-types.md) run from the agency's mission outcomes and their measures, through process steps and use cases, down to the screens. Format 0.18.0 adopts most of that proposal.

The left sidebar groups the views under their reference models. Open **Business** for the domain overview, outcomes, the KPI catalog, capabilities, challenges and the benefit calculator, **Functional** for processes, personas and requirements, **Technical** for the components in the logical architecture, the data records with the lifecycle of the main one, and the security controls, and **Experience** for the workspaces where people do their work and the screens, with their site map. Use **Browse** for further reading. On smaller screens, open **Models** to find the same hierarchy.

| Reference model | What you can explore |
| --- | --- |
| Business | See why the work exists: the outcomes the agency delivers, each with a driver tree, exactly how to calculate each measure of progress, the capabilities the agency needs, the challenges people face and how much staff time a change could free up. |
| Functional | Follow the everyday work process by process and step by step, with the tasks in each step and the people who do them. Read what the solution must do for each step, with a user story, a business rule and acceptance criteria. Follow the main record through its lifecycle and trace each requirement from outcome to screen. |
| Technical | Explore a vendor-neutral layer diagram of the components, the data records and the security controls, each highlighted for one process. |
| Experience | Find the screens where each task happens, and the component each screen belongs to. |

## Browse the visual guide

Open any full domain and choose a diagram from the sidebar. Select a tile, role, step, state or transition to inspect it alongside the diagram. On a phone the inspector opens from the bottom. Follow related records in the inspector and use **Back** to retrace your steps. **Escape** or the close button returns focus to the selected item. Choose **Open full page** when you want to leave the current view.

The same inspector opens from search results and links between records. The **Data model** page draws every record at once, and each record's own page draws it with the records it links to. The SVG download captures the diagram and its filters separately from the inspector.

| Question | Example |
| --- | --- |
| Which capabilities support this work? | [Highlight the capabilities used in a hearing](https://enterprise-blueprints.github.io/#appeals/visuals/capabilities/process.hearing). Open a tile to find other processes that use the same capability. |
| Who hands work to whom? | [Follow the filing of an appeal](https://enterprise-blueprints.github.io/#appeals/processes/process.file). Each process page draws its swimlane, and each numbered step opens in the inspector with its handoff and use cases. |
| How do records connect? | [Explore a grant review](https://enterprise-blueprints.github.io/#grants/technical/data-reviewId). Follow the application on the left or an assessment on the right. |
| What does the person the service is for go through? | [Follow the appellant’s steps](https://enterprise-blueprints.github.io/#appeals/personas/role.appellant) from filing to a decision on each disputed cost. |

## Explore the architecture diagrams

Open [Appeals](https://enterprise-blueprints.github.io/#appeals/technical), [Budget](https://enterprise-blueprints.github.io/#budget/technical) or [Grants](https://enterprise-blueprints.github.io/#grants/technical). Each opens on a logical view of the workspaces, services, records and interfaces. Select a component to see its responsibilities, capabilities, requirements and data. The four layers organize responsibilities. A team can implement several components in one product. For example, the [appeals document repository](https://enterprise-blueprints.github.io/#appeals/technical/component.files) keeps the exact version of every filing a decision cites. Download the current view as an SVG or open the [generated diagrams](https://enterprise-blueprints.github.io/#downloads).

## Follow one requirement across the models

Start with [why a citation matters](https://enterprise-blueprints.github.io/#appeals/functional/req.cite) in the Board of Appeals. The requirement names the step it helps the case analyst with, the capability it uses and the measure it should move. Follow the measure and acceptance tests, open the [citation data record](https://enterprise-blueprints.github.io/#appeals/technical/data-citationId) and find the components that carry it out in the requirement's Details on the [Requirements page](https://enterprise-blueprints.github.io/#appeals/requirements). Search the library for “transcript” or “routing” to jump to individual requirements.

The example follows a federal administrative appeal using written submissions. It draws on the [HHS practice manual](https://www.hhs.gov/about/agencies/dab/different-appeals-at-dab/appeals-to-board/practice-manual/index.html), [a public example of an appeal file index](https://www.cbca.gov/howto/rules/Rule4Appeal.html) and [VA’s description of board review options](https://www.va.gov/decision-reviews/board-appeal/). Each board has its own procedures.

The example figures and rules are fictional. The browser keeps calculator values in memory until reload. The built `index.html` works offline on its own. Keep the `data` folder beside it to follow the raw JSON and schema links.

## Explore the collection

| Domain | What the model covers | An example readers can follow |
| --- | --- | --- |
| [Board of Appeals](data/federal-appeals.json) | The clerk registers an appeal and prepares a record. The panel reviews the case and issues a written decision. | A library disputes two grant expenses. The board resolves rental and asks the agency to verify the trip date. |
| [Budget formulation and execution](data/federal-budget.json) | The agency sets priorities, prepares a request and monitors how it uses funding. | A regional office plans ten courses and tracks their cost. |
| [Grants management](data/federal-grants.json) | The agency publishes a funding opportunity, selects projects and follows each award to closeout, deciding on any audit findings and collecting disallowed costs. | A library system applies for funding to teach evening literacy classes. |
| [Federal hiring](data/federal-hiring.json) | The hiring team plans the assessment, announces the job, rates applicants, selects from a certificate and brings the new employee on board, from the PIV card and day-one readiness to the oath and E-Verify. | A field office hires a data analyst in eleven weeks. |
| [Public records requests](data/federal-foia.json) | The agency receives a request, searches for records and prepares a response. | A reporter asks for the inspection reports on a local bridge. |
| [Federal position management and classification](data/federal-positions.json) | Managers plan and request the positions they need, a board approves each one after its structure and funding are checked, a specialist classifies it, and employees can appeal the result. | An office adds a management analyst, and it is approved and classified at GS-12. |
| [Federal Inspector General investigations](data/federal-investigations.json) | Anyone can report fraud, waste or misconduct to the hotline. The office decides to investigate, refer the complaint to the agency or close it, investigates with warnings and a chain of custody, and sends its report to prosecutors and the agency. | A contract specialist reports split purchases from a manager’s brother’s company, and the agency suspends the manager and recovers $12,000. |
| [Federal workplace misconduct and discipline](data/federal-misconduct.json) | An employee reports harassment or misconduct, an impartial fact-finder looks into it, and a manager takes corrective action. Discipline is proposed on specific charges, answered and decided in writing, and can be appealed. | A program analyst reports comments about her religion, and the coworker who made them is suspended for 7 days after replying with his union steward. |
| [Federal benefit claims](data/federal-claims.json) | A claimant files for a benefit, the agency gathers records and medical exams, decides each issue, pays any award and explains the decision and how to seek review. | A Marine Corps veteran claims hearing and knee conditions, is granted two at 30 percent from the date of her intent to file, and a higher-level review returns the third for an exam. |
| [Federal contact center](data/federal-contact.json) | The agency answers the public for all its programs by phone, chat, email, mail and in person, resolves what it can the first time and passes the rest to the program office that can. | A veteran whose payment didn’t arrive takes a callback, and the agent passes the problem to the claims office with a date to expect an answer. |
| [Federal acquisition](data/federal-acquisition.json) | The agency buys what a program needs, from the purchase request to the award: it researches the market, plans the buy, issues a solicitation, checks prices, evaluates proposals against its stated factors, awards to the best value, places orders and small purchases and answers protests. | A program needs a contractor for the first tier of its benefits line, and five firms compete for a small business set-aside. |
| [Federal contract administration](data/federal-contracts.json) | The agency oversees a contract from award to closeout: a designated representative checks the work, accepted work is paid for on time, only the contracting officer changes the contract, and each contractor’s performance is evaluated. | A COR’s monthly sample finds too many calls handled wrongly, the contractor fixes it under a corrective action plan, and the next option year is exercised on the record. |
| [Federal Inspector General audits, inspections and evaluations](data/federal-audits.json) | The Inspector General’s office plans its audits, inspections and evaluations by risk, documents the evidence for each finding, reports with the agency’s comments and follows each recommendation until the agency fixes the problem. | An audit of benefit claim payments finds $2.3 million paid twice, and its first recommendation closes when the auditors see the new duplicate check working. |
| [Federal civil rights complaints and compliance](data/federal-civilrights.json) | The agency’s Office for Civil Rights evaluates complaints that a school, college or other recipient of its funds discriminated, mediates or investigates them, resolves what it finds by an agreement it monitors and enforces when a recipient won’t comply. It also reviews recipients on its own and decides complaints about the agency’s own programs. | A parent’s complaint that a district stopped her son’s Section 504 test accommodations ends in an agreement to restore them and offer make-up tests, closed when the district’s last report is accepted. |
| [Federal EEO complaints](data/federal-eeo.json) | The agency’s EEO office handles discrimination complaints from its own employees and applicants under the EEOC’s rules: a request for resolution and ADR, the complaint, a sworn investigation within 180 days, the final agency decision on liability and relief, the appeal to the EEOC and carrying out the relief. | A program analyst passed over for promotion wins a retroactive promotion with back pay, paid through the payroll office, and the selecting official’s manager decides on discipline. |
| [Federal personnel administration](data/federal-personnel.json) | The agency’s human resources office handles employees’ requests and the actions that change their jobs: reasonable accommodation, telework agreements, awards, recruitment, relocation and retention incentives, within-grade increases, details and temporary promotions, voluntary leave transfer, family and medical leave, and requesting, approving, recording and correcting personnel actions on the SF-52 and SF-50. | A program analyst whose migraines make the office lighting hard to work under is reassigned to a vacant position in a quieter office as an accommodation, and HR processes the reassignment before its effective date. |
| [Federal retirement](data/federal-retirement.json) | The agency’s benefits office counsels employees about retiring and gives written estimates, collects deposits for military service, prepares and certifies each application in OPM’s Online Retirement Application, and payroll closes the retirement record and sends the package to OPM within 32 days. It also supports disability retirement and works through OPM’s monthly report of errors. | An employee with Army service pays her military deposit in June, the counselor finds her spouse’s consent unsigned before certifying the package, and payroll sends it to OPM 29 days after she signed. |
| [Federal performance management](data/federal-performance.json) | Supervisors give each employee a written performance plan within 30 days of the period’s start, hold progress reviews and rate each element after the period ends, a reviewing official compares the unit’s ratings with OPM’s distribution, and the rating of record goes to the personnel system for within-grade increases and awards. When performance in a critical element is unacceptable, the supervisor gives notice and up to 30 days to improve, and proposes removal if it doesn’t, which a higher official decides. | A program analyst gets her plan on October 22, a progress review in April and a Level 4 rating on October 20, which the personnel system uses for her step increase and an award. |
| [Federal learning and development](data/federal-learning.json) | The agency assesses its training needs each year, employees agree development plans with their supervisors and ask for training on the SF-182, the supervisor approves the need and the training office checks, funds and enrolls it, with a continued service agreement for longer training. The training office assigns required training such as ethics, No FEAR Act, security awareness and supervisor training, records each completion with its cost and reports it to OPM every month. | A contract specialist asks for a cost and price analysis course on February 2, is enrolled on February 5 and completes it on March 12, and the completion reaches OPM with the April report. |
| [Federal separations and reductions in force](data/federal-separations.json) | Every departure from the agency, whether a resignation, retirement, transfer, end of appointment, removal or death, is one separation case: the employee returns equipment, cards and records, the supervisor plans the handover, the security officer ends the PIV card and accounts on the last day, payroll pays the final salary and unused leave, and the employee gets the SF-8 and SF-50. When positions must be abolished, the agency sets competitive areas and levels, ranks each level by tenure, performance credit with veterans’ preference and service date, releases from the bottom with offers of positions, gives 60 days’ notice, registers displaced employees for priority placement and pays severance, and employees may appeal to OPM. | A program analyst resigns on March 1 for March 26, her card is terminated and accounts disabled that evening, and her 142 hours of leave are paid on April 9. |
| [State court case management](data/state-courts.json) | A state trial court handles civil, family and probate cases from the first filing to the closed file: it helps people without lawyers prepare their forms, reviews each filing, sees that the other side is served, assigns each case a track with a time standard, holds hearings with interpreters and remote access, enters judgments and protection orders and decides what the public may see. | A homeowner files a small claims case about a damaged fence through a guided interview, a Mandarin interpreter helps at trial while he joins by video, and the judge awards $1,800 and costs, which he collects with a writ. |

Readers can browse the entire library by domain, process, persona or capability. For example, **Review and assessment** connects a budget analyst reviewing program estimates with a merit reviewer reading grant proposals. Both assess submissions against criteria. The information they use and the decisions they support differ.

## How the domain overview works

| Section | Question it should answer |
| --- | --- |
| Overview | What does the organization do, why does it matter and how does the work usually unfold? |
| Processes | Who starts each stage, what do people do together and what do they produce? |
| Personas | What is each person responsible for, what information do they need and where do they participate? |
| Capabilities | What must the organization be able to do across several processes or domains? |
| Outcomes | What does the agency exist to deliver, and which measures show whether it does? |
| Architecture | How could systems support the work and share information? Where useful, how could a particular vendor’s products fit together? |
| Further reading | Which public sources explain the subject, and what can readers learn from a named agency example? |

The overview tells one coherent story. A short section on variations explains how agencies may organize the same work differently. An unusual deadline, a particular approval chain or a product limitation belongs in the relevant detail page if it helps readers understand the domain.

## How the library grows

A domain editor starts with public guides and descriptions of everyday work. A practitioner checks the sequence, responsibilities and handoffs. An editor might discover an overlooked topic while reading a request for information (RFI). The editor then checks independent sources and decides whether the topic belongs in a common process, a variation or a separate domain. The public library has no RFI intake or assessment screen.

The same model supplies the human-readable pages and the machine-readable download. The proposed GitHub Actions workflow checks the public material, builds the site and publishes approved releases to GitHub Pages. [The editorial plan](docs/curation.md) describes the review process and its safeguards.

## How Architect Studio could use the models

An architect could start a private design by choosing a domain and a release. Studio would bring in the common processes, roles, capabilities, measures and example architectures. The architect could then describe how one organization works, compare options and record decisions. The public library never needs a copy of that engagement.

Business value develops alongside the design. A reference outcome suggests an early value hypothesis. A team can then gather its own baseline, estimate likely benefits and agree on who will measure them. The business case combines those estimates with the implementor’s own costs and assumptions. The library leaves delivery plans, staffing, pricing and contracts to each implementor, because they depend on who does the work.

## Proposed delivery sequence

1. **Review the four models with practitioners.** Ask someone new to a domain to describe the normal cycle, identify who receives a particular record and follow a role into the next stage. Revise unclear passages and record any missing handoffs.
2. **Prepare the first public edition.** Choose the publisher, URL, content license and domain reviewers. Give each domain and section a stable page address. Generate accessible HTML, the search index and JSON downloads from one approved revision. Test navigation and downloads under the GitHub Pages project path.
3. **Introduce continuous curation.** Monitor a small set of sources, review proposed edits and publish a correction. Verify that the prior release remains available and that an unchanged source produces no duplicate work.
4. **Test a private import.** Open the same model in two independent designs and give the agencies different processes and assumptions. Confirm that both designs reopen offline and that neither changes when the public library publishes a revision.
5. **Expand the collection.** Choose the next domain from reader questions and practitioner feedback. Possible additions include benefits administration.

The scheduled curation jobs and the Studio importer remain proposed work. The [data guide](docs/contract.md) explains how to validate and update the models.

## Build and run the site

The site has no framework. A Node.js script validates the domain models and writes a static site into `dist/`. You'll need Node.js 22 or later.

```sh
npm ci
npm start
```

`npm start` builds the site and serves it at http://localhost:4330/. You can also open `dist/index.html` directly from disk. The build also writes a static page for each domain, such as `dist/grants/index.html`, with `dist/sitemap.xml` and `dist/robots.txt`, so search engines can find each domain. Their full addresses use `SITE_URL`, which defaults to `https://enterprise-blueprints.github.io/`. `npm test` builds the site and runs every check: schema validation, cross-reference rules, the viewer's navigation and inspector links, and the built files.

| Folder | What it holds |
| --- | --- |
| `data/` | The domain models (`federal-*.json` and `state-*.json`) and the JSON Schema. Edit these to change the content. |
| `site/` | The page template, styles, viewer scripts, diagram generators and hero artwork. `site/kinds.mjs` lists the record kinds, such as process, step and requirement, and the icon each link to one of them shows. |
| `scripts/` | `build.mjs` validates and builds, `verify-viewer.mjs` checks the viewer, `check-dist.mjs` checks the built files and `serve.mjs` serves `dist/` locally. |
| `docs/` | Design notes, the data guide, the editorial plan, the [authoring guide](docs/authoring.md) for coding agents the [physical architecture design](docs/physical-architecture.md) and the proposed [AI agents design](docs/ai-agents.md). |
| `dist/` | The generated site. Git ignores it. |

### Publishing

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) runs `npm test` on every pull request and push. On a push to `main`, it uploads `dist/` and deploys it to GitHub Pages. To turn it on, open the repository's **Settings → Pages** and set **Source** to **GitHub Actions**. The site's own links are relative, so it also works under a project path. To publish a copy at another address, set `SITE_URL` to it, because the sitemap, the canonical addresses and the 404 page's link home use the full address.
