"""Execution-based learner contracts. Select a milestone or run the whole workflow."""
import argparse
import http.client
import json
import tempfile
import threading
import unittest
from pathlib import Path
from types import SimpleNamespace

from app import make_handler
from http.server import ThreadingHTTPServer
from support import Workflow, implementation_named

IMPLEMENTATION = "reference"


def record(doc_id="returns", path="returns.md", version=2, **changes):
    result = {"doc_id": doc_id, "path": path, "title": "Return policy", "version": version,
              "status": "approved", "language": "en", "tenant": "northstar",
              "allowed_roles": ["support"], "updated_at": "2026-11-10T09:00:00Z", "source_id": doc_id}
    return {**result, **changes}


class IngestionTests(unittest.TestCase):
    def test_extract_keeps_text_and_source_lines(self):
        text = "# Returns\n\nReturn an unopened item within 14 days.\n\nKeep the order number.\n"
        passages = implementation_named(IMPLEMENTATION).extract_document(record(), text)
        self.assertEqual(len(passages), 2)
        self.assertIn("14 days", passages[0]["text"])
        self.assertEqual((passages[0]["line_start"], passages[0]["line_end"]), (3, 3))
        self.assertEqual(len({p["passage_id"] for p in passages}), 2)

    def test_csv_rows_retain_column_labels(self):
        passages = implementation_named(IMPLEMENTATION).extract_document(record(path="delivery.csv"), "Service,Days\nExpress,1-2\nStandard,3-5\n")
        self.assertEqual(len(passages), 2)
        for value in ("Service", "Express", "Days", "1-2"):
            self.assertIn(value, passages[0]["text"])
        self.assertEqual(passages[1]["line_start"], 3)

    def test_multiline_csv_has_correct_line_span(self):
        passages = implementation_named(IMPLEMENTATION).extract_document(record(path="delivery.csv"), 'Service,Description\nExpress,"First line\nSecond line"\n')
        self.assertEqual((passages[0]["line_start"], passages[0]["line_end"]), (2, 3))

    def test_duplicate_paragraphs_are_removed_stably(self):
        impl = implementation_named(IMPLEMENTATION)
        text = "Keep the order number.\n\nKeep the order number.\n"
        first = impl.extract_document(record(), text)
        self.assertEqual(len(first), 1)
        self.assertEqual(first, impl.extract_document(record(), text))


class RetrievalTests(unittest.TestCase):
    def setUp(self):
        self.impl = implementation_named(IMPLEMENTATION)
        self.passages = [{"passage_id": "a", "title": "Delivery", "text": "Domestic Express takes 1 to 2 business days."},
                         {"passage_id": "b", "title": "Returns", "text": "Unopened returns within 14 days."},
                         {"passage_id": "c", "title": "ارسال", "text": "ارسال سریع داخل کشور یک روز کاری طول می‌کشد."}]

    def test_keyword_baseline_ranks_exact_evidence(self):
        ranked = self.impl.rank_passages(self.passages, "Domestic Express", "keyword", 1)
        self.assertEqual([p["passage_id"] for p in ranked], ["a"])
        self.assertGreater(ranked[0]["score"], 0)

    def test_bm25_handles_persian_arabic_script_variants(self):
        ranked = self.impl.rank_passages(self.passages, "سريع كشور كاري", "bm25", 1)
        self.assertEqual(ranked[0]["passage_id"], "c")

    def test_bilingual_dictionary_is_used_without_embeddings(self):
        ranked = self.impl.rank_passages([self.passages[0]], "تحویل", "bm25", 3)
        self.assertEqual(ranked[0]["passage_id"], "a")

    def test_no_match_is_empty(self):
        self.assertEqual(self.impl.rank_passages(self.passages, "zoological nebula", "bm25", 3), [])
        self.assertEqual(self.impl.rank_passages([], "Express", "keyword", 3), [])

    def test_deterministic_ties_and_limit(self):
        passages = [{"passage_id": name, "title": "", "text": "return"} for name in ("b", "a", "c")]
        self.assertEqual([p["passage_id"] for p in self.impl.rank_passages(passages, "return", "keyword", 2)], ["a", "b"])


class DraftTests(unittest.TestCase):
    def test_no_sources_abstains(self):
        draft = implementation_named(IMPLEMENTATION).compose_draft("Live account balance?", [])
        self.assertEqual(draft["status"], "abstained")
        self.assertEqual(draft["citation_ids"], [])
        self.assertTrue(draft["text"])

    def test_draft_quotes_source_and_needs_review(self):
        draft = implementation_named(IMPLEMENTATION).compose_draft("Return period?", [{"passage_id": "r@2:p1", "text": "Return within 14 days."}])
        self.assertEqual(draft["status"], "needs_review")
        self.assertEqual(draft["citation_ids"], ["r@2:p1"])
        self.assertIn("Return within 14 days.", draft["text"])


class WorkflowTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.data = self.root / "data"
        self.data.mkdir()
        texts = {"returns.md": "# Returns\n\nUnopened returns within 14 days.\n",
                 "old.md": "Returns within 60 days.", "draft.md": "Returns within 90 days.",
                 "finance.md": "Finance adjustment queue F-17.", "harbour.md": "Harbour returns within 45 days.",
                 "revoked.md": "Collection office in West Street."}
        for path, content in texts.items():
            (self.data / path).write_text(content, encoding="utf-8")
        self.records = [record(), record("old", "old.md", 1, source_id="returns"),
                        record("proposal", "draft.md", 3, source_id="returns", status="draft"),
                        record("finance", "finance.md", allowed_roles=["finance"]),
                        record("harbour", "harbour.md", tenant="harbour"),
                        record("revoked", "revoked.md", current=False)]
        self.write_manifest()
        cases = [{"id": "D1", "query": "Unopened return", "role": "support", "tenant": "northstar", "answerable": True, "expected_source_ids": ["returns"], "expected_terms": ["14"], "split": "dev"},
                 {"id": "D2", "query": "Zoological nebula", "role": "support", "tenant": "northstar", "answerable": False, "expected_source_ids": [], "expected_terms": [], "split": "dev"},
                 {"id": "H1", "query": "Return", "role": "support", "tenant": "northstar", "answerable": True, "expected_source_ids": ["returns"], "expected_terms": ["14"], "split": "holdout"}]
        (self.data / "cases.json").write_text(json.dumps(cases), encoding="utf-8")
        self.db = self.root / "test.sqlite3"
        self.workflow = Workflow(self.db, IMPLEMENTATION, self.data)
        self.workflow.ingest()

    def write_manifest(self):
        (self.data / "manifest.json").write_text(json.dumps(self.records), encoding="utf-8")

    def test_scope_and_current_sources_filter_before_ranking(self):
        results = self.workflow.search("return", "northstar", "support")
        self.assertEqual({p["doc_id"] for p in results}, {"returns"})
        self.assertEqual(self.workflow.search("F-17", "northstar", "support"), [])
        self.assertEqual(self.workflow.search("Collection", "northstar", "support"), [])
        self.assertEqual(self.workflow.search("return", "unknown", "support"), [])
        self.assertEqual({p["doc_id"] for p in self.workflow.search("F-17", "northstar", "finance")}, {"finance"})

    def test_ranker_receives_only_authorized_sources(self):
        seen = []
        original = self.workflow.impl
        def rank(passages, query, method, limit):
            seen.extend(passages)
            return original.rank_passages(passages, query, method, limit)
        self.workflow.impl = SimpleNamespace(rank_passages=rank)
        self.workflow.search("return")
        self.assertEqual({p["doc_id"] for p in seen}, {"returns"})

    def test_bad_snapshot_preserves_previous_index(self):
        before = self.workflow.metadata()
        self.records.append(record("missing", "missing.md"))
        self.write_manifest()
        with self.assertRaises(ValueError):
            self.workflow.ingest()
        self.assertEqual(self.workflow.metadata(), before)
        self.assertEqual(self.workflow.search("return")[0]["doc_id"], "returns")

    def test_same_version_conflict_fails_closed(self):
        self.records.append(record("conflict", "old.md", source_id="returns"))
        self.write_manifest()
        with self.assertRaisesRegex(ValueError, "Conflicting"):
            self.workflow.ingest()

    def test_revocation_does_not_resurrect_old_version(self):
        self.records[0]["current"] = False
        self.write_manifest()
        self.workflow.ingest()
        self.assertEqual(self.workflow.search("return"), [])

    def test_source_removal_is_applied_and_draft_approval_blocked(self):
        draft = self.workflow.create_draft("unopened return")
        self.records = [r for r in self.records if r["source_id"] != "returns"]
        self.write_manifest()
        self.workflow.ingest()
        self.assertEqual(self.workflow.search("return"), [])
        with self.assertRaisesRegex(ValueError, "Source changed"):
            self.workflow.review_draft(draft["id"], "approve", "Maya", "Checked")
        self.assertEqual(self.workflow.review_draft(draft["id"], "reject", "Maya", "Source withdrawn")["status"], "rejected")

    def test_same_version_text_change_blocks_stale_draft(self):
        draft = self.workflow.create_draft("unopened return")
        (self.data / "returns.md").write_text("Unopened returns within 7 days.", encoding="utf-8")
        self.workflow.ingest()
        with self.assertRaisesRegex(ValueError, "Source changed"):
            self.workflow.review_draft(draft["id"], "approve", "Maya", "Checked")

    def test_human_review_is_persistent_and_manual_only(self):
        draft = self.workflow.create_draft("unopened return")
        self.assertEqual(draft["status"], "needs_review")
        approved = self.workflow.review_draft(draft["id"], "approve", "Maya", "Matches current return policy")
        self.assertEqual(approved["status"], "approved")
        self.assertIn("manual-only", approved["delivery"])
        reopened = Workflow(self.db, IMPLEMENTATION, self.data)
        self.assertEqual(reopened.list_drafts()[0]["review"]["reviewer"], "Maya")
        with self.assertRaises(ValueError):
            self.workflow.review_draft(draft["id"], "approve", "Maya", "Again")

    def test_empty_reason_and_cross_scope_review_are_rejected(self):
        draft = self.workflow.create_draft("unopened return")
        with self.assertRaises(ValueError):
            self.workflow.review_draft(draft["id"], "approve", "Maya", "")
        with self.assertRaises(ValueError):
            self.workflow.review_draft(draft["id"], "approve", "Maya", "Checked", tenant="harbour")
        self.assertEqual(self.workflow.list_drafts(tenant="harbour"), [])

    def test_invalid_generator_cannot_invent_citations(self):
        original = self.workflow.impl
        self.workflow.impl = SimpleNamespace(rank_passages=original.rank_passages,
                                             compose_draft=lambda q, p: {"status": "needs_review", "text": "Answer", "citation_ids": ["absent"]})
        with self.assertRaisesRegex(ValueError, "missing"):
            self.workflow.create_draft("return")

    def test_eval_executes_real_output_and_separates_metrics(self):
        report = self.workflow.evaluate("dev", "bm25")
        self.assertEqual(report["kind"], "execution")
        self.assertEqual(report["implementation"], IMPLEMENTATION)
        self.assertEqual(report["metrics"]["cases"], 2)
        self.assertEqual(report["metrics"]["evidence_hit_at_3"], 1)
        self.assertIn("14 days", report["cases"][0]["draft"])
        self.assertEqual(self.workflow.list_drafts(), [])
        groups = self.workflow.metrics()["groups"]
        self.assertEqual(sum(r["count"] for r in groups if r["purpose"] == "evaluation"), 4)

    def test_holdout_requires_explicit_exposure_acknowledgment(self):
        with self.assertRaisesRegex(ValueError, "exposure"):
            self.workflow.evaluate("holdout")
        self.assertTrue(self.workflow.evaluate("holdout", acknowledge_exposure=True)["holdout_exposed"])

    def test_teaching_release_gate_blocks_unsupported_topical_answer(self):
        path = self.data / "cases.json"
        cases = json.loads(path.read_text(encoding="utf-8"))
        cases.append({"id": "D3", "query": "What is the live return approval status for order 442?", "role": "support", "tenant": "northstar", "answerable": False, "expected_source_ids": [], "expected_terms": [], "split": "dev"})
        path.write_text(json.dumps(cases), encoding="utf-8")
        # A supplied intentionally limited generator is used to exercise the gate;
        # this assertion must remain meaningful even if a learner adds abstention.
        original = self.workflow.impl
        def unsafe_on_topic(query, passages):
            if passages:
                return {"status": "needs_review", "text": passages[0]["text"], "citation_ids": [passages[0]["passage_id"]]}
            return original.compose_draft(query, passages)
        self.workflow.impl = SimpleNamespace(rank_passages=original.rank_passages, compose_draft=unsafe_on_topic)
        report = self.workflow.evaluate("dev")
        self.assertEqual(report["metrics"]["unanswerable_drafts"], 1)
        self.assertEqual(report["teaching_gate"]["decision"], "blocked")
        self.assertEqual(report["teaching_gate"]["denominators"]["abstention"], 2)
        self.assertTrue(any("unanswerable_abstention_rate" in reason for reason in report["teaching_gate"]["reasons"]))

    def test_actual_metrics_count_executed_actions(self):
        self.workflow.search("return")
        self.workflow.create_draft("unopened return")
        groups = self.workflow.metrics()["groups"]
        self.assertEqual(sum(r["count"] for r in groups if r["operation"] == "search"), 2)
        self.assertEqual(sum(r["count"] for r in groups if r["operation"] == "draft"), 1)
        self.assertTrue(all(r["mean_latency_ms"] >= 0 for r in groups))

    def test_http_workflow_health_and_no_send_operation(self):
        server = ThreadingHTTPServer(("127.0.0.1", 0), make_handler(self.db, IMPLEMENTATION, self.data))
        worker = threading.Thread(target=server.serve_forever, daemon=True)
        worker.start()
        try:
            def request(method, path, body=None):
                client = http.client.HTTPConnection("127.0.0.1", server.server_port, timeout=5)
                encoded = json.dumps(body) if body is not None else None
                client.request(method, path, encoded, {"Content-Type": "application/json"} if body is not None else {})
                response = client.getresponse()
                status, raw = response.status, response.read()
                client.close()
                return status, json.loads(raw)
            self.assertEqual(request("GET", "/healthz")[1]["status"], "ready")
            status, draft = request("POST", "/api/drafts", {"query": "unopened return"})
            self.assertEqual(status, 201)
            self.assertEqual(draft["status"], "needs_review")
            status, reviewed = request("POST", f"/api/drafts/{draft['id']}/review", {"decision": "approve", "reviewer": "Maya", "notes": "Checked evidence"})
            self.assertEqual(status, 200)
            self.assertEqual(reviewed["status"], "approved")
            self.assertEqual(request("POST", "/api/send", {"id": draft["id"]})[0], 404)
            self.assertGreater(request("GET", "/api/metrics")[1]["operations_recorded"], 0)
        finally:
            server.shutdown()
            server.server_close()
            worker.join(timeout=3)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--implementation", choices=("reference", "starter"), default="reference")
    parser.add_argument("--milestone", choices=("ingestion", "retrieval", "drafts", "workflow"))
    args = parser.parse_args()
    IMPLEMENTATION = args.implementation
    classes = {"ingestion": IngestionTests, "retrieval": RetrievalTests, "drafts": DraftTests, "workflow": WorkflowTests}
    chosen = [classes[args.milestone]] if args.milestone else list(classes.values())
    suite = unittest.TestSuite(unittest.defaultTestLoader.loadTestsFromTestCase(cls) for cls in chosen)
    result = unittest.TextTestRunner(verbosity=2).run(suite)
    raise SystemExit(0 if result.wasSuccessful() else 1)
