# Northstar: an offline FDE coding exercise

Build two small pieces of a reliable customer workflow: an event processor and an evaluation report. This complements the course's **The replay room** and **Would you release it?** browser labs.

Plan for **45–90 minutes**. All data, customer names, policies and outcomes are fictional. Nothing calls a network, a model or a customer system. Finishing the exercise produces practice evidence; it does not claim a production deployment.

فارسی: [README-fa.md](README-fa.md)

## Requirements

- Python 3.10 or later, including its standard `sqlite3` module.
- A terminal and a text editor.
- No third-party packages, API keys, containers or database server.

Unzip the kit and run the commands below from the `northstar-practice-kit` folder. If your system uses `python3` instead of `python`, substitute that command.

## Start here

Read `events.json`, `eval-cases.json` and the tests. Then work in `starter.py`.

The starter has **two deliberately unfinished functions**. They raise `NotImplementedError`. Running `python starter.py` prints the instructions and exits with status 2; it is not a working demo.

Test your attempt with:

```sh
python test_contract.py --implementation starter
```

Failures are expected until you implement the TODOs. These tests run against your starter, not against the included answer.

When you want to check the reference implementation:

```sh
python -m unittest -v
python solution.py
```

The first command runs **21 contract tests against `solution.py`**. The second runs the deterministic reference demonstration. Both use temporary SQLite databases. The default CLI writes no evidence report or persistent database. Python may create its normal `__pycache__` directory.

After attempting the exercise, compare your code with `solution.py`. If you want to continue from the reference, save your attempt under another name and copy the reference functions into `starter.py`. Keep a short note explaining what you changed and why.

## Exercise 1: events that survive delivery problems

Allow **25–40 minutes**.

Northstar receives eight deliveries. There are six valid unique events, one repeated delivery, and one delivery with no event ID. Two different events share a timestamp. A newer ticket version arrives before an older one.

Implement `process_event()` with these properties:

1. A valid event has a stable, nonempty `event_id`, a `ticket_id`, a positive integer `version`, an allowed `status`, and an `occurred_at` value. The supplied validator covers this exercise's small field contract.
2. Repeating the same event ID and payload creates no second audit effect.
3. Reusing an event ID with different content is visible in quarantine. Do not silently choose one payload.
4. A lower version must never overwrite a higher ticket version. A distinct valid late event still receives one audit entry.
5. A conflicting status at the same ticket version is quarantined. The source must resolve the conflict.
6. The audit effect, latest ticket state and processed-event receipt commit in one transaction.
7. When `interrupt_after_writes=True`, raise `InjectedFailure` after writing the effect and state but before the receipt. Every write from that attempt must roll back. Retrying must then succeed once.
8. A malformed delivery goes to quarantine without an effect or a processed-event receipt.

`support.py` supplies the SQLite schema, input helpers, validator, quarantine helper and a snapshot function. `processed_events` remembers immutable payloads; `effects` is a separate local audit ledger. Use parameters for SQL values.

Your first complete pass should produce:

| Observation | Expected result |
|---|---|
| Audit effects | 6 |
| Processed event receipts | 6 |
| Quarantined deliveries | 1 |
| NS-101 | version 3, resolved |
| NS-102 | version 2, resolved |
| NS-104 | version 1, open |
| NS-103 | no accepted state |

Replaying the full file keeps the six effects and the three ticket states unchanged. The unidentified invalid delivery is recorded again, so quarantine grows from one to two. Without a trustworthy source event ID, this exercise deliberately does not invent an identity for that delivery.

Before checking the answer, explain these three decisions out loud:

- Why does a timestamp fail as the deduplication key here?
- Why do event identity and ticket version solve different problems?
- What goes wrong if the effect is committed before the receipt?

## Exercise 2: evaluation with honest denominators

Allow **20–35 minutes**.

Implement `evaluate_cases()` for the 12 supplied outputs. The file already contains fictional observations and acceptability labels. You are calculating metrics, not running or judging a model.

An output takes the automatic route when `confidence >= cutoff`; otherwise it needs human review. Confidence is an invented ranking signal, not a calibrated probability.

| Field | Definition |
|---|---|
| `total` | All cases |
| `automatic` | Cases at or above the cutoff |
| `acceptable` | Automatic cases labeled acceptable |
| `incorrect_automatic` | Automatic cases labeled unacceptable |
| `correctness` | `acceptable / automatic`; `None` when no case is automatic |
| `coverage` | `automatic / total`; `None` for an empty dataset |
| `high_risk_errors` | Automatic, unacceptable cases with high risk |
| `human_review` | `total - automatic` |

Also report counts and ratios for `policy`, `billing` and `ambiguous`. A correct escalation is an acceptable workflow decision. Automation coverage is **not** the fraction of customer problems resolved.

Use these explicit **practice** gates:

- At least 95% of automatic decisions are acceptable.
- At least 60% of all cases take the automatic route.
- No high-risk error takes the automatic route.
- Each of the three named slices has at least two automatic decisions.

At cutoff `0.85`, the baseline has **6 acceptable automatic decisions out of 7**, coverage **7 out of 12**, and **1 high-risk error**. It fails the gate. Raising the cutoff does not repair the confident wrong-account output in E06.

The reference also shows a separate, predefined safeguards scenario: current policy is enforced, account mismatch stops a lookup, and approval requests are escalated. At `0.85`, that invented scenario has 9 acceptable automatic decisions out of 9, with coverage 9 out of 12. It passes the practice gate.

Those safeguards outcomes are deliberately authored teaching data. In a real evaluation, rerun the changed workflow, inspect new outputs, and grade them against unchanged expected behavior. Do not edit labels to improve a score. Twelve fixed cases cannot establish production reliability.

## Save your practice evidence

Only an explicit output option writes a report:

```sh
python solution.py --report evidence-report.json
```

You can also compare another threshold:

```sh
python solution.py --cutoff 0.83 --report evidence-report.json
```

The report identifies itself as synthetic offline practice and records the replay results, metrics, gates and limitations. Add your own short notes answering:

1. Which test failed first in your implementation, and why?
2. What did you change to make a retry safe?
3. Which denominator would have made your evaluation misleading?
4. What evidence would you need before using this with a real customer?

## What the exercise proves

The tests check local invariants: duplicate handling, late versions, missing keys, conflicting data, rollback, persistence across reopening, evaluation boundaries, empty denominators and slice-level counts.

All transactional effects are inside one SQLite database. An exception is injected to demonstrate rollback; this does not test hard power loss or a distributed system. External side effects require their own reliable delivery and idempotency design. The exercise also omits a real integration API, concurrent worker stress, authentication, deployment and operational monitoring.

The next FDE step is to explain these boundaries clearly and design a small monitored pilot with an actual customer owner and agreed success criteria.
