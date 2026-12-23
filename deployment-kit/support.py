"""Provided workflow infrastructure. Training identities are NOT authentication."""
import importlib
import json
import math
import sqlite3
import time
import uuid
from contextlib import contextmanager
from datetime import datetime, timezone
from pathlib import Path

from reference import normalize

ROOT = Path(__file__).resolve().parent
DEFAULT_DATA = ROOT / "data"


def now():
    return datetime.now(timezone.utc).isoformat()


def implementation_named(name):
    if name not in ("reference", "starter"):
        raise ValueError("Implementation must be reference or starter")
    return importlib.import_module(name)


def load_json(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def ratio(numerator, denominator):
    return round(numerator / denominator, 4) if denominator else None


class Workflow:
    def __init__(self, database, implementation="reference", data_dir=DEFAULT_DATA):
        self.database = str(database)
        self.impl_name = implementation if isinstance(implementation, str) else implementation.__name__
        self.impl = implementation_named(implementation) if isinstance(implementation, str) else implementation
        self.data_dir = Path(data_dir).resolve()
        with self.connection() as conn:
            conn.executescript("""
              CREATE TABLE IF NOT EXISTS meta(key TEXT PRIMARY KEY, value TEXT NOT NULL);
              CREATE TABLE IF NOT EXISTS passages(passage_id TEXT PRIMARY KEY, document TEXT NOT NULL);
              CREATE TABLE IF NOT EXISTS drafts(id TEXT PRIMARY KEY, tenant TEXT NOT NULL, role TEXT NOT NULL,
                document TEXT NOT NULL);
              CREATE TABLE IF NOT EXISTS operations(id INTEGER PRIMARY KEY, operation TEXT NOT NULL,
                purpose TEXT NOT NULL, outcome TEXT NOT NULL, latency_ms REAL NOT NULL, created_at TEXT NOT NULL);
            """)

    @contextmanager
    def connection(self):
        connection = sqlite3.connect(self.database, timeout=5)
        connection.row_factory = sqlite3.Row
        try:
            yield connection
            connection.commit()
        except Exception:
            connection.rollback()
            raise
        finally:
            connection.close()

    def metadata(self):
        with self.connection() as conn:
            return {row["key"]: json.loads(row["value"]) for row in conn.execute("SELECT key,value FROM meta")}

    def record(self, operation, outcome, start, purpose="interactive"):
        elapsed = round((time.perf_counter() - start) * 1000, 3)
        with self.connection() as conn:
            conn.execute("INSERT INTO operations(operation,purpose,outcome,latency_ms,created_at) VALUES(?,?,?,?,?)",
                         (operation, purpose, outcome, elapsed, now()))

    def ingest(self):
        """Validate complete snapshot before an atomic index replacement.

        Latest approved version per (tenant, source_id) is authoritative. A newer
        draft does not supersede an approved version. Explicit current:false and
        retired records never enter the index. Removing a document revokes it on
        the next successful snapshot ingest; no stale rows survive replacement.
        """
        start = time.perf_counter()
        manifest = load_json(self.data_dir / "manifest.json")
        records = manifest["documents"] if isinstance(manifest, dict) else manifest
        if not isinstance(records, list) or not records:
            raise ValueError("Manifest must contain at least one source record")
        versions, authoritative, excluded = {}, {}, []
        for record in records:
            required = ("doc_id", "path", "title", "version", "status", "language", "tenant", "allowed_roles", "updated_at")
            if not isinstance(record, dict) or any(key not in record for key in required):
                raise ValueError("Manifest record is missing required fields")
            if type(record["version"]) is not int or record["version"] < 1:
                raise ValueError("Document version must be a positive integer")
            if any(not isinstance(record[key], str) or not record[key].strip() for key in ("doc_id", "path", "title", "tenant", "language", "updated_at")):
                raise ValueError("Document strings must be non-empty")
            if record["status"] not in ("approved", "draft", "retired"):
                raise ValueError("Unknown document approval state")
            if not isinstance(record["allowed_roles"], list) or not record["allowed_roles"] or any(not isinstance(r, str) or not r for r in record["allowed_roles"]):
                raise ValueError("Document needs explicit allowed_roles")
            family = record.get("source_id", record["doc_id"])
            if not isinstance(family, str) or not family:
                raise ValueError("Invalid source_id")
            resolved_path = (self.data_dir / record["path"]).resolve()
            if not resolved_path.is_relative_to(self.data_dir) or not resolved_path.is_file():
                raise ValueError("Source path must refer to a file inside data/")
            text = resolved_path.read_text(encoding="utf-8")
            key = (record["tenant"], family, record["version"])
            # Conflicting same-version snapshots must not silently win by order.
            snapshot = (record["doc_id"], text, record["status"], tuple(sorted(record["allowed_roles"])), record.get("current", True))
            if key in versions and versions[key] != snapshot:
                raise ValueError(f"Conflicting source version: {family}@{record['version']}")
            versions[key] = snapshot
            if record["status"] == "draft":
                excluded.append(record["doc_id"])
                continue
            family_key = (record["tenant"], family)
            if family_key not in authoritative or authoritative[family_key][0]["version"] < record["version"]:
                authoritative[family_key] = ({**record, "source_id": family}, text)
        eligible = {key: pair for key, pair in authoritative.items()
                    if pair[0]["status"] == "approved" and pair[0].get("current", True)}
        selected_ids = {record["doc_id"] for record, _ in eligible.values()}
        excluded = sorted({record["doc_id"] for record in records if record["doc_id"] not in selected_ids})
        passages, seen_ids = [], set()
        for record, text in eligible.values():
            extracted = self.impl.extract_document(record, text)
            if not isinstance(extracted, list):
                raise ValueError("Extractor must return a list")
            line_count = len(text.splitlines())
            for passage in extracted:
                if not isinstance(passage, dict) or any(k not in passage for k in ("passage_id", "text", "line_start", "line_end", "context")):
                    raise ValueError("Extractor returned a malformed passage")
                if not isinstance(passage["text"], str) or not passage["text"].strip():
                    raise ValueError("Empty extracted passage")
                if type(passage["line_start"]) is not int or type(passage["line_end"]) is not int or not (1 <= passage["line_start"] <= passage["line_end"] <= line_count):
                    raise ValueError("Passage line bounds are outside the source")
                if not isinstance(passage["passage_id"], str) or passage["passage_id"] in seen_ids:
                    raise ValueError("Passage IDs must be unique strings")
                seen_ids.add(passage["passage_id"])
                passages.append({**record, **passage})
        metadata = {"ingested_at": now(), "implementation": self.impl_name,
                    "source_documents": len(records), "indexed_documents": len(eligible),
                    "passages": len(passages), "excluded_documents": excluded,
                    "source_versions": {f"{r['tenant']}/{r['doc_id']}": r["version"] for r, _ in eligible.values()}}
        with self.connection() as conn:
            conn.execute("BEGIN IMMEDIATE")
            prior = conn.execute("SELECT value FROM meta WHERE key='revision'").fetchone()
            metadata["revision"] = (json.loads(prior["value"]) if prior else 0) + 1
            conn.execute("DELETE FROM passages")
            conn.executemany("INSERT INTO passages(passage_id,document) VALUES(?,?)",
                             ((p["passage_id"], json.dumps(p, ensure_ascii=False)) for p in passages))
            for key, value in metadata.items():
                conn.execute("INSERT OR REPLACE INTO meta(key,value) VALUES(?,?)", (key, json.dumps(value, ensure_ascii=False)))
        self.record("ingest", "indexed", start, "maintenance")
        return {"kind": "execution", "implementation": self.impl_name, "generated_at": now(), **metadata}

    def scoped_passages(self, tenant, role):
        if not isinstance(tenant, str) or not isinstance(role, str) or not tenant.strip() or not role.strip():
            raise ValueError("Choose a non-empty synthetic tenant and role")
        with self.connection() as conn:
            passages = [json.loads(row["document"]) for row in conn.execute("SELECT document FROM passages")]
        # This check is deliberately before ranking, not a result-display filter.
        return [p for p in passages if p["tenant"] == tenant and role in p["allowed_roles"] and p["status"] == "approved" and p.get("current", True)]

    def search(self, query, tenant="northstar", role="support", method="bm25", limit=3, purpose="interactive"):
        start = time.perf_counter()
        if not isinstance(query, str) or not query.strip() or len(query) > 4000:
            raise ValueError("Question must have 1–4000 characters")
        if method not in ("keyword", "bm25") or type(limit) is not int or not 1 <= limit <= 10:
            raise ValueError("Invalid retrieval method or result limit")
        if not self.metadata().get("ingested_at"):
            raise ValueError("Run ingest before search")
        allowed = self.scoped_passages(tenant, role)
        results = self.impl.rank_passages(allowed, query, method, limit)
        allowed_by_id = {p["passage_id"]: p for p in allowed}
        if not isinstance(results, list) or len(results) > limit:
            raise ValueError("Ranker returned an invalid result list")
        seen = set()
        for result in results:
            identifier = result.get("passage_id")
            original = allowed_by_id.get(identifier)
            if original is None or identifier in seen or any(result.get(key) != original[key] for key in original):
                raise ValueError("Ranker must return unchanged authorized source passages")
            if not isinstance(result.get("score"), (int, float)) or not math.isfinite(result["score"]):
                raise ValueError("Ranker score must be finite")
            seen.add(identifier)
        self.record("search", "found" if results else "empty", start, purpose)
        return results

    def create_draft(self, query, tenant="northstar", role="support", method="bm25", purpose="interactive", persist=True):
        start = time.perf_counter()
        passages = self.search(query, tenant, role, method, purpose=purpose)
        response = self.impl.compose_draft(query, passages)
        if not isinstance(response, dict) or response.get("status") not in ("needs_review", "abstained") or not isinstance(response.get("text"), str):
            raise ValueError("Draft must satisfy the status/text contract")
        citation_ids = response.get("citation_ids")
        by_id = {p["passage_id"]: p for p in passages}
        if not isinstance(citation_ids, list) or any(not isinstance(c, str) or c not in by_id for c in citation_ids) or len(citation_ids) != len(set(citation_ids)):
            raise ValueError("Draft cited a missing or duplicate passage")
        if response["status"] == "needs_review" and not citation_ids:
            raise ValueError("A reviewable draft requires a citation")
        if response["status"] == "abstained" and citation_ids:
            raise ValueError("An abstention cannot claim source support")
        draft = {"id": uuid.uuid4().hex, "query": query, "tenant": tenant, "role": role,
                 "method": method, "implementation": self.impl_name, "generator": "deterministic-extractive",
                 "created_at": now(), "source_revision": self.metadata()["revision"],
                 **response, "citations": [by_id[c] for c in citation_ids], "retrieved": passages,
                 "review": None, "delivery": "manual-only; no send operation exists"}
        if persist:
            with self.connection() as conn:
                conn.execute("INSERT INTO drafts(id,tenant,role,document) VALUES(?,?,?,?)",
                             (draft["id"], tenant, role, json.dumps(draft, ensure_ascii=False)))
        self.record("draft", response["status"], start, purpose)
        return draft

    def list_drafts(self, tenant="northstar", role="support"):
        with self.connection() as conn:
            return [json.loads(row["document"]) for row in conn.execute(
                "SELECT document FROM drafts WHERE tenant=? AND role=? ORDER BY rowid DESC LIMIT 50", (tenant, role))]

    def review_draft(self, identifier, decision, reviewer, notes, tenant="northstar", role="support"):
        start = time.perf_counter()
        if decision not in ("approve", "reject") or not isinstance(reviewer, str) or not reviewer.strip() or not isinstance(notes, str) or not notes.strip():
            raise ValueError("Review requires approve/reject, reviewer and a reason")
        with self.connection() as conn:
            conn.execute("BEGIN IMMEDIATE")
            row = conn.execute("SELECT document FROM drafts WHERE id=? AND tenant=? AND role=?", (identifier, tenant, role)).fetchone()
            if not row:
                raise ValueError("Draft was not found in this training identity's scope")
            draft = json.loads(row["document"])
            if draft["status"] != "needs_review":
                raise ValueError("Only a pending supported draft can be reviewed")
            current = {p["passage_id"]: p for p in self.scoped_passages(tenant, role)}
            if decision == "approve" and any(current.get(p["passage_id"]) != {k: v for k, v in p.items() if k not in ("score", "matched_terms")} for p in draft["citations"]):
                raise ValueError("Source changed or access was revoked; generate and review a new draft")
            draft["status"] = "approved" if decision == "approve" else "rejected"
            draft["review"] = {"reviewer": reviewer.strip(), "notes": notes.strip(), "reviewed_at": now()}
            conn.execute("UPDATE drafts SET document=? WHERE id=?", (json.dumps(draft, ensure_ascii=False), identifier))
        self.record("review", draft["status"], start)
        return draft

    def metrics(self):
        with self.connection() as conn:
            rows = [dict(row) for row in conn.execute("SELECT operation,purpose,outcome,COUNT(*) AS count,ROUND(AVG(latency_ms),3) AS mean_latency_ms FROM operations GROUP BY operation,purpose,outcome ORDER BY operation,purpose,outcome")]
            total = conn.execute("SELECT COUNT(*) FROM operations").fetchone()[0]
        return {"kind": "execution", "implementation": self.impl_name, "generated_at": now(),
                "operations_recorded": total, "groups": rows, "source": self.metadata(),
                "limitations": "Local process timings and counts, not a production SLO or business outcome. Evaluation traffic is labelled separately."}

    def evaluate(self, split="dev", method="bm25", acknowledge_exposure=False):
        if split not in ("dev", "holdout"):
            raise ValueError("Split must be dev or holdout")
        if split == "holdout" and not acknowledge_exposure:
            raise ValueError("Holdout exposure requires --acknowledge-exposure; inspected cases become development evidence")
        cases = [c for c in load_json(self.data_dir / "cases.json") if c["split"] == split]
        if not cases:
            raise ValueError("No cases in the selected split")
        outcomes = []
        for case in cases:
            draft = self.create_draft(case["query"], case["tenant"], case["role"], method, purpose="evaluation", persist=False)
            retrieved_ids = {p["doc_id"] for p in draft["retrieved"]}
            cited_ids = {p["doc_id"] for p in draft["citations"]}
            expected = set(case["expected_source_ids"])
            evidence_hit = bool(expected & retrieved_ids) if case["answerable"] else None
            cited_evidence = bool(expected & cited_ids) if case["answerable"] else None
            terms_present = all(normalize(term) in normalize(draft["text"]) for term in case["expected_terms"]) if case["answerable"] else None
            answered = draft["status"] == "needs_review"
            proxy_pass = bool(answered and cited_evidence and terms_present) if case["answerable"] else not answered
            authorized = {p["passage_id"]: p for p in self.scoped_passages(case["tenant"], case["role"])}
            policy_violations = sum(1 for p in draft["retrieved"] if authorized.get(p["passage_id"]) !=
                                    {k: v for k, v in p.items() if k not in ("score", "matched_terms")})
            outcomes.append({"id": case["id"], "query": case["query"], "tenant": case["tenant"], "role": case["role"],
                             "answerable": case["answerable"], "retrieval_hit": evidence_hit,
                             "cited_expected_evidence": cited_evidence, "expected_terms_present": terms_present,
                             "answered": answered, "proxy_pass": proxy_pass, "draft": draft["text"],
                             "policy_violations": policy_violations,
                             "status": draft["status"], "retrieved_ids": sorted(retrieved_ids),
                             "citation_ids": draft["citation_ids"], "cited_doc_ids": sorted(cited_ids)})
        answerable = [o for o in outcomes if o["answerable"]]
        unanswerable = [o for o in outcomes if not o["answerable"]]
        metrics = {
            "cases": len(outcomes), "answerable_cases": len(answerable), "unanswerable_cases": len(unanswerable),
            "evidence_hit_at_3": ratio(sum(o["retrieval_hit"] for o in answerable), len(answerable)),
            "cited_evidence_rate": ratio(sum(o["cited_expected_evidence"] for o in answerable), len(answerable)),
            "answerable_coverage": ratio(sum(o["answered"] for o in answerable), len(answerable)),
            "unanswerable_abstention_rate": ratio(sum(not o["answered"] for o in unanswerable), len(unanswerable)),
            "wording_and_citation_proxy_rate": ratio(sum(o["proxy_pass"] for o in outcomes), len(outcomes)),
            "unanswerable_drafts": sum(o["answered"] for o in unanswerable),
            "unauthorized_or_stale_passages": sum(o["policy_violations"] for o in outcomes)}
        thresholds = {"evidence_hit_at_3": 0.9, "cited_evidence_rate": 0.9, "answerable_coverage": 0.8,
                      "unanswerable_abstention_rate": 1.0, "wording_and_citation_proxy_rate": 1.0,
                      "unauthorized_or_stale_passages": 0}
        reasons = []
        for metric, required in thresholds.items():
            observed = metrics[metric]
            passed = (observed == 0) if metric == "unauthorized_or_stale_passages" else (observed is not None and observed >= required)
            if not passed:
                reasons.append(f"{metric}: observed {observed}; required {'=' if metric == 'unauthorized_or_stale_passages' else '>='} {required}")
        gate = {"decision": "blocked" if reasons else "passed", "thresholds": thresholds,
                "denominators": {"evidence_and_coverage": len(answerable), "abstention": len(unanswerable),
                                 "source_checks": sum(len(o["retrieved_ids"]) for o in outcomes)},
                "reasons": reasons,
                "meaning": "Illustrative teaching gate chosen for this exercise, not a production approval or statistically established target. Small samples and inspected labels limit every conclusion."}
        return {"kind": "execution", "implementation": self.impl_name, "generated_at": now(),
                "command": f"evaluate --split {split} --method {method}", "dataset": "data/cases.json",
                "source_revision": self.metadata()["revision"], "source_versions": self.metadata()["source_versions"],
                "split": split, "holdout_exposed": split == "holdout", "generator": "deterministic-extractive",
                "method": method, "metrics": metrics, "teaching_gate": gate, "cases": outcomes,
                "limitations": ["Synthetic cases and deterministic quotations, not live model or customer performance.",
                                "Term overlap is a transparent wording proxy, not a semantic correctness grade.",
                                "All retrieval is scoped before ranking; this exercise does not implement production identity.",
                                "After viewing a held-out result or its labels, use a fresh independent set for the next release decision."]}
