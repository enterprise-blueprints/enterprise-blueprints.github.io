# Grants outcomes: Enterprise Blueprints and this library

[Library overview](../README.md) · [What to bring over from Enterprise Blueprints](enterprise-blueprints-port.md) · [Grants RFI test](rfi-analysis-grants.md)

**Written December 18, 2026.** This compares the outcomes and measures of the original site's grants mission (Enterprise Blueprints release 0.17.0, `source/federal-grants/outcomes.yaml`) with this library's Grants domain (`data/federal-grants.json`). It is the first step of the Grants pilot for items 2 and 3 of the [port plan](enterprise-blueprints-port.md).

**Applied December 18, 2026.** Grants now has the five outcomes and 25 measures proposed below. Building them added three things the proposal didn't name. A funding opportunity record (`opportunityId`) holds each notice's posting date and deadline, because the 60-day measure needs a record to count. `req.plan` now keeps a notice open at least 60 calendar days unless the officer records why a shorter period, never under 30 days, is enough. A new step, "Report the award" (`step.report-award`), comes at the end of `process.award`. We checked the open facts against the official text before writing them. 2 CFR 200.204(b) sets the 60-day period. The Federal Funding Accountability and Transparency Act updates USAspending.gov within 30 days of an award. 31 U.S.C. 3352 and 3354 set the improper payment estimate and the Do Not Pay checks. Each of these is now a Grants source. Every Grants outcome and 18 of its 25 measures now cite their sources, and four measures say where the figure is already reported. The GONE Act measure stays out: section 2 of the Act (Public Law 114-117) asked each agency for one report of its expired awards by December 31, 2017, and a notice a year later, so there is no continuing report to count. `measure.closed` measures timely closeout instead.

## Summary

The two libraries agree on most of what a grants office should achieve, but they cut it differently. The original names eight narrow outcomes with one or two thin measures each. This library names three broad outcomes with 19 measures, each with a formula, an owner and the records it counts. Six of the original's eight outcomes already have measures here, two of them only in part, usually with more detail than the original gives. Closeout and public reporting have none.

Three things are missing here, and all three are worth adding:

1. **Grants has no outcome for the people it serves.** Its outcomes are one quality outcome and two stewardship outcomes, so the applicant's and recipient's experience, which the original calls "Applying for and managing an award is straightforward", has no home. Grants is one of three domains with no service outcome, with Budget and Contract administration. The measures that belong there (complete applications, questions answered the first time, prompt decision letters) sit under "Fund the strongest projects fairly" today.
2. **Closeout has a process but no measure.** `process.close` and the source for 2 CFR 200.344 describe the 120-day and one-year deadlines, but no measure checks them.
3. **Public reporting and payment integrity are absent.** No Grants record mentions USAspending.gov, subaward reporting, Do Not Pay or the improper payment rate.

The original's outcomes also cite their sources, and ours cite none. Item 3 of the port plan adds `sources` to outcomes and measures.

The proposal at the end keeps the three outcomes, adds two (one for the people the office serves, one for open reporting), adds six measures and moves five. That gives Grants five outcomes and 25 measures.

## The two side by side

| The original's outcome | Where it lives here | Verdict |
| --- | --- | --- |
| **Funding is open to everyone eligible and fairly reviewed.** Opportunities are posted on Grants.gov, generally for at least 60 days, and applications are reviewed on their merits. Measure: opportunities open at least 60 days. | `outcome.fair`, "Fund the strongest projects fairly", with five measures of review quality: criteria explained, conflicts declared, reviews on time, selections that follow the review, and AI suggestions checked. | **Half covered.** Ours is much deeper on fair review, but nothing measures whether an opportunity was open long enough to apply. |
| **Awards go to eligible recipients able to manage them.** Eligibility, integrity and risk are checked before each award, with conditions where needed. Measure: awards with a documented risk review. | `measure.risk`, "Every award starts with a risk review", under `outcome.compliance`. | **Covered.** It is the same measure. The original also names Do Not Pay as a check, and ours names only SAM.gov. |
| **Funds are paid as needed and used as the award allows.** Recipients get funds when their work needs them, and improper payments are prevented or recovered. Measures: improper payment rate, and improper payments recovered. | `outcome.compliance`, "Spend award funds as the rules allow", with payments checked before release, questioned costs and debts collected on time. | **Partly covered.** Ours checks each payment and collects debts, but it has no improper payment rate and nothing measures whether payments are made on time. Our own source for 2 CFR 200.305 says a reimbursement is paid within 30 days of the request. |
| **Applying for and managing an award is straightforward.** Notices are plain, answers are posted for everyone, and the agency asks only for what it needs. Measure: applications set aside before review. | Nothing as an outcome. `measure.readiness` (applications complete at intake), `measure.firstcontact` (questions resolved the first time) and `measure.notified` (days to tell applicants the decision) measure it, but sit under `outcome.fair`. | **Missing as an outcome.** The measures exist. Ours count complete applications, which is the other side of the original's measure. |
| **Awards achieve what they were made for.** Recipients report on schedule and the agency reviews progress against the award's goals. Measure: performance reports received on time. | `outcome.results`, "Show what the funding achieved", with reports on time, final results compared with goals, and projects that met their goals. | **Covered, and deeper here.** Ours adds a result measure (projects that met their goals). |
| **Audit findings are resolved promptly.** Each finding is decided within six months and followed until it is corrected. Measure: management decisions within six months. | `measure.findings`, under `outcome.compliance`, with its own process, `process.findings`. | **Covered.** It is the same measure, and our process goes on to correction, repayment and debt collection. |
| **Awards are closed out on time.** Final reports arrive within 120 days, and the agency closes each award within a year, returning unspent funds. Measures: awards closed within a year, and expired awards not yet closed. | `process.close` and the source `source.cfr-200-344` describe it. `measure.results` counts closed awards with a final report, but no measure checks the deadlines. | **Missing as a measure.** |
| **The spending is open to view.** Each award and first-tier subaward is reported for USAspending.gov. Measure: awards published on USAspending.gov, complete and on time. | Nothing. The overview mentions that a state agency reports its subawards, and nothing else does. | **Missing.** |

## What this library holds that the original doesn't

Most of our 19 measures have no counterpart in the original. These cover work the original leaves out:

- **Fair review in detail:** reviewers explain a score for every criterion, sign a conflict declaration before opening an application, and finish by the due date. Each selection follows the ranking or records why it departs from it.
- **Recipients' rights:** objections to a condition or remedy are decided by their due date.
- **Money owed back:** delinquent debts are paid, put on a plan or sent to Treasury within 120 days, and questioned costs are kept low.
- **Records:** files are disposed of on schedule, and records searches are returned on time.
- **AI suggestions:** each accepted suggestion names its basis, the agent's version and the person who accepted it.

Every one of our measures also says how to compute it, who owns it, how often it's taken and which records it reads, and it sits in a driver tree under its outcome. The original's measures are a title, a sentence and sources. So the useful things to bring over are the original's outcome descriptions and sources, and four measures, not its structure.

## Proposed Grants outcomes

The proposal keeps our outcome granularity, as item 3 of the port plan recommends: a handful of broad outcomes, with the original's narrow outcomes as measures beneath them. Each change names the process and owner its measures would have.

**1. Fund the strongest projects fairly** (`outcome.fair`, quality). Keep it, and widen the description to cover the original's point about access: "Anyone eligible can find each opportunity in time to apply, applicants compete on equal terms, and the agency funds the projects that best meet the published criteria."

- Keep `measure.decisions` (the result), `measure.consistent`, `measure.conflicts`, `measure.reviewed` and `measure.assist`.
- **Add** a driver, "Opportunities stay open long enough to apply": the share of the year's notices open at least 60 calendar days, from `process.announce`, owned by the program officer. 2 CFR 200.204(b) sets the 60 days, and it allows no fewer than 30 unless exigent circumstances justify it.

**2. Make applying for and managing an award easy** (new, `outcome.easy`, service). "Applicants know who can apply and what to send, get answers once and for everyone, and hear the decision promptly. Recipients are paid on time and know what the agency needs from them." This is the original's "straightforward" outcome, and it gives Grants a service outcome like the other domains.

- **Move** `measure.readiness`, `measure.firstcontact` and `measure.notified` here from `outcome.fair`.
- **Add** a result, "Applicants hear the decision promptly": the median days from the application deadline to the letter that tells the applicant, from `process.award`, owned by the grants specialist. Every outcome needs a result measure, and `measure.notified` counts only from the decision.
- **Add** a driver, "Payment requests are paid within 30 days", from `process.monitor`, owned by the program officer, citing `source.cfr-200-305`. This is the original's "paid as needed".

**3. Show what the funding achieved** (`outcome.results`, stewardship). Keep it as it is, with `measure.goals`, `measure.results` and `measure.ontime`.

**4. Spend award funds as the rules allow** (`outcome.compliance`, stewardship). Keep it, and add the original's points about improper payments and unspent funds to its description.

- Keep `measure.questioned` (the result), `measure.payments`, `measure.risk`, `measure.objections`, `measure.findings` and `measure.debt`.
- **Add** a result, "Improper payment rate": the estimated share of the program's payments that were improper or couldn't be verified, as reported each year under the Payment Integrity Information Act and published on PaymentAccuracy.gov. Say in its method that only programs at risk of significant improper payments estimate a rate.
- **Add** a driver, "Awards are closed within a year": the share of awards whose period of performance ended that were closed within a year, from `process.close`, owned by the grants specialist, citing `source.cfr-200-344`. Leave out the original's second closeout measure, expired awards still open under the GONE Act, until we confirm the Act's reporting requirement still applies.
- Name Do Not Pay in `req.risk` and `req.payment` as a check before an award and before a payment, with the law that requires it.

**5. Account openly for every award** (new, `outcome.open`, stewardship). "The public can see on USAspending.gov who received each award and subaward and for what, and the agency's award files answer any records request or audit on time." This is the original's "spending is open to view", joined with our records measures, which have no better home.

- **Add** a result, "Awards published on USAspending.gov on time": the share of the agency's assistance awards that appear on USAspending.gov, complete and within the reporting deadline. It needs a new step in `process.award`, where the grants specialist reports the award, and research into the current deadlines.
- **Move** `measure.search` and `measure.retention` here from `outcome.compliance`. That leaves `outcome.compliance` about money and this outcome about the record.

The changes add two outcomes and six measures, and move five measures. Grants would have five outcomes (one quality, one service and three stewardship) and 25 measures. The new sources would be the Payment Integrity Information Act, PaymentAccuracy.gov, the Do Not Pay rules, USAspending.gov and the award reporting rules in 2 CFR 170, each researched from the official text as `docs/authoring.md` says.

## How this feeds the capability work

The Grants capability pilot (item 2) planned three new capabilities: risk review before an award, closeout, and award reporting. The proposal gives each one an outcome to serve. Risk review moves `measure.risk` under `outcome.compliance`. Closeout moves the new closeout measure under the same outcome. Award reporting moves the USAspending.gov measure under `outcome.open`. So doing the outcomes first means each new capability lands on the trace map with a line to an outcome.
