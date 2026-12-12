# Coverage map · Build an AI Agent (From Scratch) · Chapter 5 "Building knowledge bases with RAG"

Book pages p.115-148 (PDF pages 134-167; book page = PDF page - 19). Titles and page ranges only, no book text.
Episodes: `chapter-5-1` (opener + 5.1 + 5.2, p.115-123, ~6 min), `chapter-5-2` (5.3.1-5.3.4, p.123-127, ~6 min), `chapter-5-3` (5.3.5, p.127-131, ~4 min), `chapter-5-4` (5.4, p.131-140, ~6 min), `chapter-5-5` (5.5 + summary, p.140-148, ~5 min).
Runs: the book repo's chapter-5 code (notebooks/ch05 agent.py, scratch_agents file tools, listings 5.3, 5.5, 5.26-5.30) with local Ollama: llama3.2:3b for the LLM, nomic-embed-text for embeddings through Ollama's OpenAI-compatible endpoint (listing 5.1 changed only base_url, api_key, model), Windows 11, Python 3.13, 2026-12-10. Ours: Wikipedia-backed search_web (no Tavily key), shop.zip, extra queries, chromadb demo, simulated y/n answers, Mars question. GAIA (5.4.1, 5.4.4) and read_media_file (5.20) not run: gated dataset, OpenAI.
Status: filled 2026-12-10 by the writer; updated by the fixer after the panel the same day. 32 rows: 28 taught, 4 brief, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener + figure 5.1 (book structure, chapters 5-9 = context engineering) | p.115-116 | 5-1 · intro (agent cannot read the boss's file); figure 5.1 not redrawn (journey figure already in 1-3) | brief |
| NOTE: scope (no deep BM25/TF-IDF, graph, hybrid scoring; two Manning books) | p.116 | 5-1 · expander "อยากอ่านต่อ..." | brief |
| 5.1 The problem of using internal data | p.116 | 5-1 · h2 "ข้อมูลภายในสามแบบ" first paragraph | taught |
| 5.1.1 Single file (CSV month question) | p.117 | 5-1 · same h2 (our boss CSV case, GAIA link) + SVG (วาดเอง) | taught |
| 5.1.2 Multiple files (project zip, DB question, explore like a developer) | p.117 | 5-1 · same h2 + SVG | taught |
| 5.1.3 Large or extensive data (logs, wiki, need selective retrieval) | p.117-118 | 5-1 · same h2 + SVG | taught |
| 5.2 Types of search methods (RAG definition, figure 5.2, web search was RAG, figure 5.3) | p.118-119 | 5-1 · h2 "RAG: ค้นก่อน แล้วค่อยตอบ" + SVG (ปรับจากรูป 5.2) + link to Retrieve in 1-3; figure 5.3 told as one clause (outside sources like web/Wikipedia or our own store) | taught |
| 5.2.1 Keyword search (TF-IDF, BM25, exact names, figure 5.4 sofa/couch) | p.119-120 | 5-1 · h2 "Keyword: หาคำที่ตรงตัว" + gloss TF-IDF, BM25 | taught |
| 5.2.2 Vector search (embedding, cat/kitten/car, figure 5.5, cosine vs Euclidean, natural-language questions, bank, hybrid) | p.120-121 | 5-1 · h2 "Vector: หาความหมายที่ใกล้กัน" + SVG (ปรับจากรูป 5.4 และ 5.5); the two distance measures are named in 5-2; natural-language point told on our refund example; bank example dropped (fixer 2026-12-10: the panel judged the passage too close to the book's order); hybrid with normalize + weighted average folded here | taught |
| 5.2.3 Graph search (figure 5.6, multihop questions, LLM extraction, costs, NOTE) | p.121-122 | 5-1 · h2 "Graph: เดินตามความสัมพันธ์" + SVG (ปรับจากรูป 5.6) | taught |
| 5.2.4 Structure-based search (developer with tree/grep, metadata, coding tools, GAIA zip, table 5.1, hybrid, two methods implemented) | p.122-123 | 5-1 · h2 "Structure: ใช้โครงโฟลเดอร์เป็นแผนที่" (retold on the 5.1.2 project zip) + SVG (ปรับจากตาราง 5.1) | taught |
| 5.3 Practicing vector search (intro) | p.123 | 5-2 · intro | brief |
| 5.3.1 Embedding (listing 5.1-5.2, cosine 0-1) | p.123-124 | 5-2 · h2 "Embedding: แปลงข้อความเป็นตัวเลข" + our run (0.613/0.446/0.578, 768 dims, norm 1) + SVG (วาดเอง) + Euclidean | taught |
| 5.3.2 Chunking (three problems, size tradeoff 200-1,000 tokens, overlap 10-20%, listing 5.3-5.4) | p.124-125 | 5-2 · h2 "Chunking: หั่นเอกสารยาวเป็นชิ้น" (our washing-machine manual case) + our windows run + SVG (วาดเอง) | taught |
| 5.3.3 Implementing vector search (four steps, listing 5.5-5.6, book output) | p.126-127 | 5-2 · h2 "ค้นหาชิ้นที่ใกล้คำค้นที่สุด" + our three queries + SVG (วาดเอง) | taught |
| 5.3.4 Why vector databases (O(n), ANN, five databases) | p.127 | 5-2 · h2 "ทำไมต้องมี vector database" + Chroma in prose, the other four in an expander + our chromadb run (l2 distance, where filter) | taught |
| 5.3.5 Exercise: scenario, steps 1-2 (Tavily raw content, token count 37,312) | p.127-129 | 5-3 · h2 "ห้าขั้นของแบบฝึกหัด" + listing 5.7 | taught |
| 5.3.5 Exercise: steps 3-5 (chunk 500/50, vector search, savings 304 / 99.2%) | p.129-130 | 5-3 · same h2 (listings 5.8-5.11 condensed) + h2 "ลองรันจริงกับ Wikipedia" + SVG (วาดเอง) + h2 on relevance (ours) + SVG | taught |
| 5.3.5 Key insights + Tavily search_depth/chunks_per_source | p.130-131 | 5-3 · h2 "Tavily ทำให้ในตัว แล้วเขียนเองทำไม" | taught |
| 5.4 Structure-based search (intro, table 5.2) | p.131 | 5-4 · h2 "เตรียมโจทย์ GAIA ที่มีไฟล์แนบ" list of four tools | taught |
| 5.4.1 Preparing the GAIA dataset (snapshot_download, reset_workspace, file_name filter; listings 5.12-5.14) | p.131-133 | 5-4 · same h2, told in words (not run: gated) | brief |
| 5.4.2 unzip_file, list_files (listings 5.15-5.16) | p.133-134 | 5-4 · h2 "สาม tool ที่อ่านไฟล์เอง" + listing 5.15 + our run + walk SVG (วาดเอง); size note in an expander | taught |
| 5.4.2 read_file (listings 5.17-5.19, line numbers, ranges, pandas Markdown) | p.135-136 | 5-4 · same h2 + our run (numbered lines, csv table, error strings for missing paths, exception caught by act() for a binary file, 25-file zip) | taught |
| 5.4.2 read_media_file (listing 5.20, Base64, audio model, PDF text + 5 page images, caps are heuristics) | p.136-138 | 5-4 · h2 "read_media_file: รูป เสียง และ PDF" (not run: OpenAI) | taught |
| 5.4.3 Connecting tools to the agent (listing 5.21, max_steps 20) | p.138-139 | 5-4 · h2 "ต่อเข้า agent แล้วถามจาก zip" + listing 5.21-5.23 condensed | taught |
| 5.4.4 Solving GAIA zip problems (listings 5.22-5.23, Job Listing.pdf / Applicants.xlsx, filenames as hints) | p.139-140 | 5-4 · same h2 (book's account) + h2 "ลองรันจริง: โมเดล 3B กับ shop.zip" + SVG (วาดเอง) + safety line on "/" (ผมเติม) | taught |
| 5.5 Extending agents with callbacks (intro) + 5.5.1 need for extension (intervention points, five callbacks, figure 5.7) | p.140-141 | 5-5 · intro (our delete/240k cases) + h2 "จุดที่แทรกได้..." + SVG (ปรับจากรูป 5.7) + gloss masking | taught |
| 5.5.2 Implementing tool callbacks (return-value rules, Early Exit, listing 5.24, three stages listing 5.25) | p.141-144 | 5-5 · h2 "สองกติกาของ tool callback" + listing 5.25 + SVG (วาดเอง) | taught |
| 5.5.3 HITL approval (figure 5.8, listings 5.26-5.28) | p.144-145 | 5-5 · h2 "ถามคนก่อนลบไฟล์" + listings + SVG (ปรับจากรูป 5.8) + our y/n runs (simulated human) | taught |
| 5.5.4 Compressing search results (listings 5.29-5.31, tool_call_id matching) | p.146-147 | 5-5 · h2 "ย่อผลค้นเองอัตโนมัติ" + listings + our direct and agent runs + SVG (วาดเอง) | taught |
| 5.5.4 Key insights (other uses, single responsibility, sync HITL, ch6 async HITL and after_run) | p.147-148 | 5-5 · h2 "สิ่งที่บทหน้าจะต่อ" | taught |
| Summary | p.148 | not repeated (house rule: no recap); every bullet is taught in 5-1..5-5 | taught |

## Key points per section (our words) and where they land

Full list with the concrete case for each: SCRATCH/agent5/keypoints.md (short form here).

**Opener + 5.1 + 5.2** (5-1)
- Internal data comes in three sizes: one small file (read it all), many files with structure (explore), large or many documents (search for pieces) → h2 + SVG.
- RAG = retrieve, add to the prompt, generate; web search in ch3 was already RAG → h2 + SVG.
- Keyword wins exact names, fails synonyms; vector catches meaning, loses on exact names; hybrid combines → two h2 + SVG.
- Graph = nodes and edges for multi-hop questions, costly, not built in the book → h2 + SVG.
- Structure-based = tree/grep/cat on organized data, the way coding agents work → h2 + table SVG.

**5.3.1-5.3.4** (5-2)
- Embeddings put similar meanings close; ours 0.613 vs 0.446 (nomic, not OpenAI numbers) → h2 + run + SVG.
- Chunk because of token limits, averaging and wasted context; overlap keeps boundaries; 283 chars → 4 windows → h2 + run + SVG.
- vector_search four steps; AI query works with no shared word; "snakes" finds Python (ours) → h2 + run + SVG.
- O(n) → vector databases (ANN, storage, metadata); Chroma run → h2 + run.

**5.3.5** (5-3)
- Five steps; book 37,312 → 304 tokens (99.2%); ours 20,165 → 329 (98.4%) → two h2 + SVG.
- Ours: high-score chunks without the answer; top_k always returns k; a score is only a hint either way, read the chunks → h2 + SVG.
- Tavily can chunk for you; building it yourself lets you adapt and feeds the callback → h2.

**5.4** (5-4)
- GAIA attachments need snapshot_download and a reset workspace → h2 (not run).
- unzip/list/read tools return text, missing paths as strings (a binary read raises and act() records an error); our shop.zip run → h2 + run + walk SVG.
- read_media_file needs a question; PDF text + page images, caps are cost heuristics → h2.
- Agent with max_steps 20; book's Job Listing case; filenames are hints → h2.
- 3B: four variants listed up front; 6/6 vague-question failures, 2/2 guided successes; tools fine, sequencing is the model's job; confine file tools (ours) → h2 + SVG.

**5.5** (5-5)
- Callback points around LLM, tool and run; tool callbacks used now → h2 + SVG.
- Return-value rules, Early Exit, three-stage act() → h2 + listing + SVG.
- HITL approval; denial becomes a success-status result; model may still suggest the action in text (ours) → h2 + SVG + run.
- Search compressor: pass-through rules, tool_call_id, 240,135 → 1,503 chars made the local run possible → h2 + SVG + run.
- input() blocks; ch6 async HITL and saving memory after the run (the callback-based save the book announces on p.141 is not promised: the chapter-6 repo code saves at the end of run()) → h2.

## Notes for a later review
- Page refs use printed page numbers.
- Our additions (true, not in the book): all similarity values are nomic-embed-text's (book's printed values quoted beside ours); kitten-vs-dog pair and two extra queries (animals, snakes); hand-computed cosine equals sklearn (unit-length vectors); chromadb run and the l2 = 2 - 2cos conversion; the Wikipedia search and its missing 2025 Physics page; the quantum query's low scores; shop.zip runs and the unzip-to-"/" safety line; list_files prints no size although the text says it does; the repo stores before-callback results with status "success"; the 3B model suggested `rm` after a denial; the compressor log line; figure 5.7 draws before_run_callback while the text lists only after_run_callback (now a label in the hook figure). Fixer additions: embedding positions are learned not assigned (5-1), the privacy line on read_media_file (5-4), the after_llm idea for the rm suggestion (5-5), all marked ผมเติม.
- Our own examples: boss's sales CSV (5-1), washing-machine manual (5-2), Nobel query from the book run on Wikipedia (5-3), shop.zip and its question (5-4), folder clean-up and Mars question (5-5), all quizzes.
- Not run, retold: GAIA preparation and zip problem (listings 5.12-5.14, 5.22-5.23), read_media_file, Tavily, GPT outputs. The 3B results are never presented as GPT-class behaviour.
- Figures checked by build only, not rendered; the coordinator figure pass should look at all 15 SVGs (5 in 5-1, 3 in 5-2, 2 in 5-3, 2 in 5-4, 4 in 5-5; the 5-4 walk figure was added by the fixer). Watch: 5-2 chunk-window label of window 4 runs past its box; 5-5 hook figure connector lines.
