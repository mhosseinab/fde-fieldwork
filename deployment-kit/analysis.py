"""Compute descriptive pilot evidence from the supplied synthetic observations.

No network, model calls, causal estimate, confidence interval or automatic grade.
Default output is machine-readable JSON; --incident summarizes supplied records.
"""
from __future__ import annotations

import argparse
import csv
import datetime as dt
import json
import math
from collections import Counter, defaultdict
from pathlib import Path
from statistics import mean, median

DATA = Path(__file__).resolve().parent / "data"
STRATA = ("category", "channel", "shift", "staffing_cohort")
EFFORT = ("manual_minutes", "draft_minutes", "review_minutes", "rework_minutes")
UTC = dt.timezone.utc


def business_hours(start: dt.datetime, end: dt.datetime) -> float:
    """Mon–Fri 09–17 UTC, no holidays: the declared sample calendar only."""
    if start.tzinfo is None or end.tzinfo is None or end < start:
        raise ValueError("Timestamps need timezones and a nonnegative interval")
    start, end = start.astimezone(UTC), end.astimezone(UTC)
    if (end - start).days > 365:
        raise ValueError("Sample response interval exceeds one year")
    day = start.date()
    hours = 0.0
    while day <= end.date():
        if day.weekday() < 5:
            opens = dt.datetime.combine(day, dt.time(9), UTC)
            closes = dt.datetime.combine(day, dt.time(17), UTC)
            left, right = max(start, opens), min(end, closes)
            hours += max(0.0, (right - left).total_seconds() / 3600)
        day += dt.timedelta(days=1)
    return hours


def _timestamp(value: str) -> dt.datetime:
    stamp = dt.datetime.fromisoformat(value.replace("Z", "+00:00"))
    if stamp.tzinfo is None:
        raise ValueError("Timezone is required")
    return stamp


def load_observations(path: Path):
    """Keep the first occurrence of an ID; expose every exclusion and its row."""
    accepted, excluded, seen = [], [], set()
    with Path(path).open(newline="", encoding="utf-8-sig") as handle:
        rows = list(csv.DictReader(handle))
    for number, row in enumerate(rows, start=2):
        ticket = row.get("ticket_id", "").strip()
        reason = None
        if not ticket:
            reason = "missing_ticket_id"
        elif ticket in seen:
            reason = "duplicate_ticket_id"
        else:
            seen.add(ticket)
            if row.get("period") not in ("before", "after"):
                reason = "invalid_period"
            elif row.get("eligible") == "0":
                reason = "outside_eligible_faq_pilot"
            elif row.get("eligible") != "1":
                reason = "unknown_eligibility"
            elif any(not row.get(k, "").strip() for k in STRATA):
                reason = "missing_stratum"
            elif any(not row.get(k, "").strip() for k in EFFORT):
                reason = "missing_effort_component"
            else:
                try:
                    numeric = {k: float(row[k]) for k in EFFORT + ("active_minutes", "response_business_hours", "response_wall_hours")}
                    if any(not math.isfinite(v) or v < 0 for v in numeric.values()):
                        raise ValueError("Nonfinite or negative duration")
                    if not math.isclose(sum(numeric[k] for k in EFFORT), numeric["active_minutes"], abs_tol=1e-6):
                        reason = "effort_components_do_not_sum"
                    elif row.get("correct") not in ("0", "1"):
                        reason = "missing_or_invalid_outcome"
                    else:
                        start = _timestamp(row["created_at"])
                        end = _timestamp(row["first_useful_response_at"])
                        elapsed = (end - start).total_seconds() / 3600
                        observed_business = business_hours(start, end)
                        if not math.isclose(elapsed, numeric["response_wall_hours"], abs_tol=1e-6) or not math.isclose(observed_business, numeric["response_business_hours"], abs_tol=1e-6):
                            reason = "response_clock_mismatch"
                        else:
                            accepted.append({**row, **numeric, "correct": int(row["correct"]), "csv_row": number})
                except (ValueError, KeyError, TypeError):
                    reason = "invalid_numeric_or_timestamp"
        if reason:
            excluded.append({"csv_row": number, "ticket_id": ticket, "reason": reason})
    return rows, accepted, excluded


def _summary(rows: list[dict]):
    if not rows:
        return {"n": 0, "mean_active_minutes": None, "median_active_minutes": None,
                "mean_response_business_hours": None, "median_response_business_hours": None,
                "mean_response_wall_hours": None, "correct_n": 0, "correct_rate": None,
                "rework_n": 0, "rework_rate": None, "mean_components_minutes": {k: None for k in EFFORT}}
    return {
        "n": len(rows),
        "mean_active_minutes": mean(r["active_minutes"] for r in rows),
        "median_active_minutes": median(r["active_minutes"] for r in rows),
        "mean_response_business_hours": mean(r["response_business_hours"] for r in rows),
        "median_response_business_hours": median(r["response_business_hours"] for r in rows),
        "mean_response_wall_hours": mean(r["response_wall_hours"] for r in rows),
        "correct_n": sum(r["correct"] for r in rows),
        "correct_rate": mean(r["correct"] for r in rows),
        "rework_n": sum(r["rework_minutes"] > 0 for r in rows),
        "rework_rate": mean(r["rework_minutes"] > 0 for r in rows),
        "mean_components_minutes": {k: mean(r[k] for r in rows) for k in EFFORT},
    }


def _change(before, after):
    if before is None or after is None:
        return {"delta_minutes": None, "reduction_percent": None}
    return {"delta_minutes": after - before,
            "reduction_percent": None if before == 0 else (before - after) / before * 100}


def analyse(path: Path = DATA / "pilot.csv", metadata_path: Path = DATA / "pilot-metadata.json") -> dict:
    raw, rows, excluded = load_observations(Path(path))
    metadata = json.loads(Path(metadata_path).read_text(encoding="utf-8"))
    calendar = metadata.get("business_calendar", {})
    if calendar.get("timezone") != "UTC" or calendar.get("opens") != "09:00" or calendar.get("closes") != "17:00" or calendar.get("holidays") != []:
        raise ValueError("This analysis implements only the sample's declared Mon–Fri 09–17 UTC calendar without holidays")
    grouped = {"before": defaultdict(list), "after": defaultdict(list)}
    for row in rows:
        grouped[row["period"]][tuple(row[k] for k in STRATA)].append(row)
    common = set(grouped["before"]) & set(grouped["after"])
    matched = {period: [row for key in common for row in grouped[period][key]] for period in grouped}
    unmatched = [r for period in grouped for key in set(grouped[period]) - common for r in grouped[period][key]]
    by_period = {period: _summary([r for r in rows if r["period"] == period]) for period in grouped}
    matched_summary = {period: _summary(matched[period]) for period in grouped}
    n_before = len(matched["before"])
    strata = []
    for key in sorted(common):
        before, after = (_summary(grouped[period][key]) for period in ("before", "after"))
        strata.append({"key": dict(zip(STRATA, key)), "before": before, "after": after,
                       "baseline_weight": before["n"] / n_before,
                       "active_time_change": _change(before["mean_active_minutes"], after["mean_active_minutes"])})
    standardized = {}
    metrics = ("mean_active_minutes", "mean_response_business_hours", "correct_rate")
    for period in ("before", "after"):
        standardized[period] = {k: sum(s["baseline_weight"] * s[period][k] for s in strata) if strata else None for k in metrics}
        standardized[period]["mean_components_minutes"] = {
            k: sum(s["baseline_weight"] * s[period]["mean_components_minutes"][k] for s in strata) if strata else None for k in EFFORT
        }
    before_active = standardized["before"]["mean_active_minutes"]
    after_active = standardized["after"]["mean_active_minutes"]
    standardized["active_time_change"] = _change(before_active, after_active)
    standardized["net_minutes_saved_per_comparable_ticket"] = None if before_active is None else before_active - after_active
    standardized["method"] = "Before-period weights, common category/channel/shift/staffing strata only. Components include human review and additional rework once."
    return {
        "kind": "analysis", "synthetic": True,
        "generated_at": dt.datetime.now(UTC).isoformat(),
        "dataset": {"file": Path(path).name, "metadata_file": Path(metadata_path).name, "description": metadata["description"], "periods": metadata["periods"], "business_calendar": calendar},
        "counts": {"raw_rows": len(raw), "valid_eligible_rows": len(rows), "excluded_rows": len(excluded), "excluded_by_reason": dict(sorted(Counter(r["reason"] for r in excluded).items())), "common_strata_rows": sum(len(v) for v in matched.values()), "unmatched_rows": len(unmatched)},
        "exclusions": excluded,
        "unmatched": [{"ticket_id": r["ticket_id"], "period": r["period"], "stratum": {k: r[k] for k in STRATA}} for r in unmatched],
        "all_valid_eligible": by_period,
        "all_valid_active_time_change": _change(by_period["before"]["mean_active_minutes"], by_period["after"]["mean_active_minutes"]),
        "common_strata_observed": matched_summary,
        "common_strata_observed_active_time_change": _change(matched_summary["before"]["mean_active_minutes"], matched_summary["after"]["mean_active_minutes"]),
        "strata": strata,
        "standardized": standardized,
        "claims": {
            "supported": "The observed aggregate has a different ticket mix. Compare within common strata and report the fixed-weight result, including review and rework.",
            "not_established": "Causation, a cash saving, a weekly Northstar-wide saving, and attainment of the canonical whole-queue targets are not established by this sample.",
            "limitations": metadata["cautions"],
        },
    }


def inspect_incident(directory: Path = DATA / "incident") -> dict:
    """Compute evidence inventory and mismatch counts, not a causal verdict."""
    directory = Path(directory)
    logs = [json.loads(line) for line in (directory / "logs.jsonl").read_text(encoding="utf-8").splitlines() if line.strip()]
    traces = json.loads((directory / "traces.json").read_text(encoding="utf-8"))
    deployments = json.loads((directory / "deployments.json").read_text(encoding="utf-8"))
    request_logs = [row for row in logs if row.get("event") == "draft.completed"]
    stale = [row for row in traces if row.get("index_source_version") != row.get("current_approved_source_version")]
    return {
        "kind": "incident-inventory", "synthetic": True,
        "generated_at": dt.datetime.now(UTC).isoformat(),
        "log_records": len(logs), "completed_requests": len(request_logs),
        "completed_status_counts": dict(Counter(str(row["status"]) for row in request_logs)),
        "trace_records": len(traces),
        "version_mismatches": [{"trace_id": row["trace_id"], "phase": row["phase"], "index_version": row["index_source_version"], "approved_version": row["current_approved_source_version"]} for row in stale],
        "deployments": deployments,
        "limitation": "This inventories supplied synthetic records. Establish chronology, alternatives, mitigation and fresh recovery evidence yourself; a mismatch is evidence, not a standalone causal proof.",
    }


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, default=DATA / "pilot.csv")
    parser.add_argument("--metadata", type=Path, default=DATA / "pilot-metadata.json")
    parser.add_argument("--incident", action="store_true", help="Summarize incident evidence instead of pilot observations")
    parser.add_argument("--json", action="store_true", help="JSON output (also the default)")
    args = parser.parse_args(argv)
    report = inspect_incident() if args.incident else analyse(args.input, args.metadata)
    print(json.dumps(report, ensure_ascii=False, indent=2, allow_nan=False))


if __name__ == "__main__":
    main()
