# Northstar deployment kit

[راهنمای فارسی](README-fa.md)

This optional local companion turns the browser exercises into a small runnable workflow. Northstar, documents, incidents and ticket rows are fictional. It uses Python 3.10+ and SQLite from the standard library: no pip packages, account, model provider, API key or network service is required.

The reference implementation **quotes retrieved source text**. It is not an LLM and does not infer a complete answer. The supplied server is for local training, with explicitly selected synthetic tenants and roles rather than real authentication. No send/payment/delete tool exists.

## Run the reference

From this directory:

```bash
python app.py ingest
python app.py serve --port 8081
```

Open http://127.0.0.1:8081. Choose a question, retrieve evidence, inspect the original text and line locations, create a draft, then approve or reject it with a reason. Approval records a local review; handing off or sending remains manual. You can switch the workbench to Persian.

Data and reviews persist in `northstar.sqlite3`. To keep separate experiments, set a different database **before** the subcommand:

```bash
python app.py --db experiment.sqlite3 ingest
python app.py --db experiment.sqlite3 serve --port 8082
```

## Learn by implementing the milestones

The provided infrastructure in `support.py` and `app.py` calls three learner functions in `starter.py`. Those functions intentionally raise `NotImplementedError` until you implement them.

| Milestone | Implement and prove |
| --- | --- |
| Ingestion | Extract `.md`, `.txt` and CSV rows into stable passages, retain column labels and source line bounds, remove duplicate paragraphs. |
| Retrieval | Compare exact keywords with BM25 plus an inspectable English/Persian dictionary and script normalization. Empty matches must remain empty. |
| Drafts | Quote only supplied passages; cite their IDs; abstain if none; always require a person to review supported drafts. |
| Workflow | Execute your functions through the real API, evaluation, source replacement, persistent reviews and metrics. |

```bash
python test_workflow.py --implementation starter --milestone ingestion
python test_workflow.py --implementation starter --milestone retrieval
python test_workflow.py --implementation starter --milestone drafts
python test_workflow.py --implementation starter --milestone workflow
```

The unfinished starter is supposed to fail. Passing the reference tests does **not** show that your code works. Run your own implementation end to end:

```bash
python app.py --implementation starter --db learner.sqlite3 ingest
python app.py --implementation starter --db learner.sqlite3 serve --port 8081
python app.py --implementation starter --db learner.sqlite3 evaluate --split dev --method bm25 > learner-dev.json
```

After an independent attempt, compare with `reference.py`. The provided source policy chooses the newest non-draft record in each tenant/source family; a retired or revoked newest record removes the family instead of resurrecting an old version. Ingest validates the full snapshot before an atomic replacement. A pending draft cannot be approved if a citation changed or disappeared.

## Evaluate actual outputs

```bash
python app.py evaluate --split dev --method keyword > keyword-dev.json
python app.py evaluate --split dev --method bm25 > bm25-dev.json
python app.py metrics > metrics.json
python test_workflow.py --implementation reference
python -m unittest -v
```

Reports contain implementation, source revision/versions, actual retrieved IDs, cited text, per-case outcomes, denominators and a computed **teaching release gate**. Its illustrative requirements are evidence hit ≥90%, expected citations ≥90%, answerable coverage ≥80%, abstention on unsupported cases 100%, all wording/citation proxy checks passing, and zero unauthorized/stale passages. These are exercise choices, not universal production targets. Small samples and word matching do not establish semantic correctness.

The supplied extractive baseline can retrieve relevant-looking policy text for a question it cannot actually answer. Those cases are reported as failures and block the teaching gate; do not hide them or tune against the held-out labels. A functioning reference implementation is not production release approval.

Only after freezing a candidate and documenting your gate, run:

```bash
python app.py evaluate --split holdout --method bm25 --acknowledge-exposure > holdout.json
```

The holdout file is visible in this educational repository. Once you inspect its questions, labels or results, it is no longer independent evidence for a subsequent improvement. Record exposure and obtain a fresh set for the next release decision.

## Source, incident and pilot work

- `data/manifest.json` and `data/documents/`: current/retired/draft/withdrawn copies, tables, duplicated paragraphs, imperfect extraction and bilingual content.
- `data/cases.json`: execution-based retrieval and abstention cases.
- `docs/scenarios.md`: incident, customer-environment and business-impact exercises; use their evidence before revealing the worked comparison.
- `python analysis.py --help`: commands for the supplied incident and pilot evidence.

## API and monitoring

| Route | Behavior |
| --- | --- |
| `GET /healthz` | Readiness and current source revision. Returns 503 until ingest. |
| `GET /api/search?q=...&tenant=northstar&role=support&method=bm25` | Scoped, current, approved evidence with line locators. |
| `POST /api/drafts` | JSON `{query,tenant,role,method}` → stored draft. |
| `GET /api/drafts?tenant=northstar&role=support` | Most recent 50 drafts in the selected training scope. |
| `POST /api/drafts/{id}/review` | JSON `{decision,reviewer,notes,tenant,role}`; decision is `approve` or `reject`. |
| `GET /api/metrics` | Actual operations and mean local latency, separated by interactive/evaluation/maintenance purpose. |

HTTP logs go to stderr without raw questions or source text. JSON reports go to stdout. Timing measurements describe this local execution, not customer response-time improvement. There is deliberately no `/api/send` route.

## Optional container rehearsal

```bash
docker build -t northstar-training .
docker run --rm --name northstar-training -p 127.0.0.1:8081:8081 -v northstar-training-data:/app/state northstar-training
```

The image starts as a non-root user and persists SQLite in the named volume. It re-ingests the bundled snapshot at startup, retaining draft history. This is a local container recipe; it has not been validated against your Docker host or a customer environment. Do not publish it directly on the Internet.

For a customer deployment, resolve the readiness exercise first: established identity/authorization integration, approved production server/runtime, private connectivity and permitted egress, storage/location rules, secrets ownership, monitoring, restore procedure and operator acceptance. GitHub Pages serves the course only; it cannot run this Python API. A production adapter must preserve the tested source/review contracts and receive its own integration tests.

## Handover rehearsal

Have another person start the app, check `/healthz`, retrieve a known current source, reject an unsupported draft, replace or withdraw a source, re-ingest, and confirm the old pending draft cannot be approved. Have them inspect the failed evaluation rows and explain the stop decision. Save the command, implementation, source revision and outcome. This is stronger evidence than recording that you read this README.

Primary implementation references: [Python HTTP server limitations](https://docs.python.org/3/library/http.server.html), [SQLite transactions and parameter binding](https://docs.python.org/3/library/sqlite3.html), [Docker port publishing](https://docs.docker.com/engine/network/port-publishing/).
