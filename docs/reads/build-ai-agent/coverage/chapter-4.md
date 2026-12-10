# Coverage map · Build an AI Agent (From Scratch) · Chapter 4 "Implementing a basic ReAct agent"

Book pages p.79-112 (PDF pages 98-131; book page = PDF page - 19). Titles and page ranges only, no book text.
Episodes: `chapter-4-1` (opener + 4.1 + 4.2, p.79-85, ~7 min), `chapter-4-2` (4.3 + 4.4, p.85-93, ~6 min), `chapter-4-3` (4.5, p.93-98, ~5 min), `chapter-4-4` (4.6, p.99-105, ~5 min), `chapter-4-5` (4.7 + 4.8 + summary, p.105-112, ~6 min).
Runs: the book repo's chapter-4 snapshot (notebooks/ch04: context, base, agent + types, llm, helpers), only the model name changed to local Ollama llama3.2:3b, Windows 11, Python 3.13, 2026-12-10. Ours: Wikipedia-backed search_web (no Tavily key), float cast in the calculator, the Wikipedia MCP server, TimedAgent (timing only), direct act() error calls, three extra search questions, the Capital schema. GAIA (4.8) not run: gated dataset, Tavily key, GPT-5; all GAIA numbers are the book's.
Status: filled 2026-12-10 by the writer; panel fixes applied 2026-12-10 by the fixer (fix-log in the chapter scratch folder). 32 rows: 28 taught, 4 brief, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener + figure 4.1 (book structure) | p.79-80 | 4-1 · intro (why rewrite the ch3 loop as classes); figure 4.1 not redrawn (journey figure already in 1-3) | brief |
| 4.1 How ReAct agents work (Kipchoge thinking) | p.80 | 4-1 · h2 "ReAct: คิด ลงมือ ดูผล แล้ววนใหม่" (gloss ReAct, origin 2022 paper as our addition) | taught |
| 4.1.1 The think-act cycle (trace, adaptability) | p.80-81 | 4-1 · same h2 + SVG (ปรับจากตัวอย่าง p.81) + expander (our recomputation ~17,060 from 2:01:09; the book's expression uses 2.0186 h, ~17,055; book prints 17,034) + adaptability paragraph (our news-page case) | taught |
| 4.1.2 From text parsing to tool calling (figure 4.2, still ReAct, frameworks) | p.81-82 | 4-1 · h2 "จากการแกะข้อความ สู่ tool calling" + SVG (ปรับจากรูป 4.2) + gloss parse/regex/frameworks | taught |
| 4.2 Agent architecture overview (start from the result) | p.82 | 4-1 · h2 "หน้าตาของ agent ที่จะได้" first line | brief |
| 4.2.1 The completed agent (listing 4.1) | p.82-83 | 4-1 · same h2 + listing 4.1 (model swapped) + our run trace (4 events, 7006652, 20.6 s) | taught |
| 4.2.2 Information flow; why messages alone aren't enough (five things, long signatures) | p.83-84 | 4-1 · h2 "ทำไม list ของข้อความไม่พอ" + SVG (วาดเอง, our run values) | taught |
| 4.2.2 ExecutionContext-centered design (figure 4.3, two benefits, LlmRequest subset = context engineering) | p.84 | 4-1 · h2 "ExecutionContext อยู่ตรงกลาง" + SVG (ปรับจากรูป 4.3) | taught |
| 4.2.3 Components to build (table 4.1) | p.85 | 4-1 · h2 "สี่ชิ้นที่จะสร้าง" ordered list | taught |
| 4.3.1 What happens during execution (8 steps, three content types, listing 4.2, type discriminator, tool_call_id, Event listing 4.3, audit trail) | p.85-87 | 4-2 · h2 "ของสามแบบที่เกิดขึ้นตอน agent ทำงาน" + listings 4.2, 4.3 + SVG (วาดเอง from our run); the 8-step list told as "eight steps, three kinds" | taught |
| 4.3.2 ExecutionContext implementation (listing 4.4, fields, passed to tools) | p.87-88 | 4-2 · h2 "ExecutionContext: กล่องเดียวเก็บทั้งการรัน" | taught |
| 4.4 / 4.4.1 Why a unified tool interface (function and definition apart; bundled) | p.88 | 4-2 · h2 "ทำไม tool ต้องมีหน้าตาเดียวกัน" (our rename-drift case) | taught |
| 4.4.2 BaseTool (listing 4.5, defaults, context first, __call__) | p.89 | 4-2 · h2 "BaseTool: แม่แบบที่ tool ทุกตัวต้องตาม" (gloss abstract class; _tool_definition + @property for lazy subclasses) | taught |
| 4.4.3 FunctionTool (listing 4.6, needs_context, sync/async, _generate_definition, calculator example, @tool) | p.90-91 | 4-2 · h2 "FunctionTool: ห่อฟังก์ชันเดิมโดยไม่ต้องแก้" + our definition run (repo adds "Parameter: <name>") + @tool snippet | taught |
| 4.4.4 Integrating MCP tools (listings 4.7-4.8, Tavily example, NOTE on new connection per call) | p.91-93 | 4-2 · h2 "ดึง tool จาก MCP มาใช้แบบเดียวกัน" + listing 4.8 + our Wikipedia MCP run (log, Mona Lisa) + SVG (วาดเอง); listing 4.7 told in words | taught |
| 4.5 / 4.5.1 Reasons for a communication layer (format mismatch, providers, three parts) | p.93-94 | 4-3 · intro (our ToolCall vs dict) + h2 "ทำไมต้องมีชั้นแปล" + SVG (วาดเอง) + gloss separation of concerns | taught |
| 4.5.2 LlmRequest (listing 4.9, four fields, tool_choice, no context reference, ch6) | p.94-95 | 4-3 · h2 "LlmRequest: เลือกว่าจะส่งอะไร" | taught |
| 4.5.3 LlmResponse (listing 4.10, error_message, usage, ch10) | p.95 | 4-3 · h2 "LlmResponse: ..." (content) + h2 "ลองยิงหนึ่งครั้ง" (error_message and usage_metadata told through our wrong-api_base run: content [], error text, no exception) | taught |
| 4.5.4 LlmClient (listing 4.11, three steps; _build_messages listing 4.12; _parse_response listing 4.13) | p.95-98 | 4-3 · h2 "LlmClient: ..." + h3 "แปลงของในกล่องเป็น messages" + SVG (วาดเอง from our run) + h3 "แปลงคำตอบกลับ" (listing 4.13 told in words) | taught |
| 4.5.5 Putting it together (listing 4.14) | p.98 | 4-3 · h2 "ลองยิงหนึ่งครั้ง" + our run (2 + 2 = 4, 39/8 tokens, 13.9 s) | taught |
| 4.6 Implementing the agent (figure 4.4, five methods; structured output preview) | p.99-100 | 4-4 · h2 "ห้าเมธอดของ Agent" + SVG (ปรับจากรูป 4.4); the preview line is left to 4-5 | taught |
| 4.6.1 Agent class structure (listings 4.15-4.16, params, max_steps) | p.100 | 4-4 · h2 "constructor: ..." | taught |
| 4.6.2 run() (listings 4.17-4.19, AgentResult, final detection) | p.101-102 | 4-4 · h2 "run(): ..." + our 1234*5678 run mapped onto the rule + our wrong-api_base agent run (three empty events, None at max_steps, error_message never read) | taught |
| 4.6.3 step() (listings 4.20-4.21, flatten events, auto, separation) | p.102-103 | 4-4 · h2 "step(): ..." + our item counts (1 then 3) | taught |
| 4.6.4 think() and act() (listings 4.22-4.23, error results, LLM adapts) | p.103-105 | 4-4 · h2 "think() กับ act()" + our act() error run; plus h2 "ลองรันจริงกับคำถามที่ต้องค้น" (ours: Dune, Australia x2, Eiffel) + timing SVG (วาดเอง) | taught |
| 4.7 Adding structured output (motivation: ch2 response_format, free text, sentiment/report examples, two purposes) | p.105 | 4-5 · intro (our review-dashboard case) + h2 "ใช้ tool เป็นแบบฟอร์มคำตอบ" (both purposes: practice on the five methods, and the extension pattern of optional arg + small hook changes) | taught |
| 4.7.1 Tools as output formatters (key insight, two advantages, table 4.2) | p.105-106 | 4-5 · same h2 + ordered list of the five changes | taught |
| 4.7.2 Modifying the agent (listings 4.24-4.28, closure, @tool validation, required) | p.106-108 | 4-5 · h2 "แก้ห้าจุดใน Agent" + listing 4.25 + condensed 4.26-4.28 + note on repo difference + gloss closure; listing 4.24 told in words | taught |
| 4.7.3 Structured output in practice (listing 4.29, book output 0.92) | p.108-109 | 4-5 · h2 "ลองกับรีวิวสินค้า" + our definition + three runs + SVG (วาดเอง) + our Capital runs | taught |
| 4.8 / 4.8.1 From LLM to agent (reuse of ch2 runner, listings 4.30-4.32, semaphore per agent run) | p.109-110 | 4-5 · h2 "สอบ GAIA อีกรอบ คราวนี้มี tool" + listings 4.31-4.32; 4.30 told in words | taught |
| 4.8.2 Results (listing 4.33, display_trace 4.34, table 4.3, 50 points, failures, Mercedes Sosa, remaining file problems, ch5) | p.110-112 | 4-5 · h2 "ผลสอบ: 7 จาก 10" + SVG (ปรับจากตาราง 4.3) + gloss hallucinate; listings 4.33-4.34 told in words (not run) | brief |
| Summary | p.112 | not repeated (house rule: no recap); every bullet is taught in 4-1..4-5; the Part 2 opener after it is outside chapter 4 | taught |

## Key points per section (our words) and where they land

Full list with the concrete case for each: SCRATCH/agent4/keypoints.md (short form here).

**Opener + 4.1 + 4.2** (4-1)
- ReAct = think what is missing, act to get it, look at the result, repeat → h2 + SVG.
- Adapts to bad results; a fixed script breaks → paragraph with our case.
- Text-format ReAct needed regex parsing and broke; tool calling returns structured calls; reasoning moved inside the model, still ReAct → h2 + SVG.
- Finished agent is a few lines to use (our run 7006652) → h2.
- Messages alone miss five things; one container (ExecutionContext) passed everywhere; LlmRequest is a chosen subset (context engineering) → two h2 + two SVG.
- Four parts in dependency order → list.

**4.3 + 4.4** (4-2)
- Three content types + Event with ids/author/time → audit trail → h2 + SVG from our run.
- ExecutionContext dataclass, five fields, two methods → h2.
- Tool = one object (name, definition, execute(context)); BaseTool contract; FunctionTool adapter passes context only to functions that ask; @tool → three h2.
- MCP tools wrapped as call_mcp + FunctionTool with the server's schema; new connection per call → h2 + our run + SVG.

**4.5** (4-3)
- Translation both ways; three parts with one job each → h2 + SVG.
- LlmRequest four fields, tool_choice, no context; LlmResponse errors as data, usage → two h2.
- _build_messages joins tool calls onto assistant messages (OpenAI rule); _parse_response back → h2 + h3s + SVG.
- One call through the layer with a local model (our run) → h2.

**4.6** (4-4)
- Five methods; max_steps; run() loop + final rule; step() order; flatten all events; think is one line; act catches unknown tool and exceptions → h2s + listings + our runs.
- 3B model: loop works, reading results is the model's job → h2 "ลองรันจริง..." + SVG.

**4.7 + 4.8** (4-5)
- final_answer tool + required + final only on its success; five changes → two h2.
- Our three samples: one success, two max_steps with None; schema guarantees shape, not truth → h2 + SVG + Capital runs.
- GAIA with tools: same runner, agent.run, max_steps 15, semaphore per run; 7/10 vs 2/10, $1.89 vs $0.26, Mercedes Sosa 3 vs 4; files remain → ch5 → two h2 + SVG.

## Notes for a later review
- Page refs use printed page numbers.
- Our additions (true, not in the book): ReAct origin (Yao et al. 2022, in the term popover, marked ผมเติม); recomputed Kipchoge hours (~17,060 from 2:01:09, ~17,055 from the book expression, book prints 17,034, all ~17,000); the repo's FunctionTool adds "Parameter: <name>" descriptions; the repo's _setup_tools builds the schema with model_json_schema/model_validate instead of the printed @tool closure (we ran the repo version); in 1 of 3 runs the model answered in text although tool_choice="required" was sent via LiteLLM to Ollama (where it was lost not traced); the MCP server log's third line (ListToolsRequest after the call) comes from the mcp client library listing tools on a fresh session (read from the library source, see recheck.md); eval in the p.91 @tool example is unsafe with LLM input (marked ผมเติม); wrong-api_base runs of LlmClient and Agent (recheck.md).
- Our own examples: news-page search (4-1), gold-price quiz (4-1), rename drift of toolbox (4-2), check_quota with context (4-2 quiz), "last 10 events" (4-3 quiz), search_wikipedia unknown tool (4-4 quiz), review dashboard opener (4-5), Capital schema and Canada runs (4-5).
- Not run, retold: Tavily MCP connection, listings 4.30-4.34 (GAIA, display_trace), all GPT outputs. The 3B results are never presented as GPT-class behaviour.
- Book inconsistency noted in the text: 17,034 h printed in the p.81 trace; its own expression (2.0186 h) gives ~17,055; 2:01:09 gives ~17,060.
- Figures checked by build only, not rendered; the coordinator figure pass should look at all 12 SVGs (4 in 4-1, 2 in 4-2, 2 in 4-3, 2 in 4-4, 2 in 4-5). The 4-4 timing figure now has three bars (Eiffel added), viewBox 720x360.
