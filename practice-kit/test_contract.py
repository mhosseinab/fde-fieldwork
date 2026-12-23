"""Behavioral contract tests. Default target: the reference solution.

    python -m unittest -v
    python test_contract.py --implementation starter
"""

from __future__ import annotations

import argparse
import copy
import importlib
from pathlib import Path
import tempfile
import unittest

from support import load_cases, load_events, snapshot

implementation = importlib.import_module("solution")


def event_named(identifier: str) -> dict:
    return copy.deepcopy(next(event for event in load_events() if event.get("event_id") == identifier))


class EventContract(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory(prefix="northstar-test-")
        self.database_path = Path(self.temporary.name) / "events.sqlite3"
        self.connection = implementation.open_database(self.database_path)

    def tearDown(self):
        self.connection.close()
        self.temporary.cleanup()

    def test_duplicate_delivery_has_only_one_effect(self):
        event = event_named("evt-101")
        self.assertEqual(implementation.process_event(self.connection, event)["action"], "applied")
        # JSON object key order is irrelevant to payload identity.
        reordered = dict(reversed(list(event.items())))
        self.assertEqual(implementation.process_event(self.connection, reordered)["action"], "duplicate")
        self.assertEqual(snapshot(self.connection)["effects"], 1)
        self.assertEqual(snapshot(self.connection)["processed_events"], 1)

    def test_same_timestamp_does_not_make_two_events_duplicates(self):
        first, second = event_named("evt-103"), event_named("evt-105")
        self.assertEqual(first["occurred_at"], second["occurred_at"])
        implementation.process_event(self.connection, first)
        implementation.process_event(self.connection, second)
        result = snapshot(self.connection)
        self.assertEqual(result["effects"], 2)
        self.assertEqual(set(result["tickets"]), {"NS-101", "NS-104"})

    def test_late_version_cannot_regress_current_state(self):
        implementation.process_event(self.connection, event_named("evt-103"))
        result = implementation.process_event(self.connection, event_named("evt-104"))
        self.assertEqual(result["action"], "stale")
        self.assertEqual(snapshot(self.connection)["tickets"]["NS-101"], {"version": 3, "status": "resolved"})
        # The valid late event is still audited exactly once.
        self.assertEqual(snapshot(self.connection)["effects"], 2)
        implementation.process_event(self.connection, event_named("evt-104"))
        self.assertEqual(snapshot(self.connection)["effects"], 2)

    def test_missing_event_id_is_quarantined_without_an_effect(self):
        invalid = copy.deepcopy(next(event for event in load_events() if "event_id" not in event))
        self.assertEqual(implementation.process_event(self.connection, invalid)["action"], "quarantined")
        result = snapshot(self.connection)
        self.assertEqual((result["effects"], result["processed_events"], result["quarantine"]), (0, 0, 1))
        self.assertEqual(result["tickets"], {})

    def test_malformed_required_fields_are_quarantined(self):
        variations = [
            ("ticket_id", ""),
            ("event_id", "  "),
            ("version", "3"),
            ("version", True),
            ("version", 0),
            ("status", "invented"),
            ("status", ["open"]),
        ]
        for field, value in variations:
            with self.subTest(field=field, value=value):
                event = event_named("evt-101")
                event[field] = value
                self.assertEqual(implementation.process_event(self.connection, event)["action"], "quarantined")
        self.assertEqual(snapshot(self.connection)["effects"], 0)
        self.assertEqual(snapshot(self.connection)["quarantine"], len(variations))

    def test_interruption_rolls_back_effect_state_and_receipt(self):
        implementation.process_event(self.connection, event_named("evt-102"))
        before = snapshot(self.connection)
        with self.assertRaises(implementation.InjectedFailure):
            implementation.process_event(self.connection, event_named("evt-106"), interrupt_after_writes=True)
        self.assertEqual(snapshot(self.connection), before)
        implementation.process_event(self.connection, event_named("evt-106"))
        after_retry = snapshot(self.connection)
        self.assertEqual(after_retry["effects"], 2)
        self.assertEqual(after_retry["processed_events"], 2)
        self.assertEqual(after_retry["tickets"]["NS-102"], {"version": 2, "status": "resolved"})
        implementation.process_event(self.connection, event_named("evt-106"))
        self.assertEqual(snapshot(self.connection), after_retry)

    def test_receipt_survives_reopening_the_database(self):
        implementation.process_event(self.connection, event_named("evt-101"))
        self.connection.close()
        self.connection = implementation.open_database(self.database_path)
        self.assertEqual(implementation.process_event(self.connection, event_named("evt-101"))["action"], "duplicate")
        self.assertEqual(snapshot(self.connection)["effects"], 1)

    def test_conflicting_reuse_of_event_id_is_visible(self):
        original = event_named("evt-101")
        implementation.process_event(self.connection, original)
        conflicting = {**original, "version": 2, "status": "resolved"}
        self.assertEqual(implementation.process_event(self.connection, conflicting)["action"], "quarantined")
        result = snapshot(self.connection)
        self.assertEqual(result["effects"], 1)
        self.assertEqual(result["quarantine"], 1)
        self.assertEqual(result["tickets"]["NS-101"]["version"], 1)

    def test_conflicting_states_at_same_version_are_not_guessed(self):
        original = event_named("evt-101")
        implementation.process_event(self.connection, original)
        conflicting = {**original, "event_id": "evt-conflict", "status": "resolved"}
        self.assertEqual(implementation.process_event(self.connection, conflicting)["action"], "quarantined")
        self.assertEqual(snapshot(self.connection)["tickets"]["NS-101"]["status"], "open")
        self.assertEqual(snapshot(self.connection)["effects"], 1)

    def test_full_dataset_and_full_replay_keep_six_effects(self):
        for event in load_events():
            implementation.process_event(self.connection, event)
        first = snapshot(self.connection)
        for event in load_events():
            implementation.process_event(self.connection, event)
        replay = snapshot(self.connection)
        self.assertEqual(first["effects"], 6)
        self.assertEqual(replay["effects"], 6)
        self.assertEqual(replay["processed_events"], 6)
        self.assertEqual(replay["tickets"], {
            "NS-101": {"version": 3, "status": "resolved"},
            "NS-102": {"version": 2, "status": "resolved"},
            "NS-104": {"version": 1, "status": "open"},
        })
        # A delivery without a source event ID is recorded every time; the
        # exercise deliberately does not invent an identity for invalid data.
        self.assertEqual((first["quarantine"], replay["quarantine"]), (1, 2))


class EvaluationContract(unittest.TestCase):
    def test_correctness_and_coverage_use_different_denominators(self):
        result = implementation.evaluate_cases(load_cases(), cutoff=0.83)
        self.assertEqual((result["total"], result["automatic"], result["acceptable"]), (12, 8, 7))
        self.assertAlmostEqual(result["correctness"], 7 / 8)
        self.assertAlmostEqual(result["coverage"], 8 / 12)
        self.assertEqual(result["human_review"], 4)
        self.assertEqual(result["high_risk_errors"], 1)
        self.assertFalse(result["passed"])

    def test_threshold_boundary_is_inclusive(self):
        case = copy.deepcopy(next(case for case in load_cases() if case["case_id"] == "E06"))
        result = implementation.evaluate_cases([case], cutoff=0.91)
        self.assertEqual(result["automatic"], 1)
        self.assertEqual(result["correctness"], 0)
        self.assertEqual(result["high_risk_errors"], 1)
        self.assertEqual(implementation.evaluate_cases([case], cutoff=0.910001)["automatic"], 0)

    def test_no_automatic_decisions_is_not_perfect_correctness(self):
        result = implementation.evaluate_cases(load_cases(), cutoff=1)
        self.assertEqual(result["automatic"], 0)
        self.assertIsNone(result["correctness"])
        self.assertEqual(result["coverage"], 0)
        self.assertEqual(result["human_review"], 12)
        self.assertFalse(result["passed"])

    def test_empty_dataset_has_undefined_denominators_and_fails(self):
        result = implementation.evaluate_cases([], cutoff=0.85)
        self.assertEqual(result["total"], 0)
        self.assertIsNone(result["correctness"])
        self.assertIsNone(result["coverage"])
        self.assertFalse(result["passed"])

    def test_per_slice_counts_reveal_the_billing_error(self):
        result = implementation.evaluate_cases(load_cases(), cutoff=0.85)
        self.assertEqual(result["slices"]["policy"]["automatic"], 3)
        self.assertEqual(result["slices"]["billing"]["automatic"], 2)
        self.assertEqual(result["slices"]["billing"]["acceptable"], 1)
        self.assertAlmostEqual(result["slices"]["billing"]["correctness"], 0.5)
        self.assertEqual(result["slices"]["ambiguous"]["acceptable"], 2)

    def test_correct_escalation_is_not_counted_as_an_error(self):
        case = copy.deepcopy(next(case for case in load_cases() if case["case_id"] == "E09"))
        result = implementation.evaluate_cases([case], cutoff=0.85)
        self.assertEqual((result["acceptable"], result["incorrect_automatic"]), (1, 0))
        self.assertEqual(result["correctness"], 1)

    def test_cutoff_alone_cannot_pass_all_baseline_gates(self):
        for percentage in range(50, 101):
            with self.subTest(cutoff=percentage):
                self.assertFalse(implementation.evaluate_cases(load_cases(), percentage / 100)["passed"])

    def test_explicit_synthetic_repairs_can_pass_the_practice_gates(self):
        cases = copy.deepcopy(load_cases())
        changed_scores = {"E04": 0.88, "E06": 0.90, "E11": 0.86}
        for case in cases:
            if case["case_id"] in changed_scores:
                case["confidence"] = changed_scores[case["case_id"]]
                case["is_acceptable"] = True
        result = implementation.evaluate_cases(cases, cutoff=0.85)
        self.assertEqual((result["automatic"], result["acceptable"]), (9, 9))
        self.assertEqual(result["coverage"], 0.75)
        self.assertTrue(result["passed"])

    def test_duplicate_cases_and_invalid_labels_are_rejected(self):
        cases = load_cases()
        with self.assertRaises(ValueError):
            implementation.evaluate_cases(cases + [cases[0]], 0.85)
        for field, value in (("is_acceptable", "yes"), ("confidence", float("nan")), ("confidence", 1.1), ("confidence", True), ("risk", "unknown")):
            with self.subTest(field=field, value=value):
                invalid = copy.deepcopy(cases)
                invalid[0][field] = value
                with self.assertRaises(ValueError):
                    implementation.evaluate_cases(invalid, 0.85)

    def test_invalid_cutoff_is_rejected(self):
        for cutoff in (-0.1, 1.1, float("nan"), float("inf"), True):
            with self.subTest(cutoff=cutoff):
                with self.assertRaises(ValueError):
                    implementation.evaluate_cases(load_cases(), cutoff)

    def test_scoring_does_not_edit_the_reference_dataset(self):
        cases = load_cases()
        original = copy.deepcopy(cases)
        implementation.evaluate_cases(cases, cutoff=0.85)
        self.assertEqual(cases, original)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Test an exercise implementation against the behavioral contract.")
    parser.add_argument("--implementation", default="solution", choices=("solution", "starter"))
    args = parser.parse_args()
    implementation = importlib.import_module(args.implementation)
    unittest.main(argv=[__file__], verbosity=2)
