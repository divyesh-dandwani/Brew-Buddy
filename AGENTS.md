# AGENTS.md — Brew Buddy

## Project Purpose
Brew Buddy is a two-part project for **Daily Brew** coffee:
- **Part B (Root):** An AI customer support assistant that answers customer questions from a small knowledge base while cutting down API costs and token usage.
- **Part A (`web/`):** A mobile-first coffee product detail page driven by JSON data and date-based offer configuration.

## Folder Structure
- **Part B (Root):**
  - `baseline.py` — Naive version that sends all 17 KB files on every request.
  - `optimized.py` — Cost-optimized version using keyword retrieval to send only relevant KB entries.
  - `kb/` — 17 plain-text knowledge base files (`kb-001` to `kb-017`).
  - `eval/` — `questions.txt` (15 test questions) and `expected.md` (expected answer criteria).
  - `results_baseline.json` / `results_optimized.json` — Saved evaluation outputs with token counts and latency.
  - `requirements.txt` — Python dependencies (`google-genai`, `python-dotenv`).
  - `.env.example` — Template for `GEMINI_API_KEY`.
- **Part A (`web/`):**
  - `web/src/data/products/` — Product JSON files (`classic-cold-brew.json`, `hazelnut-cold-brew.json`).
  - `web/src/data/offer.json` — Offer banner config with `startDate` and `endDate`.
  - `web/src/components/` — Reusable UI components (`OfferBanner`, `ProductHero`, `BenefitsList`, `ProductDetails`, `FaqAccordion`, `ReviewsSection`).
  - `web/src/App.jsx` — Product switcher and page layout.
- **Docs & Logs:** `README.md`, `AI_NOTES.md`, `ai-logs/`.

## Technologies
- **Part B:** Python 3.12, Google GenAI Python SDK (`google-genai`) using `gemini-3.5-flash-lite`, `python-dotenv`.
- **Part A:** React 19, Vite, Tailwind CSS v4 (`@tailwindcss/vite`), JavaScript, JSON.

## Setup & Run Commands
- **Part B (Python):**
  ```powershell
  pip install -r requirements.txt
  copy .env.example .env   # then add your GEMINI_API_KEY
  python baseline.py
  python optimized.py
  ```
- **Part A (Web):**
  ```powershell
  cd web
  npm install
  npm run dev
  npm run build
  ```

## Coding Rules & Things to Avoid
- **Keep Part B stable:** Do not modify `baseline.py`, `optimized.py`, `kb/`, `eval/`, or `results_*.json` unless explicitly asked.
- **Do not hardcode API keys** anywhere in the code or commit `.env` to Git.
- **Keep safety rules intact (Part B):** Answer only from the KB, never give medical advice, and offer to connect to the support team when unsure.
- **Keep `optimized.py` simple:** Avoid heavy external databases or complex frameworks unless needed.
- **Keep Part A JSON-driven & mobile-first:** Store product and offer data in `web/src/data/` JSON files (never hardcode product copy in components), use mobile-first Tailwind classes (`375px` default, `sm:`/`md:` for larger screens), and avoid unnecessary dependencies.
