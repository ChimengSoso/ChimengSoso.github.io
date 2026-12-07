# Coverage map · Build an AI Agent (From Scratch) · Chapter 2 "The brain of AI agents: LLMs"

Book pages p.20-44 (PDF pages 39-63; book page = PDF page - 19). Titles and page ranges only, no book text.
Episodes: `chapter-2-1` (opener + 2.1 + 2.2.1-2.2.3, p.20-27, ~7 min), `chapter-2-2` (2.2.4-2.2.6, p.27-31, ~6 min), `chapter-2-3` (2.3, p.31-35, ~7 min), `chapter-2-4` (2.4 + summary, p.35-44, ~9 min).
No LLM was called (owner: LLM runs start at ch3). Book code is shown as the book's and not run. Our local no-LLM runs (Windows 11, Python 3.13.9, pydantic 2.12.5, the book repo's venv, 2026-12-07): growing messages list, Pydantic schema/validation, gather timing and Semaphore with a sleep-only stand-in, the repo's `is_correct`, reversing the backward GAIA text. GAIA results are the book's (gated dataset, not re-run).
Status: filled 2026-12-07 by the writer. 35 rows: 33 taught, 2 brief, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (research agent, four questions, figure 2.1 journey) | p.20-21 | 2-1 · intro paragraphs (figure 2.1 not redrawn: same journey figure was redrawn in 1-3 from figure 1.7) | brief |
| 2.1 Choosing LLMs for agents (intro) | p.21 | 2-1 · intro hook + h2 "เริ่มจากโมเดลปิด" | taught |
| 2.1.1 Starting with closed LLMs (open vs closed, rapid experimentation, top performance, production-ready features) | p.21-22 | 2-1 · h2 "เริ่มจากโมเดลปิด" (our laptop-tonight case + three-reason list) | taught |
| 2.1.2 Expanding to open LLMs (cost, stability and control, gradual/hybrid approach) | p.22 | 2-1 · h2 "เมื่อไรค่อยมองโมเดลเปิด" (our scale/outage/data case) + SVG (วาดเอง) | taught |
| 2.1.3 Essential capabilities (tool calling, structured output, long context) | p.22-23 | 2-1 · h2 "LLM ของ agent ต้องทำอะไรได้" list | taught |
| 2.1.3 Designing for model agility (Artificial Analysis, Arena, provider news; LiteLLM, figure 2.2) | p.23 | 2-1 · same h2 (plus our repo model-name observation) + LiteLLM SVG in last h2 (ปรับจากรูป 2.2) | taught |
| 2.1.3 Our choice: OpenAI API (GPT-5 mini / GPT-5, reasons, avoid lock-in) | p.23-24 | 2-1 · same h2 | taught |
| 2.1.3 Reasoning models (o series, hybrid Claude, GPT-5 auto) | p.24 | 2-1 · same h2, last paragraph | taught |
| 2.2 LLM API basics (intro) | p.24 | 2-1 · h2 "เตรียมเครื่อง" lead-in | brief |
| 2.2.1 Setting up the dev environment (clone, uv, uv sync, jupyter lab, .env, HF_TOKEN, appendix A, listing 2.1 find_dotenv) | p.24-25 | 2-1 · h2 "เตรียมเครื่อง" + commands CodeBlock + .env sample (names from the repo's .env.example) + listing 2.1 | taught |
| 2.2.2 OpenAI API (listing 2.2, model/messages, three roles, choices and n, temperature ranges, max_tokens) | p.25-26 | 2-1 · h2 "เรียก LLM ครั้งแรก" | taught |
| 2.2.2 Anthropic API (listing 2.3, three differences) | p.26 | 2-1 · same h2 + comparison table | taught |
| 2.2.3 Unifying providers with LiteLLM (100+ LLMs, listing 2.4, OpenAI format, env keys) | p.26-27 | 2-1 · h2 "LiteLLM: ประตูเดียวไปทุกเจ้า" + SVG | taught |
| 2.2.4 Conversation management (stateless, listings 2.5-2.6, agents add tool results, cost, ch.6) | p.27-28 | 2-2 · h2 "API ไม่จำอะไรเลย" + our run (1/3/5 messages) + SVG (วาดเอง) | taught |
| 2.2.5 Structured output (Pydantic, BaseModel, listing 2.7, response_format, role in tool calling) | p.28-29 | 2-2 · h2 "ให้ LLM ตอบเป็นแบบฟอร์ม" + our run (schema, missing email error) | taught |
| 2.2.6 Asynchronous calls (why, async/await/asyncio, acompletion, listing 2.8, coroutines, gather, 3 s vs 1 s) | p.29-30 | 2-2 · h2 "ถามหลายข้อพร้อมกัน" + our fake_llm run (3.02 s vs 1.01 s) + SVG (วาดเอง) + Jupyter top-level await note (ours) | taught |
| 2.2.6 Rate limits and retries (num_retries, backoff, Semaphore, listing 2.9, return_exceptions) | p.30-31 | 2-2 · h3 "ยิงร้อยข้อพร้อมกัน แล้วโดนอะไร" + our run (peak 10, 5.09 s, task 42) | taught |
| 2.3 Prompt engineering intro (user vs system prompt, focus on system prompts) | p.31 | 2-3 · h2 "ส่วนที่เราคุมได้คือ system prompt" (our plant-shop case) | taught |
| 2.3.1 Role of system prompts (always in context, front of every step) | p.31 | 2-3 · h2 "system prompt อยู่หน้า context ทุกรอบ" + SVG (วาดเอง) | taught |
| 2.3.1 Claude's system prompt: product identity | p.31-32 | 2-3 · h3 "1. บอกว่าตัวเองเป็นใคร" | taught |
| 2.3.1 Output format and style | p.32 | 2-3 · h3 "2." | taught |
| 2.3.1 Behavioral boundaries (refusal_handling, legal/financial) | p.32 | 2-3 · h3 "3." | taught |
| 2.3.1 Knowledge limits | p.33 | 2-3 · h3 "4." | taught |
| 2.3.2 Guidelines: chatbot vs agent, acting autonomously (Seoul weather, two-line rule) | p.33 | 2-3 · h2 "agent ทำเลย ไม่ต้องถามก่อน" + SVG (วาดเอง) + one short quote (p.33) | taught |
| 2.3.2 Using tools strategically (default attitude, trigger patterns, negative guides, anchoring examples, tool descriptions -> ch.3) | p.33-35 | 2-3 · h2 "สอนให้ใช้ tool เป็น" (our plant-shop system prompt as the skeleton; each bullet maps to a block of it; default attitude and negative guide explained with our plant-shop cases, the book's stock/news, CEO, for-loop/Pythagoras examples dropped (fixer, 2026-12-07); negative guide glossed) | taught |
| 2.4 intro + 2.4.1 Why GAIA (measurable goals, three criteria, GAIA as simulated user) | p.35-36 | 2-4 · h2 "agent ต้องมีเป้าที่วัดได้" | taught |
| 2.4.1 Loading GAIA (gated, HF_TOKEN, listing 2.10, three levels) | p.36 | 2-4 · h2 "เปิดข้อสอบ GAIA" | taught |
| 2.4.1 Problem structure (Kipchoge record, fields, three tools at level 1) | p.36-37 | 2-4 · same h2 + shortened record + expander (our arithmetic for 17) | taught |
| 2.4.2 Experiment setup (GaiaOutput, GAIA prompt, provider semaphores, solve_problem + refusal, is_correct, evaluate_gaia_single, run_experiment, four models, 20 problems) | p.37-42 | 2-4 · h2 "ประกอบระบบสอบอัตโนมัติ" + pipeline SVG (วาดเอง) + h3 per piece + listings 2.12, 2.13 shown (also in the MIT repo) + our is_correct run; 2.15-2.17 told in words | taught |
| 2.4.3 Results (table 2.1, five truly solvable, 25% ceiling) | p.42 | 2-4 · h2 "ผลสอบ" + bar SVG (ปรับจากตาราง 2.1) + h3 "ทำได้จริงแค่ 5 ข้อ" | taught |
| 2.4.3 Self-assessment / calibration, training-data knowledge unreliable | p.42 | 2-4 · h3 "บางรุ่นรู้ตัวดี บางรุ่นกล้าเกิน" | taught |
| 2.4.3 Model refusals (backward text, varying policies, test and fallback) | p.43 | 2-4 · h3 "บางรุ่นไม่ยอมตอบ" + our reverse run | taught |
| 2.4.3 Why 15 remain unsolvable (table 2.2, Kipchoge perigee, attached files) | p.43 | 2-4 · h3 "15 ข้อที่เหลือขาดอะไร" + SVG (วาดเอง from table 2.2) | taught |
| 2.4.3 Key takeaways + bridge to ch.3 | p.43-44 | 2-4 · h2 "บทเรียนสามข้อ" | taught |
| Summary | p.44 | spread over the four episodes; no separate recap (house rule) | taught |

## Key points per section (our words) and where they land

**2.1** (2-1)
- Start closed: only an API key, strongest at multistep reasoning and tool use, tool calling / structured output / caching / batch ready → h2 เริ่มจากโมเดลปิด.
- Open later for cost at volume, no outage dependency, data that must stay in house; move gradually, hybrid split → h2 เมื่อไรค่อยมองโมเดลเปิด + SVG.
- Must-have: tool calling, structured output, long enough context (not always better) → list.
- Models change monthly: design for swapping, follow trusted sources, LiteLLM; GPT-5 mini for examples, GPT-5 for agents; reasoning-model line blurring → paragraphs.

**2.2.1-2.2.3** (2-1)
- uv sync + jupyter lab, .env with OpenAI key and HF_TOKEN, find_dotenv walks up folders → h2 เตรียมเครื่อง.
- messages = role + content; three roles; choices list via n; temperature 0-0.3 vs 0.7-1.0; max_tokens → h2 เรียก LLM ครั้งแรก.
- Anthropic differs in method, response path, required max_tokens → table.
- LiteLLM: one completion, swap model name, OpenAI-format response → h2 LiteLLM + SVG.

**2.2.4-2.2.6** (2-2)
- API forgets; we resend history each call; agents also append tool results so tokens grow; ch.6 → h2 + run + SVG.
- Pydantic class = schema; response_format; required vs optional; tool calling is structured output → h2 + run.
- async/await/gather: total ≈ slowest call; Semaphore caps concurrency; num_retries with backoff; return_exceptions keeps the batch → h2/h3 + runs + SVG.

**2.3** (2-3)
- User prompt uncontrollable, system prompt persistent and at the front of every step → two h2 + SVG.
- Claude's prompt: identity, format, boundaries, knowledge limits; each mapped to our own agent → four h3.
- Agent acts, chatbot asks; ask only when ambiguous → h2 + SVG.
- Default attitude, triggers, negative guides, examples; tool descriptions separate (ch.3) → h2 + our prompt.

**2.4** (2-4)
- Measurable target; three criteria; GAIA problem = real user request → h2.
- Gated dataset, three levels, record fields, Kipchoge used three tools at level 1 → h2 + expander.
- Pipeline pieces and why each exists → h2 + h3s + SVG + run.
- 5/20 solvable without tools; GPT-5 50% via training data, unreliable; calibration; refusals; web 11 / file 6 → h2 + SVGs + run.
- Three takeaways; ch.3 adds web search and re-measures → h2.

## Notes for a later review
- Page refs use printed page numbers.
- Our additions (true, not in the book): repo notebook now uses gpt-5.4-mini / claude-sonnet-4-6 (checked 2026-12-07); uv by Astral written in Rust; Jupyter name from Julia/Python/R; Jupyter allows top-level await, a .py file needs asyncio.run; the 17 arithmetic with Kipchoge 2:01:09 and Wikipedia's minimum perigee 356,400 km (~17,050 h), contrasted with 1-2's average-distance ~18,400 h; term roots (semaphore, pydantic, perigee, calibration, escalate, trigger, temperature, cache, Hugging Face).
- Run finding that differs from the book: p.31 says return_exceptions=True stops one failure from cancelling the other tasks. Our gather_check run: without it, gather raises at the first failure but the other tasks keep running to the end; only their results are lost. 2-2 states both (book's wording and what we saw). See SCRATCH run-notes/writer-local-runs.md.
- Our own examples: laptop-tonight, scale/outage/data case (2-1); "ผมชื่อต้น", fake_llm (2-2); plant shop "บ้านใบเขียว" and its system prompt (2-3); prompt-tweaking hook (2-4); all quiz scenarios.
- Book prompts not translated: the trigger-pattern list and the input-output examples are summarised as topics; the default-attitude and negative-guide sample prompts are replaced by our plant-shop cases; the GAIA evaluation prompt is described by its purpose (short answer in a fixed shape); the two-line "act / ask only when unclear" sample is retold as one rule plus one fallback; one quote under 15 words (p.33); the book's "right information at the right time in the right form" is paraphrased in Thai (p.23).
- Fixer pass 2026-12-07: see SCRATCH/agent2/fix-log.md. Added: research agent framing (2-1 intro, 2-4), context-engineering reason for long context (p.23), "result is still JSON text" (book p.29 vs its own listing 2.13), level-1 definition reworded to "generally at most one tool" (p.36), 25% called the book's theoretical ceiling (p.42).
- In 2-4 the Kipchoge record is shown with the question cut short (it is GAIA data printed in the book).
- Figures checked by build only, not rendered; the coordinator figure pass should look at all 9 SVGs (2 in 2-1, 2 in 2-2, 2 in 2-3, 3 in 2-4).
