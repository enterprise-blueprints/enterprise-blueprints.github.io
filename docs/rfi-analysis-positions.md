# Testing position management against real procurements

The [federal position management and classification](../data/federal-positions.json) model has two halves. The classification half was tested against four procurements in [rfi-analysis-classification.md](rfi-analysis-classification.md). This test covers the other half: the staffing plan, requests for new and changed positions, the structure review, funding, the board, the position register, vacancy reviews and reconciling the register with the personnel system. We mapped two procurements onto it, item by item, with the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product, not the work. No domain model should hold these.

The verdicts describe the model before this test, but after two changes we made just before it: Hiring's request now starts only from a position the register has released for filling, and Budget costs each program's positions from the register. Neither procurement was read before the model was written.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| [Office of Personnel Management, Federal HRIT Modernization, second RFI FHRITM250001](https://sam.gov/opp/1ce407dde4644e1c98fc3323b35b045e/view), draft performance work statement, Appendix A, area A1.3 Position Management (September 2025) | 18 | 6 | 8 | 3 | 1 |
| [Alameda County, Position Request System, RFP 902233, Exhibit C Business Requirements](https://www.acgov.org/gsaapp/purchasing/bidContent_ftp/rfpDocs/2649_902233-Exhibit-C-Business-Requirements.pdf) (undated) | 24 | 9 | 7 | 4 | 4 |
| **Total** | **42** | **15** | **15** | **7** | **5** |

The two documents test the model from opposite ends. OPM is buying one human capital platform for the whole federal government, so its position management area is short and broad: plans tied to the budget, positions that can't be recruited for until they are approved and funded, hierarchies, vacancies, history and a link to the USA Staffing description library. Alameda County is replacing the system its departments use to ask for position changes, so it describes the requests in detail: eight kinds, four approval routes, two approving bodies, effective dates, a nightly feed to PeopleSoft and a real-time link to the budget system.

The core of the model fits both. A request goes through review, funding and a board decision, the register holds the approved positions, vacant positions are reviewed before they are filled, and the register and the personnel system are kept in step. OPM's first item asks for exactly the link we had just built: an unapproved or unfunded position can't move into recruitment. The misses fall into four groups. The model handled **one position per request**, while both documents expect a request for several identical positions or a whole reorganization. It had **one route** for every request, while Alameda sends funding changes to the budget office alone and location changes to no one. It had **no funded hours** on a position, so it couldn't add funding to a half-time position or move hours between positions. And it had **no effective dates**, so a position abolished from next year couldn't be held until then. OPM also expects the register to live with **known mismatches**, such as an employee on a career ladder below the position's grade, rather than treat every one as an error.

## What we changed

- **Several positions and reorganizations.** req.request now covers several positions with the same organization, series and grade in one request, and a reorganization request moves a group of positions and organizations together. Each is reviewed, funded and decided once (OPM 8, Alameda 1 and 7).
- **Routes by kind.** The kind of request now sets its route. New positions, moves between organizations and reorganizations get a structure review, a funding check and the board. A change in funded hours goes only to the budget analyst, and a change of title or location within the organization goes only to the specialist. The manager can change or withdraw a request until the first reviewer starts. The Request record gains its route and when it was withdrawn (Alameda 5, 9 and 12).
- **Funded hours.** A position now records the full-time equivalents it is funded for and its location. req.funding confirms funding for part of a full-time equivalent, and a request can move funded hours from one position to another within a program (Alameda 2 and 8, OPM 11).
- **Effective dates.** Every request names the pay period it should take effect, and req.establish applies an approved change on its effective date. A position abolished from a later date stays in the register but can't be released for filling before then (Alameda 3, 17 and 19).
- **Known mismatches.** req.reconcile now records an expected difference as an exception with a reason and an end date: an employee on a career ladder below the position's grade, two employees overlapping during a handover, or one employee in two part-time positions. The register reminds the specialist when an exception ends, and the Position register screen lists them (OPM 6, 9 and 14).
- **Drug testing.** req.risk now records whether a position is designated for random drug testing, and the designation goes to the staffing system with the risk level (OPM 18).
- **The shape of the workforce.** req.progress now reports supervisory ratios and grade distribution by organization with each quarter's results (OPM 7).

## OPM, item by item

Area A1.3 of the draft work statement's Appendix A lists 18 requirements for position management. The work statement crosswalks them to OPM's Human Capital Business Reference Model.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 1 | Tie workforce plans to the budget, connect position approval to filling, and keep unapproved or unfunded positions out of recruitment | Fits | req.plan, req.ceiling, req.vacancy, Hiring's req.request |
| 2 | Plan at the position level over the current, budget and future years, by role and position type | Awkward: the plan and ceiling cover this year and next only. | req.plan, req.ceiling |
| 3 | Describe the current and future workforce, with the skills each needs, find skill gaps and track plans to close them | Nowhere: competency and skill gap planning is left out. | |
| 4 | Group records by funding source, position type and funding year, and realign many at once | Awkward: each position has its funding, but nothing changed many at once. Fixed by reorganization requests. | req.request, req.funding |
| 5 | Succession planning against each position's requirements | Nowhere: talent management is left out. | |
| 6 | Track employees whose position conflicts with their record, such as a GS-12 in a GS-13 position, with alerts | Awkward: every mismatch was a difference to settle. Fixed. | req.reconcile |
| 7 | Report the funding and approval status of positions and vacancies, with workforce trends down to the team | Awkward: the quarterly report covered hires and ceilings, not supervisory ratios or grades. Fixed for those two. Demographics and turnover are left out. | req.progress |
| 8 | Update many positions at once during a reorganization | Nowhere: one position per request. Fixed. | req.request |
| 9 | Let more than one employee occupy a position for a time | Awkward: the register assumed one employee. Fixed as an exception. | req.reconcile |
| 10 | Bring the title, series, grade, clearance, bargaining unit and FLSA status from the USA Staffing description library | Fits | integration.classified, impl.usa-staffing |
| 11 | Associate several positions with one manpower authorization | Awkward: funding was confirmed per request, with no funded hours on the position. Fixed in part by funded hours. | req.funding |
| 12 | Manage organization and position approvals within the reporting structure and agency rules | Fits | req.structure, req.board, control.access |
| 13 | Hierarchies of positions and organizations, with reporting relationships | Fits | Organization and Position records |
| 14 | Concurrent employment in two positions | Awkward, as item 9. Fixed as an exception. | req.reconcile |
| 15 | Monitor vacant positions and find those to inactivate or abolish | Fits | req.vacancy |
| 16 | Keep position history | Fits | control.history, life.position |
| 17 | Export position, employee, salary and personnel action data for a manager's organization | Platform | |
| 18 | Identify positions that require drug testing | Awkward: the designation held risk and sensitivity only. Fixed. | req.risk |

## Alameda County, item by item

The exhibit describes the county's Position Request System, which sends approved changes to PeopleSoft each night and to the budget system as soon as the county administrator's analyst approves. We scored each kind of request, each rule and each report group once.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 1 | A request to add several positions with the same attributes, approved by the budget analyst, then reviewed by human resources for the Civil Service Commission | Awkward: one position per request. Fixed. | req.request, req.funding, req.board |
| 2 | Add funded hours to a position budgeted below one full-time equivalent | Nowhere: positions had no funded hours. Fixed. | req.funding |
| 3 | Delete positions or funded hours, with a position frozen until a delete dated next year takes effect | Awkward: abolishing had no effective date. Fixed. | req.request, req.establish |
| 4 | Charge a filled position's pay to a different account, such as a grant, without approval | Nowhere: labor cost distribution belongs to payroll and the financial system. | |
| 5 | Change a position's location without approval | Awkward: every request took the full route, and positions had no location. Fixed. | req.request |
| 6 | Reclassify positions, started by an employee questionnaire or the department, with history across employees | Fits | req.audit, req.certify, control.history |
| 7 | Transfer positions between departments, or move only their funding | Awkward: moving a position fit, but moving funding alone didn't. Fixed by funded hours. | req.request, req.funding |
| 8 | Transfer funded hours from one position to another | Nowhere. Fixed. | req.funding |
| 9 | Four approval routes that depend on the kind of request | Awkward: one route for every request. Fixed. | req.request |
| 10 | Check that the department has budgeted positions and hours left, and show each position's cost | Fits | req.funding |
| 11 | Board of Supervisors approval of funding changes over $10,000 and transfers between units, and Civil Service Commission approval of additions and reclassifications from an agenda | Fits | req.board |
| 12 | Change or withdraw a request until a reviewer acts on it | Awkward: no withdrawal. Fixed. | req.request |
| 13 | Record each status change with who approved it, when and why | Fits | control.history, control.decisions |
| 14 | Approve many requests at once with the same effective date after the commission meets | Fits | req.board |
| 15 | Lists of requests waiting for each reviewer | Fits | req.task |
| 16 | Search requests and positions | Platform | |
| 17 | Requested, projected and decided effective dates, each at the start of a pay period | Nowhere: no effective dates. Fixed. | req.request, req.establish |
| 18 | Send approved changes to PeopleSoft each night and to the budget system when approved | Fits | integration.funded, component.personnel |
| 19 | At the fiscal year's end, carry pending requests into the new year and apply frozen deletions | Awkward: fixed by effective dates. | req.establish |
| 20 | Pending, historical and timeline reports by unit, kind and job | Fits | req.progress, measure.decided |
| 21 | Department users see only their own department's requests | Fits | control.access |
| 22 | Configurable email notices | Platform | |
| 23 | User and role management | Platform | |
| 24 | Web screens with no codes to remember, sortable tables, printing and help | Platform | |

## Left out

- **Skill gaps and succession planning.** OPM asks to describe the future workforce by its skills and plan successors for key positions. That is strategic workforce planning and talent management, which needs competency models the domain doesn't hold.
- **Workforce demographics and turnover.** These are personnel analytics drawn from employees, not positions.
- **Charging pay to other accounts.** Alameda's expense account changes move an employee's pay between accounts. Payroll and the financial system do that, and Budget plans it.
- **Plans beyond next year.** The plan and ceiling still cover this year and next. Agencies that plan further out can add years without changing the rules.

## Sources

- [Federal HRIT Modernization, second RFI, FHRITM250001](https://sam.gov/opp/1ce407dde4644e1c98fc3323b35b045e/view), Office of Personnel Management, September 30, 2025, with its draft performance work statement. The SAM.gov page needs a browser.
- [RFP 902233, Exhibit C, Business Requirements, Position Request System](https://www.acgov.org/gsaapp/purchasing/bidContent_ftp/rfpDocs/2649_902233-Exhibit-C-Business-Requirements.pdf), Alameda County Human Resource Services.
