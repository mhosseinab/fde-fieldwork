# FDE Fieldwork content review

Reviewed 23 December 2026. Course content version 1.1; browser backup format remains version 1.

## Assessment

The original course covered the right themes: discovery, measurable scope, data contracts, retries, access boundaries, retrieval, evaluation, rollout, customer communication and handover. The main weakness was practical depth between those themes. Some lessons named a principle without enough detail to apply it or enough feedback to judge a written response.

This update keeps the course aimed at experienced software and AI engineers. Basic programming, API/database work and deploying a small service remain prerequisites. The additions teach decisions that connect those existing skills to customer delivery.

## Gaps and additions

| Area | Finding | Addition |
| --- | --- | --- |
| Business value | Operating cost was covered, but not a full decision model for eligible work, actual use, net effort and delivery cost. | `m2-l4`: adoption-adjusted value case, means versus medians, capacity versus cash, sensitivity, setup costs and funding decisions. A fifth interactive lab calculates these relationships. |
| Complete integration | Event replay and transactions were covered. A full initial import, continuation, checkpoint recovery and deletion lifecycle were too brief. | `m3-l4`: empty intermediate pages, opaque cursors, atomic page/checkpoint writes, tombstones, index cleanup, access revocation and resynchronization. |
| Model application boundary | Bounded tools and evidence were covered. Provider states, typed outcomes and semantic validation needed separate treatment. | `m4-l4`: refusal/incomplete/error handling, an illustrative TypeScript contract, shape versus meaning, citation checks and deterministic adapter fixtures. |
| Trustworthy evaluation | Holdouts and denominators were already present. The course needed a protocol for iteration without quietly reusing inspected test evidence. | `m5-l4`: development/validation/final holdout roles, grouped and temporal splits, matched regressions, calibration, repeated trials and uncertainty. |
| Reliability | Rollout, logs, incidents and runbooks were covered. User-facing reliability and overload decisions needed concrete practice. | `m6-l4`: SLI/SLO, error budgets, bounded queues and concurrency, shared deadlines/retry budgets, recovery objectives and rehearsals. |
| Adoption | The funnel showed where users dropped away, but not how to choose an intervention. | `m7-l4`: workflow observation, representative users, training and teach-back, source-checking friction, ownership and review decisions. |
| Reusable delivery | Field feedback was mentioned without a method for choosing where a customer-specific change belongs. | `m7-l5`: configuration versus adapter versus product capability, contract tests, support ownership, retirement triggers and evidence for product prioritization. |
| System design | The coding kit exercised useful invariants but did not connect them into a complete service design. | `m8-l4`: a non-LLM logistics workbench, source/case ownership, synchronous and background interfaces, durable acceptance, failures, capacity, freshness and simpler alternatives. |
| Feedback on written work | Reflections and checklists lacked model comparisons. | Worked responses for all eight new lessons and twelve existing lessons. They expose assumptions, alternatives, owners and evidence gaps; they are examples, not automated grades. |
| Transfer and ambiguity | Existing multiple-choice and stakeholder exercises were relatively tidy. | A separate conflicting-stakeholder snapshot and three optional interview brief changes, each with a worked comparison. |

The architecture lesson is placed before the existing capstone. The existing capstone ID remains `m8-l3` so saved links and completions keep working.

## Content corrections

1. **Comparable baselines.** Northstar's 18-business-hour first-response median and 15-minute handling median describe the fictional support operation. The FAQ-only pilot needs a comparable eligible-FAQ baseline with the same clock, calendar, ticket categories and measurement window, plus counts. The scope and capstone now say this explicitly.
2. **Holdout lifecycle.** The evaluation worksheet previously suggested inspecting failures, changing the system and rerunning an unchanged held-out comparison. It now distinguishes development/regression checks from independent final evidence. Once inspected failures guide changes, those cases are no longer untouched final evidence.
3. **Interview pacing.** The decomposition lesson now matches the interview room's six phases: 5, 7, 10, 10, 8 and 5 minutes. This is a practice schedule, not a claim about a particular employer's hiring process.
4. **Metric meaning.** The advanced evaluation material distinguishes an acceptable automated escalation from an automatically resolved ticket. A correct routing decision is not proof of completed customer work.

No arithmetic errors were found in the original English lesson examples during this review. Their synthetic-data and self-review limits were already clear and remain in place.

## Interactive additions

The business-value lab uses a separate invented scenario. Its starting assumptions are 600 tickets/week, 40% eligibility, 60% actual use, a manual mean of 18 minutes, an assisted mean of 10 minutes including routine review, and 10% of assisted cases needing six additional minutes of rework. It also includes two internal maintenance hours/week, a hypothetical €35/hour capacity valuation, €70/week incremental cash cost, 80 build hours and €500 setup cash.

Those assumptions produce 144 assisted cases, 7.4 net minutes saved per assisted case, and 15.76 net capacity hours/week. Net resource value is €481.60/week and simple capacity-based payback is approximately 6.85 weeks. With no documented avoided spend, cash change remains **−€70/week**. These are arithmetic consequences of assumptions, not measured benefits or current prices.

The lower-use/more-rework preset changes use to 30% and rework to 20%, producing €145.60/week net resource value. Zero use, negative time savings, zero/negative weekly benefit, and a flat zero weekly balance have explicit behavior; the lab does not display infinite payback or hide negative capacity. Saving records the assumptions and result as simulation evidence in the notebook.

The new notebook builders are **business case**, **adoption plan** and **decision record**, each with six bilingual fields and a complete synthetic example. Six new glossary entries explain capacity value, incremental cash flow, sensitivity analysis, teach-back, adapters and sunk costs.

The stakeholder challenge distinguishes 30/120 used/eligible from 30/50 used/reviewed, an unverified late-shift subset, and a six-ticket timing sample without a comparable baseline. The interview changes ask the learner to respond to assignment delay, uncertain studio entitlements and late carrier evidence. No simulated report updates the original case's permissions or establishes a real customer outcome.

## Size and learning evidence

| Component | Before | After |
| --- | ---: | ---: |
| Modules | 8 | 8 |
| Lessons | 24 | 32 |
| Interactive browser labs | 4 | 5 |
| Worked comparisons for open-ended lesson practice | 0 | 20 |
| Notebook builders | 5 | 8 |
| Glossary entries | 16 | 22 |
| Optional changing-brief interview exercises | 0 | 3 |
| Conflicting-stakeholder challenges | 0 | 1 |

The original lessons already had worked teaching examples; the twenty new comparisons specifically answer the open-ended practice prompts. Suggested pacing changes from six to eight weeks at four to six hours per week. This is an estimate; external coding, customer access and deployment can take longer.

## Primary reading used in the review

The lessons contain their own source links. These primary sources support the teaching decisions; scenarios and calculations are original instructional examples.

- [OpenAI FDE role](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/): end-to-end customer delivery, adoption, evaluation and reusable field learning.
- [GOV.UK: measuring service benefits](https://www.gov.uk/service-manual/measuring-success/measuring-service-benefits) and [user research in live](https://www.gov.uk/service-manual/user-research/user-research-in-live): benefits assumptions, baselines, observation and ongoing improvement.
- [Microsoft Graph delta query](https://learn.microsoft.com/en-us/graph/delta-query-overview): provider-specific continuation, completion and change-tracking semantics. This is an example, not a universal API contract.
- [PostgreSQL transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html): local atomic updates; external projections remain separate.
- [OpenAI structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs): completion/refusal/incomplete handling and limits of schema adherence.
- [scikit-learn cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html) and [probability calibration](https://scikit-learn.org/stable/modules/calibration.html): independent selection/evaluation, groups, time and observed probabilities. Applying these principles to prompt/retrieval selection is the course's instructional application.
- [OpenAI evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices): task-specific cases, human comparison and grader limitations.
- [Google SRE: implementing SLOs](https://sre.google/workbook/implementing-slos/) and [handling overload](https://sre.google/sre-book/handling-overload/): user-visible indicators, decision policies and bounded work.
- [AWS: timeouts, retries and jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) and [recovery objectives](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html): failure budgets and tested recovery.
- [Microsoft: anti-corruption layer](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer) and [asynchronous request-reply](https://learn.microsoft.com/en-us/azure/architecture/patterns/asynchronous-request-reply): bounded translation and visible background-work contracts.
- [AWS: transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html): coordinating durable state with separately delivered work.

## Validation and compatibility

- 27 JavaScript tests cover course structure, bilingual field presence, unique and stable lesson IDs, code/table shape, template persistence, old-backup restoration, lab registration and value-model arithmetic/edge cases.
- 21 existing Python contract tests cover the reference exercise. The downloadable nine-file ZIP must still match its source exactly.
- Syntax checks cover every shipped JavaScript file. The GitHub Actions validation and Pages deployment both passed.
- Live browser checks confirmed the expanded path, keyboard-accessible worked responses, design-contract table, typed code example, both value presets, invalid-input handling, new notebook fields and changing-brief controls. English and Persian/RTL views were checked; no console errors were observed in the tested flows.
- All old lesson IDs and exercise option order are retained. The local storage key and backup version remain unchanged. Previously completed lessons stay complete; the larger curriculum changes the percentage denominator.
- No live model or customer integration is introduced. Learner writing and simulation records remain local to the browser, with existing JSON and Markdown export.

## Remaining limits at the first review

Completion still records practice and self-review, not independently observed job readiness. Existing diagnostic questions sample lesson decisions; the added changing briefs and written comparisons improve transfer practice without pretending to be a validated examination.

The browser labs use fixed or user-entered synthetic data. They do not prove a connector works against a real provider, that an evaluation represents production, or that a team can recover a real deployment. The external capstone still requires running software, permission checks, recovery rehearsal, an authorized user and honest evidence. A peer or customer review remains valuable where the learner cannot independently verify their own reasoning.

This update does not add beginner language tutorials, a full cloud-specific backend starter, live model calls or an automated grader. Those would change the course's prerequisites or operating model and are not necessary to use the added material.


## Follow-up lab implementation

The subsequent review identified six execution and feedback gaps. They are addressed in the existing lab experience, documented in [the lab improvements](lab-improvements-2026-12-23.md). That update supersedes the five-lab count and lack of an end-to-end starter above. The distinction between synthetic practice, self/peer judgment, and evidence from a real customer remains.
