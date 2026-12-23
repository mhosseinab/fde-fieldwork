# FDE Fieldwork

An interactive Forward Deployed Engineering course for software and AI engineers, in English and Persian.

**[Open the course](https://mhosseinab.github.io/fde-fieldwork/)**

## What's inside

- 24 original lessons in 8 modules: discovery, scoping, integration, AI workflows, evaluation, production, customer communication, and interview preparation.
- Per-choice feedback, practical reflections, self-review checklists, bookmarks, and a six-decision diagnostic.
- Four working browser simulations: event replay, retrieval, release evaluation, and cost/latency.
- A fictional Northstar customer case with four stakeholders and 12 scripted discovery questions.
- Five document builders, a 45-minute mock-interview timer, 16 glossary entries, and a capstone checklist.
- Local progress, JSON backup/restore, and Markdown notebook export.
- An offline Python/SQLite coding kit with starter code, a reference solution, and 21 contract tests.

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
node --test tests/state.test.cjs
node --check dist/app.js
node --check dist/state.js
node --check dist/labs.js
python3 -m unittest discover -s practice-kit -v
```

The checked-in coding-kit ZIP must match the nine source files in `practice-kit/`. To rebuild it after editing the exercises:

```bash
python3 - <<'PY'
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
with ZipFile('dist/downloads/northstar-practice-kit.zip', 'w', ZIP_DEFLATED) as archive:
    for path in sorted(Path('practice-kit').iterdir()):
        if path.is_file():
            archive.write(path, 'northstar-practice-kit/' + path.name)
PY
```

## Project layout

| Path | Purpose |
| --- | --- |
| `dist/index.html` | App entry point |
| `dist/app.js` | Navigation and learning interactions |
| `dist/course.js` | Bilingual lessons |
| `dist/extras.js` | Stakeholders, templates, and glossary |
| `dist/labs.js`, `dist/labs.css` | Interactive lab calculations and views |
| `dist/state.js` | Progress defaults and backup validation |
| `dist/styles.css` | Responsive layout, RTL, and themes |
| `dist/downloads/` | Downloadable coding kit |
| `practice-kit/` | Editable exercise source and contract tests |
| `tests/` | Learning-state and course checks |

## Progress and privacy

Your notes and progress stay in your browser's local storage. They are not committed to this repository or uploaded to an application backend. Each visitor starts with empty progress.

Progress is separate for each browser and origin. To move from the original ChatGPT-hosted course or another device, export a JSON backup under **Settings & backup**, then import it in this version. Backups and notebook exports can contain your own writing; keep them private if they contain sensitive information.

Written work is self-reviewed rather than model-graded. A correct answer history, a reflection of at least 60 characters, and all self-review checks enable lesson completion. No account or API key is required to use this GitHub Pages version.

## Learning evidence

Northstar and its metrics are fictional. Lab evidence is explicitly marked as simulation. Completing this app does not prove a real deployment or measured customer outcome. The external capstone separates simulated work from evidence of actual authorized use.

Lesson durations are estimates for reading and decision practice. Coding, field assignments, and customer access can take longer. The suggested six-week pace is a planning aid, not a guarantee.

## Sources and attribution

Primary reading is linked per lesson and collected in the app. Sources were checked for this version on 23 December 2026; external documents can change.

The workbook by Shubh Jain supplied during course creation informed the topic outline. [Reboot CS](https://reboot-cs.netlify.app/fa) informed the bilingual, example-first learning format. The lesson text, illustrations, scenarios, simulations, and exercises are original. No workbook hiring-growth or salary forecasts are reused.
