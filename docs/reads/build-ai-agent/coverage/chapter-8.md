# Coverage map · Build an AI Agent (From Scratch) · Chapter 8 "Empowering agents with code execution"

Book pages p.216-251 (PDF pages 235-270; book page = PDF page - 19). Titles and page ranges only, no book text.
Episodes: `chapter-8-1` (opener + 8.1, p.216-224, ~7 min), `chapter-8-2` (8.2-8.2.2, p.224-227, ~5 min), `chapter-8-3` (8.2.3-8.2.4, p.227-230, ~5 min), `chapter-8-4` (8.3, p.230-238, ~7 min), `chapter-8-5` (8.4, p.238-242, ~5 min), `chapter-8-6` (8.5 + summary, p.242-251, ~7 min). Episode numbers ตอนที่ 32-37.
Runs: the book repo's own code (Agent, LlmClient, FunctionTool with sandbox_executable, execute_python, skills.py), with local Ollama llama3.2:3b (temperature 0, seed 7; max_tokens 900 from the W runs on) instead of gpt-5, Windows 11, Python 3.13, 2026-12-12. Ours: the Docker sandbox that replaces E2B (local_sandbox.py; no network, read-only, 1 GB, 1 CPU, non-root, only one folder mounted as /workspace, 60 s per run), bash_tool and upload_file written to the printed listings 8.24-8.25 (upload limited to an inbox folder), the ten-file comparison (P1/C1/C1a/C1b), the offline get_wikipedia_revisions variant reading host-fetched revisions, the twitter.com counting rule, our menu_sales.xlsx, nine extra skills, two generated PDFs, the token measurements. Raw outputs: SCRATCH/agent8/code/*-output.txt.
Status: filled 2026-12-12 by the writer. 32 rows: 30 taught, 2 brief, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener + figure 8.1 (where the chapter sits; four goals) | p.216-217 | 8-1 · intro (book's read_file/write_file case as the hook); figure 8.1 not redrawn (journey figure already in 1-3) | brief |
| 8.1 Giving agents a computer (intro: narrow action space, inefficiency) | p.217 | 8-1 · h2 "tool ที่เตรียมไว้ก่อน ติดอยู่สามเรื่อง" first paragraph | taught |
| 8.1.1 Limited action space (read_file/write_file, list_files) | p.217-218 | 8-1 · intro + same h2 "เรื่องแรก" + gloss action space + quiz 1 | taught |
| 8.1.1 Inefficient task execution (one call one tool one observation, parallel 5-6, ten files, links into context) | p.218-219 | 8-1 · same h2 "เรื่องที่สอง" + gloss parallel tool calling | taught |
| 8.1.1 Tool proliferation and context costs (MCP, GitHub MCP server, thousands to tens of thousands tokens, 100 vs 10) | p.219 | 8-1 · same h2 "เรื่องที่สาม" | taught |
| 8.1.2 What code execution brings (listing 8.1, regex for links) | p.219 | 8-1 · h2 "ให้เขียนโปรแกรมทีเดียว" | taught |
| 8.1.2 Control flow (listing 8.2), Data flow (listing 8.3), Tool composition (listing 8.4) | p.220-221 | 8-1 · same h2, list of three + our no-LLM run of the notebook helpers (ours: count vs sum note) + gloss tool composition + quiz 2 | taught |
| 8.1.2 Figure 8.2 four approaches | p.221-222 | 8-1 · same h2 paragraph + SVG (ปรับจากรูป 8.2) | taught |
| 8.1.3 The effectiveness of code-based actions (CodeAct 2024, three formats, M3ToolEval 82 tasks, 12 of 17, GPT-4 numbers, stronger models gain more, failure analysis, no extra training, Python) | p.222-224 | 8-1 · h2 "CodeAct" + our three-format example block (JSON / text / code, same task) + SVG (drawn from the GPT-4 numbers p.223, stands for figure 8.3) + failure analysis as a 3-item mapping to data/control flow + gloss CodeAct; our P1/C1 run in h2 "ลองรันจริง: สิบไฟล์" + SVG (วาดเองจากผลรัน) + quiz 3 | taught |
| 8.2 Connecting code environments (intro) | p.224 | 8-2 · intro | brief |
| 8.2.1 Why sandboxes are necessary (risks, prompt injection) + the need for isolation (security, resources, recoverability) | p.224-225 | 8-2 · intro (link to ep 26 rm) + h2 "โค้ดของโมเดล ต้องรันในที่แยก" + gloss prompt injection, timeout + quiz 1 | taught |
| 8.2.1 Sandbox options (Docker by hand, E2B, Modal; state persistence like Jupyter) | p.225 | 8-2 · h2 "ทำ Docker เอง หรือใช้บริการบนคลาวด์" + gloss Docker, E2B + quiz 2 | taught |
| 8.2.2 Introduction to E2B (sign-up, key, uv add; basic flow listing 8.5; results/logs/error) | p.225-226 | 8-2 · h2 "E2B ตามเล่ม" (retold, not run) + code skeleton + SVG (วาดเอง, three result fields) | taught |
| 8.2.2 Timeout and env vars (listing 8.6), state persistence (8.7), error handling (8.8, observation > retry) | p.226-227 | 8-2 · same h2 last two paragraphs + quiz 3; run in h2 "ลองรันจริง: listing 8.5-8.8" (our sandbox, outputs match the book's comments) | taught |
| OURS: replacing E2B with a local Docker sandbox (why, settings, differences: no network, kernel restart, preinstalled libs) + isolation tests | (ours) | 8-2 · h2 "sandbox ของผม" + SVG (วาดเอง, host/sandbox boundary) + h2 "ลองรันจริง" second box | taught |
| 8.2.3 Connecting the sandbox to the agent (code_env on ExecutionContext, code_execution param, _setup_tools auto-add, run() lifecycle try/finally, execute_python JSON) | p.227-229 | 8-3 · h2 "เปิดใช้ด้วยคำเดียว" + combined listing (shape of 8.9-8.13) + SVG (วาดเอง, lifecycle) + quiz 1-2 | taught |
| 8.2.3 Making design decisions (auto-add for developer experience; sandbox via ExecutionContext, same sandbox per run) | p.229-230 | 8-3 · same h2 + gloss developer experience | taught |
| 8.2.4 Testing the code-execution agent (listing 8.14, 100th Fibonacci, book's loop code and value) | p.230 | 8-3 · h2 "Fibonacci ตัวที่ 100 ตามเล่ม" + gloss Fibonacci; our F1/F2 in h2 "ลองรันจริง: โค้ดที่ไม่มีวันรันจบ" + SVG (วาดเอง, loop vs recursion; call count ours) + gloss recursion + quiz 3; retry behaviour C1a/C1b in h2 "ลองรันจริง: error กลับมาแล้ว แต่ไม่ได้แก้" | taught |
| 8.3 Porting tools to sandboxes (intro) + 8.3.1 The need for tool portability (GAIA Twitter/X question, 31 LLM calls vs one loop, figure 8.4, local functions vs remote sandbox) | p.230-232 | 8-4 · intro + h2 "31 หน้า" + SVG (ปรับจากรูป 8.4) + gloss revision, port; our measured sizes in h2 "ลองรันจริง: ลูปเดียว 31 หน้า" | taught |
| 8.3.2 Extending FunctionTool (two limits: FunctionTool only, no context; sandbox_executable flag listing 8.15; get_source_code listing 8.16) | p.232-233 | 8-4 · h2 "ส่งตัวโค้ดเข้าไปเป็นข้อความ" + listing shape + gloss pure function + quiz 1-2; real ValueError messages in h2 "ลองรันจริง: tool ที่ port ไปแล้ว" | taught |
| 8.3.3 Implementing the Wikipedia revision tool (rvstart, listing 8.17, three characteristics) | p.233-234 | 8-4 · h2 "tool ค้นประวัติ Wikipedia" + listing shape; ConnectionError in our no-network sandbox + our offline variant (ours) | taught |
| 8.3.4 Handling sandbox tools in the Agent (listing 8.18-8.21: _sandbox_tools, classification + error, _register_sandbox_tools, system-prompt section) | p.234-236 | 8-4 · h2 "Agent ลงทะเบียน tool ใน sandbox แล้วบอกโมเดล" + SVG (วาดเอง, tool travelling into the sandbox); finding (ours): no docstring gives "Wraps a Python function as a BaseTool." | taught |
| 8.3.5 Practical testing (listing 8.22, expected loop code, only numbers return) + when useful / not useful | p.236-238 | 8-4 · h2 "ลองรันจริง: ลูปเดียว 31 หน้า" (scripted, our counting rule, not the GAIA answer) + h2 "ลองรันจริง: ให้โมเดล 3B เลือกเอง" (W1/W2) + h2 "เมื่อไรควรย้าย tool เข้า sandbox" + quiz 3 | taught |
| 8.4 Workspace (intro) + 8.4.1 The workspace concept (code + filesystem + CLI, os.listdir, grep/find/curl, listing 8.23, commands.run, files.write) | p.238-239 | 8-5 · intro + h2 "workspace: โค้ด ไฟล์ และ command line ในที่เดียว" + gloss CLI, grep + quiz 1 | taught |
| 8.4.2 Implementing workspace tools (figure 8.5, bash_tool listing 8.24, upload_file listing 8.25, explicit registration) | p.239-241 | 8-5 · h2 "bash_tool กับ upload_file" + listing shape + gloss exit code + SVG (ปรับจากรูป 8.5) + our inbox rule (ours) + quiz 3 | taught |
| 8.4.3 Practical example: analyzing an Excel file (GAIA Wharvton vs Algrimand, listing 8.26, upload/install/pandas, vs chapter 5 file tools) | p.241-242 | 8-5 · h2 "โจทย์ Excel ของ GAIA" (retold; no numbers in the book) + h2 "ลองรันจริง: ไฟล์ Excel ของผม" (scripted walk + X1/X2) + SVG (วาดเองจากผลรัน, two paths) + quiz 2 + h2 "ต่างจาก tool อ่านไฟล์ในบทที่ 5 ยังไง" | taught |
| 8.5 Agent skills (intro: 100 tools problem, Anthropic 2025) + 8.5.1 concept (new employee, folder, SKILL.md, portability, YAML front matter, figure 8.6) | p.242-243 | 8-6 · intro (สมมุติ 100 tools) + h2 "พนักงานใหม่ไม่อ่านคู่มือทั้งบริษัท" (analogy in one sentence; folder rules taught from our 10-skill tree) + SKILL.md code block (listing 8.33 content, shortened; stands for figure 8.6) + gloss YAML front matter + quiz 1 | taught |
| 8.5.2 Progressive tool-information disclosure (three levels, figure 8.7, 50,000 vs 9,000 arithmetic) | p.243-244 | 8-6 · h2 "สามระดับ" + SVG (วาดเอง) + gloss progressive disclosure; our token measurements in h2 "ลองรันจริง: นับ token จริงของโมเดล" + SVG (วาดเองจากผลรัน) + quiz 2 | taught |
| 8.5.3 Implementation (figure 8.8, listings 8.27-8.32) | p.245-248 | 8-6 · h2 "โค้ดของ skills" + listing shape; repo vs printed listing 8.30 difference (ours) | taught |
| 8.5.4 Practical example: PDF merge skill (listing 8.33, agent setup, five-step flow) | p.248-249 | 8-6 · h2 "skill รวม PDF" (five steps as a list) + h2 "ลองรันจริง: รวม PDF สองไฟล์" (scripted walk + S1/S2) | taught |
| 8.5.5 Hierarchical tool structure (three layers, cache friendly, offloading to workspace, two gateways) + chapter 9 bridge | p.249-250 | 8-6 · h2 "tool สามชั้น" + SVG (วาดเอง) + gloss cache friendly + quiz 3 + opinion paragraph marked "ความเห็นของผม" + h2 "บทถัดไป" | taught |
| Summary | p.250-251 | not repeated (house rule: no recap); every bullet taught in 8-1..8-6 | taught |

## Key points per section (our words) and where they land

Full list with the concrete case for each: SCRATCH/agent8/keypoints.md.

**Opener + 8.1** (8-1)
- Predefined tools fence the agent into the developer's list (list_files case) → intro + h2.
- One call, one tool, one observation is slow; whole results fill the context → h2.
- More tools = longer prompt and worse choice (MCP, 100 vs 10) → h2.
- Code: one program does the whole job; control flow, data flow, tool composition; four steps (fig 8.2) → h2 + run + SVG.
- Our P1/C1: parallel calls made both 2 LLM calls; both wrong → run h2 + SVG.
- CodeAct: code beats JSON/text (GPT-4 74.4/5.5 vs 52.4/7.6 vs 53.7/7.7), stronger models gain more, no training, Python → h2 + SVG.

**8.2-8.2.2** (8-2)
- Model code is unpredictable; three protections; restore by recreating → h2.
- Docker by hand vs E2B/Modal; E2B keeps state like Jupyter → h2.
- E2B calls, result fields, timeout, envs, state, error as observation → h2 + SVG.
- Ours: local Docker sandbox, differences (no network, kernel restart loses state, preinstalled libs) → h2 + SVG.
- Real tests: outputs match listings 8.5-8.8; network, /etc, host folders, infinite loop, 2 GB all blocked → run h2.

**8.2.3-8.2.4** (8-3)
- Three edits; execute_python returns JSON; design decisions → h2 + listing + SVG.
- Book's Fibonacci by a loop, exact 21-digit value → h2.
- Ours: 3B wrote naive recursion, cut at 60 s, wrong memory excuse, unrun code → run h2 + SVG.
- Ours: error came back but the model replied in text and the loop ended → run h2.

**8.3** (8-4)
- 31 pages: 31 LLM rounds and huge context vs one loop with small output (measured 1,624,377 chars vs 217) → h2 + SVG + run.
- Send source as text; only FunctionTool, only pure functions; flag + get_source_code → h2 + listing.
- Revision API tool; three traits; ConnectionError without network; our offline variant → h2 + run.
- Agent registers sandbox tools and adds a prompt section; no-docstring description (ours) → h2 + SVG + run.
- 3B used the tool directly 15-17 times, never a loop → run h2.
- When to use / not → h2.

**8.4** (8-5)
- Workspace = code + files + CLI; grep instead of a new tool → h2.
- bash_tool and upload_file, registered by hand; our inbox rule → h2 + SVG.
- GAIA Excel retold; our file: scripted walk correct (Wharvton 766 > Algrimand 625), X1/X2 failed on paths and openpyxl → run h2 + SVG.
- Versus chapter 5 file tools → h2.

**8.5 + summary** (8-6)
- 100 tools, 98 unused; skills show names first → intro + h2.
- Folder + SKILL.md + front matter; portability → h2.
- Three levels; book's 50,000 vs 9,000 → h2 + SVG.
- Our measured tokens: 896 vs 735 (18%), 393 with the printed format (56%), +151 for one SKILL.md → run h2 + SVG.
- Code pieces; repo prompt longer than printed → h2.
- PDF merge five steps; scripted walk 3 pages; S1/S2 never opened SKILL.md → h2 + run.
- Three tool layers; offload definitions to the workspace; chapter 9 → h2 + SVG.

## Notes for a later review
- Page refs use printed page numbers.
- Our additions (true, not in the book): pandas 'count' counts rows (listing 8.3 output quantity 2); naive recursive fib(100) makes 2F(101)-1 ≈ 1.15 × 10^21 calls (about 3.6 million years at 10^7 calls/s); Python ints are unbounded (the model's memory excuse is false); FunctionTool falls back to its class docstring "Wraps a Python function as a BaseTool." when the function has none; the repo's generate_skills_prompt differs from printed listing 8.30; the repo's bash_tool has no [exit_code] (we used the printed format); 406,000 tokens ≈ three times llama3.2:3b's 128k context window.
- run.md says W1/W2 results were `[]` because the host copy of the function cannot see /workspace; 8-4 says so and notes it does not explain the choice of direct calls (decided in round 1).
- The twitter.com count (total 2, all on August 8) is OUR rule (substring, first cached revision, no x.com), not the GAIA answer; 8-4 says so twice.
- Our own examples: the สมมุติ 100-tool opener of 8-6, all quizzes, the ten text files, menu_sales.xlsx (Bexley and Corlow are ours), the nine extra skills, the two PDFs.
- Figures checked by build only, not rendered; the coordinator figure pass should look at all 14 SVGs (3 in 8-1, 2 in 8-2, 2 in 8-3, 2 in 8-4, 2 in 8-5, 3 in 8-6). Watch: 8-1 four-panel figure (small arrows between pills in panel 3; loop arc in panel 2); 8-2 boundary figure (the ✕ glyph between the panes); 8-3 fib tree short lines; 8-6 token bars computed from data.
