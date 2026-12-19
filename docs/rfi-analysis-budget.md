# Testing the Budget model against real procurements

The Budget model follows a federal agency as its program offices build a budget request, the budget office reviews and combines them, and the agency tracks spending against the plan. It started with three requirements: calculate a program estimate, compare two versions and update a spending forecast. We mapped two procurements onto it, item by item, using the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product, not the work. No domain model should hold these.

The verdicts describe the model before this test. Neither procurement was read before the model was written.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| [Nebraska State Budget Division, new budget request system, RFI BR03](https://das.nebraska.gov/materiel/purchasing/RFI%20BRO3/RFI%20BR03.pdf) (2021) | 25 | 2 | 8 | 8 | 7 |
| [City of Elk Grove, budget software solution RFP](https://elkgrove.gov/sites/default/files/city-files/Departments/purchasing/request-for-proposals/2026/coeg-budget-software-solution-rfp-final.pdf) (2026) | 15 | 4 | 2 | 3 | 6 |

This was the weakest fit of the four core domains. Both buyers are central budget offices, Nebraska for more than 80 state agencies and Elk Grove for a city’s departments, while our model stops at a federal agency’s boundary. Some misses follow from that: Nebraska’s enterprise and multi-agency issues, indirect costs that fall on another agency, and the public’s access to every request.

The biggest miss is not about the boundary, though. Nebraska builds each request as a **base budget plus “issues”**: each issue is a requested change from the base, with its justification, the goals it serves, its positions and its amount, all on one screen, and it becomes a decision point for the governor and the legislature (items 1a to 1e, 2c). Federal agencies do the same with program increases and decreases, and many states call them decision items or decision packages. Our model’s worksheet started from last year’s figures and had a reason on each line, but no record of a change as something a leader decides. Four of Nebraska’s eight Nowhere items were this one idea.

Elk Grove’s RFP body is short. Its full functional matrix is a separate file that isn’t posted with it. Its specifications fit where they describe preparing and approving a request, and miss on the budget book, personnel costs and capital projects.

## What we changed in the Budget model

- **Requested changes from the base.** A new requirement, req.change, on the Build the request step. The request starts from the base, last year’s amounts loaded from the financial system. Every increase or decrease is a requested change with a title, the agency priority it serves, the amount, any positions and a justification, on one page. The program ranks its changes, and leaders can decide on each one rather than only on the total. Every dollar above or below the base must belong to exactly one change, so a request whose changes don’t add up can’t be submitted (Nebraska 16). It adds a Requested change record, a driver measure for changes tied to a priority, a challenge, “Leaders can’t see what a request asks for”, a Requested change screen and a chart of requested increases by priority on the budget summary. The glossary defines a base budget and a requested change.
- **Funds and object codes.** Each cost line now carries its base amount, fund and object code, and points to the requested change that explains it (Nebraska 1e, Elk Grove’s multi-fund divisions). req.estimate now shows a line paid from two funds as two lines.

- **Personnel costs.** Both procurements ask for them (Nebraska 1b, 1e and 2a, and Elk Grove’s personnel forecasting), and pay and benefits are most of many budgets. A follow-up change added req.personnel: the request loads each filled and vacant position from the personnel system and costs it for the budget year from the pay raise and benefit rate in the budget call, counting a vacancy only from the month it is expected to be filled. Part-time positions count as fractions of a full-time equivalent, and positions a requested change adds are costed the same way. It adds Budget call and Position records, an interface that brings positions from the personnel system without the names of the people in them, a driver measure for personnel estimate accuracy, a challenge, “Personnel costs are estimated by hand”, and a Staffing plan screen. The budget call screen now sets the benefit rate beside the pay raise. A later change brought positions into the spending forecast too: req.forecast projects the rest of the year’s pay and benefits from each filled position’s remaining pay periods and each vacancy’s expected start, and the Program spending screen shows the result.
- **The published budget.** Nebraska wants requests open to the public (item 3), and Elk Grove wants a budget book in print and online. A federal agency publishes its congressional justification after the President’s budget goes to the Congress. A follow-up change added a step, “Publish the justification”, and req.publish (now req.release, from the shared public release pattern): the justification is built from the approved version, so its figures match to the dollar, and it is published as accessible pages and a PDF on the release date, never before. A correction becomes a new edition that keeps the earlier one with a note. It adds a Published justification record (now the shared Public release record), a Public budget site component bound to Power Pages, a release-date control, a driver measure for days to publish and a Congressional justification screen. Budget now uses the shared Publication capability, which we renamed from “Public docket and release” to “Public release” in all three domains that use it.

## Nebraska, item by item

Nebraska’s RFI lists 19 desired features. Items 1 and 2 have lettered parts, which we count separately.

| Item | Feature | Verdict |
| --- | --- | --- |
| 1a | Define an “issue”, a decision point to change the agency’s resources | Nowhere. Fixed by req.change. |
| 1b | An issue can span programs and include positions and accounting codes | Awkward: lines belong to one program. |
| 1c | Emphasize justification, tied to goals, outcomes and cost drivers | Awkward: req.estimate asked for an explanation, not a goal. Fixed by req.change. |
| 1d | All of an issue’s justification on one screen | Nowhere. Fixed by the Requested change screen. |
| 1e | Detail by position, object code, fund type and amount | Awkward: lines had no fund or object code. Fixed for funds and object codes. |
| 2a | Preload historical spending and personnel data | Awkward: postings hold spending, but nothing preloads a request. |
| 2b | Interfaces with the state’s accounting and HR systems | Platform. |
| 2c | Preload the base year as the starting point for every change | Nowhere. Fixed by req.change. |
| 3 | Requests and issues open to the public on the web | Nowhere: the model stops at the agency. |
| 4 | Available all day with a secure sign-in, and public printing | Platform. |
| 5 | Combine the costs of issues that affect all agencies or several | Nowhere: central budget office work. |
| 6 | Identify indirect costs an issue causes for another agency | Nowhere: central budget office work. |
| 7 | Online help, including a link to the budget instructions | Fits the budget call. |
| 8 | Use the state’s object coding and its personnel system | Platform. |
| 9 | A text editor that works with Microsoft Office | Platform. |
| 10 | A separate narrative for divisions with shared objectives | Awkward: no narrative above the program. |
| 11 | Structured narrative elements | Awkward: explanations are free text on lines. |
| 12 | Attach documents | Platform. |
| 13 | Each user’s default selections | Platform. |
| 14 | Cash flow and year-end balance for each fund | Nowhere. |
| 15 | Versions, “what if” copies and a history of who changed what | Fits Version history and req.compare. |
| 16 | Find parts of a request that are out of balance, incomplete or break the call’s rules | Awkward. Partly fixed: req.change refuses a request whose changes don’t explain the difference from the base. |
| 17 | Accessible to people with disabilities | Platform. |
| 18 | Annual or biennial budget cycles | Awkward: requests have a fiscal year, not a cycle. |
| 19 | Requests for capital construction projects | Nowhere. |

## Elk Grove, item by item

Elk Grove’s RFP lists eight objectives and 14 specifications. We counted the specifications, plus the one objective they don’t repeat, multi-fund divisions.

| Item | Verdict |
| --- | --- |
| Integrate with the city’s ERP for actual spending | Fits req.forecast and the ledger interface. |
| Line-level entry with itemized lines and justifications | Fits req.estimate. |
| Line-item presentation that executives can summarize, choosing which details show | Awkward: the comparison shows lines, not summaries. |
| Keep requests, details and justifications after the budget is adopted | Fits the versions and the request record. |
| Approval workflow across department staff and managers, finance and executives | Fits the review and submit processes. |
| Multi-fund divisions | Awkward: lines had no fund. Fixed. |
| A budget book in print and online, accessible to the public | Nowhere. |
| Personnel budgeting and forecasting for full- and part-time staff | Nowhere. Fixed by req.personnel and req.forecast. |
| Capital budgets with ten-year projections | Nowhere. |
| Implementation timeline, user access, training, interactive reports, cloud hosting and ongoing support | Platform (6 items). |

## Left out

- **The central budget office.** Multi-agency issues, indirect costs between agencies and fund cash flow (Nebraska 5, 6, 14) are the work of the office that combines agency requests, such as a state budget division or OMB. Our model stops at the agency.
- **Capital projects** (Nebraska 19, Elk Grove). They need multi-year funding and their own lifecycle, which the model’s variation note could name.
- **Other sources.** Hawaii’s Department of Budget and Finance issued [B&F RFP 2025-01](https://hiepro.ehawaii.gov/resources/150989/RFP-Department%20of%20Budget%20and%20Finance%20%20Budget%20Management%20System%20RFP.pdf) for a budget management system with 17 functional areas, but its requirements spreadsheet isn’t posted. Maryland’s enterprise budgeting RFP and its requirements attachment no longer load.
