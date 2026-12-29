"""
backend/services/retriever.py
Hybrid retriever (meaning + keywords) over rag/documents/Adil.txt.

Each "## " section of the knowledge file is returned as a whole, so lists such
as projects or certifications are never cut in half. Search runs on small pieces
of each section, and the best piece decides the section's rank.

The index is built in memory at startup, so it is never out of date after
Adil.txt changes. If the embedding model cannot load, keyword search still works.
"""
import logging
import math
import re
from collections import Counter
from pathlib import Path
from typing import Any, Dict, List

logger = logging.getLogger(__name__)

EMBEDDING_MODEL = "sentence-transformers/all-MiniLM-L6-v2"
PIECE_CHARS = 700

_STOPWORDS = {
    "a", "an", "and", "are", "at", "be", "by", "can", "did", "do", "does", "for", "from",
    "has", "have", "he", "her", "him", "his", "how", "i", "in", "is", "it", "me", "of",
    "on", "or", "she", "tell", "that", "the", "their", "them", "this", "to", "was", "what",
    "when", "where", "which", "who", "why", "with", "you", "your", "about", "adil", "saeed",
    "please", "any", "some",
}

# Words visitors use -> words the knowledge file uses
_SYNONYMS = {
    "job": "experience availability", "work": "experience project",
    "internship": "experience intern", "hire": "availability contact",
    "study": "education", "university": "education institution",
    "college": "education institution", "degree": "education bachelor",
    "gpa": "education", "cgpa": "education gpa", "certificate": "certification",
    "course": "certification training", "reach": "contact", "email": "contact",
    "linkedin": "contact", "github": "contact link", "social": "contact media",
    "built": "project", "made": "project", "friend": "friend peer network",
    "brother": "family", "goal": "career vision goal", "future": "career goal roadmap",
    "hobby": "hobbie interest", "speak": "language", "live": "location", "based": "location",
    "research": "research interest", "scholarship": "career goal research education",
    "achievement": "achievement award",
}

# Never index where private people live: the chatbot is public.
_RESIDENCE = re.compile(
    r"(?:,\s*[A-Za-z ]+resident\b|\.?\s*\b(?:Lives in|Resident of|Also from)\b[^\n]*)", re.I
)


def _stem(word: str) -> str:
    return word[:-1] if len(word) > 3 and word.endswith("s") and not word.endswith("ss") else word


def _tokens(text: str) -> List[str]:
    return [_stem(w) for w in re.findall(r"[a-z0-9]+", text.lower()) if w not in _STOPWORDS]


class UltraPreciseRetriever:
    """Name kept so existing imports continue to work."""

    def __init__(self, documents_path: Path = None):
        root = Path(__file__).resolve().parent.parent.parent
        self.documents_path = Path(documents_path or root / "rag" / "documents")
        self.documents: List[Dict[str, Any]] = []   # one entry per section
        self.embedding_model = None
        self._piece_vectors = None
        self._piece_owner: List[int] = []
        self._term_counts: List[Counter] = []
        self._doc_freq: Counter = Counter()
        self._avg_len = 1.0

    # ---------------------------------------------------------------- indexing
    async def initialize(self):
        self.documents = self._load_sections()
        if not self.documents:
            raise ValueError(f"No knowledge found in {self.documents_path}")

        self._term_counts = [Counter(_tokens(f"{d['title']} {d['title']} {d['content']}"))
                             for d in self.documents]
        self._doc_freq = Counter(t for c in self._term_counts for t in c)
        self._avg_len = sum(sum(c.values()) for c in self._term_counts) / len(self._term_counts)

        pieces, owner = [], []
        for i, doc in enumerate(self.documents):
            for piece in self._pieces(doc["content"]):
                pieces.append(f"{doc['title']}: {piece}")
                owner.append(i)
        try:
            from fastembed import TextEmbedding   # ONNX: no PyTorch, small enough for a free plan
            self.embedding_model = TextEmbedding(EMBEDDING_MODEL)
            self._piece_vectors = self._embed(pieces)
            self._piece_owner = owner
        except Exception as exc:
            self.embedding_model = None
            logger.warning(f"Embedding model unavailable, using keyword search only: {exc}")

        logger.info(f"Retriever ready: {len(self.documents)} sections, {len(pieces)} pieces")

    def _load_sections(self) -> List[Dict[str, Any]]:
        sections = []
        for path in sorted(self.documents_path.glob("*.txt")):
            text = path.read_text(encoding="utf-8").replace("\r\n", "\n")
            for block in re.split(r"(?m)^(?=## )", text):
                block = block.strip()
                if not block.startswith("## "):
                    continue
                first, _, body = block.partition("\n")
                title = first.lstrip("# ").replace("*", "").strip()
                if "friend" in body.lower():
                    body = "\n".join(
                        _RESIDENCE.sub("", line) if line.lstrip().startswith("-") else line
                        for line in body.split("\n"))
                if body.strip():
                    sections.append({"id": f"{path.stem}_{len(sections)}", "source": title,
                                     "title": title, "content": body.strip()})
        return sections

    @staticmethod
    def _pieces(content: str) -> List[str]:
        pieces, current = [], ""
        for para in re.split(r"\n\s*\n", content):
            if current and len(current) + len(para) > PIECE_CHARS:
                pieces.append(current)
                current = ""
            current = f"{current}\n{para}".strip()
        if current:
            pieces.append(current)
        return pieces

    # ---------------------------------------------------------------- search
    def _keyword_scores(self, query: str) -> List[float]:
        words = re.findall(r"[a-z0-9]+", query.lower())
        extra = " ".join(_SYNONYMS.get(_stem(w), "") for w in words)
        terms = set(_tokens(f"{query} {extra}"))
        n = len(self.documents)
        scores = []
        for doc, counts in zip(self.documents, self._term_counts):
            title = set(_tokens(doc["title"]))
            length = sum(counts.values())
            score = 0.0
            for term in terms:
                tf = counts.get(term, 0)
                if tf:
                    df = self._doc_freq[term]
                    idf = math.log(1 + (n - df + 0.5) / (df + 0.5))
                    score += idf * tf * 2.5 / (tf + 1.5 * (0.25 + 0.75 * length / self._avg_len))
                    if term in title:        # the section is about this word
                        score += 2 * idf
            scores.append(score)
        return scores

    def _embed(self, texts: List[str]):
        """Unit-length vectors, so a dot product is the cosine similarity."""
        import numpy as np
        vectors = np.array(list(self.embedding_model.embed(texts, batch_size=8)))
        return vectors / np.linalg.norm(vectors, axis=1, keepdims=True)

    def _meaning_scores(self, query: str) -> List[float]:
        if self.embedding_model is None:
            return []
        vector = self._embed([query])[0]
        best = [0.0] * len(self.documents)
        for owner, score in zip(self._piece_owner, self._piece_vectors @ vector):
            best[owner] = max(best[owner], float(score))
        return best

    async def hybrid_retrieve(self, query: str, top_k: int = 3) -> List[Dict[str, Any]]:
        """Combine both rankings with reciprocal rank fusion."""
        rankings = [s for s in (self._keyword_scores(query), self._meaning_scores(query)) if s]
        fused: Dict[int, float] = {}
        for scores in rankings:
            order = sorted(range(len(scores)), key=lambda i: scores[i], reverse=True)
            for rank, idx in enumerate(order):
                if scores[idx] > 0:
                    fused[idx] = fused.get(idx, 0.0) + 1.0 / (10 + rank)
        best_possible = len(rankings) / 10
        ranked = sorted(fused.items(), key=lambda x: x[1], reverse=True)[:top_k]
        return [{**self.documents[i], "retrieval_score": round(s / best_possible, 3)}
                for i, s in ranked]

    def get_stats(self) -> Dict[str, Any]:
        return {"status": "initialized" if self.documents else "not_initialized",
                "sections": len(self.documents),
                "semantic_search": self.embedding_model is not None}
