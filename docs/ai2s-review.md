# What the VA appeals RFI reveals about our reference models

**Editorial assessment · 12 December 2026**  
[Board of Appeals prototype](https://enterprise-blueprints.github.io/#appeals) · [Archived comparison model](archive/0.4.0-draft.1/federal-appeals.json) · [33-row comparison](ai2s-crosswalk.json)

This assessment records the earlier draft. The expanded example in the Appeals pack file, kept in the `packs-v1` git tag, includes two issues, a separate hearing exercise and an interactive workload report. The original findings below remain tied to the archived model. Since release 0.16.0 the library has five reference models: it leaves Delivery and Commercial to implementors, so the suggestions below for those two models are kept only as a record.

**Build the next example around one appeal with two issues.** A board can resolve one question while another goes back for more work. The prototype can tell us which documents went to the panel and which decision was sent. It cannot yet tell us which question is still open, who owns the next action or what evidence the panel used for each conclusion.

Keep the seven reference models. They explain the same work from seven perspectives. VA’s five capability areas describe the work itself. An appeal involving a hearing, for example, affects all seven models, from the coordinator’s responsibilities to the cost of a rescheduled session.

## What we reviewed

VA published [AI2S, 36C10B27Q0141](https://sam.gov/workspace/contract/opp/733942773e284c9b9efae3fe73b163f1/view) on November 24, 2026. SAM.gov marked that posting as the latest version when checked. The [RFI](https://sam.gov/api/prod/opps/v3/opportunities/resources/files/3dae3d411c4844ada3031eec7f41b8a9/download) asks industry to assess possible approaches. The [draft performance work statement](https://sam.gov/api/prod/opps/v3/opportunities/resources/files/4c919d2c98144d1680ce1da7e7c4d0cf/download) is version 1.0, dated October 20, 2026. References below use its section numbers. The [vendor workbook](https://sam.gov/api/prod/opps/v3/opportunities/resources/files/9e81581c4098446d99abdb81991973dd/download) supplies the assessment structure. The comparison uses library release `0.4.0-draft.1`.

I treated the RFI as a source of questions. The recommendations below need editorial review before publication. The current Microsoft mapping is an example architecture. This review did not test any product or assess bidder compliance.

## Where the current example falls short

| VA capability | What we have today | What a reader should be able to follow next |
| --- | --- | --- |
| Workflows · §5.2.2, Appendix B | A notice becomes a docket entry, then moves toward a decision. | Staff can receive mail before a case exists, request clarification, assign individual issues, place work on hold and handle a return after a decision. Incoming correspondence can arrive at any stage. |
| Document review · §5.2.3, Appendix C | A clerk checks four summaries and creates an index. | An analyst opens the actual source page, compares versions, searches scanned text, identifies duplicates and links a passage to one or more issues. Private notes remain separate from the material shared with parties. |
| Hearings · §5.2.4 | The overview acknowledges that some boards hold hearings. The existing pilot explicitly excludes hearing technology. | A coordinator reserves a slot, checks participants and representation, sends notices, manages a change, records attendance and links the transcript to the hearing. A written review can proceed without this branch. |
| Decisions and correspondence · §5.2.5, Appendices F and H | Members cite a record version. A clerk tracks delivery. | A drafter prepares text for each issue, a reviewer requests revisions, the responsible officials sign the approved version and staff verify recipients before sending it. A template change does not rewrite an issued letter. |
| Business intelligence and reporting · §5.2.6, §5.7 | The model names four measures and describes a reporting tool. | A supervisor can open an aging figure, see the items behind it, explain a delay and reconcile the total to dated events. A report distinguishes appeals, issues, tasks and hearings. |

The workbook’s **Subsection Matrix**, rows 2–34, lists 33 groups with counts totaling 290 in column E. The prototype offers a concrete starting point for 19 groups and no worked example for 14. These are judgments about the library. No group received a claim of full coverage. The counts do not represent effort or capability fit. Hearings alone account for 14 listed requirements in a single row. The matrix also leaves work outside its rows, including drafting functions in the opening text of §5.2.5, migration in §5.4 and ongoing support in §5.5.

## A proposed walkthrough for all seven models

Keep the library’s fictional classroom rental appeal. Add a second disputed expense for instructor travel. The analyst links one grant letter to both issues and a separate invoice to each. In this invented example the panel resolves the rental question and sends the travel question back for more information. Show the reader **one appeal, two issues, one resolved issue and one outstanding action**. The board’s own procedure determines the parent case status.

| Reference model | Proposed change | How to demonstrate it |
| --- | --- | --- |
| **Business** | Add the appellant’s representative, intake specialist, hearing coordinator and decision drafter. Separate work received from cases formally opened. Describe review by a single official as well as a panel. | A clerk can explain who represents the appellant, which issue is waiting, who acts next and why. An agency representative and an appellant’s representative have different roles. |
| **Business Value** | Keep the index time calculation. Add elapsed time per stage, first assignment accuracy, age of open work and a quality measure. | Reducing the clerk’s effort does not automatically shorten a queue. Compare handling time and calendar time for the same case type. Track corrections alongside speed. |
| **Functional** | Give each issue a disposition, related evidence and a history of assigned tasks. Record the reason for a hold, reassignment or return. | After dispatch, only the travel issue creates a follow-up task. Recording the same delivery event twice creates no additional task. The earlier decision stays accessible. |
| **Technical** | Add Issue, Task, Event, Representation, Source Document, Document Version, Citation and Decision Issue to the existing entities. Add Hearing and Attendance for the optional path. | A citation still opens the exact invoice version the panel reviewed after a revised copy arrives. A single grant letter can support two issues without duplicating the source. |
| **Delivery** | Offer a document reader pilot and a separate production transition plan. Include data mapping, reconciliation, accessibility testing, staff training, rollback and ongoing support. | A rehearsal preserves active assignments, open tasks, old citations and report totals. The business owner reviews differences before accepting a cutover. |
| **Experience** | Keep the clerk’s index. Add the analyst’s evidence view, the member’s issue-by-issue decision view and the supervisor’s queue. | Start at an aging count, open the travel task, follow its citation and return to the same filtered queue. Support keyboard navigation throughout. |
| **Commercial** | Keep the small pilot estimate. Add an optional multi-year model for users, evidence volume, integrations, migration, training, authorization and operations. | Changing the percentage of usable source text changes processing costs without changing how many original documents exist. Show the assumptions and the acceptance event that starts each charge. |

### Three measures to define before building a dashboard

- **Open work by age.** At a stated cutoff, count distinct unresolved tasks in each age band from the time each entered its current queue. Show held items separately. A reassignment within that queue must not reset its clock.
- **First assignment accuracy.** Divide initial assignments that reached the right team by all initial assignments checked in the same period. Record corrections separately from planned transfers to the next stage.
- **Decision quality.** Divide sampled decisions with confirmed review errors by all decisions sampled. Track returns for further action separately. A return can be the correct outcome. Avoid treating it automatically as an error.

These definitions are proposals inspired by §5.7.2. A board would still need to approve its clock rules, cohort, exclusions, owner and targets.

## What should vary by board

**Shared model.** Describe people, cases, issues, evidence, assignments, decisions, correspondence and the history connecting them. Keep deadlines, routing order, hearing availability and who may decide a case configurable. The [HHS practice manual](https://www.hhs.gov/about/agencies/dab/different-appeals-at-dab/appeals-to-board/practice-manual/index.html) illustrates written submissions, conferences and hearings. [VA’s public overview](https://www.va.gov/decision-reviews/board-appeal/) and [hearing guide](https://www.va.gov/decision-reviews/board-appeal/veterans-law-judge-hearing/) illustrate distinct review options, representatives and transcripts.

**Public VA example.** Use Appendix B to explain the older appeals process, the Appeals Modernization Act review options and court returns. Show how Caseflow, VACOLS, the evidence repository, the drafting tool and reporting platform relate to the work. Keep VA’s names, offices, roles, timing and volumes in this example. A different board could use the same model without adopting VA procedures.

**Private Architect Studio assessment.** A designer chooses a board, a release and candidate products. For each requirement, record whether the product provides it directly, needs configuration, depends on another product, needs custom work or cannot provide it. Keep **unverified** available internally until someone has evidence. Record the product version, test result, exceptions, future dependencies, effort and owner. A match to a domain capability says nothing about whether a particular product passes the test. See the RFI’s capability questions and workbook tabs **Summary Sheet**, **Subsection Matrix** and **Exceptions**.

## Reusable design patterns worth adding to the library

1. **Evidence review with human control.** Keep a stable document identity and a separate version identity. Track text supplied by the repository, newly extracted text, search readiness and page references. Let users inspect the source of a suggested tag, correct it or reject it. Record the reviewer’s action. VA calls for an inventory of AI uses and reserves evidence sufficiency and appeal decisions for people (§§5.2.1.8, 5.2.3.3–5). Start with a manual citation workflow.
2. **Controlled business changes.** A designated administrator tests a new routing rule, cites its authority, sets an effective date, publishes it and can restore the prior version. Show which rule applied when a case was assigned. The same pattern fits grant criteria and budget instructions (§§3.3, 5.2.2.6, 5.2.5.1).
3. **Reader first, with a migration test.** The RFI asks whether a reader can operate before the replacement case system. Test identity, case association, source permissions, retrieval and saved annotations without relying on the future workflow engine. Then migrate the same case and prove the links still work. Compare a single product with an integrated set using this same journey. Require a clear owner for failures at each handoff (§§3.2, 5.3–5.6).
4. **Operating and cost assumptions.** Add a workload profile, support responsibilities, service recovery, accessibility, and acceptance checks to each architecture option. Estimate low, likely and high costs across a base year and four optional years for the VA example. Separate implementation from recurring service, agency from vendor charges, and optional development from the base. Count new text extraction only for pages needing it. The workbook’s **ROM Pricing** and **Technical Benchmarks** tabs are good prompts for this work.

## What needs clarification before sizing

| Draft evidence | Why it matters |
| --- | --- |
| §1 and Appendix A count about 1.3 million historical appeals. §5.4.2 uses a figure above five million, while Appendix A identifies more than five million Caseflow records. | Request distinct counts for appeals, issues, tasks and related rows by source. Reconcile the migration at each level. |
| Appendix A and the RFI describe about 2,000 users. The RFI asks about peak concurrency separately. | Separate registered users, role mix and simultaneous readers before comparing license models or defining a load test. |
| The RFI mentions 4 GB files, 1.2 TB case collections and about 6.4 PB of referenced evidence. §§5.2.2.7 and 5.2.3.1 describe source custody and storage. | Confirm which bytes stay at the source, which are cached and which derivatives persist. Test cold and warm viewing separately from search and text extraction. |
| The RFI asks about a twelve-month target. Draft §4.2 describes readiness at day 180, Caseflow production at day 240 and VACOLS and reporting production at day 300. | Distinguish authorization, technical readiness, accepted migration and actual use. Ask which dependencies and payment triggers apply to an early reader release. The current pilot estimate cannot establish feasibility. |
| §3.1 describes annual improvement while §5.7 mixes service thresholds, trends, examples and measures without fixed targets. | Agree on the baseline, direction and measurement window for each indicator. A workload count is not automatically an improvement target. |

**Suggested order.** First build the two-issue walkthrough, a versioned citation and one traceable queue measure. Next add the optional hearing journey and drafting through dispatch. Then test the reader deployment, transition and commercial options against representative workloads. Keep these changes in editorial review until a practitioner confirms them.
