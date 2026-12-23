# Interactive lab improvements — 23 December 2026

This update addresses the six gaps from the follow-up review **inside the existing lab experience**. It does not introduce a separate practicum section or require a download for the main exercises. The existing five labs become seven: four gain deeper behavior, the cost/latency lab remains available, and deployment planning and incident recovery are added.

## The six gaps and their working exercises

| Gap | Browser implementation | Observable evidence |
| --- | --- | --- |
| A complete workflow | The integration lab now connects document ingestion, traceable retrieval, extractive drafting, human review, source withdrawal and execution counters. | Edit a source and rerun. Withdraw a cited source and re-ingest: the old pending draft can no longer be reviewed as current. |
| Assessment of reasoning | Each of seven labs has two anchored rubric dimensions, an explanation field and a distinct changed-case challenge with a worked comparison. | Record a self- or peer-review tied to a saved simulation. A new saved run reopens the review; writing and earlier reasoning remain. |
| Failure diagnosis | The incident lab exposes 41 records, filters, full-record inspection, pinned citations, competing explanations and stateful recovery actions. | An API restart leaves the index stale. Configuration recovery plus replay updates the index. Fresh English, Persian, unaffected-flow and access checks are required before resuming the affected drafts. |
| Messy-document retrieval | The retrieval lab uses 15 actual raw source files: Markdown, CSV, extracted text, duplicate/outdated/draft versions, two languages and restricted records. | Inspect raw text and line locations, edit it, toggle table-aware extraction and deduplication, and compare keyword ranking with normalized BM25. |
| Customer deployment constraints | The deployment lab separates the learner's plan from three immutable fictional evidence snapshots. | Scope, SSO, workload identity, runtime, egress, storage, operating ownership, effort, budget and deadline produce computed blockers. Picking a design cannot grant a missing approval. |
| Measured business impact | The value lab now includes a 219-record observational dataset alongside the existing assumptions model. | Compare unmatched aggregate results, common groups and fixed before-period weights; inspect exclusions and include review/rework. The apparent improvement reverses when work mix is controlled. |

The original event replay, six-document retrieval exercise and fixed-case evaluation exercise remain available under **Original exercise**. The existing value model remains under **Model assumptions**. Old lesson IDs, option order, lab IDs, notes, completions, local-storage key and backup version are preserved. The two new labs start without completion records.

## Actual computations, with visible limits

### Workflow, retrieval and evaluation

The browser runs the extraction, source selection, role/tenant filtering, ranking and draft construction. It does not display a fixed answer chosen solely by the scenario name. CSV extraction preserves column labels and row spans; passages keep original source text and locators. Arabic/Persian script and digit normalization and an explicit small dictionary support the BM25 comparison. This is inspectable lexical retrieval, not embeddings or a live model.

The generator quotes retrieved passages for human review. It can produce irrelevant topical text, and the evaluation deliberately exposes that limitation. The 22-case source set contains 14 development cases and eight held-out practice cases. At the initial development configuration, all 11 answerable cases retrieve an expected source, but two of three unsupported cases still produce a draft. The computed teaching release gate is therefore blocked. Source retrieval, cited support, answerability, literal-term proxy checks and scope checks are kept distinct. A proxy match is not a semantic correctness judgment.

Opening the held-out split requires an exposure acknowledgment. Once inspected, those cases are practice/regression evidence, not untouched final evidence. No score is presented as proof of production readiness.

Draft reviews record a human decision in the local simulation. There is no message-send operation. A source change or withdrawal invalidates stale citations before a pending draft can be approved. The browser's selected training identity is not company authentication.

### Pilot analysis

The fictional sample is separate from the canonical Northstar queue. It contains 219 raw rows, of which 11 are excluded: eight outside FAQ scope, two missing effort components and one duplicate. There are 208 valid eligible rows; eight have staffing/shift strata without a counterpart. The common-group comparison therefore uses 100 before and 100 after observations.

The common-group aggregate mean appears to improve from **15.2 to 11.6 minutes**, a 23.68% reduction. With the before-period work mix held fixed, the after mean is **16.8 minutes**: **10.53% more work**, including review and rework. Mean first useful response improves from 9.6 to 8.6 business hours while fixed-weight correctness remains 92%. These are descriptive results from synthetic observations, not causal findings, budget savings or Northstar-wide benefits.

The browser can switch cohort comparison, category, response clock, review inclusion and rework inclusion. Advice changes with the actual selected groups. Missing effort is not silently converted to zero. A weighted mean of group medians is not reported as a population median. The browser results are checked against the separate Python analysis of the same CSV.

### Incident recovery

The evidence pack contains 21 logs, 11 traces, four deployments and five source-version observations. Successful HTTP responses coexist with stale policy text. The investigation asks for a causal chain across record types rather than treating one green status or version mismatch as sufficient proof.

Recovery actions change only the local simulation. Replaying a second time does not create duplicate updates. Rebuilding the index invalidates earlier checks, and a subsequent restart requires fresh verification. The evidence comparison checks which factual links were cited; it does not read or grade the learner's prose. Partial investigation evidence can be saved without claiming completed recovery.

### Deployment decisions

Seven approval records have stable IDs and named owners. The initial brief allows a synthetic demonstration only. A later brief supplies access evidence but still lacks operating handover. The final fictional brief permits the narrow FAQ pilot with reviewed drafts and manual sending; it does not approve billing, automatic sending or a new external model endpoint.

Schedule and resource-budget inputs are adjustable illustrative estimates. Resource cost values effort; it is not an invoice, market-rate claim or cash-return calculation. A faster build or larger budget cannot grant missing approval evidence.

## Reasoning feedback and saved work

The seven inline review panels contain 14 rubric dimensions with weak, adequate and strong anchors and seven changed-case exercises. A worked comparison becomes visible after the learner writes a response. The app does not score wording, count a minimum number of characters as mastery, or claim an independent assessment of judgment.

Recording a review requires a saved same-lab simulation, an explanation, a transfer response, adequate/strong self- or peer-ratings with cited evidence, and a peer identifier when peer review is selected. Editing the review or saving a new simulation reopens it. This is a review record, not a certificate. Reviews and lab state are included in JSON backups; review writing is included in Markdown notebook exports.

## Optional source code

The downloadable `northstar-deployment-kit.zip` contains a Python/SQLite local reference application, intentionally unfinished learner functions, contract tests, a small bilingual UI, the same raw corpus, evaluation cases, incident evidence and pilot CSV. Its HTTP workflow can be run and tested locally; no dependency installation or API key is needed. The original event-processing kit remains available separately.

The test command identifies whether the learner or reference implementation is under test. Passing the supplied reference tests does not establish that the learner wrote a working solution or that the generated drafts meet the release criteria. CI confirms that the unfinished starter fails specifically because its learning tasks are unimplemented.

The optional Docker recipe is supplied but was not built in this environment. The reference app uses Python's development HTTP server and synthetic training identities. A customer deployment requires an approved production runtime, real identity integration and the reviews covered by the deployment exercise. The course itself remains a static GitHub Pages app.

## Validation and sources

Automated checks cover source provenance, extraction, ranking, policy boundaries, stale-draft handling, executed evaluations, pilot arithmetic, incident state transitions, deployment feasibility, bilingual review content, review persistence and old backups. CI also checks every shipped JavaScript file, both Python suites, byte-for-byte ZIP/source parity and exact correspondence between browser fixtures and the shared source data. The browser and optional code use the same synthetic source fixtures.

Primary reading used for the teaching design includes:

- [Carnegie Mellon: creating and using rubrics](https://www.cmu.edu/teaching/assessment/assesslearning/rubrics.html) — explicit criteria and performance descriptors. The course's rubric wording and cases are original.
- [GOV.UK: measuring service benefits](https://www.gov.uk/service-manual/measuring-success/measuring-service-benefits) — baselines, observed benefits, assumptions and distinctions between benefits and cash.
- [Python HTTP server documentation](https://docs.python.org/3/library/http.server.html) — limitations of the local demonstration server.
- [Google SRE: implementing SLOs](https://sre.google/workbook/implementing-slos/) — service indicators and user-facing reliability.
- [OpenAI evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) — representative cases, iteration and evaluation limits.

No live model or customer system is contacted by the browser labs. Synthetic approvals and simulations cannot establish real authorization, real deployment reliability or measured customer outcomes. Those remain the responsibility of the external real-user capstone.
