# Brew Buddy — Daily Brew AI Support Assistant

Brew Buddy is a customer support assistant for **Daily Brew** coffee. It answers customer questions using a 17-file knowledge base (`kb/`) while keeping API token usage and costs as low as possible.

## Setup (Under 5 Minutes)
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

## How It Works
- **`baseline.py`:** Loads all 17 KB files and sends the entire knowledge base in the system prompt on every single question.
- **`optimized.py`:** Uses lightweight keyword-based retrieval (`retrieve_kb`) with stop-word filtering, a small Hinglish/synonym map, and a `2x` topic boost to send only the **top 1–2 relevant KB entries** (or none for off-topic questions).

## Actual Results (15 Evaluation Questions)

| Metric | Baseline (`results_baseline.json`) | Optimized (`results_optimized.json`) | Change |
| :--- | :---: | :---: | :---: |
| **Total Input Tokens** | `13,552` | `1,804` | **-86.7%** |
| **Total Output Tokens** | `550` | `542` | -1.5% |
| **Total Tokens** | `14,102` | `2,346` | **-83.4%** |
| **Average Latency** | `0.68s` | `0.64s` | **-5.9%** |
| **Answer Quality** | 15 / 15 | 15 / 15 | Same quality |

### Cost Calculation Formula
```text
Total Cost = (Input Tokens / 1,000,000) * Input_Price_Per_1M
           + (Output Tokens / 1,000,000) * Output_Price_Per_1M
```
Because input tokens dropped by **86.7%**, input API cost drops by **86.7%** per 15 questions (and even more as the KB grows).

## Limitations & Future Improvements
- **Limitations:** Keyword matching relies on exact words or manual entries in `SYNONYM_MAP`, so new slang or typos can still miss.
- **With one more week:** I would add a simple **response cache** for repeated FAQs (0 tokens) and **fuzzy matching or lightweight embeddings** to handle typos and paraphrases automatically.

## Expanding for Dubai
To launch Brew Buddy in Dubai, we would:
- Add **Arabic** (and Arabizi) support to `SYNONYM_MAP` and `kb/` entries.
- Update currency from `₹` to **AED** (e.g., free delivery threshold and COD limits) and adjust shipping/delivery timelines for UAE emirates.
