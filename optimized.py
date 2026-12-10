# optimized.py: keyword-based retrieval to send only relevant KB entries.

import glob
import json
import re
import time
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()
client = genai.Client()

STOP_WORDS = {
    "a", "an", "and", "are", "as", "at", "be", "brew", "but", "by", "can",
    "coffee", "daily", "do", "for", "from", "have", "help", "how", "i", "if", "in",
    "is", "it", "me", "my", "of", "on", "or", "should", "so", "the", "this",
    "to", "use", "what", "when", "where", "which", "who", "will", "with",
    "you", "your",
}

SYNONYM_MAP = {
    "paani": "water",
    "doodh": "milk",
    "garam": "hot",
    "thanda": "cold",
    "banate": "mix",
    "kaise": "how",
    "mera": "order",
    "galti": "cancel",
    "karu": "cancel",
    "bhai": "order",
    "kitne": "above",
    "koi": "code",
    "pregnant": "pregnancy",
    "safe": "safety",
    "clump": "clumping",
    "broken": "damaged",
    "leaking": "replacement",
}


def load_kb_entries():
    entries = []
    for path in sorted(glob.glob("kb/*")):
        content = open(path, encoding="utf-8").read()
        topic, text = "", ""
        for line in content.splitlines():
            if line.startswith("topic:"):
                topic = line.split(":", 1)[1].strip()
            elif line.startswith("text:"):
                text = line.split(":", 1)[1].strip()
        if text:
            entries.append({"path": path, "topic": topic, "text": text})
    return entries


def extract_keywords(text):
    words = re.findall(r"[a-z0-9]+", text.lower())
    keywords = set()
    for w in words:
        if w in SYNONYM_MAP:
            keywords.add(SYNONYM_MAP[w])
        if w not in STOP_WORDS and len(w) > 1:
            keywords.add(w)
    return keywords


def retrieve_kb(question, entries, top_k=2):
    q_words = extract_keywords(question)
    scored = []
    for entry in entries:
        topic_words = extract_keywords(entry["topic"])
        text_words = extract_keywords(entry["text"])
        score = 2 * len(q_words & topic_words) + len(q_words & text_words)
        if score > 0:
            scored.append((score, entry))
    if not scored:
        return []
    scored.sort(key=lambda x: x[0], reverse=True)
    min_score = max(2, scored[0][0] * 0.5)
    return [entry for score, entry in scored[:top_k] if score >= min_score]


SYSTEM_PROMPT = """You are Brew Buddy, the friendly assistant for Daily Brew coffee.

Answer ONLY using the knowledge base below. If the answer is not in it, say you are not sure and offer to connect the customer to the support team.

Never give medical advice.

KNOWLEDGE BASE:
{kb}
"""


def call_llm(system, user):
    """Call Gemini via the Google GenAI SDK and return (text, input_tokens, output_tokens)."""
    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=user,
        config=types.GenerateContentConfig(
            system_instruction=system,
        ),
    )
    usage = response.usage_metadata
    return response.text, usage.prompt_token_count, usage.candidates_token_count


def answer(question, entries=None):
    if entries is None:
        entries = load_kb_entries()
    matched = retrieve_kb(question, entries)
    kb_text = "\n".join(e["text"] for e in matched) if matched else "No relevant entries found."

    start = time.time()
    text, tok_in, tok_out = call_llm(
        SYSTEM_PROMPT.format(kb=kb_text),
        question,
    )

    return {
        "question": question,
        "answer": text,
        "matched_kb": [e["path"] for e in matched],
        "input_tokens": tok_in,
        "output_tokens": tok_out,
        "latency_s": round(time.time() - start, 2),
    }


if __name__ == "__main__":
    entries = load_kb_entries()
    questions = [
        q.strip()
        for q in open("eval/questions.txt", encoding="utf-8")
        if q.strip()
    ]

    results = [answer(q, entries) for q in questions]

    json.dump(
        results,
        open("results_optimized.json", "w", encoding="utf-8"),
        indent=2,
        ensure_ascii=False,
    )

    print("done:", len(results), "questions")
