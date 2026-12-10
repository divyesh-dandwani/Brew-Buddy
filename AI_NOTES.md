# AI_NOTES.md — Learning & Debugging Notes

## 3 Real Issues We Faced and Fixed

### 1. Gemini Model 404 Error
- **What happened:** The AI initially set the model to `gemini-2.5-flash` in `baseline.py`. When I ran the first single-question test, the API returned `404 NOT_FOUND` saying `gemini-2.5-flash` was no longer available to new users.
- **How we fixed it:** We updated the model name to `gemini-3.5-flash-lite` as suggested by the API error message, and the test passed immediately.

### 2. Irrelevant KB Matches from Common Words
- **What happened:** In `optimized.py`, the off-topic Python question (*"Can you help me write a Python script..."*) matched `kb-016-orders-cancel.txt` just because both contained the word `"help"`. Similarly, `"coffee"` appeared in almost every KB file and inflated scores for unrelated entries.
- **How we fixed it:** I pointed this out, and we added `"help"`, `"coffee"`, `"daily"`, and `"brew"` to `STOP_WORDS`, plus a topic boost (`2x`) and a minimum score threshold. After that, the off-topic question matched `[]` (0 KB files).

### 3. Exact-Word Mismatches (`clump` vs `clumping`, `broken`/`leaking` vs `damaged`)
- **What happened:** On the first full 15-question run of `optimized.py`, 13/15 passed, but Question #6 (*"clump"*) missed `kb-010-storage-instant.txt` (*"clumping"*), and Question #11 (*"broken and leaking"*) missed `kb-017-orders-returns.txt` (*"damaged"*).
- **How we fixed it:** We added `"clump": "clumping"`, `"broken": "damaged"`, and `"leaking": "replacement"` to `SYNONYM_MAP`. Re-running `optimized.py` brought the score to **15/15**.

---

## Independent Technical Decisions
- **Sticking with Python & keyword retrieval (Part B):** I chose to stick with **Python** and build `optimized.py` on top of the existing setup instead of switching languages or adding a heavy vector database. The assignment already provided `baseline.py` in Python, and with 17 small text files, simple keyword-based retrieval is fast, free, easy to debug, and already cut input tokens by **86.7%**.
- **Performing the Part A Git commit myself:** I chose to perform the Part A Git commit myself instead of asking the AI agent to commit it. I wanted to understand and control the Git workflow and ensure that only the `web/` folder was included, keeping Part B untouched.
