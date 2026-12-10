# Brew Buddy — Daily Brew (Part A & Part B)

Brew Buddy is a two-part project for **Daily Brew** coffee:
- **Part A (`web/`):** A mobile-first, JSON-driven coffee product detail page.
- **Part B (Root):** An AI customer support assistant that answers customer questions from a 17-file knowledge base (`kb/`) while cutting API token usage and costs.

---

## Project Structure
```text
Brew-Buddy/
├── baseline.py, optimized.py   # Part B: AI support assistant (naive vs. optimized)
├── kb/                         # Part B: 17 plain-text knowledge base files
├── eval/                       # Part B: 15 test questions & expected criteria
├── results_*.json              # Part B: saved token & latency results
├── web/                        # Part A: React + Vite + Tailwind CSS product page
│   ├── src/data/               # Product JSONs & date-based offer.json
│   └── src/components/         # Reusable mobile-first UI components
├── AGENTS.md, AI_NOTES.md      # Project guidelines & learning notes
└── ai-logs/                    # Genuine Antigravity session transcripts
```

---

## Part A: Mobile-First Product Detail Page (`web/`)

### What It Does
A responsive product detail page for **Daily Brew** where all product copy, pricing, FAQs, reviews, and promotional offers are loaded from JSON files—no product data is hardcoded in components.

### Features Implemented
- **Classic Cold Brew (`200ml × 6`):** Selling price `₹540`, MRP `₹600` (`10% OFF`), 3 benefits, ingredients, serving instructions, 4 collapsible FAQs, and customer reviews.
- **Reusable Second Product:** Includes **Hazelnut Cold Brew** (`hazelnut-cold-brew.json`) with a header switcher to demonstrate the same components rendering a different JSON file.
- **Date-Based Offer Banner:** `OfferBanner.jsx` reads `startDate` and `endDate` from `web/src/data/offer.json` and automatically shows or hides based on the current date.
- **Mobile-First Layout:** Designed for `375px` mobile screens first, scaling cleanly to tablet (`md:`) and desktop widths.

### Tech Stack
- React 19, Vite, Tailwind CSS v4 (`@tailwindcss/vite`), JavaScript, JSON.

### Setup, Run & Build (Part A)
```powershell
cd web
npm install
npm run dev      # start local dev server
npm run build    # production build (dist/)
```

---

## Part B: AI Customer Support Assistant (Root)

### Setup (Under 5 Minutes)
1. Install dependencies:
   ```powershell
   pip install -r requirements.txt
   ```
2. Create your `.env` file from `.env.example` and add your Gemini API key:
   ```powershell
   copy .env.example .env
   ```
   ```env
   GEMINI_API_KEY=your_actual_key_here
   ```
3. Run both versions:
   ```powershell
   python baseline.py
   python optimized.py
   ```

### How It Works
- **`baseline.py`:** Loads all 17 KB files and sends the entire knowledge base in the system prompt on every single question.
- **`optimized.py`:** Uses lightweight keyword-based retrieval (`retrieve_kb`) with stop-word filtering, a small Hinglish/synonym map, and a `2x` topic boost to send only the **top 1–2 relevant KB entries** (or none for off-topic questions).

### Actual Results (15 Evaluation Questions)

| Metric | Baseline (`results_baseline.json`) | Optimized (`results_optimized.json`) | Change |
| :--- | :---: | :---: | :---: |
| **Total Input Tokens** | `13,552` | `1,804` | **-86.7%** |
| **Average Input Tokens / Question** | `903.5` | `120.3` | **-86.7%** |
| **Total Output Tokens** | `550` | `542` | -1.5% |
| **Average Output Tokens / Question** | `36.7` | `36.1` | -1.6% |
| **Total Tokens** | `14,102` | `2,346` | **-83.4%** |
| **Average Latency** | `0.68s` | `0.64s` | **-5.9%** |
| **Estimated Cost per 1,000 Questions (₹)** | `₹30.84` | `₹10.74` | **-65.2%** |
| **Answer Quality** | 15 / 15 | 15 / 15 | Same quality |

### Cost Calculation Formula
Using verified **Gemini 3.5 Flash-Lite** pricing (`ai.google.dev`, checked Dec 10, 2026): **$0.30 / 1M input tokens** and **$2.50 / 1M output tokens** (converted at `1 USD = ₹85`):
```text
Cost per 1,000 Questions (₹) = (
    (Avg_Input_Tokens * 1,000 / 1,000,000) * $0.30
  + (Avg_Output_Tokens * 1,000 / 1,000,000) * $2.50
) * 85
```
- **Baseline:** `((903.5 * 1,000 / 1M) * $0.30 + (36.7 * 1,000 / 1M) * $2.50) * 85 = ₹30.84`
- **Optimized:** `((120.3 * 1,000 / 1M) * $0.30 + (36.1 * 1,000 / 1M) * $2.50) * 85 = ₹10.74`

---

## Limitations & Future Improvements
- **Limitations:**
  - *Part B:* Keyword matching relies on exact words or manual entries in `SYNONYM_MAP`, so new slang or typos can still miss.
  - *Part A:* Cart state is local UI feedback only (no backend checkout).
- **With one more week:**
  - *Part B:* Add a simple **response cache** for repeated FAQs (0 tokens) and **fuzzy matching or lightweight embeddings** to handle typos and paraphrases automatically.
  - *Part A:* Add real product images, a slide-out cart drawer, and connect the product page to a live Brew Buddy chat widget.

## Expanding for Dubai
To launch Brew Buddy in Dubai, we would:
- Add **Arabic** (and Arabizi) support to `SYNONYM_MAP` and `kb/` entries.
- Update currency from `₹` to **AED** in both Part A JSONs and Part B KB entries, and adjust shipping/delivery timelines for UAE emirates.
