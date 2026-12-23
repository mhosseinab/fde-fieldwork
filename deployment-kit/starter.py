"""Your implementation. Keep the public signatures, then run the contract tests.

Reference behavior lives in reference.py. Use it after an independent attempt.
The API, database, authorization filtering and evaluation harness are provided
in support.py; they call THESE functions when --implementation starter is used.
"""


def extract_document(record, text):
    """Milestone ingestion.

    Return [{passage_id, text, line_start, line_end, context}]. Lines are 1-based,
    inclusive source lines. CSV passages must keep header labels. Give each
    passage a deterministic ID containing doc_id and version. Keep original
    wording for evidence and remove duplicate paragraphs within a document.
    """
    raise NotImplementedError("Implement extract_document; run --milestone ingestion")


def rank_passages(passages, query, method="bm25", limit=3):
    """Milestone retrieval.

    Input is already authorized/current. Return scored copies, max limit, stable
    tie order. Implement keyword baseline and BM25 with an explicit inspectable
    bilingual normalization dictionary. Empty/no-match query returns [].
    Do not look at expected answers or holdout cases from this function.
    """
    raise NotImplementedError("Implement rank_passages; run --milestone retrieval")


def compose_draft(query, passages):
    """Milestone drafts.

    Return {status:'needs_review'|'abstained', text:str, citation_ids:list[str]}.
    No passages => abstention and no citations. Otherwise quote supplied text
    with only its real passage IDs. Never approve or send automatically.
    """
    raise NotImplementedError("Implement compose_draft; run --milestone drafts")
