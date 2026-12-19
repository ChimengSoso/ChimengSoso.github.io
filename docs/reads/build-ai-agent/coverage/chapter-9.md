# Coverage map · Build an AI Agent (From Scratch) · Chapter 9 "Orchestrating multi-agent systems"

Book pages p.252-287 (PDF pages 271-306; book page = PDF page - 19). Titles and page ranges only, no book text.
Episodes: `chapter-9-1` (opener + 9.1-9.2, p.252-257, ~7 min), `chapter-9-2` (9.3-9.3.2, p.257-260, ~6 min), `chapter-9-3` (9.3.3-9.3.5, p.261-266, ~7 min), `chapter-9-4` (9.4, p.266-271, ~6 min), `chapter-9-5` (9.5, p.271-281, ~6 min), `chapter-9-6` (9.6 + summary, p.281-287, ~6 min). Episode numbers ตอนที่ 38-43.
Runs: the book repo's own code (Agent, SequentialWorkflow, ParallelWorkflow, LoopWorkflow, AgentTool, create_transfer_tool, the agent-tree methods, MathAgentExecutor, RemoteAgent) with local Ollama llama3.2:3b (temperature 0, seed 7) instead of gpt-5, Windows 11, Python 3.13, 2026-12-18. Ours: Wikipedia search for Tavily, the Docker sandbox for E2B, stub agents (no model) for the mechanics, the "book wiring" for Transfer (create_transfer_tool(_get_transfer_targets()) on every agent), the nudge callback, the Starlette app on 127.0.0.1:29901 for a2a-sdk. Raw outputs: SCRATCH/agent9/code/*-output.txt; notes SCRATCH/agent9/run-notes/run.md (and MAIN/.reads-src/build-ai-agent/ch09-run.md).
Status: filled 2026-12-18 by the writer. 37 rows: 35 taught, 2 brief, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (one agent, many roles; one person doing four jobs) | p.252-253 | 9-1 · intro | taught |
| Figure 9.1 book structure (chapter 9 in the journey) | p.253 | 9-1 · h2 "agent ตัวเดียว รับสี่บทบาท" last paragraph, one line (chapters 5-8 one agent, this chapter many; not redrawn; journey figure already in 1-3) | brief |
| 9.1 Why multi-agent? (blog assistant prompt with four roles, long prompt loses focus, more than 10 tools, context window) | p.253-254 | 9-1 · h2 "agent ตัวเดียว รับสี่บทบาท" + skeleton code block (topic lines only) + quiz 1 | taught |
| 9.1 Figure 9.2 four specialists + four benefits (separation of roles, specialization, reusability, scalability) | p.254-255 | 9-1 · h2 "แบ่งเป็นทีมผู้เชี่ยวชาญ" + SVG (ปรับจากรูป 9.2) + list + gloss multi-agent system, scalability | taught |
| 9.2 Two key questions (who decides next agent, is context shared) | p.255 | 9-1 · h2 "สองคำถาม" + quiz 3 | taught |
| 9.2 Choosing a pattern (decision order, rule of thumb) | p.255 | 9-1 · h2 "เลือกแบบไหนดี" (our สมมุติ three requests) + gloss orchestrator | taught |
| 9.2 Table 9.1 comparison | p.255-256 | 9-1 · h2 "สามแบบในโค้ด" HTML table after the three patterns (Thai, credited) + SVG of the three patterns (วาดเองจากตาราง 9.1) | taught |
| 9.2 Workflow (listing 9.1, context choice) | p.256 | 9-1 · h2 "สามแบบในโค้ด" + combined code block | taught |
| 9.2 Agent as Tool (listing 9.2, isolation, like calling a function) | p.256-257 | 9-1 · same h2 | taught |
| 9.2 Transfer (listing 9.3, sub_agents to transfer_to_agent, Fibonacci example, control difference, manager vs forwarded call) | p.257 | 9-1 · same h2 + gloss transfer + quiz 2 | taught |
| 9.2 Combining patterns | p.257 | 9-1 · paragraph after the three-pattern SVG; again in 9-6 h2 "สามแบบในการรันของผม" | taught |
| 9.3 Agent workflow intro (developer order, Sequential/Parallel/Loop when to use, deterministic start) | p.257-258 | 9-2 · h2 "workflow มีสามท่า" | taught |
| 9.3.1 Workflow design principles (for loop cannot nest, inherit Agent, listing 9.4, nested example, external interface = one agent) | p.258-259 | 9-2 · h2 "ให้ workflow เป็น agent ตัวหนึ่ง" + code + SVG (วาดเองจากตัวอย่าง p.258) + gloss composable + quiz 1 | taught |
| 9.3.2 Sequential (figure 9.3 pipeline, three implementation points, listing 9.5, researcher/writer/editor example) | p.259-260 | 9-2 · h2 "SequentialWorkflow" + listing + gloss pipeline + quiz 2; our stub timeline in h2 "ลองรันจริง: เวลาของสามตัวที่ต่อคิว"; S1 in h2 "ลองรันจริง: ค้น คำนวณ เขียน"; F1/S7 in h2 "ทำไมตอบว่างเปล่า" + SVG (วาดเองจากผลรัน) + quiz 3 | taught |
| 9.3.3 Parallel (uses, figure 9.4, three merge considerations, listing 9.6, gather, [name] output, optimist/pessimist/realist example) | p.261-263 | 9-3 · h2 "Parallel" + listing shape + gloss merge; S2a in h2 "ลองรันจริง: สามเมืองพร้อมกัน" + SVG timeline (วาดเองจากผลรัน) + quiz 1 | taught |
| OURS: listing 9.6 as printed vs repo (shared context object, deepcopy, ParallelWorkflowIncomplete; S8, S2b, S2c) | (ours) | 9-3 · h2 "เมื่อสาขาหนึ่งไม่จบ" + gloss deep copy + quiz 3 | taught |
| 9.3.4 Loop (figure 9.5, when to use, stop_condition, max_iterations, first agent only once, listing 9.7) | p.263-264 | 9-3 · h2 "Loop: เขียน ตรวจ แล้ววนใหม่" + listing shape | taught |
| 9.3.4 Loop example (Review score 80, three iterations 60/75/85, keyword_found, sufficient_content) | p.264-266 | 9-3 · same h2 + code block; S3/S7d in h2 "ลองรันจริง: สโลแกนร้าน Moon Bean" + SVG (วาดเองจากผลรัน) + stub never-approved + quiz 2 | taught |
| 9.3.5 Composing workflows (nested example, predictable, debuggable) | p.266 | 9-3 · h2 "ซ้อน workflow เป็นงานใหญ่" | taught |
| 9.4 Agent as Tool intro (dynamic routing, three requests) | p.266-267 | 9-4 · intro | taught |
| 9.4.1 Making agents into tools (figure 9.6, tool list JSON) | p.267 | 9-4 · h2 "ในสายตา LLM agent ก็คือ tool ตัวหนึ่ง" + our real tool definitions (S4) + quiz 1 | taught |
| 9.4.2 Implementing AgentTool (adapter, request parameter, input_schema, listing 9.8, parent/orchestrator/child, context isolation starts here) | p.267-269 | 9-4 · h2 "AgentTool: adapter ที่ห่อ agent" + listing + our S0 schema run (incl. empty description, ours) + SVG (วาดเอง, adapter) | taught |
| 9.4.3 Context isolation (figures 9.7-9.8, three advantages, disadvantages) | p.269-270 | 9-4 · h2 "แยก context ได้อะไร เสียอะไร" + stub isolation run + gloss abstraction + quiz 2 | taught |
| 9.4.4 Practical example: researcher and coder (GitHub stars question, listing 9.9) | p.270-271 | 9-4 · h2 "ตัวอย่างของเล่ม" + listing shape; our S4 in h2 "ลองรันจริง: พื้นที่กรุงเทพกับเชียงใหม่" + SVG (วาดเองจากผลรัน) + quiz 3 | taught |
| 9.5 Agent Transfer intro (control handed over, customer service) + 9.5.1 differences (two dialogues, three differences, figure 9.9) | p.271-272 | 9-5 · intro (our สมมุติ phone call instead of the book's dialogues) + h2 "ต่างจาก Agent as Tool ตรงไหน" (the book's three differences folded into two bullets: control and who answers, context) | taught |
| 9.5.2 Transfer is also a tool (figure 9.10, four things to build) | p.273 | 9-5 · h2 "Transfer ก็เป็น tool ตัวหนึ่ง" | taught |
| 9.5.3 Agent tree (four-step flow, ExecutionContext fields, listing 9.10 attributes, name and parent rules, listing 9.11 validation, listing 9.12 targets, math/search example, disallow_transfer_to_peers) | p.273-276 | 9-5 · h2 "ต้นไม้ของ agent" + code shape + S0 run + SVG (วาดเองจากผลรัน) + gloss tree, peer + quiz 1 | taught |
| 9.5.3 Supervisory / Hierarchical / Network (figure 9.11) | p.276-277 | 9-5 · same h2, list of three | brief |
| 9.5.3 _find_agent / _find_in_subtree (listing 9.13) | p.277-278 | 9-5 · same h2 paragraph + S0 run | taught |
| 9.5.4 Implementing the transfer tool (listing 9.14, description, enum, only sets transfer_to, first wins, generated definition) | p.278-279 | 9-5 · h2 "สร้าง tool ส่งต่อ" + S0 definition and direct calls + quiz 2 | taught |
| 9.5.5 Implementing agent transfer (listings 9.15-9.18: register, request, act, detect, break) | p.279-281 | 9-5 · h2 "ต่อเข้ากับ Agent สี่จุด" + code shape + SVG (วาดเองจาก listing); repo difference in h2 "repo ไม่ตรงกับที่พิมพ์"; S5 in h2 "ลองรันจริง: router กับสามคำถาม" + quiz 3 | taught |
| 9.6 A2A intro (same-process limit, four situations, A2A open protocol by Google, code not complete) | p.281-282 | 9-6 · intro (สมมุติ) + h2 "เมื่อ agent ไม่ได้อยู่ในโปรแกรมเดียวกัน" + gloss A2A, protocol | taught |
| 9.6.1 Agent card and task request/response (figure 9.12, /.well-known/agent.json, fields, like the transfer tool description, HTTP) | p.282-283 | 9-6 · h2 "การ์ดแนะนำตัว กับคำขอทำงาน" + code + our real card (S6) + SVG (วาดเองจากผลรัน) + quiz 1 | taught |
| 9.6.2 Server (AgentExecutor adapter, A2AStarletteApplication, DefaultRequestHandler, InMemoryTaskStore, 0.0.0.0:9999) | p.283-284 | 9-6 · h2 "ฝั่ง server" + code shape + gloss endpoint, localhost + quiz 2 | taught |
| 9.6.3 Client (RemoteAgent, card in constructor, run posts, use in sub_agents or AgentTool) | p.285-286 | 9-6 · h2 "ฝั่ง client: RemoteAgent" + code shape + repo difference + gloss JSON-RPC; S6 in h2 "ลองรันจริง" + quiz 3 | taught |
| 9.6.3 Security (authentication, HTTPS/TLS, access control) + advanced features + chapter 10 bridge | p.286 | 9-6 · h2 "เรื่องความปลอดภัย" + gloss TLS; h2 "บทถัดไป" | taught |
| Summary | p.287 | not repeated (house rule: no recap); every bullet taught in 9-1..9-6; 9-6 h2 "สามแบบในการรันของผม" adds the run table | taught |

## Key points per section (our words) and where they land

Full list with the concrete case for each: SCRATCH/agent9/keypoints.md.

**Opener + 9.1-9.2** (9-1)
- One agent with four roles and many tools loses focus and picks tools wrong → h2 + code skeleton.
- Split into specialists: four benefits → h2 + SVG.
- Two questions (who decides, shared context) give three patterns → h2 + table + SVG.
- Decision order: known order → Workflow; coordinator → Agent as Tool; hand over → Transfer → h2 (สมมุติ).
- Manager vs forwarded call; patterns combine → h2.

**9.3-9.3.2** (9-2)
- Workflows inherit Agent so they nest → h2 + SVG.
- Sequential: one context passed on, user_input only first, reset final_result/current_step → h2 + listing.
- Stub: 3.03 s, later agents see everything → run h2.
- S1: 10 calls, output None, empty replies; researcher mixed figures → run h2.
- F1: request ends on an assistant turn; our nudge callback; S7c finishes but the writer invents → h2 + SVG.

**9.3.3-9.3.5** (9-3)
- Parallel: gather, merge rules, [name] output → h2 + listing.
- S2a: 61.1 s vs 135.1 s summed, 2.2x on one local model → run h2 + SVG.
- Printed listing 9.6 shares one context (16 events); repo deep-copies; ParallelWorkflowIncomplete on error/pending → h2.
- Loop: stop_condition, max_iterations, Review example → h2.
- S7d: stops at iteration 2 with a 14-word slogan; max_iterations end is silent → run h2 + SVG.
- Composing → h2.

**9.4** (9-4)
- Specialists needed vary by request; to the LLM an agent is a tool → intro + h2.
- AgentTool adapter: request or input_schema, run with a fresh context, return output only → h2 + listing + SVG.
- Isolation: abstraction, small context, independence; costs debugging and shared state → h2 + stub run.
- S4: coordinator picks the right tools but sends code, numbers from model memory, answer is a program; prompt grows 286 → 336 only → run h2 + SVG.

**9.5** (9-5)
- Three differences from Agent as Tool → h2.
- Transfer is a tool; four things to build → h2.
- Tree: unique names, one parent, targets children/parent/siblings, disallow_transfer_to_peers, three shapes, _find_agent → h2 + S0 + SVG.
- Transfer tool: description list, enum, sets transfer_to, first wins → h2 + S0.
- Four wiring points → h2 + SVG.
- Repo builds the tool from sub_agents only; experts cannot transfer back or sideways → h2.
- S5: code/writing routed right; math tool call written as text; sibling transfer only with the book wiring → run h2.

**9.6 + Summary** (9-6)
- Agents in other processes need a protocol; A2A → h2.
- Agent card at /.well-known/agent.json; task request/response over HTTP → h2 + S6.
- Server = card + AgentExecutor; client = RemoteAgent → h2s.
- S6: 579 and 8 over localhost; RemoteAgent (repo) cannot be a sub_agent → run h2 + SVG.
- Security: authentication, TLS, access control → h2.
- Runs table and opinion; chapter 10 → h2s.
