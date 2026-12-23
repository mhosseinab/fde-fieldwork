"""Your starting point. The two TODOs intentionally do not work yet.

Use the schema and dataset helpers in support.py. Try this before reading
solution.py. Run your own implementation with:
    python test_contract.py --implementation starter
"""

from __future__ import annotations

import sqlite3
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
    """TODO: make one valid unique event produce exactly one local audit effect.

    1. Validate and quarantine malformed deliveries.
    2. Compare stable event IDs; detect a reused ID with different content.
    3. Keep the highest source version of each ticket.
    4. In one transaction, store the effect, state and processed-event receipt.
    5. If interrupt_after_writes is True, raise InjectedFailure after effect/state
       writes but before the receipt. The whole transaction must roll back.
    6. Return {'action': 'applied'|'stale'|'duplicate'|'quarantined', ...}.

    The contract tests specify the required invariants and return actions.
    """
    raise NotImplementedError("TODO: implement process_event in starter.py")


def evaluate_cases(cases: list[dict[str, Any]], cutoff: float = 0.85) -> dict[str, Any]:
    """TODO: score the fixed reference labels using explicit denominators.

    Automatic route: confidence >= cutoff. Compute total, automatic,
    human_review, acceptable, incorrect_automatic, correctness, coverage,
    high_risk_errors and per-slice counts. Empty denominators produce None.

    Required practice gates: >=95% acceptable automatic decisions, >=60%
    coverage, zero high-risk automatic errors, and >=2 automatic decisions in
    each of policy, billing and ambiguous. Return gates and passed as well.

    Reject duplicate case IDs, missing labels and invalid scores/cutoffs.
    """
    raise NotImplementedError("TODO: implement evaluate_cases in starter.py")


if __name__ == "__main__":
    print("Starter code is intentionally incomplete. Implement the two TODOs, then run:")
    print("  python test_contract.py --implementation starter")
    raise SystemExit(2)
