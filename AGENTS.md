# AGENTS.md — Brew Buddy

## Project Purpose
Brew Buddy is an AI customer support assistant for **Daily Brew** coffee. The goal is to answer customer questions accurately from a small knowledge base while cutting down API costs and token usage.

## Folder Structure
- `baseline.py` — Naive version that sends all 17 KB files on every request.
- `optimized.py` — Cost-optimized version using keyword retrieval to send only relevant KB entries.
- `kb/` — 17 plain-text knowledge base files (`kb-001` to `kb-017`).
- `eval/` — `questions.txt` (15 test questions) and `expected.md` (expected answer criteria).
- `results_baseline.json` / `results_optimized.json` — Saved evaluation outputs with token counts and latency.
- `requirements.txt` — Python dependencies (`google-genai`, `python-dotenv`).
- `.env.example` — Template for `GEMINI_API_KEY`.

## Technologies
- Python 3.12
- Google GenAI Python SDK (`google-genai`) using `gemini-3.5-flash-lite`
- `python-dotenv` for loading `.env`

## Setup & Run Commands
```powershell
pip install -r requirements.txt
copy .env.example .env   # then add your GEMINI_API_KEY
python baseline.py
python optimized.py
```

## Coding Rules & Things to Avoid
- **Do not hardcode API keys** anywhere in the code or commit `.env` to Git.
- **Do not modify `baseline.py`** or the original 5 KB files (`kb-001` to `kb-005`) when testing optimizations.
- **Keep safety rules intact:** Answer only from the KB, never give medical advice, and offer to connect to the support team when unsure.
- **Keep `optimized.py` simple:** Avoid heavy external databases or complex frameworks unless needed.
