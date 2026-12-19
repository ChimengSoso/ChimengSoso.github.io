# Coverage map · Build an AI Agent (From Scratch) · Chapter 6 "Adding memory to your agent"

Book pages p.149-200 (PDF pages 168-219; book page = PDF page - 19). Titles and page ranges only, no book text.
Episodes: `chapter-6-1` (opener + 6.1, p.149-154, ~4 min), `chapter-6-2` (6.2.1-6.2.3, p.154-159, ~5 min), `chapter-6-3` (6.2.4-6.2.6, p.159-166, ~5 min), `chapter-6-4` (6.3-6.3.4, p.167-175, ~4 min), `chapter-6-5` (6.3.5-6.3.8, p.175-186, ~5 min), `chapter-6-6` (6.4 + summary, p.186-200, ~6 min).
Runs: the book repo's own functions and classes, unchanged (scratch_agents/memory/context_optimizer.py, session.py, long_term.py, tools/memory_tool.py, Agent), with local Ollama: llama3.2:3b (context 4,096) for the LLM, nomic-embed-text for embeddings via Ollama's OpenAI-compatible endpoint (only api_base and model name swapped in OpenAIEmbeddingFunction). Windows 11, Python 3.13, 2026-12-10. Ours: the 31-item test conversation (script-built from real Wikipedia intros + real repo files), the sandbox-only delete_file and the simulated approver, the bob_session question, the calculator question, the three handwritten TaskMemory records and the paraphrase queries, the PDF question to the second agent.
Status: filled 2026-12-10 by the writer. 34 rows: 31 taught, 3 brief, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener + figure 6.1 (three uses of memory; chapter in part 2 of the book) | p.149-150 | 6-1 · intro (our review-deadline case) + h2 "agent ตอนนี้จำได้แค่ระหว่างรัน" last paragraph; figure 6.1 not redrawn (journey figure already in 1-3) | brief |
| 6.1 The anatomy of agent memory (intro) | p.150 | 6-1 · intro | brief |
| 6.1.1 Limitations (raw ExecutionContext; space and time scenarios) | p.150-151 | 6-1 · h2 "agent ตอนนี้จำได้แค่ระหว่างรัน" | taught |
| 6.1.2 Three concepts (session, short-term, long-term; how items enter) | p.151 | 6-1 · h2 "session ความจำระยะสั้น และความจำระยะยาว" + 3 glosses | taught |
| 6.1.2 Challenge 1 context explosion | p.151 | 6-1 · h2 "ปัญหาที่ 1" + gloss | taught |
| 6.1.2 Challenge 2 conversation continuity (figure 6.2, stateless HTTP, session_id/save/load) | p.151-152 | 6-1 · h2 "ปัญหาที่ 2" + SVG (ปรับจากรูป 6.2, our deadline example) | taught |
| 6.1.2 Challenge 3 persistent knowledge (figure 6.3, per-run in practice) | p.152-153 | 6-1 · h2 "ปัญหาที่ 3" + SVG (ปรับจากรูป 6.3) | taught |
| 6.1.3 Context engineering and memory (tables 6.1-6.2, three patterns, patterns 1-2 share reduce, where data lives) | p.153-154 | 6-1 · h2 "สามรูปแบบ กับกลยุทธ์..." + SVG (ปรับจากตาราง 6.1-6.2) | taught |
| 6.2 Managing context during execution (intro) | p.154 | 6-2 · intro | taught |
| 6.2.1 Separating storage from presentation (why, photo analogy, before_llm_callback contract) | p.154-155 | 6-2 · h2 "เก็บของจริงไว้ ตัดแต่งเฉพาะที่ส่ง" + SVG (วาดเอง) | taught |
| 6.2.1 Implementation via callbacks (listing 6.1 closure + threshold, (context, request) signature) | p.155-156 | 6-2 · same h2 + listing 6.1 | taught |
| 6.2.2 Sliding window (three steps, listings 6.2-6.3) | p.156-157 | 6-2 · h2 "Sliding window..." + listing 6.2 + our run (20/10/5) + SVG (วาดเองจากผลรัน) + orphan tool result finding (ours) | taught |
| 6.2.2 Limitations (n small/large, message count is not size) | p.157 | 6-2 · same h2, last paragraph with our 2,840 vs 1,563 numbers | taught |
| 6.2.3 Token counting (tiktoken, listing 6.4, build_messages) | p.157-158 | 6-2 · h2 "นับ token ของ request" (placed before sliding window) + listing 6.4 + our counts (9,305; per item) + o200k fallback | taught |
| 6.2.3 Why optimization matters below the limit (cost/TTFT, lost in the middle, response room, Context Rot, Manus, 20,000 threshold) | p.158-159 | 6-2 · h2 "ไม่ต้องรอให้ window เต็ม" + our Ollama 4,096 truncation (3,441) | taught |
| 6.2.4 Compaction (scope by default, ToolCall vs ToolResult, NOTE refetch cost, listing 6.5) | p.159-161 | 6-3 · h2 "Compaction..." + listing 6.5 + our run (9,305 to 560, "which file" question) + SVG (วาดเองจากผลรัน) | taught |
| 6.2.4 Tradeoffs with prompt caching (prefix reuse, cache miss, threshold 50,000) | p.161-162 | 6-3 · h2 "ทำไมไม่บีบตั้งแต่แรก: prompt caching" + SVG (วาดเองจากตัวอย่างหน้า 161-162) + our threshold 30,000/2,000 | taught |
| 6.2.5 Summarization (targets, prompt shape, four steps, listing 6.6, last_summary_idx) | p.162-164 | 6-3 · h2 "Summarization..." + listing 6.6 + our run (9,299 to 1,947, flaws of the 3B summary) | taught |
| 6.2.5 Compaction vs. summarization (deterministic vs semantic, reversibility) | p.164 | 6-3 · h2 "Compaction ก่อน สรุปทีหลัง" first paragraph | taught |
| 6.2.6 Hierarchical context management (figure 6.4, listing 6.7, registering with a cheaper model) | p.164-166 | 6-3 · same h2 + SVG (ปรับจากรูป 6.4) + listing 6.7 + our runs (2,000 and 400) + comparison bar SVG (วาดเองจากผลรัน) | taught |
| 6.3 Continuous execution (intro; session also holds execution state; input() limit; two goals) | p.167 | 6-4 · h2 "ปัญหาของ run() ที่เริ่มใหม่ทุกครั้ง" + 6-5 · h2 "หยุด เก็บ แล้วกลับมาทำต่อ" | taught |
| 6.3.1 The Session class (two purposes, lifecycle vs ExecutionContext, figure 6.5, listing 6.8, generic state) | p.167-169 | 6-4 · h2 "Session อยู่นานกว่า ExecutionContext" + SVG (ปรับจากรูป 6.5) + listing 6.8 | taught |
| 6.3.2 SessionManager (four duties, abstract class, async interface, InMemory, ValueError) | p.169-171 | 6-4 · h2 "SessionManager..." + listings 6.9-6.10 + SVG (วาดเอง) | taught |
| 6.3.3 Integrating sessions (ExecutionContext properties, backward compatibility, add_event, listing 6.12, run() listing 6.13) | p.171-173 | 6-4 · h2 "ต่อ session เข้ากับ agent" + listings 6.11, 6.13 (6.12 in words) | taught |
| 6.3.4 Multiturn example (listing 6.14, with/without session_id, internal flow, when to use) | p.173-175 | 6-4 · opening run + h2 "สองครั้งของ Alice ทีละขั้น" + SVG (วาดเองจากผลรัน) + bob_session (ours) | taught |
| 6.3.5 Data structures (PendingToolCall, ToolConfirmation, AgentResult status, model_dump/model_validate) | p.175-177 | 6-5 · h2 "หยุด เก็บ แล้วกลับมาทำต่อ" + combined listing 6.15-6.17 | taught |
| 6.3.6 Extending tools (requires_confirmation, template, @tool, delete_file vs get_weather) | p.177-178 | 6-5 · h2 "ให้ tool บอกเองว่าต้องถามก่อน" + listing 6.18-6.19 | taught |
| 6.3.7 Internal vs external, design principles (figure 6.6, pre-execution blocking, whitelist) | p.178-179 | 6-5 · h2 "ทำไมไม่ใช้ callback" + SVG (วาดเอง, idea of figure 6.6) + h2 "สองหลัก..." + SVG (วาดเอง) | taught |
| 6.3.7 act/run/_prepare_llm_request/_process_confirmations (listings 6.20-6.23, dependent calls, figure 6.7) | p.179-184 | 6-5 · h2 "แก้ act() run() และ _prepare_llm_request()" + listings + SVG (ปรับจากรูป 6.7) + note: rejection is status error here vs success in ch5 (ours) | taught |
| 6.3.8 Complete HITL example (listings 6.24-6.26) | p.184-186 | 6-5 · h2 "ลองรันจริง: ลบไฟล์ที่ต้องรออนุมัติ" (book setup in words + our approve/reject/no-pause runs) | taught |
| 6.4 + 6.4.1 Structure of long-term memory (write + retrieve, SessionManager vs MemoryManager, figure 6.8, noise, Mem0/Graphiti, ADD/UPDATE/DELETE/SKIP, only ADD+SKIP, immutability) | p.186-188 | 6-6 · intro + h2 "ต่อแนวนอน กับต่อแนวตั้ง" + SVG (ปรับจากรูป 6.8) | taught |
| 6.4.2 Structured output (ask(), TaskMemory listing 6.27, to_embedding_text, extraction prompt, duplicate check listing 6.28) | p.188-190 | 6-6 · h2 "เก็บเป็นแบบฟอร์ม: TaskMemory" + combined listing | taught |
| 6.4.3 ChromaDB (install, collection, embedding_function, listing 6.29, metadata) | p.190-191 | 6-6 · h2 "ChromaDB..." + our run (0.283 vs 0.469) | taught |
| 6.4.4 TaskMemoryManager (table 6.3, listings 6.30-6.35) | p.191-196 | 6-6 · h2 "TaskMemoryManager..." + SVG (วาดเองจากตาราง 6.3) + listing 6.33-6.34; 6.30-6.32 and 6.35 in words; repo calls save() at the end of run() (ours) + h2 "ลองรันจริง: คัดความจำไม่สำเร็จ แต่ค้นได้" (extraction failed twice; three handwritten records; paraphrase retrieval) + SVG (วาดเองจากผลรัน) | taught |
| 6.4.5 Retrieving memories (tool-based listing 6.36, process_llm_request listing 6.37, _prepare_llm_request listing 6.38) | p.196-199 | 6-6 · h2 "เรียกความจำกลับมาใช้: สองทาง" + listing 6.37-6.38 + our injection run with a new agent and session | taught |
| Summary | p.199-200 | not repeated (house rule: no recap); every bullet is taught in 6-1..6-6; 6-6 last paragraph bridges to ch7 | brief |

## Key points per section (our words) and where they land

Full list with the concrete case for each: SCRATCH/agent6/keypoints.md (short form here).

**Opener + 6.1** (6-1)
- Agent keeps everything during a run and drops it after: space problem and time problem → h2.
- Session = one chat window; short-term = everything in it, automatic; long-term = selected, survives the session → h2 + glosses.
- Without sessions each run() is independent like an HTTP request; need session_id, save, load → h2 + SVG.
- Long-term memory crosses session_ids; store at the end, retrieve later → h2 + SVG.
- Patterns 1-2 = reduce + write (ExecutionContext vs Session), pattern 3 = write + retrieve → h2 + SVG.

**6.2.1-6.2.3** (6-2)
- Never edit events; trim only the request; before_llm_callback contract; threshold factory → h2 + SVG + listing.
- Count tokens, not messages: 1,415 vs 4-12 token items; tiktoken fallback → h2 + run.
- Sliding window 9,305 → 6,691 / 2,840 / 1,563; cutting by count can orphan a tool result (ours) → h2 + run + SVG.
- Below the limit still matters: cost, distraction, answer room; our 4,096 truncation → h2.

**6.2.4-6.2.6** (6-3)
- Compaction: references instead of blobs; 9,305 → 560 with all 31 items → h2 + run + SVG.
- Prompt caching breaks when the middle changes; threshold keeps cache → h2 + SVG.
- Summarization keeps the task + last n; 1,947 tokens, 62 s, invented tools in the summary → h2 + run.
- Deterministic and reversible first, semantic last; ContextOptimizer 554 / 387 → h2 + SVG + run + comparison SVG.

**6.3-6.3.4** (6-4)
- run() starts fresh; Session lives across runs; state is generic → h2 + SVG.
- SessionManager create/get/get_or_create/save, abstract + InMemory, async → h2 + SVG.
- Properties forward events/state to the session (backward compatibility); run() loads and saves → h2 + listings.
- Alice remembered with the same session_id only; GAIA does not need sessions → h2 + SVG + run.

**6.3.5-6.3.8** (6-5)
- Pause, store, return; resume with confirmations → h2 + data structures.
- Tools declare requires_confirmation with a templated message → h2.
- Not a callback: confirmations must become events before contents are built → h2 + SVG.
- Ask before running; whitelist approval; rejected and missing both become error results → h2 + SVG.
- Approve: file deleted after resume; reject: file kept but the 3B model offered rm; one run never paused because the model wrote the call as text → h2 + runs.

**6.4** (6-6)
- Horizontal (session) vs vertical (memory) continuity; LLM-selected memories; ADD/SKIP only, immutable → h2 + SVG.
- TaskMemory schema searched by task only; duplicate check ADD/SKIP → h2 + listing.
- ChromaDB collection with automatic embeddings → h2 + run.
- save() four steps, search() → h2 + SVG + listing; extraction failed with the 3B model (ours) → h2 + runs.
- Paraphrase retrieval works; unrelated query still returns k results → h2 + SVG.
- Tool vs automatic injection (tool_definition=None + process_llm_request) → h2 + listing + run in a new session.

## Notes for a later review
- Page refs use printed page numbers.
- Our additions (true, not in the book): o200k fallback because tiktoken does not know gpt-5.5; Ollama's 4,096 window truncating the 9,305-token prompt to 3,441 llama tokens; sliding window orphaning tool results and the empty reply; the 3B summary's invented tools; rejection status error in ch6 vs success in ch5's callback; the model printing a tool call as text so nothing paused; the rm suggestion after rejection; memory extraction failing twice; no distance threshold in search(); the repo calling save() at the end of run() (not through after_run_callback, which 5-5 said ch6 would use); MemoryTool auto-added by the repo; Chroma's PersistentClient (named, not run).
- Our own examples: review-deadline case (6-1), wrong-summary case (6-2), 3,000-line manual (6-3), customer-data approval case (6-5), PDF mistake case (6-6), the 31-item test conversation, all quizzes.
- The three long-term memory records are handwritten (said in the tone line and in the run h2 of 6-6); retrieval numbers test search only, not extraction.
- Figures checked by build only, not rendered; the coordinator figure pass should look at all 18 SVGs (3 in 6-1, 2 in 6-2, 4 in 6-3, 3 in 6-4, 3 in 6-5, 3 in 6-6). Watch: 6-1 figure B arrow labels "เก็บ"/"ค้นคืน"; 6-5 timeline dashed connector that stops above and below the "คนกดอนุมัติ" label; 6-6 distance figure right-hand value labels near the edge; 6-6 horizontal/vertical labels under the session boxes.
