# Design: system components and the physical architecture of implementations

[Library overview](../README.md) · [Core models](core-models.md) · [Data guide](contract.md) · [Backlog](backlog.md)

**Proposed December 15, 2026 · Part A built in format 0.37.0 · Part B piloted on Position management in format 0.38.0 and required of every implementation in 0.40.0**

## Why

The Technical model is logical. Its components name responsibilities, such as a case file or a personnel system interface, and an implementation names a product for each component. Two things that an architect needs are missing.

1. **The customer's own systems.** Every domain connects to systems the agency already runs, but those systems appeared only inside the text of an interface component. Four domains connect to the agency's personnel and payroll system: Budget, Hiring, Misconduct and Position management. Investigations reads employees' offices and grades from it too, but has no component for it. Budget, Grants and Investigations connect to the agency's financial system. Every domain signs staff in through the agency's directory. Because each domain describes these systems in its own words, a reader can't see that they are the same system, and nothing checks that a domain names the systems it relies on.
2. **Where an implementation runs.** An implementation says which product builds each component, but not where each product runs, which products share an environment, which network boundaries the data crosses or how it reaches the agency's systems. The Investigations Power Platform design, for example, keeps complainants' identities and the evidence in separate Dataverse environments. Today that decision is a sentence in its consideration, not part of its design.

The `packs-v1` tag has a start on both. Its system context listed each domain's outside systems with an owner, what crosses the boundary and the components that connect to them. Its vendor deployments gave each implementation's hosting and environments. Both were dropped with the packs in format 0.22.0. This design brings back the useful part of each, in a smaller form that fits the core.

## Part A: system components

**Part A is built in format 0.37.0. Part B follows it.**

A **system component** is a component the agency or another organization already runs, which the solution relies on but doesn't build, such as the agency's personnel and payroll system or USAJOBS. It is a component with a `kind`, not a new kind of item, for three reasons:

- An implementation already has to say what builds every component. For a system component, it either keeps the system the agency has or replaces it with a product. The Power Platform design of Position management keeps the agency's personnel system, and the Oracle design makes Oracle Fusion Cloud HCM the personnel system. A modernization that replaces an old case system works the same way.
- Integrations already run from component to component, so an interface can connect to a system without a new kind of link.
- The Components map, cards, pages and Details already show components. In Part B, a system component gets a node and a zone like any other component.

| Field | What it holds |
| --- | --- |
| `kind` | `system`, for the agency's own systems of record; `service`, for a government-wide service such as USAJOBS, FOIA.gov or Pay.gov; or `partner`, for another organization's system. A component the solution builds has no kind. |
| `owner` | Who runs it, such as the agency's human resources office or the Office of Personnel Management. |
| `title` and `description` | A generic name, such as "Personnel and payroll system", never a product, and what it holds and is the authority for. |
| `entities` | The domain's records that the system is the authority for, if any. |

A system component sits in a layer of its own, `layer.systems`, after the integration layer, and carries no capabilities or requirements: the solution relies on it but doesn't change it. The interface components stay. Translating a decided action into a personnel action is work the solution does, so the requirement and the product that builds it, such as Logic Apps, belong to the interface, which connects to the system through an integration.

An implementation's binding for a system component either names a product, with its documentation, or sets `existing` and describes what the implementation keeps, such as "The agency's current personnel and payroll system". An existing binding needs no source. A `service` can't be replaced, so every implementation binds it as existing.

The system components that several domains use go in `data/shared.json` under `components`, beside the patterns and the position record. A domain keeps its own copy of the shared title, kind, owner and description, and the build fails if a copy drifts. The first shared systems are:

| System | Domains |
| --- | --- |
| Personnel and payroll system | Budget, Hiring, Investigations, Misconduct, Position management |
| Financial management system | Budget, Grants, Investigations |
| Position management system | Budget, Hiring |
| Payment service, such as Pay.gov | Appeals, Public records |

A system that only one domain uses, such as USAJOBS, FOIA.gov or a learning management system, stays in that domain. The staff directory, email and records management touch every domain but carry nothing a domain's requirements describe, so they wait for Part B, where the hosting makes them matter.

**Rules the build checks**

- A component with a kind is in the systems layer, has an owner and carries no capabilities or requirements. Every other component is in another layer and has both.
- Every system component has at least one integration, and no integration joins two system components.
- A binding can be existing only for a system component, and every binding of a service is existing. Any other binding cites product documentation.
- A shared system component's copy matches `data/shared.json`, and at least two domains hold it.

**In the viewer.** The Components map draws the systems layer last, and each system tile names its owner, or the product an implementation uses for it. A system component's Details shows its kind and owner. When a Process is chosen, the map also highlights the systems connected to the components that process relies on.

## Part B: the physical architecture of an implementation

The logical architecture stays the same for every implementation. The physical architecture belongs to the implementation and answers four questions:

- Where does each product run?
- Which components share a deployable unit, such as one Dataverse environment or one function app?
- Which trust boundaries does information cross?
- How does information reach each system component?

It adds three things to an implementation.

**Zones.** Each implementation places its parts in a fixed set of zones, so diagrams look alike across implementations. It gives each zone a label of its own.

| Zone | Holds | Example label |
| --- | --- | --- |
| `public` | What the public reaches over the internet | Power Pages sites |
| `cloud` | The implementation's own hosting | The agency's Power Platform tenant in GCC High |
| `provider` | Services someone else runs for the agency | OPM's USA Staffing, Login.gov |
| `agency` | The agency's network and its systems of record | Agency data center |
| `partner` | Other organizations' systems | A U.S. Attorney's Office |

**Nodes.** A node is a deployable unit: an app, a site, an environment, a function app, a database, a software-as-a-service tenant or a system the agency keeps. It has an `id`, a `title` and a `zone`. Its title says what it is, so it needs no kind. Each of the implementation's bindings gains a `node`, so every component runs on exactly one node, and the component-to-product mapping stays in one place.

**Connections.** A connection joins two nodes (`between`) and says how information crosses there (`method`), such as an API over HTTPS, a file each pay period over SFTP, a connector or Power Platform's on-premises data gateway. It names the logical `integrations` it carries. A connection that carries no integration is how a node reaches the data it shows, such as a site reading its tables, and the diagram draws it dashed. A system component kept as existing gets a node too, in the zone where it runs, since a payroll system can be in the agency's data center for one agency and a shared provider's cloud for another.

In the Oracle implementation of Position management, the personnel system is Oracle Fusion Cloud HCM itself, so the interface and the system sit on the same node and nothing crosses a boundary. That shows something the logical view can't: why that implementation needs less reconciliation.

**Hosting.** One sentence for the whole implementation, as `packs-v1` had: where it runs and the FedRAMP authorization its data needs. Environments (development, test, training and production) were the same for every implementation in `packs-v1`, so they belong in the data guide once, not in each implementation.

**Rules the build checks**

- Every implementation describes its deployment, with hosting, zones, nodes and connections, so implementations can be compared within a domain and across domains.
- Every binding names a node of its implementation, every node runs at least one component and connects to at least one other, and every zone the implementation labels holds a node.
- A connection joins two different nodes, no two connections join the same pair, and each integration it carries joins a component on one to a component on the other.
- Every logical integration between components on different nodes is carried by exactly one connection.
- A node in the `public` zone connects only to the implementation's own hosting, the `cloud` zone, so nothing on the internet reaches a provider's, the agency's or a partner's system directly. Login.gov is the one exception, because a site sends each person there to sign in.
- The diagram can be read: no line passes behind a node, no two lines run along each other and no two connection numbers overlap. When one does, reorder the nodes in a zone or the connections.

**In the viewer.** An implementation's page has two tabs. Products is the diagram of products it had before, and Deployment opens with the hosting sentence, then draws the zones as bands from the public at the top to partners at the bottom, with each zone's nodes side by side. Each node is a box listing its components, which open in Details as that implementation builds them, and each connection is a numbered line. Lines run in the gaps between bands and between nodes, and a line that skips a band runs down an empty slot or gap in it, so no line passes behind a box. A zone with more than five nodes wraps onto a second row in its band, with the nodes that connect to the zones above in the first row and those that connect to the zones below in the second, so the diagram stays about a thousand pixels wide. Within a zone, the nodes that connect sit next to each other where they can, and a node sits above or below the nodes it connects to where it can. A numbered list under the diagram gives each connection's method and the integrations it carries.

## A worked example: Investigations on Power Platform

Investigations was the second domain to get a deployment. The Office of Inspector General runs its own tenant, apart from the agency's, and its case file holds law enforcement information and the identities of people who report wrongdoing, so the tenant needs a FedRAMP High authorization.

| Node | Zone | Components |
| --- | --- | --- |
| Public website (Power Pages) | public | Hotline portal, Inspector General website |
| Partner portal site (Power Pages) | public | Partner portal |
| Model-driven apps (Power Apps) | cloud | Hotline, investigator and supervisor workspaces |
| Case file environment (Dataverse) | cloud | Case file |
| Identity environment (Dataverse) | cloud | Protected identities |
| Evidence environment (Dataverse) | cloud | Evidence store, evidence custody |
| Logic Apps | cloud | Tasks, reviews and approvals; letters; employee records interface |
| Function app (Azure Functions) | cloud | Complaint screening, agency data feeds |
| Power BI workspace | cloud | Investigative statistics, semiannual report |
| Copilot Studio agents | cloud | The complaint intake, fraud pattern monitoring, interview and evidence research, and report drafting assistants |
| Personnel and payroll system | provider | The agency's system, kept, run by its payroll provider |
| Financial management system | agency | The agency's system, kept |
| Employee relations case system | agency | The agency's system, kept |

Logic Apps reaches the personnel system by a nightly extract over SFTP, and the employee relations case system through its API and the on-premises data gateway. The Function app takes a nightly file of payments from the financial system over SFTP. The separate identity and evidence environments are nodes of their own, so the diagram shows the boundary that the implementation's consideration describes: the public website can add a complainant to the identity environment but can't read one back, and only staff granted the identity role reach it from the apps. Part A found a gap here: Investigations read employees' offices and grades from the personnel system with no interface for it, so it gained an Employee records interface.

With eight nodes in its hosting zone, Investigations was the first deployment whose band wraps onto a second row.

## What the other domains show

The other six domains got their deployments in format 0.40.0, which made a deployment part of every implementation. A few things only show once every domain has one.

- **Payroll sits with a provider everywhere.** Most agencies run personnel actions and pay through a federal shared service provider, so every implementation that keeps the agency's personnel and payroll system puts it in the `provider` zone and reaches it with a file over SFTP. Systems on the agency's own network, such as the financial management system, are reached through the on-premises data gateway, a private link or a file over SFTP.
- **Hiring with USA Staffing builds almost nothing.** One USA Staffing node runs twelve of its components, the agency's only hosting is its two AI agents, and it has no public zone, because USAJOBS is the applicant's way in and OPM runs it.
- **Misconduct keeps one environment.** Its case file and adverse action file share a Dataverse environment and rely on record-level security, where Investigations puts identities and evidence in environments of their own. The difference follows from what each holds: law enforcement information needs the harder boundary.
- **Custom builds keep the public away from the data.** In the Appeals design on AWS, the party portal and the public decisions site reach only the API gateway, never the case database or the document bucket.
- **Agents connect to what their tools name.** An agent's node connects to the data it reads and to the services its tools call, including government-wide ones such as Grants.gov, SAM.gov and FOIA.gov.

## Order of work

1. **Part A in every domain.** Done in format 0.37.0.
2. **Part B on one domain.** Done in format 0.38.0 for Position management, whose three implementations put the personnel system in two places: with a payroll provider, reached by a file each pay period, for Power Platform and USA Staffing, and on the same node as the register in Oracle.
3. **Part B in every implementation.** Done in format 0.40.0: all 14 implementations of the eight domains describe their deployments, and the build requires one.

## Questions to settle

- **How deep the physical model goes.** This design stops at deployable units and trust zones. Networks, subnets, regions, scaling and disaster recovery differ by agency more than by product, so a reference model can't say much about them that holds. The recommendation is to stop here.
- **Whether a system component needs a separate icon.** It shares the component icon and is told apart by its layer and its owner. A kind of its own can come later if systems get lost among the other components.
- **Whether system components need controls.** A control can already name any component, including a system, so none is needed yet.
