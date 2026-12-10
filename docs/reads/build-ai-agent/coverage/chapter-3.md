# Coverage map · Build an AI Agent (From Scratch) · Chapter 3 "Enabling actions: Tool use"

Book pages p.45-78 (PDF pages 64-97; book page = PDF page - 19). Titles and page ranges only, no book text.
Episodes: `chapter-3-1` (opener + 3.1 + 3.2 intro + 3.2.1, p.45-54, ~7 min), `chapter-3-2` (3.2.2-3.2.3, p.54-58, ~6 min), `chapter-3-3` (3.3.1-3.3.3, p.58-66, ~7 min), `chapter-3-4` (3.3.4 + 3.4 + summary, p.66-78, ~8 min).
Runs (first chapter with a real LLM): local Ollama llama3.2:3b only, Windows 11, Python 3.13.9, litellm 1.83.14, mcp 1.26.0, 2026-12-10. Book code with only the model name changed. Ours: Wikipedia-backed search_web (no Tavily key), the 3B tries of listings 3.6-3.11, a 6-step cap in the loop, the float cast after the crash, the MCP-to-LLM step. GPT-5 mini outputs, Tavily results, the official Tavily MCP server and the Inspector are the book's (not run).
Status: filled 2026-12-10 by the writer. 33 rows: 29 taught, 4 brief, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (tools let a basic agent act step by step; MCP preview) | p.45 | 3-1 · intro paragraphs (gold price / email case, link to 2-4's 25%) | taught |
| Figure 3.1 book structure (ch3 in the journey) | p.46 | not redrawn (journey figure already redrawn in 1-3); one line in the intro | brief |
| Figure 3.2 LLM system with tool info in context, steps 1-5 | p.46 | 3-1 · merged into the five-step round-trip figure (step 1 "คำถาม + tool definition") | brief |
| 3.1 LLM tools: three limitations (temporal, interaction, functional) | p.47 | 3-1 · h2 "LLM ติดอยู่สามเรื่อง" (our gold/email/1234x5678 cases) | taught |
| 3.1.1 Why tools: information-augmenting, action-executing, domain-specialized | p.47 | 3-1 · h2 "tool สามแบบ แก้สามข้อ" list + SVG (วาดเอง) | taught |
| 3.1.2 Types: custom vs noncustom/provider tools, provider examples (OpenAI, Anthropic, Gemini) | p.47-48 | 3-1 · h3 "tool ที่เขียนเอง กับ tool สำเร็จรูป" | taught |
| 3.1.2 Why the book builds custom tools (debugging, specialized needs; when provider tools make sense) | p.48 | 3-1 · same h3, second paragraph | taught |
| 3.2 How LLMs use tools (sage-in-a-room analogy, tool definition, tool call, external executor) | p.48-49 | 3-1 · h2 "LLM ใช้ tool ทั้งที่ทำได้แค่เขียนข้อความ" | taught |
| 3.2.1 How tool calling works (figure 3.3, LLM as mediator, five developer steps) | p.49-50 | 3-1 · h2 "ห้าขั้นของการเรียก tool" + SVG (ปรับจากรูป 3.3, calculator numbers) | taught |
| 3.2.1 Step 1 tool definition (type/name/description/parameters, JSON schema, enum, required; listing 3.1) | p.50-51 | 3-1 · h3 "งานที่ 1" + listing 3.1 | taught |
| 3.2.1 Step 2 function (listing 3.2) | p.51 | 3-1 · h3 "งานที่ 2" | taught |
| 3.2.1 Step 3 call with tools (listing 3.3, book output: direct answer vs tool call) | p.51-52 | 3-1 · h3 "งานที่ 3" + book output + our 3-run output (3B called the calculator for the capital question 3/3) | taught |
| 3.2.1 Step 4 run the tool (listing 3.4, json.loads) | p.52-53 | 3-1 · h3 "งานที่ 4" + our crash (str numbers, 2/3) + our float fix | taught |
| 3.2.1 Step 5 feed results back (listing 3.5, role tool, tool_call_id, three-step loop, why it matters for search) | p.53-54 | 3-1 · h3 "งานที่ 5" + messages SVG (วาดเอง from run 3) + our final answers | taught |
| 3.2.2 How an LLM chooses tools (training pairs, blinds example, four abilities, structured output) | p.54 | 3-2 · h2 "โมเดลเรียนรู้การเรียก tool จากตัวอย่าง" + SVG (วาดเอง) + tie to our 3B behaviour | taught |
| 3.2.2 TIP hermes-function-calling-v1 dataset | p.54 | 3-2 · expander "ข้อมูลฝึกหน้าตาเป็นยังไง" | brief |
| 3.2.3 Guidelines intro (adapted from OpenAI docs; when/what/how; problem vs fix pairs) | p.54-55 | 3-2 · h2 "เขียน tool definition ให้ LLM ใช้ถูก" | taught |
| 3.2.3 Clear and explicit definitions (listings 3.6-3.7, intern rule) | p.55-56 | 3-2 · h3 "1." + our 3B run (5 each) + SVG (วาดเอง) + our note on dates | taught |
| 3.2.3 Software engineering practices (toggle_light, listings 3.8-3.9, validate ranges/formats) | p.56 | 3-2 · h3 "2." + our 3B run | taught |
| 3.2.3 Reducing model load (submit_refund, listings 3.10-3.11, drift, ch.6 session state) | p.57-58 | 3-2 · h3 "3." (our plant-shop refund case) + SVG (วาดเอง) | taught |
| 3.2.3 Limiting the number of functions (under 20, fine-tune) | p.58 | 3-2 · h3 "4." | taught |
| 3.3.1 Web search tool: Tavily choice, key, 1,000 free calls, listing 3.12, Kipchoge test 3.13 | p.58-59 | 3-3 · h2 "tool ค้นเว็บตัวแรก" + listing 3.12 + book output (short) | taught |
| 3.3.1 Adding search options (topic, time_range, country; ~20 Tavily params; cost of exposing) | p.60 | 3-3 · h3 "เพิ่มตัวเลือก แต่ละตัวมีราคา" | taught |
| 3.3.1 Handling errors (401, 429, timeouts; listing 3.15 list or str; production splits error types) | p.60-61 | 3-3 · h3 "พังแล้วไม่ให้ agent ล้ม" + listing 3.15 + SVG (วาดเอง) + our Wikipedia stand-in and error run | taught |
| 3.3.2 Converting to tool definitions (inspect, listings 3.16-3.18, outputs) | p.61-64 | 3-3 · h2 "แปลงฟังก์ชันเป็น tool definition ให้เอง" + SVG (วาดเอง) + our runs (same output as p.64) + converter quirks | taught |
| 3.3.3 End-to-end execution (toolbox, listing 3.19, six loop steps, listing 3.20, test 3.21, book's Nobel answer) | p.64-66 | 3-3 · h2 "ต่อเป็นวงวนจนได้คำตอบ" + our two-question run (Seoul right, Nobel wrong) + loop SVG (วาดเอง) | taught |
| 3.3.4 Challenges of custom tools (unfamiliar APIs, robust errors, duplication across teams, maintenance; REST/package managers/containers) | p.66-67 | 3-4 · h2 "tool ที่เขียนเอง ยิ่งเยอะยิ่งหนัก" list + SVG (วาดเอง) | taught |
| 3.4 MCP intro (Nov 2024, like REST, early-2025 adoption, figure 3.4 third-party servers) | p.67-68 | 3-4 · h2 "MCP: ทำ tool ครั้งเดียว ต่อใช้ได้ทุกที่" (figure 3.4 told in words) | taught |
| 3.4.1 Host/client/server (figure 3.5), sidebar on prompts/resources, two standard interfaces, stdio vs streamable HTTP | p.68-70 | 3-4 · h2 "สามบทบาท" + SVG (ปรับจากรูป 3.5) + expander (sidebar) + h3 "สองอย่าง..." + h3 "ทางส่งข้อความสองแบบ" | taught |
| 3.4.2 Running the Tavily MCP server (Node 22+, npx, Inspector, four tools, figures 3.6-3.7) | p.70-72 | 3-4 · h2 "ลองเปิด server สำเร็จรูป" (retold; not run: needs a Tavily key; screenshots not reproduced) | brief |
| 3.4.3 MCP client (five steps, listing 3.22 + output; why convert; listings 3.23-3.24) | p.72-75 | 3-4 · h2 "เขียน client..." + h3 "ทำไมยังต้องแปลง definition อีกรอบ" | taught |
| 3.4.4 Implementing an MCP server (FastMCP, decorator, listing 3.25, listing 3.26 + output, decoupling) | p.75-77 | 3-4 · h2 "เขียน server เอง" + our server and client run + h3 "ส่งให้ LLM เรียกผ่าน MCP" (ours) + SVG (วาดเอง) | taught |
| Summary + bridge to ch.4 | p.77-78 | 3-4 · last two paragraphs before the quiz; no separate recap (house rule) | taught |


## Key points per section (our words) and where they land

**Opener + 3.1** (3-1)
- LLM alone: no fresh data, cannot act, unreliable at exact work → h2 + our cases.
- Three tool kinds map to the three limits → list + SVG.
- Provider tools: zero effort, black box, can change; book builds custom for debugging and company-specific needs → h3.

**3.2 + 3.2.1** (3-1)
- The model reads a definition and writes a call; our program runs it → sage analogy h2.
- Five steps; definition = name/description/parameters (JSON Schema, enum, required) → h3s + listings.
- Our 3B run: called the tool when not needed, sent numbers as strings, crashed the book's code; cast fixes it; schema is a request, not a guarantee → h3 3-4.
- Result goes back as role tool with tool_call_id; for search this step writes the answer → h3 5 + SVG.

**3.2.2-3.2.3** (3-2)
- Learned from definition+call pairs; four abilities → h2 + SVG.
- Explicit names/descriptions/required/formats; enum over conflicting booleans; code injects IDs (drift); under 20 tools → four h3, each with our 3B try where it applies.

**3.3.1-3.3.3** (3-3)
- search_web around an API; options cost clarity; catch-all error string keeps the agent alive, production splits types → h2/h3s.
- Converter from __name__/__doc__/inspect.signature; default = optional; quality limited by docstring/type hints → h2 + SVG + runs.
- toolbox + tool_execution + loop until no tool call; our run: Seoul right, Nobel 2025 wrong (search returned no winner, model trusted its memory) → h2 + SVG.

**3.3.4 + 3.4** (3-4)
- Four pains of custom tools; standards solved such pains before → h2 + SVG.
- MCP: host/client/server; discovery + execution standardized; stdio vs streamable HTTP → h2/h3s + SVG.
- Official Tavily server via npx + Inspector (book's) → h2.
- Client code; last-mile conversion because provider tool formats predate MCP → h2/h3.
- FastMCP server with one decorator; same client for official or custom server; our run incl. LLM over MCP → h2/h3 + SVG.

## Notes for a later review
- Page refs use printed page numbers.
- Our additions (true, not in the book): the 3B results (calculator 3 runs, guidelines 5 runs each, loop 2 questions, MCP+LLM 1 run); the float cast; the "model has no clock" date observation and its fix idea (system prompt date or code converts "tomorrow"); the stderr/stdout reason for server logs in stdio; converter quirks (`str | None` falls back to "string", no per-parameter descriptions); FastMCP schema adds titles and defaults; Wikipedia stand-in for Tavily (topic/time_range accepted but unused).
- Our own examples: gold price + email (3-1 intro), plant-shop "บ้านใบเขียว" stock question and refund case (3-2, continuing 2-3), plant shop growing into Slack/Drive/members system (3-4), all quiz scenarios.
- Book JSON listings 3.6-3.11 are shown re-wrapped (values unchanged); listing 3.17 shown without its try/except; listing 3.20 without the import line; book outputs shortened.
- Book inconsistency not raised in the text: the comment under listing 3.18 (p.63) shows only `query` in properties while the printed output on p.64 shows all four; our run matches p.64.
- Figures checked by build only, not rendered; the coordinator figure pass should look at all 12 SVGs (3 in 3-1, 3 in 3-2, 3 in 3-3, 3 in 3-4).

## Panel fixes (2026-12-10, fixer)
- 3-1: h3s renamed "งานที่ 1-5" with a sentence mapping them to the figure's steps 1-5; sage analogy cut to one line; 3.1.2 retold as a compare, two axes named; `**`, dict comprehension, tool-call print and the capital-question tool call explained (the last from reading code, not run).
- 3-2: party_size string count fixed (3 of 5); "ถูก" defined (right fields; types still need checking); session state and fine-tune glossed; date problem tied to the 3.2.3 "code fills it" rule.
- 3-3: HTTP 401/429 and backoff glossed in text before the figure; signature, param.annotation glossed; `list[str]` falls back to "string" (from code, not run); why the 3B model did not search again; Tavily with empty args not tested (no key).
- 3-4: client bullet repaired (one client per server, three servers = three clients); team-reuse retold with our plant-shop case; LTS, initialize(), async with, result.content, sys.executable/-I, `__main__`, stderr glossed; run findings as a list; book's decoupling summary replaced by our run; return arrow added to the run figure.
