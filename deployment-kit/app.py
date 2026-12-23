#!/usr/bin/env python3
"""Local-only training web app and CLI. Not a production HTTP server."""
import argparse
import json
import re
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

from support import DEFAULT_DATA, ROOT, Workflow


def emit(value):
    print(json.dumps(value, ensure_ascii=False, indent=2))


def make_handler(database, implementation="reference", data_dir=DEFAULT_DATA):
    class Handler(BaseHTTPRequestHandler):
        server_version = "NorthstarTraining/1.0"

        def log_message(self, fmt, *args):
            # Avoid logging questions, raw query strings, document text or personal data.
            print(json.dumps({"event": "http", "method": self.command,
                              "path": urlparse(self.path).path, "status": str(args[1]) if len(args) > 1 else "unknown"}), file=sys.stderr)

        def workflow(self):
            return Workflow(database, implementation, data_dir)

        def write(self, status, value, content_type="application/json; charset=utf-8"):
            payload = value if isinstance(value, bytes) else json.dumps(value, ensure_ascii=False).encode("utf-8")
            self.send_response(status)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(len(payload)))
            self.send_header("Cache-Control", "no-store")
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Content-Security-Policy", "default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'")
            self.end_headers()
            self.wfile.write(payload)

        def valid_host(self):
            host = self.headers.get("Host", "")
            accepted = {f"127.0.0.1:{self.server.server_port}", f"localhost:{self.server.server_port}"}
            # Explicit loopback host names are the only published local entry points.
            if host not in accepted:
                self.write(400, {"error": "Open this training app through localhost or 127.0.0.1 at its configured port"})
                return False
            return True

        def do_GET(self):
            if not self.valid_host():
                return
            parsed = urlparse(self.path)
            values = parse_qs(parsed.query)
            param = lambda key, default: values.get(key, [default])[0]
            try:
                if parsed.path in ("/", "/app.js"):
                    name = "index.html" if parsed.path == "/" else "app.js"
                    ctype = "text/html; charset=utf-8" if name.endswith("html") else "text/javascript; charset=utf-8"
                    return self.write(200, (ROOT / "web" / name).read_bytes(), ctype)
                workflow = self.workflow()
                if parsed.path == "/healthz":
                    meta = workflow.metadata()
                    return self.write(200 if meta.get("ingested_at") else 503,
                                      {"status": "ready" if meta.get("ingested_at") else "needs_ingest", "implementation": implementation,
                                       "source_revision": meta.get("revision"), "mode": "synthetic-local-training"})
                if parsed.path == "/api/metrics":
                    return self.write(200, workflow.metrics())
                if parsed.path == "/api/search":
                    return self.write(200, {"passages": workflow.search(param("q", ""), param("tenant", "northstar"),
                                                                      param("role", "support"), param("method", "bm25"))})
                if parsed.path == "/api/drafts":
                    return self.write(200, {"drafts": workflow.list_drafts(param("tenant", "northstar"), param("role", "support"))})
                return self.write(404, {"error": "No such route"})
            except (ValueError, KeyError) as error:
                return self.write(400, {"error": str(error)})
            except NotImplementedError as error:
                return self.write(501, {"error": str(error)})

        def do_POST(self):
            if not self.valid_host():
                return
            origin = self.headers.get("Origin")
            if origin and origin != f"http://{self.headers.get('Host')}":
                return self.write(403, {"error": "Use this app's own local page"})
            if self.headers.get("Content-Type", "").split(";")[0] != "application/json":
                return self.write(415, {"error": "Send application/json"})
            try:
                size = int(self.headers.get("Content-Length", "0"))
                if not 0 < size <= 65536:
                    return self.write(413, {"error": "JSON body must be between 1 and 65536 bytes"})
                body = json.loads(self.rfile.read(size))
                if not isinstance(body, dict):
                    raise ValueError("JSON body must be an object")
                path = urlparse(self.path).path
                workflow = self.workflow()
                if path == "/api/drafts":
                    return self.write(201, workflow.create_draft(body.get("query", ""), body.get("tenant", "northstar"),
                                                               body.get("role", "support"), body.get("method", "bm25")))
                review = re.fullmatch(r"/api/drafts/([0-9a-f]{32})/review", path)
                if review:
                    return self.write(200, workflow.review_draft(review.group(1), body.get("decision"), body.get("reviewer"),
                                                               body.get("notes"), body.get("tenant", "northstar"), body.get("role", "support")))
                return self.write(404, {"error": "No such route. The training workflow has no send operation."})
            except (ValueError, KeyError, TypeError) as error:
                return self.write(400, {"error": str(error)})
            except NotImplementedError as error:
                return self.write(501, {"error": str(error)})
    return Handler


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--implementation", choices=("reference", "starter"), default="reference")
    parser.add_argument("--db", default=str(ROOT / "northstar.sqlite3"))
    parser.add_argument("--data", type=Path, default=DEFAULT_DATA)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("ingest", help="Atomically replace the index from the document manifest")
    serve = commands.add_parser("serve", help="Serve the local training UI and JSON API")
    serve.add_argument("--port", type=int, default=8081)
    serve.add_argument("--host", choices=("127.0.0.1", "0.0.0.0"), default="127.0.0.1", help="0.0.0.0 is for a container with host port published on loopback only")
    evaluate = commands.add_parser("evaluate", help="Execute cases against the selected implementation")
    evaluate.add_argument("--split", choices=("dev", "holdout"), default="dev")
    evaluate.add_argument("--method", choices=("keyword", "bm25"), default="bm25")
    evaluate.add_argument("--acknowledge-exposure", action="store_true")
    commands.add_parser("metrics", help="Export actual local execution metrics")
    args = parser.parse_args(argv)
    try:
        workflow = Workflow(args.db, args.implementation, args.data)
        if args.command == "ingest":
            emit(workflow.ingest())
        elif args.command == "evaluate":
            emit(workflow.evaluate(args.split, args.method, args.acknowledge_exposure))
        elif args.command == "metrics":
            emit(workflow.metrics())
        elif args.command == "serve":
            server = ThreadingHTTPServer((args.host, args.port), make_handler(args.db, args.implementation, args.data))
            print(f"Synthetic local training app: http://127.0.0.1:{server.server_port} — implementation={args.implementation}", file=sys.stderr)
            try:
                server.serve_forever()
            except KeyboardInterrupt:
                pass
            finally:
                server.server_close()
    except (ValueError, FileNotFoundError, NotImplementedError) as error:
        print(f"{type(error).__name__}: {error}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
