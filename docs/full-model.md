I think we're at a good point to start thinking of each reference model as a **collection of reusable architectural artifacts**, each with its own content, visualizations and relationships to other models.

Looking at what we've built, the Business and Technical models have a good foundation. Business Value, Functional and Experience have considerable room for expansion.

I'd suggest the following structure. Items marked **✓** already have dedicated views in the library.

*Update, December 13, 2026: this outline first included Delivery and Commercial Reference Models. The library no longer includes them. Delivery plans, staffing, estimates, pricing and contracts depend on who does the work, so they are left to each implementor.*

## 1. Business Reference Model

*How does the organization operate?*

<table>
  <tr><th>Content area</th><th>What it would capture</th></tr>
  <tr><td>Domain overview</td><td>Mission, scope, terminology and operating environment</td></tr>
  <tr><td>Value streams</td><td>How the organization delivers value from beginning to end</td></tr>
  <tr><td>Capability map ✓</td><td>Hierarchical business capabilities</td></tr>
  <tr><td>Process hierarchy</td><td>Processes, subprocesses, activities and tasks</td></tr>
  <tr><td>Process swimlanes ✓</td><td>Responsibilities and handoffs</td></tr>
  <tr><td>Persona catalog</td><td>Roles, responsibilities, goals and pain points</td></tr>
  <tr><td>Use case catalog</td><td>Common business scenarios and their outcomes. Merged into requirements in 0.23.0.</td></tr>
  <tr><td>Business challenges</td><td>Recurring operational problems and their causes</td></tr>
  <tr><td>Business rules</td><td>Policies and decisions that govern the work</td></tr>
  <tr><td>Business information model</td><td>The information people create, exchange and consume</td></tr>
  <tr><td>Operating model</td><td>Organizational responsibilities, governance and decision authority</td></tr>
  <tr><td>Domain variations</td><td>How different agencies implement the same business functions</td></tr>
</table>

**Particularly interesting for Appeals:** A lifecycle diagram showing how an appeal, its individual issues and its associated work progress through different states.

## 2. Business Value Reference Model

*Why should an organization invest in improving this area?*

<table>
  <tr><th>Content area</th><th>What it would capture</th></tr>
  <tr><td>Outcome map</td><td>Mission outcomes and the result and driver measures that show progress toward them</td></tr>
  <tr><td>Value driver tree</td><td>How improvements contribute to business value</td></tr>
  <tr><td>KPI catalog</td><td>Definitions, formulas, data sources and measurement frequency</td></tr>
  <tr><td>Value opportunities</td><td>Where technology or process improvements could create benefits</td></tr>
  <tr><td>Benefit calculation models</td><td>Reusable formulas and adjustable assumptions</td></tr>
  <tr><td>Baseline assessment</td><td>Information needed to establish current performance</td></tr>
  <tr><td>Benefits realization roadmap</td><td>When benefits should appear and who verifies them</td></tr>
  <tr><td>Investment analysis</td><td>Costs, benefits, payback and sensitivity scenarios</td></tr>
  <tr><td>Maturity assessment</td><td>Characteristics of increasingly effective operations</td></tr>
</table>

I'd especially like to see a **value driver tree** that a reader can explore visually.

```plaintext
Improve timely resolution of appeals
│
├── Reduce case preparation time
│   ├── Automated document classification
│   ├── Record completeness checks
│   └── Evidence indexing
│
├── Reduce avoidable rework
│   ├── Consistent business rules
│   ├── Decision quality checks
│   └── Citation validation
│
└── Improve workload distribution
    ├── Skills-based assignment
    ├── Queue visibility
    └── Capacity forecasting

```

Each branch could connect to capabilities, requirements, measures and benefit calculations.

## 3. Functional Reference Model

*What must a solution enable people to do?*

<table>
  <tr><th>Content area</th><th>What it would capture</th></tr>
  <tr><td>Functional decomposition</td><td>Major functional areas and their supporting features</td></tr>
  <tr><td>Requirements catalog</td><td>Reusable functional requirements</td></tr>
  <tr><td>User story map</td><td>User activities, tasks and supporting stories</td></tr>
  <tr><td>Decision tables</td><td>Conditions, business rules and expected results</td></tr>
  <tr><td>Lifecycle and state models</td><td>Valid states, transitions and triggering events</td></tr>
  <tr><td>Workflow definitions</td><td>Routing, approvals, assignments and escalations</td></tr>
  <tr><td>Roles and permissions matrix</td><td>Who can perform each business action</td></tr>
  <tr><td>Notifications catalog</td><td>Events, recipients, channels and message content</td></tr>
  <tr><td>Reporting catalog</td><td>Operational reports, dashboards and analytical needs</td></tr>
  <tr><td>Acceptance criteria</td><td>Conditions that demonstrate expected behavior</td></tr>
  <tr><td>Traceability matrix</td><td>Connections from business needs through requirements and tests</td></tr>
</table>

For Appeals, the **roles and permissions matrix** could be especially useful.

<table>
  <tr><th>Action</th><th>Clerk</th><th>Analyst</th><th>Board member</th><th>Appellant</th></tr>
  <tr><td>Submit an appeal</td><td>✓</td><td></td><td></td><td>✓</td></tr>
  <tr><td>Register a case</td><td>✓</td><td></td><td></td><td></td></tr>
  <tr><td>Prepare the record</td><td>✓</td><td>✓</td><td></td><td></td></tr>
  <tr><td>Review evidence</td><td></td><td>✓</td><td>✓</td><td></td></tr>
  <tr><td>Authorize a decision</td><td></td><td></td><td>✓</td><td></td></tr>
  <tr><td>View an issued decision</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>
</table>

*Illustrative permissions for a reference design. Individual boards would define their own access policies.*

## 4. Technical Reference Model

*How could the solution be architected?*

I'd organize this into three distinct groups.

### Logical architecture

- Architecture layers ✓
- System context diagram
- Logical component architecture
- Entity relationships ✓
- Data flows ✓
- Integration architecture
- Event and messaging model
- Information lifecycle and retention
- Identity and access architecture
- Security and privacy architecture
- Nonfunctional requirements
- Operational and monitoring architecture

### Architecture patterns

A reusable catalog of approaches to recurring design problems.

- Case management
- Document and records management
- Workflow orchestration
- Rules engines
- Search and knowledge management
- Correspondence management
- Digital signatures
- Reporting and analytics
- AI-assisted processing and human review
- Legacy system modernization

### Vendor implementation models

- Microsoft implementation ✓
- AWS implementation ✓
- Additional vendor implementations
- Product capability mappings
- Deployment architectures
- Implementation considerations
- Architecture decision records
- Platform limitations and trade-offs

The logical architecture would remain the common foundation for every vendor implementation.

## 5. Experience Reference Model

*What would using the solution feel like?*

<table>
  <tr><th>Content area</th><th>What it would capture</th></tr>
  <tr><td>Persona journeys</td><td>Goals, actions, touchpoints and experiences</td></tr>
  <tr><td>Service blueprints</td><td>Connections between customer interactions, staff work and supporting systems</td></tr>
  <tr><td>Information architecture</td><td>Navigation, workspaces and content organization</td></tr>
  <tr><td>Screen inventory</td><td>The screens typically needed by each role</td></tr>
  <tr><td>Screen flows</td><td>How users move through a task</td></tr>
  <tr><td>Wireframes</td><td>Vendor-neutral interface designs</td></tr>
  <tr><td>Interactive demonstrations ✓</td><td>Working examples of common tasks</td></tr>
  <tr><td>Dashboard gallery</td><td>Role-specific operational views</td></tr>
  <tr><td>Design patterns</td><td>Reusable interaction patterns</td></tr>
  <tr><td>Accessibility considerations</td><td>Inclusive design needs and evaluation criteria</td></tr>
  <tr><td>Demonstration scenarios</td><td>Fictional data, walkthroughs and talking points</td></tr>
</table>

This could eventually become one of the most compelling parts of the library. Imagine opening the Appeals domain and choosing to explore the experience as an appellant, docket clerk, analyst or board member.

---

## How this could appear in the navigation

I would also start grouping related content within each model as the library grows.

```plaintext
▾ Business
    Overview
    Value streams
    Capability map
    Processes
    Process swimlanes
    Personas
    Use cases
    Operating model
    Domain variations

▾ Business Value
    Overview
    Outcome map
    Value driver tree
    KPI catalog
    Benefit calculator
    Benefits realization

▾ Functional
    Overview
    Functional decomposition
    Requirements
    User story map
    Decision tables
    Lifecycle models
    Permissions matrix
    Traceability matrix

▾ Technical
    Overview
    Logical architecture
    Architecture patterns
    Data model
    Integrations
    Data flows
    Security and privacy
    Vendor implementations

▸ Experience

```

## The most important design principle

Every new content area should strengthen the relationships between the models.

For example, a single business need in Appeals could be explored through all five.

<table>
  <tr><th>Model</th><th>Related content</th></tr>
  <tr><td>Business</td><td>Reduce the time required to prepare an appeal for review.</td></tr>
  <tr><td>Business Value</td><td>Measure preparation hours per case and estimate recovered capacity.</td></tr>
  <tr><td>Functional</td><td>Automatically identify, classify and index submitted evidence.</td></tr>
  <tr><td>Technical</td><td>Document processing, search, metadata and workflow services.</td></tr>
  <tr><td>Experience</td><td>Interactive evidence preparation workspace.</td></tr>
</table>

**That connected structure is where I think the real value of this library lies.** Architect Studio could eventually traverse those relationships, select applicable content, identify gaps and assemble a coherent solution design from the reference library.
