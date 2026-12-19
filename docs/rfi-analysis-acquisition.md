# Testing acquisition against real procurements

The [Federal acquisition](../data/federal-acquisition.json) model follows a buy from the program’s purchase request to the award. Its work: the contract specialist researches the market, the small business specialist recommends a set-aside, and the contracting officer approves a plan with milestones. The solicitation is reviewed, issued and amended, evaluators rate the proposals, and the source selection authority decides. The contracting officer then checks responsibility, signs the award, sends the notices, debriefs offerors and answers protests. It was written from the FAR’s rules on each step, OMB’s definition of procurement administrative lead time and GAO’s bid protest report for fiscal year 2025. This test reads two documents item by item, one federal and one from a state:

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product, not the work. No domain model should hold these.

We read both documents before changing the model, so their verdicts describe the model as it was first written. A contract writing system covers a contract’s whole life, so we scored Treasury’s items after award against the [Contract administration](../data/federal-contracts.json) domain, which starts where this one ends. Where they land there, the table says so.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| [Department of the Treasury, Contract Writing System Recompete, RFI 2099AC27N00004](https://sam.gov/opp/b9980157aa8e4b2b93cae859fe7d068f/view), Technical Exhibit 1 (October 2026) | 360 | 71 | 25 | 4 | 260 |
| [Arkansas Office of State Procurement, Statewide Procurement Support Services, S000000411](https://sas.arkansas.gov/wp-content/uploads/S000000411-Statewide-Procurement-Support-Services-Revised-081525-.pdf), sections 2.3 to 2.5 (issued July 16, 2025, revised August 15, 2025) | 22 | 7 | 12 | 3 | 0 |
| **Total** | **382** | **78** | **37** | **7** | **260** |

Treasury is replacing the contract writing system its bureaus use for requisitions, solicitations, awards, modifications and closeout. Its technical exhibit lists 360 requirements, most of them about the product: line items, accounting strings, numbering, roles, hosting and the links to Oracle and SAP. Arkansas wants contractors to do procurement work for state agencies. Sections 2.3 to 2.5 describe the work before a solicitation: planning the procurement, researching the market and estimating the cost. Those sections describe the work itself, so none of their items is Platform.

The core of the model held. Treasury’s requisition, solicitation and award items mostly land on existing requirements, records and controls, and so do its items after award in Contract administration. The gaps fall in six places:

- The review of the statement of work and the estimate before research starts.
- Price analysis, which the model didn’t have at all.
- Orders under existing contracts, which the model left out, and awards to more than one contractor.
- Contractors who help write the requirement and then want to compete for it.
- Reviews of large solicitations and awards beyond counsel’s.
- FAR changes that take effect while a solicitation is open.

## What we changed

- **The statement of work and the estimate.** A new requirement, req.scope, has the contract specialist review both with the program manager before research starts. Each comment names a requirement that is unclear, costs more than it adds or lacks a quality standard, or an estimate that doesn’t say how it was built. The program manager now states the estimate’s basis and can name suggested sources. The program manager can also amend the request after sending it or withdraw it during planning. A request can also arrive from the financial system where the agency enters requisitions there (Treasury 0106, 0107, 0109 and 0111, Arkansas 2.3B, 2.3D.1 to 2.3D.4 and 2.5B).
- **Price analysis.** A new step, Analyze prices, and a requirement, req.price, have the contract specialist compare each price with the other offers, prices paid before, the government’s estimate and the market research, and record whether it is fair and reasonable. For a cost-reimbursement contract, a cost realism analysis sets each offeror’s probable cost, which is what the decision weighs. A new Price analysis screen holds the work, and the domain now cites FAR 15.404-1 (Arkansas 2.4B and 2.4C).
- **Orders and multiple awards.** A new process, Place an order, has three steps. The contracting officer asks every holder of a multiple-award contract or schedule for a quote, or records the exception. Holders quote in the offeror portal. The contracting officer then places the order within the contract’s scope, period and maximum value and tells the other holders. Its three requirements, req.fair, req.quote and req.order, follow FAR 16.505, and a new Order record and two screens carry them. The plan now says whether to buy through an existing contract and whether to make one award or several, citing FAR 16.504. The decision can select more than one proposal. After the test, the same process took in purchases at or below the simplified acquisition threshold and calls under blanket purchase agreements, in req.simple, citing FAR part 13 (Treasury 0143, 0147, 0150, 0172, 0174, 0175 and 0177 to 0182, Arkansas 2.4A.7).
- **Contractors who wrote the requirement.** The conflict of interest requirement now records a support contractor that helped write the statement of work or the estimate, and flags a proposal from it. Under FAR 9.505-2 such a contractor may not compete, with three exceptions (Arkansas 2.5C and 2.5D).
- **Reviews beyond counsel.** Above a threshold the agency sets, its contract review board, where it has one, reviews the solicitation and clears the award before signature (Treasury 0048, Arkansas 2.3C).
- **Market risks and codes.** Market research now records the risks in the market and among the likely sources, with the data each comes from. It also sets the product and service code and the industry code, whose size standard decides which firms count as small (Treasury 0032 and 0033, Arkansas 2.4A.5 and 2.4A.6).
- **Minimum qualifications.** A solicitation can set minimum qualifications offerors must meet, as pass-fail factors (Arkansas 2.3E).
- **FAR changes during a solicitation.** When a FAR change takes effect while a solicitation is open, the workspace lists the open solicitations it affects. The contracting officer then decides whether to amend each one, as FAR 1.108(d) allows (Treasury 0131 and 0132).
- **Assigning the work.** The chief of the contracting office assigns each complete request to a contract specialist and a contracting officer, and can reassign it (Treasury 0103 and 0248).
- **A drafting assistant.** A third agent, the solicitation drafting assistant, drafts the instructions, the evaluation factors and the clause list from the approved plan, and flags work no factor evaluates. The contract specialist accepts, changes or rejects each section. Its value model counts the time saved drafting against a new driver measure, solicitations issued by their milestone (Treasury 0141).
- **The conformed copy.** In Contract administration, each modification now produces a conformed copy of the contract with every change so far (Treasury 0207).

The same work made SAM.gov and CPARS shared systems in `data/shared.json`. Grants, Contract administration and Acquisition each held their own copy of SAM.gov, and the last two held CPARS. Each domain now keeps the shared title, owner and description.

## What we left out

- **AI that evaluates proposals.** Treasury asks for an AI platform that “performs Procurement evaluations” (0141). The model keeps evaluation with people: the compliance assistant checks proposals against the instructions and never rates one, and the drafting assistant never sets a factor.
- **Interagency agreements.** An agreement in which another agency does the work or buys for this one has its own rules, forms and funding, and it is no part of a competitive acquisition (Treasury 0183, 0184 and 0208).
- **Purchase cards.** As in the Contract administration test, purchase card buys are left out (Treasury 0232).
- **The platform.** Line items and sub-line items, accounting strings and Treasury account symbols, code lists, document numbering, clause library upkeep, roles, warrants as settings, hosting, migration, reports and support describe the product. They make up 260 of Treasury’s 360 items.

## Treasury, item by item

Technical Exhibit 1 numbers its requirements RQT0001 to RQT0360, and the table drops the prefix. It marks each one Mandatory or Value Added, which doesn’t change its verdict. Runs of items with the same verdict share a row.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 0001–0005 | Links to Oracle and SAP, 8,500 users, sign-in, reporting tools, database access, file transfers | Platform | 5 items |
| 0006–0018 | Hosting, disaster recovery, test instances, maintenance windows, middleware, network access and capacity | Platform | 13 items |
| 0019–0023 | Section 508, contingency plans, OMB Circular A-123 and NIST authorization | Platform | 5 items |
| 0024 | Automated connections to FPDS, SAM.gov, the document system and Treasury’s approval system | Fits | component.govwide |
| 0025–0028 | Help desk, tickets, hours and a customer service manager | Platform | 4 items |
| 0029–0031 | Code lists for contract types, solicitation methods and the extent of competition | Platform | 3 items |
| 0032–0033 | Product and service codes and NAICS codes | Awkward | No code on the acquisition. Now on the acquisition, set in req.research. 2 items |
| 0034–0040 | Funding status codes, address codes and standard text | Platform | 7 items |
| 0041 | Vendor details, including the unique entity identifier | Fits | The offeror record |
| 0042–0043 | Vendor search, and locking vendor data once invoices post | Platform | 2 items |
| 0044 | The contracting officer’s determination of business size | Fits | The offeror record |
| 0045–0047 | Overriding size, splitting funds by line, checking out documents | Platform | 3 items |
| 0048 | Review and approval of pre-award and award documents | Awkward | Only counsel reviewed, and only the solicitation. Now a contract review board in req.legal and req.award |
| 0049 | Electronic signatures on award documents | Fits | control.authority, req.correspond |
| 0050 | Concurrent bulk modifications | Platform |  |
| 0051 | A portal for exchanges with vendors at every stage | Fits | component.portal, req.question |
| 0052–0055 | Document numbering | Platform | 4 items |
| 0056–0057 | Sending documents to the financial system and using its values | Fits | component.financeif. 2 items |
| 0058 | Every document linked back to its requisition | Fits | The acquisition file and its records |
| 0059 | FAR standard forms filled from the data | Platform |  |
| 0060–0061 | Procurement instrument identifiers for awards and modifications | Fits | The award record; Contract administration’s modifications. 2 items |
| 0062 | Checking required fields and available funds | Fits | req.request, req.award |
| 0063–0070 | Validation messages, holding, correcting, cancelling and deleting documents, document status | Platform | 8 items |
| 0071 | Who changed a document’s status and when | Fits | control.history |
| 0072–0074 | Reopening documents, queries and result limits | Platform | 3 items |
| 0075 | Status from creation to closeout | Fits | life.acquisition |
| 0076 | Indexing imported files | Platform |  |
| 0077 | Every version kept | Fits | control.history |
| 0078 | A summary of a modification’s changes | Fits | Contract administration, req.modify |
| 0079–0093 | Approval levels and rules, comments, locks, spell check, project accounting and the home page | Platform | 15 items |
| 0094–0095 | Each user’s requisitions and tasks on the home page | Fits | req.task, screen.queue. 2 items |
| 0096 | Regulatory databases on the home page | Platform |  |
| 0097 | Marking attachments as sensitive | Fits | control.sourceinfo |
| 0098–0099 | Purpose codes and ZIP+4 codes | Platform | 2 items |
| 0100 | The requisition’s header data | Fits | The purchase request record |
| 0101 | Requisition line items | Platform |  |
| 0102 | The requestor | Fits | The purchase request record |
| 0103 | Assigning and reassigning requisitions to buyers | Awkward | The record named a specialist, but no one assigned one. Now in req.task |
| 0104 | Supporting documents on the requisition | Fits | req.request |
| 0105 | Several accounting lines per line item | Platform |  |
| 0106 | Amending a requisition after approval | Awkward | No change after sending. Now in req.request |
| 0107 | Cancelling a requisition until award | Awkward | Cancelling only after the solicitation was issued. Now move.acquisition.withdraw |
| 0108 | Closing the requisition at award | Fits | life.acquisition |
| 0109 | Suggested sources on the requisition | Awkward | Sources only in research. Now in req.request |
| 0110 | Telling the requestor of the award | Fits | req.request |
| 0111 | Requisitions that arrive from the financial system | Awkward | The request came only from the program workspace. Now in req.request |
| 0112 | Updating the requisition’s status in the financial system | Fits | component.financeif |
| 0113–0116 | Solicitation templates, dates, FAR clause packages and agency clauses | Fits | req.draft, the solicitation record. 4 items |
| 0117 | Preventing duplicate clauses | Platform |  |
| 0118 | Solicitation amendments | Fits | req.amend |
| 0119 | The solicitation’s sections | Fits | req.draft |
| 0120 | Correspondence while a solicitation is protested | Fits | req.protest, req.correspond |
| 0121–0124 | Keeping the clause library current and editable | Platform | 4 items |
| 0125 | Automatic clause selection | Fits | req.draft adds clauses from the plan |
| 0126–0130 | Clause text, statuses, retiring clauses and loading FAR changes within 10 days | Platform | 5 items |
| 0131–0132 | Accepting or rejecting changed and new clauses for documents in progress | Awkward | Nothing for an open solicitation. Now in req.amend. 2 items |
| 0133–0136 | Clause lists, fill-ins, templates and full text | Platform | 4 items |
| 0137 | Flagging missing or invalid clauses | Fits | req.draft |
| 0138–0140 | Clause effective dates, automatic packages and Treasury’s approval system | Platform | 3 items |
| 0141 | AI help with drafting, guided prompts and evaluations | Awkward | No drafting assistant. Now the solicitation drafting assistant. Evaluation is left to people |
| 0142 | Milestones, workflow, stored communications and notices from planning to after award | Fits | req.plan, req.task, req.correspond |
| 0143 | Purchase orders, contracts, IDIQ contracts, orders, BPAs and interagency agreements | Awkward | A new contract only. Now orders in process.order |
| 0144–0146 | Numbering by award type, line items and copying awards | Platform | 3 items |
| 0147 | One solicitation to several requisitions, several awards to one requisition | Awkward | One award per acquisition. Now multiple awards in req.plan and req.decide |
| 0148–0149 | The award’s terms, clauses and attachments | Fits | req.award, component.file. 2 items |
| 0150 | Several awards from one solicitation | Awkward | As 0147 |
| 0151–0159 | Attachments and line-item mapping | Platform | 9 items |
| 0160 | No award to a vendor whose registration has expired | Fits | req.responsible |
| 0161 | Overriding an expired registration | Platform |  |
| 0162 | No award without available funds | Fits | req.award |
| 0163 | Tolerance between the award and the requisition | Platform |  |
| 0164–0166 | The COR and backup, the contract administrator, the maximum value | Fits | Contract administration. 3 items |
| 0167 | Reporting the award to FPDS | Fits | req.award |
| 0168–0171 | FPDS fields, logs and history | Platform | 4 items |
| 0172 | Linking orders to their contracts | Awkward | As 0143 |
| 0173 | Versions kept when a contract is modified | Fits | control.history, Contract administration |
| 0174–0175 | IDIQ minimum and maximum quantities, and warning when an order passes them | Awkward | As 0143. Now in req.order. 2 items |
| 0176 | Funded and unfunded amounts | Fits | Contract administration, req.approve-invoice |
| 0177–0182 | Purchase orders, BPAs and BPA calls, and changes to them | Awkward | As 0143. Purchases below the simplified acquisition threshold, now req.simple. 6 items |
| 0183–0184 | Interagency agreements and changes to them | Nowhere | Left out. 2 items |
| 0185–0188 | Modifications, options, new end dates and values | Fits | Contract administration, req.modify and req.option. 4 items |
| 0189 | Concurrent modifications | Platform |  |
| 0190–0193 | Payment terms and the closeout process, checklist and documents | Fits | Contract administration, req.modify and req.closeout. 4 items |
| 0194–0195 | Deleting files before approval, awards without a requisition | Platform | 2 items |
| 0196 | No deleting documents after award | Fits | control.history |
| 0197–0199 | Approving officials, warrant levels and approvals by warrant | Fits | control.authority. 3 items |
| 0200 | Comments on documents | Platform |  |
| 0201–0202 | Electronic signatures, and the contractor’s signature | Fits | control.authority; Contract administration, req.modify. 2 items |
| 0203 | Notices of expiring options, ending periods, milestones and ceilings | Fits | req.task; Contract administration, req.option |
| 0204–0205 | The award notice and who receives it | Fits | req.award. 2 items |
| 0206 | The distribution list | Platform |  |
| 0207 | A conformed copy that includes every change | Awkward | Contract administration had none. Now in its req.modify |
| 0208 | Interagency agreements as a document type | Nowhere | Left out |
| 0209–0230 | The interagency agreement’s fields, text, routing and funding changes | Platform | 22 items |
| 0231 | Invoice information from the financial system | Fits | Contract administration, req.approve-invoice |
| 0232 | Purchase card orders | Nowhere | Left out |
| 0233–0247 | User accounts, sign-in, lockouts and sessions | Platform | 15 items |
| 0248 | Assigning and reassigning the buyer on a requisition | Awkward | As 0103 |
| 0249–0250 | Reassigning a document’s entity or owner | Platform | 2 items |
| 0251 | Changing the buyer on an award | Fits | Contract administration, req.task |
| 0252–0270 | Administrator overrides, entities, roles, numbering and custom fields | Platform | 19 items |
| 0271 | Contracting officers’ warrant limits | Fits | control.authority |
| 0272–0278 | Setting up warrant levels | Platform | 7 items |
| 0279–0280 | Refusing a contracting officer whose warrant is too small | Fits | control.authority. 2 items |
| 0281 | Approving after the warrant level is set | Platform |  |
| 0282 | Every award reported | Fits | req.award |
| 0283–0290 | SAM.gov settings, the micro-purchase threshold, field names and the originating office | Platform | 8 items |
| 0291 | Vendor information from SAM.gov in real time | Fits | req.responsible, component.govwide |
| 0292–0334 | Signature settings, line items, Treasury account symbols, templates, custom fields and year-end rollover | Platform | 43 items |
| 0335 | Sending obligations to the financial system | Fits | component.financeif |
| 0336 | A daily data feed | Platform |  |
| 0337 | Invoices paid, from the financial system | Fits | Contract administration, req.approve-invoice |
| 0338–0349 | Data migration, record layouts and workflow routing | Platform | 12 items |
| 0350 | Alerts before a contract expires | Fits | req.task; Contract administration, req.option |
| 0351–0360 | Interface controls, review-only routing, reports and dashboards | Platform | 10 items |
## Arkansas, item by item

Sections 2.3 to 2.5 letter their items, and some letters have numbered parts. The table labels each part on its own, such as 2.3D.1.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 2.3A | Advice on strategy: approaches, risks, methods, competition, sources, cost and milestones | Fits | req.plan |
| 2.3B | Review and help develop statements of work | Awkward | Only the program wrote it. Now req.scope |
| 2.3C | Review solicitations and recommend amendments | Awkward | Only counsel reviewed. Now a contract review board in req.legal |
| 2.3D.1 | Recommend changes so the work gets the best value at fair prices | Awkward | As 2.3B |
| 2.3D.2 | Remove requirements that aren’t cost-effective | Awkward | As 2.3B |
| 2.3D.3 | Improve quality without adding cost | Awkward | As 2.3B |
| 2.3D.4 | Describe quality standards | Awkward | As 2.3B |
| 2.3E | Recommend minimum qualifications for offerors | Awkward | Only rated factors. Now pass-fail qualifications in req.draft |
| 2.4A.1 | Research suppliers and compare their services and costs | Fits | req.research |
| 2.4A.2 | A report for the plan and the solicitation | Fits | req.research |
| 2.4A.3 | Advice on every element of the research | Fits | req.research |
| 2.4A.4 | Research existing government-wide contracts | Fits | req.research, vehicles |
| 2.4A.5 | Regulatory or political risks to the market | Awkward | The report had no risks. Now in req.research |
| 2.4A.6 | Third-party risk data on likely suppliers | Nowhere | Now in req.research |
| 2.4A.7 | Cost and benefit of one award against several | Awkward | The plan didn’t say. Now in req.plan |
| 2.4B | Cost and price analysis | Nowhere | Now req.price |
| 2.4B.1 | Estimated costs and prices for the work | Fits | req.request, the estimate |
| 2.4C | Whether proposed cost estimates are realistic | Nowhere | Now cost realism in req.price |
| 2.5A | An independent government cost estimate | Fits | req.request |
| 2.5B | Unbiased, realistic estimates | Awkward | Nothing asked how the estimate was built. Now req.request and req.scope |
| 2.5C | An estimator with no interest in the contract | Awkward | Declarations covered only the evaluators. Now in req.conflict |
| 2.5D | An estimator that can’t compete for the work | Awkward | As 2.5C |

## Sources

- Department of the Treasury, [Contract Writing System Recompete, RFI 2099AC27N00004](https://sam.gov/opp/b9980157aa8e4b2b93cae859fe7d068f/view), with Technical Exhibit 1, Contract Writing System Requirements, October 2026.
- Arkansas Department of Shared Administrative Services, Office of State Procurement, [Statewide Procurement Support Services, S000000411](https://sas.arkansas.gov/wp-content/uploads/S000000411-Statewide-Procurement-Support-Services-Revised-081525-.pdf), issued July 16, 2025 and revised August 15, 2025.
- [FAR 15.404-1, Proposal analysis techniques](https://www.acquisition.gov/far/15.404-1), [FAR 9.505-2, Preparing specifications or work statements](https://www.acquisition.gov/far/9.505-2), [FAR 16.504, Indefinite-quantity contracts](https://www.acquisition.gov/far/16.504), [FAR 16.505, Ordering](https://www.acquisition.gov/far/16.505) and [FAR 1.108, FAR conventions](https://www.acquisition.gov/far/1.108), cited for the changes.
