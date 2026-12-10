# baseline.py: the naive version. Sends the WHOLE knowledge base every time.

import glob
import time
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()
client = genai.Client()


def load_kb():
    text = ""

    for path in sorted(glob.glob("kb/*")):
        text += open(path, encoding="utf-8").read() + "\n"

    return text


SYSTEM_PROMPT = """You are Brew Buddy, the friendly assistant for Daily Brew
coffee.

Answer ONLY using the knowledge base below. If the answer is not in it, say you
are not sure and offer to connect the customer to the support team.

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


def answer(question):
    kb = load_kb()
    start = time.time()

    text, tok_in, tok_out = call_llm(
        SYSTEM_PROMPT.format(kb=kb),
        question
    )

    return {
        "question": question,
        "answer": text,
        "input_tokens": tok_in,
        "output_tokens": tok_out,
        "latency_s": round(time.time() - start, 2)
    }


if __name__ == "__main__":
    questions = [
        q.strip()
        for q in open("eval/questions.txt", encoding="utf-8")
        if q.strip()
    ]

    results = [answer(q) for q in questions]

    json.dump(
        results,
        open("results_baseline.json", "w"),
        indent=2,
        ensure_ascii=False
    )

    print("done:", len(results), "questions")