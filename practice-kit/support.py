"""Shared scaffolding for the Northstar exercise. Python standard library only."""

from __future__ import annotations

import json
from pathlib import Path
import sqlite3
from typing import Any

ROOT = Path(__file__).resolve().parent
STATUSES = {"open", "waiting", "resolved"}


class InjectedFailure(RuntimeError):
    """A deliberate interruption before a transaction commits."""


def open_database(path: str | Path) -> sqlite3.Connection:
    """Open an exercise database and create its four small tables."""
    connection = sqlite3.connect(str(path))
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    connection.executescript(
        """
        CREATE TABLE IF NOT EXISTS ticket_state (
            ticket_id TEXT PRIMARY KEY,
            version INTEGER NOT NULL CHECK (version > 0),
            status TEXT NOT NULL,
            occurred_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS effects (
            effect_id INTEGER PRIMARY KEY AUTOINCREMENT,
            event_id TEXT NOT NULL,
            ticket_id TEXT NOT NULL,
            description TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS processed_events (
            event_id TEXT PRIMARY KEY,
            payload_json TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS quarantine (
            delivery_id INTEGER PRIMARY KEY AUTOINCREMENT,
            reason TEXT NOT NULL,
            payload_json TEXT NOT NULL
        );
        """
    )
    return connection


def load_events() -> list[dict[str, Any]]:
    return json.loads((ROOT / "events.json").read_text(encoding="utf-8"))["events"]


def load_cases() -> list[dict[str, Any]]:
    return json.loads((ROOT / "eval-cases.json").read_text(encoding="utf-8"))["cases"]


def canonical_json(value: Any) -> str:
    """Stable JSON for comparing the supplied immutable event payloads."""
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def event_problem(event: Any) -> str | None:
    """Validate the small local exercise contract, not every possible API event."""
    if not isinstance(event, dict):
        return "delivery is not an object"
    for key in ("event_id", "ticket_id", "occurred_at"):
        value = event.get(key)
        if not isinstance(value, str) or not value.strip() or value != value.strip():
            return f"missing or invalid {key}"
    version = event.get("version")
    if isinstance(version, bool) or not isinstance(version, int) or version < 1:
        return "version must be a positive integer"
    if not isinstance(event.get("status"), str) or event["status"] not in STATUSES:
        return "unsupported status"
    return None


def add_quarantine(connection: sqlite3.Connection, event: Any, reason: str) -> None:
    """Caller owns the transaction. Every invalid delivery gets its own record."""
    connection.execute(
        "INSERT INTO quarantine(reason, payload_json) VALUES (?, ?)",
        (reason, canonical_json(event)),
    )


def snapshot(connection: sqlite3.Connection) -> dict[str, Any]:
    counts = {}
    for table in ("effects", "processed_events", "quarantine"):
        # These identifiers are a fixed local allowlist, not input data.
        counts[table] = connection.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0]
    counts["tickets"] = {
        row["ticket_id"]: {"version": row["version"], "status": row["status"]}
        for row in connection.execute("SELECT * FROM ticket_state ORDER BY ticket_id")
    }
    return counts
