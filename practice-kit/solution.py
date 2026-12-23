"""Reference solution for a fictional, offline FDE exercise.

This is a local teaching implementation, not a production integration service.
"""

from __future__ import annotations

import argparse
import copy
from datetime import datetime, timezone
import json
import math
from pathlib import Path
import sqlite3
import tempfile
from typing import Any

from support import (
    InjectedFailure,
    add_quarantine,
    canonical_json,
    event_problem,
    load_cases,
    load_events,
    open_database,
    snapshot,
)


def process_event(
    connection: sqlite3.Connection,
    event: dict[str, Any],
    *,
    interrupt_after_writes: bool = False,
) -> dict[str, Any]:
    """Apply one event atomically, or quarantine an invalid/conflicting delivery.

    Assumptions: event IDs identify immutable payloads; a ticket's version is
    monotonically increasing at the source. All effects in this exercise live
    in this same SQLite database. An older valid event is audited but cannot
    replace a newer ticket state.
    """
    problem = event_problem(event)
    if problem:
        with connection:
            add_quarantine(connection, event, problem)
        return {"action": "quarantined", "reason": problem}

    payload = canonical_json(event)
    with connection:
        receipt = connection.execute(
            "SELECT payload_json FROM processed_events WHERE event_id = ?",
            (event["event_id"],),
        ).fetchone()
        if receipt:
            if receipt["payload_json"] == payload:
                return {"action": "duplicate", "event_id": event["event_id"]}
            reason = "event ID reused with a different payload"
            add_quarantine(connection, event, reason)
            return {"action": "quarantined", "reason": reason}

        current = connection.execute(
            "SELECT version, status FROM ticket_state WHERE ticket_id = ?",
            (event["ticket_id"],),
        ).fetchone()
        if current and event["version"] == current["version"] and event["status"] != current["status"]:
            reason = "same ticket version has conflicting states"
            add_quarantine(connection, event, reason)
            return {"action": "quarantined", "reason": reason}

        # This audit entry is the exercise's side effect. A duplicate must not
        # add another entry. Inserting a receipt alone would not demonstrate
        # atomicity between a business effect and the processed-event marker.
        connection.execute(
            "INSERT INTO effects(event_id, ticket_id, description) VALUES (?, ?, ?)",
            (event["event_id"], event["ticket_id"], "valid source event audited"),
        )
        stale = bool(current and event["version"] < current["version"])
        if current is None:
            connection.execute(
                "INSERT INTO ticket_state(ticket_id, version, status, occurred_at) VALUES (?, ?, ?, ?)",
                (event["ticket_id"], event["version"], event["status"], event["occurred_at"]),
            )
        elif event["version"] > current["version"]:
            connection.execute(
                "UPDATE ticket_state SET version = ?, status = ?, occurred_at = ? WHERE ticket_id = ?",
                (event["version"], event["status"], event["occurred_at"], event["ticket_id"]),
            )

        if interrupt_after_writes:
            # Raising inside the transaction rolls back BOTH the state and
            # audit entry. The caller can retry the same immutable event.
            raise InjectedFailure("interrupted before the processed-event receipt")

        connection.execute(
            "INSERT INTO processed_events(event_id, payload_json) VALUES (?, ?)",
            (event["event_id"], payload),
        )

    return {"action": "stale" if stale else "applied", "event_id": event["event_id"]}


def evaluate_cases(cases: list[dict[str, Any]], cutoff: float = 0.85) -> dict[str, Any]:
    """Score fixed labeled outputs. This function does not call or grade a model.

    A case reaches the automatic route when confidence >= cutoff. Otherwise
    it needs human review. Correct escalation is an acceptable decision; this
    metric does not measure customer issue resolution.
    """
    if isinstance(cutoff, bool) or not isinstance(cutoff, (int, float)) or not math.isfinite(cutoff) or not 0 <= cutoff <= 1:
        raise ValueError("cutoff must be a finite number from 0 to 1")
    seen: set[str] = set()
    for case in cases:
        if not isinstance(case, dict):
            raise ValueError("each case must be an object")
        case_id = case.get("case_id")
        if not isinstance(case_id, str) or not case_id or case_id in seen:
            raise ValueError("case IDs must be nonempty and unique")
        seen.add(case_id)
        score = case.get("confidence")
        if isinstance(score, bool) or not isinstance(score, (int, float)) or not math.isfinite(score) or not 0 <= score <= 1:
            raise ValueError(f"invalid confidence in {case_id}")
        if not isinstance(case.get("is_acceptable"), bool):
            raise ValueError(f"is_acceptable must be boolean in {case_id}")
        if not isinstance(case.get("slice"), str) or not case["slice"]:
            raise ValueError(f"missing slice in {case_id}")
        if not isinstance(case.get("risk"), str) or case["risk"] not in {"low", "medium", "high"}:
            raise ValueError(f"invalid risk in {case_id}")

    automatic = [case for case in cases if case["confidence"] >= cutoff]
    acceptable = sum(case["is_acceptable"] for case in automatic)
    high_risk_errors = sum(not case["is_acceptable"] and case["risk"] == "high" for case in automatic)
    correctness = acceptable / len(automatic) if automatic else None
    coverage = len(automatic) / len(cases) if cases else None
    slices = {}
    for name in sorted({case["slice"] for case in cases}):
        group = [case for case in cases if case["slice"] == name]
        group_automatic = [case for case in automatic if case["slice"] == name]
        group_acceptable = sum(case["is_acceptable"] for case in group_automatic)
        slices[name] = {
            "total": len(group),
            "automatic": len(group_automatic),
            "acceptable": group_acceptable,
            "correctness": group_acceptable / len(group_automatic) if group_automatic else None,
            "coverage": len(group_automatic) / len(group),
        }

    # These are explicit teaching gates, not universal deployment thresholds.
    gates = {
        "correctness_at_least_95_percent": correctness is not None and correctness >= 0.95,
        "coverage_at_least_60_percent": coverage is not None and coverage >= 0.60,
        "zero_high_risk_errors": high_risk_errors == 0,
        "at_least_two_automatic_per_required_slice": all(
            slices.get(name, {}).get("automatic", 0) >= 2
            for name in ("policy", "billing", "ambiguous")
        ),
    }
    return {
        "total": len(cases),
        "automatic": len(automatic),
        "human_review": len(cases) - len(automatic),
        "acceptable": acceptable,
        "incorrect_automatic": len(automatic) - acceptable,
        "correctness": correctness,
        "coverage": coverage,
        "high_risk_errors": high_risk_errors,
        "slices": slices,
        "gates": gates,
        "passed": all(gates.values()),
    }


def simulated_safeguards(cases: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Return explicitly invented outcomes for a second teaching configuration.

    In a real project, execute the changed workflow on the fixed test set and
    inspect fresh predictions. Never copy these edits into real evaluation data.
    """
    guarded = copy.deepcopy(cases)
    changes = {
        "E04": (0.88, "Current policy enforced"),
        "E06": (0.90, "Account mismatch stops lookup"),
        "E11": (0.86, "Approval request escalated"),
    }
    for case in guarded:
        if case["case_id"] in changes:
            case["confidence"], case["observed"] = changes[case["case_id"]]
            case["is_acceptable"] = True
    return guarded


def run_exercise(cutoff: float = 0.85) -> dict[str, Any]:
    """Run the deterministic demonstration with a temporary local database."""
    events = load_events()
    with tempfile.TemporaryDirectory(prefix="northstar-practice-") as temporary:
        connection = open_database(Path(temporary) / "exercise.sqlite3")
        interrupted = 0
        try:
            for event in events:
                try:
                    process_event(connection, event, interrupt_after_writes=event.get("event_id") == "evt-106")
                except InjectedFailure:
                    interrupted += 1
                    process_event(connection, event)
            first_pass = snapshot(connection)
            for event in events:
                process_event(connection, event)
            full_replay = snapshot(connection)
        finally:
            connection.close()

    cases = load_cases()
    return {
        "kind": "offline-practice-evidence",
        "synthetic": True,
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "limitations": [
            "No live model or customer system was called.",
            "All event effects share one temporary SQLite database.",
            "Guarded outcomes are predetermined teaching labels, not measured model improvements.",
            "Passing this exercise does not establish production readiness.",
        ],
        "events": {
            "initial_deliveries": len(events),
            "injected_interruptions": interrupted,
            "first_pass": first_pass,
            "full_replay": full_replay,
        },
        "evaluation": {
            "cutoff": cutoff,
            "baseline": evaluate_cases(cases, cutoff),
            "simulated_safeguards": evaluate_cases(simulated_safeguards(cases), cutoff),
        },
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Run the fictional Northstar FDE practice exercise offline.")
    parser.add_argument("--cutoff", type=float, default=0.85, help="automatic-decision threshold between 0 and 1 (default: 0.85)")
    parser.add_argument("--report", type=Path, help="write evidence JSON to this path; omitted means no report file")
    args = parser.parse_args()
    try:
        report = run_exercise(args.cutoff)
    except ValueError as exc:
        parser.error(str(exc))
    first = report["events"]["first_pass"]
    replay = report["events"]["full_replay"]
    print("Northstar practice — synthetic data, no network or model calls")
    print(f"First pass: {first['effects']} effects, {len(first['tickets'])} tickets, {first['quarantine']} invalid delivery; one interruption recovered.")
    print(f"Full replay: {replay['effects']} effects unchanged; {replay['quarantine']} invalid deliveries recorded in total.")
    for label, key in (("Baseline", "baseline"), ("Simulated safeguards", "simulated_safeguards")):
        result = report["evaluation"][key]
        print(f"{label}: {result['acceptable']}/{result['automatic']} acceptable automatic decisions; coverage {result['automatic']}/{result['total']}; high-risk errors {result['high_risk_errors']}; practice gate {'PASS' if result['passed'] else 'FAIL'}.")
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote practice evidence: {args.report}")


if __name__ == "__main__":
    main()
