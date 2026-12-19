# Testing the contact center against real procurements

The [Federal contact center](../data/federal-contact.json) model follows a contact from the moment a person calls, chats, emails, writes or visits, through routing, the identity check and the answer, to a pass to the program office when only that office can resolve it. It also covers callbacks, complaints, the knowledge base, quality review, surveys and staffing. It was written from OMB Circular A-11 Section 280, NIST SP 800-63A-4, GSA’s gXCC and the oversight reports on the IRS and Social Security phone lines. This test reads two state procurements, a statewide pool and two federal requests for information, item by item, and then GSA’s draft work statement for its AI:

- **Fits**: it lands on an existing requirement, step, record, component or control without strain.
- **Awkward**: the model has a place for it, but only by stretching what that place means.
- **Nowhere**: nothing in the model can hold it.
- **Platform**: it describes the product, not the work. No domain model should hold these.

We read the first five documents before changing the model, so their verdicts describe the model as it was first written. GSA’s draft work statement was read after those changes, so its verdicts describe the changed model. We left out contract terms that say nothing about the work, such as where the contractor’s office is, its payroll, meetings, background checks and the project plan.

## Summary

| Procurement | Items | Fits | Awkward | Nowhere | Platform |
| --- | --- | --- | --- | --- | --- |
| [Nebraska Department of Labor, call center support for Unemployment Insurance services, RFP 121962 O3](https://das.nebraska.gov/materiel/purchasing/121962%20O3/121962%20O3.html), section V (May 22, 2025) | 58 | 37 | 12 | 3 | 6 |
| [North Carolina Division of Employment Security, UI Call Center Services, RFP 43-1389-26](https://evp.nc.gov/_entity/annotation/399e7232-c369-f111-a824-001dd802e1e9/863ea987-6d3e-ed11-9daf-001dd805ec0b), sections 2.3, 2.5 and 3.4 (pages dated October 9, 2025) | 26 | 17 | 4 | 1 | 4 |
| [Ohio Department of Administrative Services, Enterprise Contact Center, SRC0000030184](https://www.highergov.com/sl/contract-opportunity/oh-enterprise-contact-center-rfp-58807983/) (November 26, 2025) | 10 | 6 | 1 | 0 | 3 |
| [Food and Drug Administration, Contact Center Optimization, RFI FDA-RFI-2026-131159](https://sam.gov/opp/3c24569388414b03835975e2e2849d8a/view) (October 6, 2025) | 14 | 12 | 2 | 0 | 0 |
| [General Services Administration, AI Contact Center Solutions, RFI RFIAICCS121925](https://sam.gov/opp/d816d8fa5a9f4c7f83c7558e787cf85b/view) (December 19, 2025) | 9 | 6 | 1 | 0 | 2 |
| [General Services Administration, Artificial Intelligence (AI) Contact Center Solutions, draft Performance Work Statement](https://sam.gov/opp/d816d8fa5a9f4c7f83c7558e787cf85b/view), attached to RFIAICCS121925 (December 19, 2025) | 50 | 27 | 10 | 5 | 8 |
| **Total** | **167** | **105** | **30** | **9** | **23** |

Nebraska and North Carolina buy the same thing: a contractor to answer the first tier of calls about unemployment insurance, with the state’s own staff taking what the contractor can’t resolve. Nebraska’s scope of work is the most detailed document here. It sets the hours, the languages, the scripts, what goes into the contact record, how callbacks to state staff are booked, the service levels and the quality program. North Carolina’s detailed requirements are in a workbook, Attachment L, that isn’t posted, so this test reads its goals and its context diagram, which names each person and system the contact center works with. Ohio’s RFP sets up a pool of vendors for a statewide contact center that serves many agencies, which is the design this domain takes. The FDA and GSA documents are short notices that list what each agency wants to learn about.

The core of the model held. The work in every document lands on the model’s own steps: reach the agency, route, check identity, answer, pass on, call back, survey, score, report, forecast and schedule. Nebraska’s callbacks to state staff are the model’s pass to the program office, and its key performance indicators are the model’s measures. The misses come from one thing the model left out: a contractor running the contact center for the agency. A contractor needs service levels the agency checks, a plan when it misses one, training the agency approves before agents take calls, and scripts the agency signs off. A few smaller gaps showed up across documents: interpreters, callers who act for a business or someone else, consults during a call, handle time and the tiers of support.

GSA’s draft work statement is for a second contractor whose AI would answer tier 0 and tier 1 contacts for gXCC, GSA’s shared contact center, which took about 3 million calls, emails and chats in fiscal year 2025 for USAGov, Login.gov, GSA’s acquisition systems, the FDA’s emergency line and the State Department’s overseas citizen services. It asks the most of the model’s AI. The help assistant’s design held: it answers from approved content, hands on what it can’t settle and keeps people in charge of what changes a case. What the model lacked was the governance around the AI itself: testing it against the agency’s own questions before every change, reporting incidents, checking its own answers each month and keeping vendors from training on the agency’s contacts.

## What we changed

- **Service levels and corrective action.** A new requirement, req.levels, lets the contact center manager set service levels for each queue and channel. Each month’s report shows every level met or missed from the agency’s own contact records, never from figures a contractor reports alone. A missed level gets a corrective action plan with its cause, owner and date. Where a contractor answers some queues, the agency’s contracting officer’s representative sees the same report and approves the plan (Nebraska B service 4, C.3.A.v and C.3.D.ii, North Carolina 3.4.1).
- **Training before taking contacts.** A new requirement, req.train, builds each program’s training from its published articles and scripts, and the program office approves it. Routing gives an agent a program’s skill only after they complete its training, and agents take an update before a rule change takes effect. The step became “Train and coach the agent” (Nebraska B service 5.b).
- **Scripts.** req.article now lets an article be a script: the questions an agent asks and the steps they follow, approved the same way as an answer (Nebraska B service 1.c and C.3.B, FDA tier 1).
- **Interpreters.** An interpreting service is a new system component. The agent adds an interpreter to the call for any language the agents don’t speak, and the contact records the language and the interpreter. The deployment has a node for it in the providers zone (Nebraska B general 6.b, North Carolina table 1, item 4).
- **Callers who act for someone else.** The member of the public may call for themselves, their business or someone they may act for. req.verify checks an employer, an appointed representative or a family member against the program’s record of who may act for that person or business, and they hear only what that permission covers (North Carolina 2.5 and table 1, item 2).
- **Booked callbacks from program staff.** When the program office calls the person back, req.passon books a time from the office’s open callback times, and the office’s staff get a list of each day’s callbacks (Nebraska C.3.C).
- **Handle time and hold time.** Each contact records its time on hold, its handle time and the work after it ends. Reports show them by queue and agent, by half hour, day, week, month and year, and by topic (Nebraska B service 6 and C.3.F).
- **Tiers, consults and warm transfers.** req.route names the tiers, from self-service to the general queues, the specialist queues and the program office, and the glossary defines them. An agent can consult a supervisor or a specialist during a contact, or introduce the caller to the next agent before a transfer, and the caller keeps their place (FDA tiers 1 to 3, Ohio, North Carolina table 1, items 6 and 7).
- **Changes in self-service.** Self-service and the help assistant can now make the changes the program’s own portal allows, such as a new mailing address, after the identity check each change needs. The person confirms each change before it is made, and no assistant changes a payment account (GSA).
- **Live monitoring.** A supervisor can listen to a live call or read a live chat to help an agent, and the agent sees that they are. Where a contractor answers a queue, the agency’s staff can watch it the same way (Nebraska C.3.H).
- **Smaller changes.** The quality checklist includes a courteous, clear manner (Nebraska C.3.A.vii). An outage alerts the program offices as well as supervisors, with the expected time to restore the service (Nebraska B service 7). The domain’s environment notes that many agencies have a contractor answer the first tier.

### From GSA’s draft work statement

- **Testing and incidents for AI agents.** A new control tested each AI agent before it is used and after every change to its model, instructions or articles, against questions with known answers that the agency keeps and the vendor never sees, including attempts to make it break its limits. A serious AI incident went to the agency’s AI governance officials within 72 hours and the agent was switched off until it was fixed. No vendor trains its models on the agency’s contacts without written approval (5.5.2, 7.6, 7.7.1 and 7.7.3 to 7.7.6). These duties then moved into the shared AI assistance pattern’s control, now “Human review and testing of AI agents”, so every domain keeps them.
- **Checking the help assistant’s own answers.** req.sample now samples at least 200 contacts each month that the help assistant handled alone, checks it understood the question and answered only what its article says, and compares answers across languages and groups of callers. A new measure, measure.grounded, counts the share it gets right (5.1.3, 5.5.3, 6.2).
- **Confidence and autonomy for each program.** Each program sets which questions and changes self-service may complete on its own and how sure the help assistant must be before it answers. Below that it hands on, and when the program’s agents are off duty it offers a callback (4.5, 5.1(s) and 5.1(y)).
- **Emergencies.** A program office’s liaison can approve an urgent article, a phone menu announcement and talking points, published on every channel within an hour, which come down when the emergency ends (the State Department’s overseas citizen services).
- **Agency web pages as articles.** An article can be a page on the agency’s own website, with the pages it links to one or two levels deep, checked again whenever the page changes (USAGov, 5.1.1).
- **Smaller changes.** Text messages and web forms are contact channels. A congressional office with the person’s written consent can act for them. The audit trail logs each change to an AI agent’s model, instructions or thresholds.

### Hiring and program notices

Two changes followed from this test. Hiring now adopts public contact: applicants ask the agency contact an announcement names or the contact center, and the human resources specialist answers in the staffing workspace, amending the announcement when every applicant needs the answer. And every program that adopts public contact now sends the contact center notice of its mailings, deadlines and payment dates, which the contact center’s forecast takes in (`integration.notices` and `integration.events`).

### Nebraska’s call report

Nebraska posted a daily report of its English and Spanish queues from February 2024 to June 2025 and its phone menu with the RFP. The domain now cites them: about twice as many calls in January as in September, nearly twice as many on Mondays as on Thursdays, the most on the day after a holiday, and 8.8 minutes to handle a call, which matches the agent assistant calculator’s 0.15 hours. Spanish callers hung up six times as often as English callers, so service levels are now set for each language as well as each queue and channel. The phone menu’s choice to report fraud led the contact center to pass fraud reports to the Inspector General’s hotline, with the caller’s consent, instead of to the program office.

## What we left out

- **Knowledge questions as identity checks.** Nebraska’s agents record the caller’s mother’s maiden name and the last four digits of their Social Security number. The model keeps both in the record but never accepts them as proof of identity, because NIST SP 800-63A-4 forbids knowledge questions for that.
- **The contractor’s own operations.** Hiring, payroll, the office, telework rules, meetings and inspections are contract terms, not contact center work.
- **The platform.** Cloud hosting, configuration within 48 hours, exports, ad hoc reports, case views and remote access for contractor agents describe the product.

## Nebraska, item by item

The items come from section V. Its business requirements, B, have two numbered lists, general and call center service, and C is the scope of work.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| B general 3.a.vi | A toll-free number, or work with the existing one | Fits | component.carrier |
| B general 4 | Calls answered 8 a.m. to 5 p.m. on weekdays, except state holidays | Fits | Each queue’s hours |
| B general 6.a | At least 10 percent of agents fluent in Spanish and English | Fits | req.access and req.schedule, by the Spanish queue’s skill |
| B general 6.b | Telephone interpreting for other languages | Awkward | req.access sent the call to “an interpreter”, but no interpreting service existed. Now component.interpreters |
| B service 1.a | Inbound claim questions and callback scheduling | Fits | req.contact and req.passon |
| B service 1.b | Integrate with the state’s phone system | Platform | |
| B service 1.c | Call scripts the state approves before use | Awkward | Articles answered questions, not scripts. Now req.article |
| B service 2 | Name, address, claim number, phone and mother’s maiden name entered in the CRM and NEworks | Fits | req.contact, with the case reference sent through the program office interface. The maiden name never proves identity |
| B service 3 | A phone menu that follows approved scripts, offers languages and reports on itself | Fits | component.voice, req.selfserve, req.access and measure.selfserve |
| B service 4 | Monthly performance reviews, staffing and line checks, and penalties for missed standards | Nowhere | New req.levels |
| B service 5.a.i | Staff levels that meet projected call volumes | Fits | req.forecast and req.schedule |
| B service 5.a.i | An account manager, supervisors, a quality analyst and agents | Fits | The personas |
| B service 5.b | Training: the state trains the trainers on the top reasons for calls, the contractor keeps training records the state approves, and refreshers | Nowhere | New req.train |
| B service 6.a | A live dashboard of calls received, abandoned, answered and resolved, and service level compliance | Fits | req.realtime and req.report |
| B service 6.a.ii | Reports by hour, day and week | Awkward | req.report was quarterly. Now by half hour, day, week, month and year |
| B service 6.a.v | Agent performance: handle time, resolution and satisfaction | Awkward | Contacts didn’t record handle time. Now they do |
| B service 6.a.vi | Call categories with their volumes, common issues and feedback | Fits | The contact’s topic and req.causes |
| B service 6.b and c | Custom and ad hoc reports | Platform | |
| B service 7 | Tell the state at once of a disruption, with a timeline | Awkward | control.recovery alerted supervisors only. Now the program offices too, with the expected time to restore |
| C.3.A.i to iii | First-tier answers on claim status, documents and the program, resolved or escalated | Fits | req.contact and req.passon |
| C.3.A.iv | No caller waits more than 3 minutes | Fits | The queue’s target wait |
| C.3.A.v | Tell the state and give a corrective action plan when waits pass 3 minutes | Awkward | req.realtime alerted the supervisor, with no plan. Now req.levels |
| C.3.A.vi | Tell callers the wait and when to expect a callback | Fits | req.waittime |
| C.3.A.vii and viii | Courteous, clear and empathetic calls | Awkward | The quality checklist didn’t score manner. Now it does |
| C.3.A.ix | Collect feedback and resolve dissatisfaction | Fits | req.complaint and req.survey |
| C.3.A.x | An after-call survey the state approves | Fits | req.survey |
| C.3.B.i and ii | The CRM records the caller, the last four digits of their SSN, the call’s reason, a summary and the callback time, also in NEworks | Fits | req.contact and req.passon |
| C.3.B.iii to v and vii | Configurable within 48 hours, integrations, exports and a report library | Platform | |
| C.3.B.vi | Workflows for state managers to assign callbacks and escalations | Fits | req.task |
| C.3.B.viii | Case tracking, quality assessment, agent ratings and team dashboards | Fits | The contact lifecycle, req.sample and req.realtime |
| C.3.B | Case views by owner, team and all, with priorities and notes | Platform | |
| C.3.B | Templates and guided scripts for common scenarios | Awkward | As B service 1.c. Now req.article |
| C.3.B | Activities with due dates, priorities, reminders, owners and history | Fits | req.task |
| C.3.B | Activity analytics, configured without programming | Platform | |
| C.3.C.i and ii | A callback from state staff in a one-hour window the next business day, confirmed with the caller | Awkward | req.passon gave the office’s standard date, not a booked time. Now it books one |
| C.3.C.iii and iv | Callback details and records | Fits | req.passon |
| C.3.C.v and vii to ix | Callback follow-up tracked, a daily list for staff, missed callbacks rescheduled and assigned within 15 minutes | Fits | req.task, with the daily list now named in req.passon |
| C.3.C.vi | Weekly callback logs | Fits | req.report |
| C.3.D.i | Answer 95 percent of calls | Fits | measure.answered |
| C.3.D.ii | Corrective action when more than 10 percent of calls are abandoned | Nowhere | New req.levels |
| C.3.D.iii | Resolve 80 percent of calls on the first contact | Fits | measure.firstcontact |
| C.3.E.i | Stay on the line or ask for a callback | Fits | req.waittime |
| C.3.E.ii and iii | Scalable, and configurable within 48 hours | Platform | |
| C.3.E.iv | Route by language, intent and division | Fits | req.route |
| C.3.E.v | Agent status and workload | Fits | req.realtime |
| C.3.E.vi | Escalate to specialist teams | Fits | req.route |
| C.3.F.ii | Add or move staff for peaks | Fits | req.schedule and req.realtime |
| C.3.F.iv | Average speed of answer of 3 minutes | Fits | measure.answered |
| C.3.F.iv | Average handle time of 10 minutes and after-call work of 1.5 minutes | Awkward | The forecast had handle time, but contacts didn’t record it. Now they do |
| C.3.F.iv | Abandoned calls under 10 percent | Fits | req.report |
| C.3.F.iv | Repeat callers under 20 percent | Fits | measure.firstcontact |
| C.3.F.iv | Scheduled callbacks under 20 percent | Fits | measure.passedon |
| C.3.F.iv | Satisfaction of 85 percent | Fits | req.survey |
| C.3.F.v | Accurate records on 95 percent of calls | Fits | req.sample |
| C.3.F.v | No hold longer than 2 minutes | Awkward | Contacts didn’t record hold time. Now they do |
| C.3.H | The state monitors agents on site and online | Awkward | req.sample reviewed contacts afterward, with no live listening. Now req.realtime |
| C.3.I.i and ii | Record every call, keep it 30 days and provide it within 24 hours | Fits | control.privacy and the contact’s recording |
| C.3.I.iii and iv | A quality program with monitoring and feedback | Fits | req.sample and req.coach |

## North Carolina, item by item

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 2.3 | Accessible, efficient support for claimants | Fits | req.access and outcome.reach |
| 2.3 | Scale quickly as claim volumes change | Fits | req.forecast and req.realtime |
| 2.3 | Work securely with the division’s systems | Fits | component.programs and component.programsystems |
| 2.3 | Intelligent automation and an AI phone menu | Fits | The help assistant on the phone and req.selfserve |
| 2.3 | Modernization and technology standards | Platform | |
| 2.3 | State and federal security, privacy and performance rules | Platform | |
| 2.5 | AI virtual agents | Fits | component.assistant |
| 2.5 | Intelligent routing | Fits | req.route |
| 2.5 | Analytics | Fits | req.report |
| 2.5 | Service in many languages, accessible to all | Fits | req.access |
| 2.5 | Faster answers and more first-call resolution | Fits | measure.answered and measure.firstcontact |
| 2.5 | A better experience for employers | Awkward | The caller acted only for themselves. Now role.caller and req.verify cover a business |
| 2.5 | A lower cost to serve | Fits | measure.cost |
| 3.4.1 | Service levels with a measurement method, service credits and escalation | Nowhere | New req.levels |
| Table 1, 1 | Claimants file, get help and status, and get callbacks | Fits | req.contact, req.waittime and req.passon |
| Table 1, 2 | Employers report layoffs and separations and get callbacks | Awkward | As 2.5. Now req.verify |
| Table 1, 3 | Division agents take escalations and make outbound calls | Fits | req.passon and the program office’s callback |
| Table 1, 4 | Agents transfer calls to a translation service | Awkward | No interpreting service existed. Now component.interpreters |
| Table 1, 5 | The state’s relay service for callers who are deaf, hard of hearing or deafblind | Fits | req.access and component.carrier |
| Table 1, 6 | Contractor agents answer first and make callbacks | Awkward | The model had no contractor. Now role.agent, req.levels and req.train |
| Table 1, 7 | Contractor agents escalate to division agents | Fits | req.route |
| Table 1, 8 | The benefits system of record, read and updated | Fits | component.programsystems |
| Table 1, 9 | The phone menu routes, serves and deflects calls | Fits | component.voice |
| Table 1, 10 | Web chat in the claimant portal, passed to the call center | Fits | req.selfserve |
| Table 1, 11 | Identity management for agents and systems | Platform | |
| Table 1, 12 | Remote access for contractor agents | Platform | |

## Ohio, FDA and GSA, item by item

Ohio’s page lists ten capabilities without numbers, and the FDA and GSA notices list what each wants to learn in a few groups. We numbered them in page order. GSA’s questions about the market, its draft work statement and past deployments ask about vendors, not the work, so they aren’t counted.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| Ohio 1 | Analytics and reporting | Fits | req.report |
| Ohio 2 | Every channel | Fits | req.contact |
| Ohio 3 | Workforce optimization | Fits | req.forecast, req.schedule and req.realtime |
| Ohio 4 | Automation | Fits | req.selfserve and the assistants |
| Ohio 5 | Cloud infrastructure | Platform | |
| Ohio 6 | Security and compliance | Platform | |
| Ohio 7 | Self-service | Fits | req.selfserve |
| Ohio 8 | Integration | Platform | |
| Ohio 9 | Collaboration tools for agents | Awkward | Agents could transfer but not consult. Now req.route |
| Ohio 10 | Intelligent, skills-based routing | Fits | req.route |
| FDA 1 | Govern the content on every channel | Fits | req.article, req.approve and req.release |
| FDA 2 | One set of intake forms | Fits | One help center for every program, req.contact |
| FDA 3 | Better website search | Fits | req.selfserve |
| FDA 4 | FAQs and video self-service | Fits | req.article |
| FDA 5 | An enterprise tier 1 call center | Fits | The domain |
| FDA 6 | Triage | Fits | req.route |
| FDA 7 | Call scripts | Awkward | As Nebraska B service 1.c. Now req.article |
| FDA 8 | Automatic call distribution in every center | Fits | component.routing |
| FDA 9 | Specialist knowledge at tiers 2 and 3 | Fits | req.approve, by the program office |
| FDA 10 | Case management and a CRM | Fits | The contact record and req.task |
| FDA 11 | Tiered support | Awkward | Tiers were only implied. Now req.route and the glossary name them |
| FDA 12 | Escalation management | Fits | req.passon and req.task |
| FDA 13 | Measures across the tiers | Fits | req.report |
| FDA 14 | Quality assurance | Fits | req.sample |
| GSA 1 | AI on voice, chat and email | Fits | The help assistant on chat and phone, the agent assistant on every channel |
| GSA 2 | Integration with government and other systems | Platform | |
| GSA 3 | Accurate answers from the agency’s sources | Fits | Published articles only, req.selfserve |
| GSA 4 | Automation and a better experience | Fits | req.selfserve |
| GSA 5 | AI accuracy and quality kept up over time | Fits | req.assist and measure.assist |
| GSA 6 | Human-in-the-loop interventions | Fits | req.assist, control.oversight and the handoff to an agent |
| GSA 7 | Peak demand | Fits | req.forecast and the help assistant |
| GSA 8 | Adapt as needs change | Platform | |
| GSA 9 | Automate tier 0 and tier 1 contacts as far as possible | Awkward | Self-service never changed a case. Now it makes the changes the program’s portal allows, after the check and the person’s confirmation |

## GSA’s draft work statement, item by item

Below its section headings the work statement uses unnumbered bullets, which we lettered in document order. We left out its contract terms: personnel, kickoff, contract type, travel, invoicing and data rights.

| Item | Requirement | Verdict | Where it lands |
| --- | --- | --- | --- |
| 1.3(a) | One consistent experience wherever the public reaches the programs TTS serves | Fits | The domain, one front door for every program |
| 1.3(c) | Automate tier 0 and tier 1 contacts to cut cost | Fits | req.selfserve, measure.selfserve and measure.cost |
| 1.3(d) and 5.1(w) | Improve the AI continuously from analytics and feedback | Fits | req.flag, req.assist and measure.assist |
| 1.3(e) and 5.1(aa) | English, Spanish and other languages on the caller’s channel | Fits | req.access |
| 1.4, State | Agents collect travelers’ details for the department’s registry | Fits | req.contact, a request taken on the caller’s behalf and passed to the program’s system |
| 1.4, State | In an emergency, the department sends phone menu messages and talking points | Nowhere | req.release now has an urgent path |
| 1.4, FDA | A warm transfer to the duty officer | Fits | req.route |
| 1.4, USAGov | Articles synced each night from USA.gov pages | Awkward | Articles were written in the knowledge base. Now req.article takes in agency web pages |
| 2.0(a) and 5.1(a) to (f) | Agentic and generative AI, language models, retrieval and intent recognition | Platform |  |
| 2.0(c) and 5.1.2 | Work with or over existing contact center, Salesforce and ServiceNow systems | Platform |  |
| 2.0(d) and 5.1(g) to (l) | Voice, chat, email, web forms and text messages | Awkward | Text messages weren’t a channel. Now req.contact names them |
| 2.0(d) | Congressional offices and businesses as well as the public | Fits | req.verify, people who act for someone else, now naming a congressional office with the person’s consent |
| 2.0(e) | Agent assist: drafts, next steps, knowledge, summaries, sentiment and guidance | Fits | component.copilot and req.assist |
| 2.0(n) and 6.3 | A backup that runs around the clock, service restored within 4 hours and notices by severity | Fits | control.recovery |
| 2.0(o) and 5.1.3(a), (c) to (f) and (h) | Trends in volumes, channels, topics, handoffs, handle and queue times | Fits | req.report and req.causes |
| 4.5 | AI around the clock, with no handoff when agents are off duty, set by each program’s hours | Awkward | The assistant always handed on. Now it offers a callback in the program’s hours |
| 4.7 | The government supplies business rules, articles, website content and quality expectations | Fits | req.article and req.approve |
| 5.1(m) | Tier 0 self-service transactions | Fits | req.selfserve, the changes the program’s portal allows |
| 5.1(n) and (o) | Tier 1 resolved by AI and tier 2 by people | Fits | The tiers in req.route |
| 5.1(p) | Escalation paths, agent override and feedback for retraining | Fits | req.assist and control.oversight |
| 5.1(q) | 99.9 percent uptime and 10,000 sessions at once | Platform |  |
| 5.1(r) | Different policies, data and routing for each program | Fits | Articles and queues by program |
| 5.1(s) | Confidence thresholds and rules that trigger a handoff | Awkward | The assistant handed on only when no article answered. Now each program sets a threshold |
| 5.1(t) and (u) | End-to-end automation through secure interfaces | Fits | req.selfserve and component.programs |
| 5.1(v) and (bb) | Context across channels, tailored to the person’s history | Fits | req.contact, with earlier contacts and the transcript handed on |
| 5.1(y) | Autonomy set for each program, from fully automated to human approval | Awkward | One rule served every program. Now each program sets what self-service may complete |
| 5.1(cc) | Detect errors and unclear requests, recover or hand on | Fits | The help assistant’s limits |
| 5.1(x) and 8.1 | Section 508, including call centers and automated self-service | Fits | req.access |
| 5.1.1(a) to (c) | Take in websites and PDFs and follow links one or two levels deep | Awkward | As 1.4, USAGov. Now req.article |
| 5.1.1(d) and (e) | Answers grounded in verified sources, retrieved during the conversation | Fits | The help assistant answers only from published articles |
| 5.1.1(g) | Update knowledge as policy changes | Fits | req.article and req.release |
| 5.1.3(b) and 5.5.3 | Intent recognition accuracy on 200 to 500 sampled interactions a month, and answer accuracy | Awkward | Quality review sampled agents’ contacts, not the assistant’s. Now req.sample and measure.grounded |
| 5.1.3(g) | Sentiment and emotional tone | Platform |  |
| 5.1.3(i) | Latency, drift and error logs | Platform |  |
| 5.1.3(j) | Article effectiveness, gaps and outdated content | Fits | req.flag and measure.knowledge |
| 5.1.3(k) | Adherence to required scripts | Fits | req.sample, with scripts in req.article |
| 5.2 | A survey after each AI interaction: was it resolved, and was a person needed | Fits | req.survey and measure.selfserve |
| 5.4 | Training government staff to use the AI tools | Platform |  |
| 5.5.2 and 7.7.6 | A test plan before release and each change, and the government’s own hidden test data | Nowhere | Now control.oversight |
| 5.5.3 | A monthly report against the KPIs | Fits | req.levels |
| 5.5.3 | Containment and resolution rates | Fits | measure.selfserve |
| 5.5.3 | Response time per turn and uptime | Platform |  |
| 6.2(a), (p) and 7.7.2 | Monitoring accuracy, safety and bias | Awkward | No one checked the assistant’s answers for bias. Now req.sample compares them across languages and groups |
| 6.2(b) and (d) | Logs of prompts, outputs, decisions and escalations | Fits | The transcript, the suggestion record and control.audit |
| 6.2(c), (f) and (i) | Transparency about configuration, prompts and thresholds, and notice of changes | Awkward | control.audit logged articles and routing rules only. Now AI agent changes too |
| 6.2(n) and (o) | Random sampling for accuracy, misinformation and unsafe content | Awkward | As 5.1.3(b). Now req.sample |
| 7.6 | No training on government data without authorization | Nowhere | Now control.oversight |
| 7.7.1 | Serious AI incidents reported within 72 hours | Nowhere | Now control.oversight |
| 7.7.3 to 7.7.5 | A risk assessment, tests against prompt injection and data leaks, and documented behavior | Nowhere | Now control.oversight |
| 7.7.4(d) | No models from companies controlled by named countries | Platform |  |
