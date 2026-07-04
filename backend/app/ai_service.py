from __future__ import annotations

import csv
import io
import os
import re
import math
from typing import List, Dict, Optional

try:
    # Optional nicer prompt template from langchain; not required for core behavior
    from langchain.prompts import PromptTemplate  # type: ignore
except Exception:
    PromptTemplate = None  # type: ignore


class EngineerAIService:
    def __init__(self) -> None:
        self.documents: List[Dict[str, str]] = []
        self.vectors: List[List[float]] = []
        self.vector_dim = 64
        if PromptTemplate is not None:
            self.prompt = PromptTemplate(
                input_variables=["input", "context"],
                template=(
                    "You are EngineerAI Copilot, an elite engineering assistant. "
                    "Answer the user's request with a concise, actionable response.\n"
                    "Context:\n{context}\n\nUser request:\n{input}"
                ),
            )
        else:
            self.prompt = None

    def _normalize(self, text: str) -> str:
        return re.sub(r"\s+", " ", text).strip()

    def _text_to_vector(self, text: str) -> List[float]:
        tokens = re.findall(r"[a-zA-Z0-9_]+", text.lower())
        vocab = {token: idx for idx, token in enumerate(sorted(set(tokens)))}
        vector = [0.0] * self.vector_dim
        for token in tokens:
            idx = vocab.get(token, 0)
            vector[idx % self.vector_dim] += 1.0
        norm = math.sqrt(sum(x * x for x in vector))
        if norm > 0:
            vector = [x / norm for x in vector]
        return vector

    def _extract_text(self, filename: str, content: bytes) -> str:
        name = filename.lower()
        if name.endswith(".csv"):
            try:
                rows = []
                reader = csv.reader(io.StringIO(content.decode("utf-8", errors="ignore")))
                for row in reader:
                    rows.append(", ".join(row))
                return self._normalize("\n".join(rows))
            except Exception:
                return self._normalize(f"CSV content for {filename}")
        if name.endswith(".txt"):
            return self._normalize(content.decode("utf-8", errors="ignore"))
        # For other binary types, return a short placeholder summary so service remains usable
        return self._normalize(f"Document uploaded: {filename}")

    def ingest_document(self, filename: str, content: bytes) -> Dict[str, object]:
        text = self._extract_text(filename, content)
        self.documents.append({"filename": filename, "text": text})
        vector = self._text_to_vector(text)
        self.vectors.append(vector)
        return {"filename": filename, "chunks": 1, "stored": True}

    def _cosine_sim(self, a: List[float], b: List[float]) -> float:
        return sum(x * y for x, y in zip(a, b))

    def search_documents(self, query: str, k: int = 3) -> List[Dict[str, str]]:
        if not self.documents or not self.vectors:
            return []
        qv = self._text_to_vector(query)
        scores = [(i, self._cosine_sim(qv, v)) for i, v in enumerate(self.vectors)]
        scores.sort(key=lambda x: x[1], reverse=True)
        results = []
        for idx, score in scores[:k]:
            doc = self.documents[idx]
            results.append({"filename": doc["filename"], "snippet": doc["text"][:220]})
        return results

    def generate_reply(self, message: str) -> str:
        context_docs = self.search_documents(message, k=2)
        context = "\n\n".join(f"- {item['filename']}: {item['snippet']}" for item in context_docs)
        if not context:
            context = "No uploaded documents available yet."
        if self.prompt is not None:
            try:
                prompt_text = self.prompt.format(input=message, context=context)
                return f"EngineerAI Copilot (prompted): {prompt_text[:800]}"
            except Exception:
                pass
        response = (
            f"EngineerAI Copilot response: {message}\n\n"
            f"Context summary: {context[:400]}"
        )
        return response

    def build_workflow_plan(self, goal: str) -> List[str]:
        return [
            f"Create a reminder cadence for {goal}",
            "Track tasks in a weekly review board",
            "Draft follow-up emails with a concise summary",
        ]

    def build_learning_recommendations(self, skill: str) -> List[str]:
        return [
            f"Take a project-based course in {skill}",
            "Solve 3 coding challenges and review solutions",
            "Build a portfolio project and document your learnings",
        ]

    def build_analytics_summary(self, csv_name: str) -> Dict[str, object]:
        return {
            "dataset": csv_name,
            "status": "Analysed",
            "insights": ["Momentum is rising", "Seasonal trend is visible", "Actionable intervention recommended"],
        }
