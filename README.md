# FDE Fieldwork

An interactive Forward Deployed Engineering course for software and AI engineers, in English and Persian.

**[Open the course](https://mhosseinab.github.io/fde-fieldwork/)**

## What's inside

- 32 original lessons in 8 modules: discovery, scoping, integration, AI workflows, evaluation, production, customer communication, and interview preparation.
- Per-choice feedback, practical reflections, 20 worked practice responses, self-review checklists, bookmarks, and a six-decision diagnostic.
- Seven interactive browser labs: complete review workflow and event replay; messy-document retrieval; execution-based evaluation; cost/latency; observed pilot results and value modeling; deployment planning; incident investigation and recovery.
- Inline lab reasoning reviews with weak/adequate/strong anchors, changed-case exercises, worked comparisons, and separate self/peer-review records. No model grades the writing.
- A fictional Northstar customer case with four stakeholders, 12 scripted discovery questions, and a separate conflicting-evidence challenge.
- Eight document builders, a 45-minute mock-interview timer with three changing-brief exercises, 22 glossary entries, and a capstone checklist.
- Local progress, JSON backup/restore, and Markdown notebook export.
- Optional coding downloads: the original event-processing kit, plus a Python/SQLite workflow app with raw documents, a learner starter, reference code, contract tests, incident records and pilot data. All main lab interactions run in the browser.

## Content review — 23 December 2026

The review added practical depth in business-value modeling, complete synchronization, model-output contracts, independent evaluation, service reliability, user enablement, reusable delivery, and end-to-end system design. Each new lesson has a decision exercise and a worked writing response in both languages.

The course now also distinguishes whole-queue figures from comparable FAQ-pilot baselines and clarifies when an inspected test set has become development evidence. Existing lesson IDs and answer order remain stable, so saved completions, notes and backups continue to work. A completed 24-lesson version becomes 24 of 32; the eight new lessons start incomplete.

See [the content review](docs/content-review-2026-12-23.md) for the gap analysis, additions, primary sources, validation, and remaining learning limits.

## Lab improvements — 23 December 2026

The labs now address all six gaps from the second review directly in the browser. The original integration, retrieval and evaluation exercises remain available as a separate view; value modeling remains alongside the observed-pilot investigation. Existing saved results, notes and lesson completions are preserved.

| Lab | What you can now do |
| --- | --- |
| Integration | Run source ingestion, retrieval, cited extractive drafts, review, source revocation and execution metrics as one local workflow. |
| Retrieval | Inspect 15 raw mixed documents, extract traceable passages, compare keyword ranking with normalized BM25, and query in English or Persian. |
| Evaluation | Run the selected workflow against 22 cases, inspect actual outputs and denominators, and see an honest blocked release gate. Viewing the holdout makes it practice evidence. |
| Value | Analyze 219 synthetic ticket rows, compare matching groups and fixed workload weights, inspect exclusions, and include review/rework costs. |
| Deployment | Negotiate a feasible plan against immutable scenario evidence for identity, runtime, egress, storage, ownership, budget and deadline. |
| Incident | Inspect and pin 41 logs/traces/deployments/source records, compare explanations, and rehearse pause, configuration recovery, replay, fresh checks and resumption. |

[See the lab review](docs/lab-improvements-2026-12-23.md) for mechanics, checks and limits.

## Run locally

This is plain HTML, CSS, and JavaScript. No build step, dependencies, API keys, live model calls, tracking scripts, or external fonts are required.

```bash
python3 -m http.server 8080 --directory dist
```

Open http://localhost:8080. Node.js is needed only for the JavaScript checks.

## Deploy to GitHub Pages

The repository uses `.github/workflows/pages.yml`. Every push to `main` runs validation first. Deployment depends on that successful job. Pull requests run validation without publishing.

In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. The workflow publishes only `dist/`.

The app uses relative asset URLs and hash routes, so it works at `/fde-fieldwork/`, at a different project path, or at a domain root without rewriting URLs. Refreshing a lesson works without custom server routing.

The workflow can also be started from **Actions → Check and publish course → Run workflow**.

## Checks

```bash
node --test tests/*.test.cjs
node --check dist/app.js
node --check dist/state.js
node --check dist/labs.js
node --check dist/value-lab.js
python3 -m unittest discover -s practice-kit -v
python3 -m unittest discover -s deployment-kit -v
python3 scripts/check_starter.py
python3 scripts/build_lab_data.py --check
python3 scripts/package_kits.py --check
```

Both ZIP downloads must match their complete source directories. To rebuild after an exercise change:

```bash
python3 scripts/build_lab_data.py
python3 scripts/package_kits.py --build
```

Browser fixtures are generated from `deployment-kit/data/`, including the exact raw source text. CI checks this correspondence, both ZIPs, executed workflow behavior, pilot calculations, lab review state, and old backups before deployment.

## Project layout

| Path | Purpose |
| --- | --- |
| `dist/index.html` | App entry point |
| `dist/app.js` | Navigation and learning interactions |
| `dist/course.js` | Bilingual lessons |
| `dist/extras.js` | Stakeholders, templates, and glossary |
| `dist/labs.js`, `dist/*-lab.js`, `dist/workflow-labs.js` | Interactive lab calculations and views |
| `dist/lab-data.js` | Generated shared synthetic source data |
| `dist/lab-review.js` | Anchored reasoning review within each lab |
| `dist/state.js` | Progress defaults and backup validation |
| `dist/styles.css` | Responsive layout, RTL, and themes |
| `dist/downloads/` | Optional coding kits |
| `practice-kit/` | Original event-processing exercises |
| `deployment-kit/` | Optional runnable reference/learner workflow and shared synthetic fixtures |
| `scripts/` | Reproducible browser fixtures and download checks |
| `tests/` | Learning-state and course checks |

## Progress and privacy

Your notes and progress stay in your browser's local storage. They are not committed to this repository or uploaded to an application backend. Each visitor starts with empty progress.

Progress is separate for each browser and origin. To move from the original ChatGPT-hosted course or another device, export a JSON backup under **Settings & backup**, then import it in this version. Backups and notebook exports can contain your own writing; keep them private if they contain sensitive information.

Written work is self-reviewed rather than model-graded. A correct answer history, a reflection of at least 60 characters, and all self-review checks enable lesson completion. Lab reviews use concrete rubric anchors and require supporting evidence plus a changed-case response. They are recorded as self- or peer-review, separately from a saved simulation run. Editing the review or saving a new run reopens the review. No account or API key is required to use this GitHub Pages version.

## Learning evidence

Northstar and its metrics are fictional. Lab evidence is explicitly marked as simulation. The browser workflow runs real deterministic calculations on synthetic inputs. It does not call a live model, authenticate a real customer, or deploy a production backend. The optional Python reference is a local training app; its passing code tests do not imply that its generated drafts meet the release criteria. Completing this app does not prove a real deployment or measured customer outcome. The external capstone separates simulated work from evidence of actual authorized use.

Lesson durations are estimates for reading and decision practice. Coding, field assignments, and customer access can take longer. The suggested eight-week pace is a planning aid, not a guarantee.

## Sources and attribution

Primary reading is linked per lesson and collected in the app. Sources were checked for this version on 23 December 2026; external documents can change.

The workbook by Shubh Jain supplied during course creation informed the topic outline. [Reboot CS](https://reboot-cs.netlify.app/fa) informed the bilingual, example-first learning format. The lesson text, illustrations, scenarios, simulations, and exercises are original. No workbook hiring-growth or salary forecasts are reused.
