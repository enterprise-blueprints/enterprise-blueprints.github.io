# Testing the Personnel vetting model against real procurements

Personnel vetting became a core domain in December 2026. It covers how an agency decides whether to trust someone with a job, sensitive work or classified information: the request, reusing an earlier decision, the forms, the checks, an early start, the decision, a refusal with an answer and an appeal, continuous vetting, reports from staff, moves and the end of trust. We wrote it from OPM’s suitability rules and manual, Executive Order 12968, Security Executive Agent Directive 4 and the government’s own progress reports, then mapped five procurements onto it, item by item, using the same verdicts as the [Appeals test](rfi-analysis-appeals.md):

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product or the contract, not the work. No domain model should hold these.

The verdicts describe the model as it stood before the test, at commit 8df61cc. We found the documents after writing the model, so this test checks prediction as well as coverage.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| DCSA, Personnel Security Support Services, draft Performance Work Statement, HS002125RE012 (April 2025), the vetting tasks | 71 | 31 | 22 | 9 | 9 |
| DCSA, Personnel Security Alert Management Platform, DCSA-PSAM-RFI-2026-001 (September 2026) | 10 | 1 | 6 | 0 | 3 |
| Consumer Financial Protection Bureau, Background Investigation Case Management System, CFP-16-I-00001 (November 2015) | 18 | 12 | 2 | 0 | 4 |
| HUD, Enterprise Personnel Security Case Management System, DU100I-17-I-0003 (March 2017) | 11 | 7 | 2 | 0 | 2 |
| Tennessee Department of Human Services, criminal background checks, RFP 34501-14725 (October 2024), scope of services | 32 | 18 | 6 | 1 | 7 |
| **Total** | **142** | **69** | **38** | **10** | **25** |

DCSA is the agency that investigates and decides for most of the government, so its draft work statement describes vetting at its largest. The core fit: checking requests, reusing earlier decisions, preparing a refusal, weighing alerts and ending eligibility. The misses were the everyday work around a case. Nobody could ask a question, hurry a case, handle an investigation that stopped early or take a new application from someone refused before.

DCSA’s newer request is about alerts alone. Its alerts are worked in the order they arrive, and it wants them worked by risk. The model already put serious alerts first, but it didn’t say what made one serious, how repeats are handled or how anyone would know the rules work.

The Consumer Financial Protection Bureau and HUD each wanted a case system for a small security office. Almost everything about the work fit. The requests are nine to eleven years old, and some systems they name have been replaced, so they test the work and not today’s technology. The Bureau found one real gap: the model decided whether a person may have an identity card, but never told the service that prints it.

Tennessee buys checks on child care workers and on staff who see federal tax information, from a company. Most of it fit, though the state follows its own laws. It showed that a check depends on where a person has lived, that two programs can want different answers from the same check, and that checks cost money.

## What we changed in the Personnel vetting model

- **Questions.** The domain now adopts the shared public contact pattern. In a new process, Answer vetting questions, a person, a security officer or the office that asked gets one answer from the case, and anyone asking about someone else hears only the status. A request to correct a detail, raise a level or accept an earlier decision becomes a task, and a correction goes to the government-wide record. The contact center’s Pass it to the program office step now leads here too (PS3 5.4, 5.7.1, 5.10.6, 5.2.5.6 and 5.10.1).
- **Written questions, a short investigation and evaluations.** A new requirement, req.inquire, tracks what the adjudicator asks about each concern: written questions to the person, an investigation of one point or an evaluation by a psychologist or physician. Each has a due date, and an evaluation needs consent (PS3 5.7.10, 5.7.11, 5.3.4 and 5.11.1).
- **Investigations that stop.** req.complete now covers one that ends early: why it stopped, what was done, whether to order the work again, and a review of any early start that same day. A case closed without a decision can be taken up again as a new one (PS3 5.2.3, 5.7.16.5, 5.10.11 and 5.10.5).
- **Applying again.** req.earlier now shows an earlier refusal, any bar and the date it ends, and weighs the refusal afresh after that (PS3 5.2.5.1).
- **Which case goes first.** The office that asks can give a reason to go first, and req.caseload has the manager grant or decline it. Cases have a priority, and early starts still waiting for a final decision have their own list (PS3 5.7.12, 5.8.2, 5.8.3 and 5.10.9).
- **What the forms show.** req.formcheck lets the specialist record a concern from the forms themselves, such as an arrest an earlier form left out. req.forms asks when and where the person can be interviewed (PS3 5.2.1.2, 5.8.4 and 5.2.4).
- **Threats.** A new requirement, req.threat, sends a possible threat to the office that handles it, such as counterintelligence, the insider threat program or the police, and records what came back. Information that classified information may have reached a foreign power goes to the FBI at once, as 50 U.S.C. 3381 requires (PS3 5.3.8, 5.7.16.4 and 5.8.5).
- **Rules that sort alerts.** A new requirement, req.alertrules, and a new Alert rule record keep what each rule covers, the guideline it touches, how serious it makes an alert and how soon someone must look. A rule may join a repeat to an alert a person has already assessed. A specialist checks a sample each month, and the manager corrects the rules that miss. req.program now reports the time to assess, open alerts by seriousness and how many were false (PSAM 3, 4, 6 and 8).
- **Appearances and agreements.** req.answer now covers agreeing a date, testing the connection and sending a reminder. req.enroll now covers the nondisclosure agreement, SF 312, which a person signs before seeing classified information, and lists repeat checks that are due (PS3 5.2.5.2, 5.2.5.3, 5.2.5.5 and 5.2.5.8).
- **The identity card.** The fingerprint result and the decision now go to the credential service, for contractors and volunteers as well as employees (CFPB 3.4.5 and 3.4.10).
- **Where a person lived, what a check reports and what it costs.** req.standard now orders a check of local records for each place, statewide where one search covers the state and by county where none does. The standard says what each check must report, a check abroad needs approval, and each check keeps its cost. The program report adds up the costs and lists the repeat checks due in the next year (Tennessee A.7.a.i, A.7.b, A.8.b.i, A.8.b.iii, A.8.c and A.9, and HUD 11).
- **Reports a company sold.** req.propose now gives the person a copy of a credit report or other company’s report, and a description of their rights, before a refusal rests on it, as 15 U.S.C. 1681b requires (Tennessee A.4).

## What we left out

- **Clearing alerts and cases with no person.** DCSA wants low-risk alerts cleared by rule, and HUD wants clean cases decided by rule. The model lets a rule join repeats, but a person still assesses each new alert and makes each decision. An agency that wants more can add it, and should be able to show it is safe (PSAM 4 and HUD 3).
- **Scores for people.** DCSA asks for AI risk scores tied to the adjudicative guidelines. The model’s rules rate an alert and say why. No AI agent scores, ranks or predicts a person’s trustworthiness (PSAM 3).
- **Gathering and masking the sources.** The investigating agency gathers dozens of sources into the alerts an employing agency receives, and masking who an alert is about belongs to that work (PSAM 1 and 2).
- **Classified files.** The model still keeps classified information out and tells staff what to do when some gets in (PS3 5.7.8 and 5.7.16.3).
- **Special programs.** Linguists and lawful permanent residents follow rules of their own, which an agency that vets them can add as its own standards (PS3 5.7.13 and 5.7.14).
- **State child care rules.** The federal rule for child care workers, 45 CFR 98.43, sets its own checks and appeals. The model stays federal and mentions states only as a variation (Tennessee A.4).
- **Documents we didn’t score.** The only copy of Warwick, Rhode Island’s police recruitment request we found stops partway through its security section. The Pension Benefit Guaranty Corporation’s 2016 request is a scan too poor to number safely. The Coast Guard’s 2023 work statement for adjudicators repeats DCSA’s work in less detail.
- **The product and the contract.** Staffing, training, mail, office services, hosting, data migration, warranty and network standards describe the product or the contract, not the work.

## DCSA, Personnel Security Support Services

The Defense Counterintelligence and Security Agency posted this request on SAM.gov on April 10, 2025, with a draft Performance Work Statement dated April 8. The work supports its Adjudication and Vetting Services. We scored section 5, Specific Tasks, by its own numbers. Sections 5.1, 5.4, 5.5, 5.9, 5.12 and 5.13 count as one item each, because each describes one kind of work, and the transition plans in 5.14 to 5.16 aren’t scored. The draft carries no marking that limits its use.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 5.1 | Manage the program, write reports and briefings, and train staff | Platform | — | |
| 5.2.1.1 | Review each request for completeness, earlier decisions and risk, and send it to the investigating agency | Fits | req.formcheck, req.earlier | |
| 5.2.1.2 | Record and pass on a possible risk found while reading the forms | Awkward | concernId | A concern came only from a check or a report, never from the forms. |
| 5.2.2 | Handle notices that a request was rejected as incomplete or late | Fits | req.formcheck | |
| 5.2.3 | Handle notices that an investigation was closed before it was finished | Nowhere | — | A case could be cancelled only while it waited for forms. |
| 5.2.4 | Pass on when a person stationed abroad can be interviewed in the United States | Nowhere | — | |
| 5.2.5.1 | Handle a new application from someone who was refused or lost a clearance | Nowhere | — | The search for earlier decisions looked only for favorable ones. |
| 5.2.5.2 | Schedule and attend personal appearances | Awkward | req.answer | The person could ask to appear, but nothing scheduled it. |
| 5.2.5.3 | Contact the person within 3 business days, set a date within 30 days, test the connection and send a reminder | Awkward | req.answer | As 5.2.5.2. |
| 5.2.5.4 | Write a summary of the appearance for the record | Fits | req.answer | |
| 5.2.5.5 | Check each signed nondisclosure agreement (SF 312) and return the incomplete ones | Nowhere | — | The model kept the date of the briefing, not the agreement. |
| 5.2.5.6 | Answer requests to research, recertify or upgrade a clearance, and correct identifying details | Awkward | req.raise | The upgrade fit. Nothing corrected a person’s details. |
| 5.2.5.8 | Review records where a repeat investigation is overdue | Awkward | req.enroll | A standard says how often to repeat a check, but no list showed what was overdue. |
| 5.3.1 | Check that each alert is about this person, relevant and actionable | Fits | req.alert | |
| 5.3.2 | Write a report on each person with a confirmed alert | Fits | req.confirm | The case that opens is the report. |
| 5.3.3 | Follow the incident report process and draft summaries | Fits | req.assess | |
| 5.3.4 | Track requests for an added investigation of one issue | Awkward | req.weigh | The adjudicator could ask for more, but every check came from the standard’s list. |
| 5.3.5 | Track requests for information | Fits | req.confirm, req.task | |
| 5.3.6 | Review and document a risk from a person’s own report or an alert | Fits | req.assess | |
| 5.3.7 | Draft, track and coordinate interim suspensions | Fits | req.act | |
| 5.3.8 | Send reports to security specialists, counterintelligence, insider threat staff and police | Awkward | outsideReferralId | The record could name any recipient, but the only route led to OPM. |
| 5.4 | Run a knowledge center and a call center for security officers and people being vetted | Nowhere | — | Nobody could ask a question. |
| 5.5 | Collect data, produce measures and do data science | Platform | — | |
| 5.6.1 | Receive, create and process cases | Fits | caseId | |
| 5.6.2 | Route documents to the right file | Fits | req.results | |
| 5.6.3 | Report on case processing each week | Fits | req.caseload | |
| 5.6.4 | Ask outside agencies for records, follow up daily and file them within 3 business days | Fits | req.confirm, req.task | |
| 5.7.1 | Route each customer service request to the right team within 2 business days | Nowhere | — | As 5.4. |
| 5.7.3 | Set up case folders and show their status | Fits | caseId | |
| 5.7.4 | Prepare a statement of reasons and its package for signature | Fits | req.propose | |
| 5.7.5 | Account for every email about a proposed refusal | Fits | req.correspond | |
| 5.7.6 | Check that an answer to a statement of reasons is complete | Fits | req.answer | |
| 5.7.7 | Assign, move and create cases | Fits | req.caseload | |
| 5.7.8 | Store classified and unclassified files, on paper and online | Awkward | control.unclassified | The model keeps classified information out. |
| 5.7.10 | Prepare written questions for the person and account for them | Awkward | req.weigh | The adjudicator asks about anything unclear, with no record of what was asked. |
| 5.7.11 | Send the questions, review the answers and pass them on | Awkward | req.weigh | As 5.7.10. |
| 5.7.12 | Rank and route requests to hurry a case | Nowhere | — | No case could go ahead of another. |
| 5.7.13, 5.7.14 | Process special programs, such as linguists and lawful permanent residents | Awkward | standardId | Standards vary by risk and clearance, not by program. |
| 5.7.15, 5.7.16 | Use the Army’s named databases | Platform | — | |
| 5.7.16.1 | Count incoming documents and case status daily | Fits | req.caseload | |
| 5.7.16.2 | Monitor who has each case | Fits | req.caseload | |
| 5.7.16.3 | Send material over systems with several classification levels | Awkward | control.unclassified | As 5.7.8. |
| 5.7.16.4 | Spot what must be reported to counterintelligence, police or force protection | Awkward | outsideReferralId | As 5.3.8. |
| 5.7.16.5 | Order an investigation or a document again | Awkward | req.complete | A report could go back, but a check couldn’t be ordered again. |
| 5.7.16.6 | Enter data and correct errors | Fits | req.report | |
| 5.7.16.7 | Review procedures for clarity | Platform | — | |
| 5.7.16.8 | Answer data calls | Fits | req.program | |
| 5.7.16.9 | Report volume, times and the age of pending work each week | Fits | req.caseload | |
| 5.7.16.10 | Withdraw eligibility when a person leaves | Fits | req.endtrust | |
| 5.8.1 | Give analytical support | Platform | — | |
| 5.8.2 | Rank each high risk case as high, medium or low | Awkward | req.alert | Alerts had a seriousness. Cases didn’t. |
| 5.8.3 | Assign cases by level of threat | Awkward | req.caseload | As 5.8.2. |
| 5.8.4 | Research possible risks a person’s forms show | Awkward | req.confirm | As 5.2.1.2. |
| 5.8.5 | Refer cases that meet a threshold to analysts and counterintelligence agents | Awkward | outsideReferralId | As 5.3.8. |
| 5.8.6 | Report on the contract each month | Platform | — | |
| 5.9 | Sort, scan, print and count incoming documents | Platform | — | |
| 5.10.1 | Create, maintain and correct records about people | Awkward | requestId | As 5.2.5.6. |
| 5.10.2 | Review case documents for completeness and accuracy | Fits | req.complete | |
| 5.10.3 | Ask other agencies for documents | Fits | req.confirm | |
| 5.10.4 | Make sure a case holds everything a decision needs | Fits | req.complete | |
| 5.10.5 | Assign open cases, and reopen ones closed without a decision | Awkward | req.caseload | A closed case stayed closed. |
| 5.10.6 | Review and process requests for action | Nowhere | — | As 5.4. |
| 5.10.7 | Check that an incident report has enough support | Fits | req.assess | |
| 5.10.8 | Process requests to accept another agency’s decision | Fits | req.earlier, req.passon | |
| 5.10.9 | Watch aging interim clearances, stopped investigations and overdue items | Awkward | req.task | Late items showed. An early start with no final decision didn’t. |
| 5.10.10 | Report status and act on it | Fits | req.task | |
| 5.10.11 | Order again through the right channels | Awkward | req.complete | As 5.7.16.5. |
| 5.10.12 | Enter data and correct errors | Fits | req.report | |
| 5.11.1 | Track cases that need a psychologist’s evaluation | Nowhere | — | |
| 5.12 | Give customers general help, and look after the office suite | Platform | — | |
| 5.13 | Run the mailroom | Platform | — | |

## DCSA, Personnel Security Alert Management Platform

DCSA posted this request on September 14, 2026, for vendors whose security products sort alerts. The numbers are ours, in the order of its ten desired capabilities.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 1 | Take in more than 40 sources as one stream of alerts | Awkward | req.alert | The model receives one stream. The investigating agency gathers the sources. |
| 2 | Match alerts to one person, with personal details masked | Awkward | req.assess | Signals about one event are joined, but nothing masks who it is. |
| 3 | Score alerts against the adjudicative guidelines, and explain each score | Awkward | req.alert | An alert had a seriousness, but nothing said what set it. |
| 4 | Suppress duplicates and clear low-risk alerts by rule | Awkward | req.alert | A person closed every alert, repeats included. |
| 5 | Put alerts in order of risk, not age, and pass serious ones on at once | Fits | req.alert | |
| 6 | Use the outcomes to improve the rules | Awkward | req.assist | Only the AI agent’s suggestions were compared with what people decided. |
| 7 | Work with the systems of record through open interfaces | Platform | — | |
| 8 | Show time to detect, time to respond, false alerts and backlog by priority | Awkward | req.program | The report counted how alerts were assessed, with no times or backlog. |
| 9 | Avoid lock-in to a vendor | Platform | — | |
| 10 | Run in classified environments | Platform | — | |

## Consumer Financial Protection Bureau, Background Investigation Case Management System

The Bureau’s request, with answers due November 20, 2015, describes an office that handled about 2,000 new investigations a year in an Access database. We scored sections 3 and 4.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 3.1 | Fit the system to the Bureau’s infrastructure | Platform | — | |
| 3.2 | Collect the intake forms online and send them on | Fits | req.forms | |
| 3.3 | Set up groups of users with restricted roles | Fits | control.access | |
| 3.4.1 | Check the pre-employment form and run initial checks before approval | Fits | req.formcheck, req.early | |
| 3.4.2 | Assign cases to staff | Fits | req.caseload | |
| 3.4.3 | Check that forms are complete, and return the ones that aren’t | Fits | req.formcheck | |
| 3.4.4 | Look for earlier investigations | Fits | req.earlier | |
| 3.4.5 | Decide who may have an identity card, and route the case | Awkward | req.decide | The decision on the card was there, but it went no further. |
| 3.4.6 | Take in new hires, transfers, changes and departures from the HR system | Fits | req.raise, req.endtrust | |
| 3.4.7 | Update the government-wide record | Fits | req.report | |
| 3.4.8 | Receive investigation files and match them to their cases | Fits | req.results | |
| 3.4.9 | Assign cases to adjudicators, produce the forms, and notify the person | Fits | req.decide, req.correspond | |
| 3.4.10 | Send the fingerprint and final results to the card service | Awkward | req.decide | As 3.4.5. |
| 3.4.11 | Fill in requests to other agencies to verify a clearance | Fits | req.passon | |
| 3.4.12 | Report on each program: employees, contractors, detailees and interns | Fits | req.program | |
| 3.4.13 | Provide online help and tutorials | Platform | — | |
| 3.4.14 | Store and migrate the data | Platform | — | |
| 4.0 | Meet federal security requirements | Platform | — | |

## HUD, Enterprise Personnel Security Case Management System

HUD’s sources sought notice of March 2017 lists 11 software features.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| 1 | Exchange data with OPM, the payroll center and HR Connect | Fits | req.report, req.request | |
| 2 | Follow the federal investigative standards | Fits | req.standard | |
| 3 | Decide clean cases by business rule | Awkward | req.decide | A person makes every decision in the model. |
| 4 | Give each specialist a work queue, and move tasks between them | Fits | req.task, req.caseload | |
| 5 | Keep an audit trail | Fits | control.history | |
| 6 | Configure HUD’s business rules | Platform | — | |
| 7 | Control access by role | Fits | control.access | |
| 8 | Handle employees and contractors in one place, with each contractor tied to a contract | Fits | req.request | |
| 9 | Attach and scan documents | Platform | — | |
| 10 | Show dashboards to managers and staff | Fits | req.caseload | |
| 11 | Report on timeliness, workload, projections and position designation | Awkward | req.program | Nothing projected the work ahead. |

## Tennessee Department of Human Services, criminal background checks

Tennessee issued RFP 34501-14725 in October 2024. We scored the scope of services in its draft contract, sections A.3 to A.11. “FTI” in the original is federal tax information.

| ID | What it asks for | Verdict | Where it lands | Note |
| --- | --- | --- | --- | --- |
| A.3 | Keep the data in the United States | Platform | — | |
| A.4 | Follow the Fair Credit Reporting Act and the federal child care rules | Awkward | req.propose | The person saw the evidence, but nothing named their right to a copy of a company’s report first. |
| A.5 | Keep two programs’ requests and results apart | Fits | control.access | |
| A.6.a | Protect the portal | Platform | — | |
| A.6.b | Give each user an account, and list the users on request | Platform | — | |
| A.6.c | Show each request and its results | Fits | req.request, req.results | |
| A.6.d | Report who opened what, and when | Fits | control.history | |
| A.6.e to A.6.h | Support, maintain and teach the portal | Platform | — | |
| A.6.i | Return results to the state’s own system each day | Fits | req.results | |
| A.7.a.i | Check each state a person lived in, or each county where a state has no statewide check | Awkward | req.standard | A standard said how many years to cover, not which places. |
| A.7.a.i.3, A.7.g | Don’t repeat a check done in the last 180 days without approval | Fits | req.earlier | |
| A.7.a.ii | Search the sex offender registry within 45 days | Fits | req.standard | |
| A.7.b | Report arrests, pending charges and convictions of any kind | Awkward | req.standard | A standard named the check, not what it must report. |
| A.7.c | Send the person’s details securely with each request | Fits | req.forms | |
| A.7.d | Set the service up within 30 days | Platform | — | |
| A.7.e | Return results within 5 business days | Fits | req.task | |
| A.7.f | Return a request with missing details within 5 business days | Fits | req.formcheck | |
| A.7.h | Report no record, a record, or an inconclusive result with why | Fits | req.results | |
| A.7.i | Give the charge, its date and its outcome, with the court documents | Fits | req.weigh, req.confirm | |
| A.8.a | Take requests from three divisions for staff who see tax information | Fits | req.request | |
| A.8.b.i | Check each county a person lived in | Awkward | req.standard | As A.7.a.i. |
| A.8.b.ii | Trace the person’s Social Security number | Fits | req.standard | One more check on the list. |
| A.8.b.iii | Get approval before a check in another country | Awkward | req.standard | As A.7.a.i. |
| A.8.c | Report felony convictions only | Awkward | req.standard | As A.7.b. The two programs want different things from the same check. |
| A.8.d | Send the person’s details and counties securely | Fits | req.forms | |
| A.8.e | Set the service up within 30 days | Platform | — | |
| A.8.f | Return results within 2 business days, or say that more time is needed | Fits | req.task | |
| A.8.g | Return a request with missing details within 2 business days | Fits | req.formcheck | |
| A.8.h | Report no record, a record, or an inconclusive result with why | Fits | req.results | |
| A.8.i | Give the charge, its date and its outcome, with the court records | Fits | req.weigh, req.confirm | |
| A.9 | Pay each state’s and county’s fees as they change | Nowhere | — | A check had no cost. |
| A.10, A.11 | Warranty and acceptance | Platform | — | |

## Sources

- [Personnel Security Support Services, HS002125RE012](https://sam.gov/opp/ec1b1237446945979397d6c9fea89dac/view): Defense Counterintelligence and Security Agency, posted April 10, 2025, with the draft Performance Work Statement.
- [RFI, DCSA Personnel Security Alert Management (PSAM) Platform](https://sam.gov/opp/8ff0acae872847959a2c12f284e24ecb/view): Defense Counterintelligence and Security Agency, posted September 14, 2026.
- [Background Investigation Case Management System, CFP-16-I-00001](https://sam.gov/opp/fcd7171df7b40e5c498522756c318402/view): Consumer Financial Protection Bureau, posted November 12, 2015.
- [HUD Enterprise Personnel Security Case Management System, DU100I-17-I-0003](https://sam.gov/opp/462a4642c617fac9a657a10ad98cefad/view): Department of Housing and Urban Development, posted March 9, 2017.
- [Criminal background checks, RFP 34501-14725](https://www.tn.gov/content/dam/tn/generalservices/documents/cpo/rfp-updates/34501-14725/RFP_34501_14725.pdf): Tennessee Department of Human Services, October 2024.
- [15 U.S.C. 1681b](https://www.law.cornell.edu/uscode/text/15/1681b), using credit and background reports, read December 30, 2026.
- [32 CFR 2001.80](https://www.law.cornell.edu/cfr/text/32/2001.80), standard forms for classified information, read December 30, 2026.
- [50 U.S.C. 3381](https://www.law.cornell.edu/uscode/text/50/3381), telling the FBI about possible espionage, read December 30, 2026.
- [45 CFR 98.43](https://www.law.cornell.edu/cfr/text/45/98.43), background checks for child care workers, read December 30, 2026.
