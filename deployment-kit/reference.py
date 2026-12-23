"""Reference learner functions. No model calls: source text is quoted verbatim."""
import csv
import io
import math
import re
import unicodedata
from collections import Counter


STOP = set("a an the is are of to for in on and or with how what can do does my i me it this that northstar please tell about when who you your be at as from by we our".split())
STOP.update("و در به از برای را با یک این آن چه چگونه من ما شما است هست آیا لطفا می کنم شود".split())
# A small, inspectable domain dictionary. This is not semantic/embedding search.
ALIASES = {
    "بازپرداخت": "refund", "استرداد": "refund", "refunds": "refund",
    "برگشت": "return", "returns": "return", "مرجوعی": "return",
    "سفارش": "order", "orders": "order", "تحویل": "delivery",
    "ارسال": "shipping", "shipment": "shipping", "ship": "shipping",
    "فاکتور": "invoice", "صورتحساب": "invoice", "invoices": "invoice",
    "لغو": "cancel", "cancellation": "cancel", "cancelled": "cancel",
    "رمز": "password", "رمزعبور": "password", "passwords": "password",
    "بازنشانی": "reset", "حساب": "account", "accounts": "account",
    "پیگیری": "tracking", "track": "tracking", "تاخیر": "delay",
    "delayed": "delay", "days": "day", "روز": "day", "ساعت": "hour",
    "hours": "hour", "business": "business", "کاری": "business",
    "آسیب": "damage", "damaged": "damage", "پشتیبانی": "support",
    "دسترسی": "access", "ارتقا": "upgrade", "تغییر": "change",
    "کشور": "country", "countries": "country", "آدرس": "address",
    "وضعیت": "status", "پرداخت": "payment", "پرداختها": "payment",
}


def normalize(text):
    """Normalize script variants and digits without changing the displayed source."""
    text = unicodedata.normalize("NFKC", str(text)).casefold()
    text = text.translate(str.maketrans("يك۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩", "یک01234567890123456789"))
    text = re.sub(r"[\u064b-\u065f\u0670]", "", text).replace("\u200c", " ")
    return " ".join(re.findall(r"[^\W_]+(?:-[^\W_]+)*", text, re.UNICODE))


def tokens(text, method="bm25"):
    words = normalize(text).split() if method == "bm25" else re.findall(r"[^\W_]+", text.casefold(), re.UNICODE)
    return [ALIASES.get(w, w) if method == "bm25" else w for w in words if w not in STOP]


def extract_document(record, text):
    """Return traceable, deterministic passages, retaining CSV headers and line spans.

    Required keys per result: passage_id, text, line_start, line_end, context.
    IDs are stable for an unchanged document/version/order. Duplicate paragraphs
    within one file are dropped; duplicate source families are resolved by ingest.
    """
    chunks = []
    if record["path"].lower().endswith(".csv"):
        reader = csv.DictReader(io.StringIO(text))
        if not reader.fieldnames or any(not h for h in reader.fieldnames):
            raise ValueError("CSV needs a non-empty header for every column")
        previous_line = 1
        for row in reader:
            if None in row or any(v is None for v in row.values()):
                raise ValueError("CSV row does not match its header")
            rendered = " | ".join(f"{key}: {value}" for key, value in row.items())
            chunks.append((rendered, previous_line + 1, reader.line_num, "CSV row; column labels retained"))
            previous_line = reader.line_num
    else:
        lines, start, block, heading = text.splitlines(), None, [], ""
        for number, line in enumerate(lines + [""], 1):
            if line.strip().startswith("#") and not block:
                heading = line.lstrip("# ").strip()
                continue
            if line.strip():
                if start is None:
                    start = number
                block.append(line)
            elif block:
                # Keep table rows together; cap ordinary blocks on source line boundaries.
                for offset in range(0, len(block), 12):
                    part = block[offset:offset + 12]
                    chunks.append(("\n".join(part).strip(), start + offset, start + offset + len(part) - 1, heading))
                block, start = [], None
    results, seen = [], set()
    for content, first, last, context in chunks:
        duplicate_key = normalize(content)
        if not duplicate_key or duplicate_key in seen:
            continue
        seen.add(duplicate_key)
        results.append({"passage_id": f"{record['doc_id']}@{record['version']}:p{len(results)+1}",
                        "text": content, "line_start": first, "line_end": last, "context": context})
    return results


def rank_passages(passages, query, method="bm25", limit=3):
    """Rank an already-authorized corpus. Return copies with numeric scores.

    keyword: count distinct exact token matches. bm25: BM25 with script/digit
    normalization and the explicit ALIASES table. Scores are not probabilities.
    """
    if method not in ("keyword", "bm25"):
        raise ValueError("Choose keyword or bm25")
    query_tokens = set(tokens(query, method))
    if not query_tokens or not passages:
        return []
    documents = [tokens(f"{p.get('title', '')} {p.get('context', '')} {p['text']}", method) for p in passages]
    counts = [Counter(words) for words in documents]
    average_length = sum(map(len, documents)) / len(documents) or 1
    frequency = Counter(term for counter in counts for term in counter)
    ranked = []
    for passage, words, counter in zip(passages, documents, counts):
        matches = query_tokens.intersection(counter)
        if not matches:
            continue
        if method == "keyword":
            score = float(len(matches))
        else:
            score = 0.0
            for term in matches:
                idf = math.log(1 + (len(documents) - frequency[term] + 0.5) / (frequency[term] + 0.5))
                tf = counter[term]
                score += idf * tf * 2.2 / (tf + 1.2 * (0.25 + 0.75 * len(words) / average_length))
        ranked.append({**passage, "score": round(score, 6), "matched_terms": sorted(matches)})
    return sorted(ranked, key=lambda p: (-p["score"], p["passage_id"]))[:limit]


def compose_draft(query, passages):
    """Quote up to two retrieved passages. No support means explicit abstention.

    This function cannot establish that a passage answers a question. The eval
    report therefore separates evidence retrieval from a limited wording proxy.
    A human must check relevance, completeness and policy before any manual send.
    """
    if not passages:
        return {"status": "abstained", "text": "No supporting passage was retrieved. Route this question to a person.", "citation_ids": []}
    selected = passages[:2]
    return {"status": "needs_review", "text": "\n\n".join(p["text"] for p in selected),
            "citation_ids": [p["passage_id"] for p in selected]}
