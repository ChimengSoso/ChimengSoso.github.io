# Coverage map · Build an AI Agent (From Scratch) · Chapter 1 "What is an AI agent?"

Book pages p.3-19 (PDF pages 22-38; book page = PDF page - 19). Titles and page ranges only, no book text.
Episodes: `chapter-1-1` (opener + 1.1-1.2, p.3-8, ~6 min), `chapter-1-2` (1.3-1.4, p.8-13, ~8 min), `chapter-1-3` (1.5-1.6 + summary, p.13-19, ~8 min).
The chapter has no code and no runs. Nothing was sent to any model. Our own examples open with "สมมุติ"; the two numbers we computed ourselves (5,000 questions a day; Kipchoge-to-Moon hours) say so in the text.
Status: filled 2026-12-06 by the writer. 25 rows: 23 taught, 2 brief, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (frameworks hide the inside; build from scratch; agent work is debugging failures) | p.3-4 | 1-1 · intro paragraphs + h2 "ทำไมต้องสร้างเองตั้งแต่ศูนย์" | taught |
| 1.1 The age of AI agents (personal, customer-facing, specialized; async; vertical; all on LLMs; AI agent = LLM agent) | p.4-5 | 1-1 · h2 "agent ที่เราใช้กันอยู่แล้ว" (list + two paragraphs) | taught |
| 1.2 Understanding LLM agents (intro question: how does next-word prediction do multistep work) | p.5 | 1-1 · first paragraph of h2 "LLM ฝึกมาแค่เดาคำถัดไป" | taught |
| 1.2.1 What is an LLM? (next-word prediction, multimodal still "LLM", tokens, generalization, figure 1.1, reasoning models and think tokens) | p.5-6 | 1-1 · h2 "LLM ฝึกมาแค่เดาคำถัดไป" + few-shot/zero-shot SVG (ปรับจากรูป 1.1, Thai instead of Korean) | taught |
| 1.2.2 What is an LLM agent? (research agent, figure 1.2, who decided each step) | p.6 | 1-1 · h2 "agent ยกการตัดสินใจบางส่วนให้ LLM" | taught |
| 1.2.2 Core definition: autonomous control flow | p.6-7 | 1-1 · h3 "control flow ที่เปลี่ยนมือ" (our refund-function case) + own SVG (วาดเอง) | taught |
| 1.2.2 LLM + tool + loop | p.7 | 1-1 · h3 "LLM + tool + loop" (list + our "what if one is missing" paragraph) | taught |
| 1.2.2 How the agent loop works (four steps, figure 1.3) | p.7-8 | 1-1 · h2 "วงวนของ agent" + loop SVG (ปรับจากรูป 1.2 และ 1.3) + ol 1-4 | taught |
| 1.3 Workflow vs. agent (three control questions, seven levels, figure 1.4, two camps) | p.8 | 1-2 · h2 "ยกการควบคุมให้โมเดลได้มากน้อยแค่ไหน" + levels grid SVG (ปรับจากรูป 1.4) | taught |
| 1.3.1 Workflow: LLM call, chain, router (predictability; router still a workflow) | p.9 | 1-2 · h2 "workflow: นักพัฒนาวาดทางไว้ก่อน" + three h3 | taught |
| 1.3.2 Agent: tool use with a multistep loop; tool creation | p.9-10 | 1-2 · h2 "agent: LLM เลือกทางเอง" + two h3 (tool-creation case is ours: bank statement with odd columns) | taught |
| 1.3.3 Combining workflows and agents (document pipeline, three reasons, the reframed question) | p.10-11 | 1-2 · h2 "ใช้ workflow กับ agent ด้วยกัน" + pipeline SVG (วาดเอง) | taught |
| 1.4 Tasks that require agents (two questions in order) | p.11 | 1-2 · h2 "สองคำถามก่อนสร้าง agent" + decision SVG (วาดเอง) | taught |
| 1.4.1 Tasks that require an LLM (unstructured data, LMM note, input diversity) | p.11 | 1-2 · h3 "ข้อ 1: งานนี้ต้องใช้ LLM ไหม" (our sales-file vs free-text review pair; LMM aside dropped as a term the reader never needs again) | taught |
| 1.4.2 Conditions for using agents (Kipchoge question, trap, three tradeoffs, 1 vs 10 cents, three criteria) | p.12 | 1-2 · h3 "ข้อ 2" (Kipchoge question paraphrased with p.12, our 5,000-a-day numbers, our review-sorting example tied back to router) + expander "ลองคิดเลขเอง" (our arithmetic; record changes Kiptum 2023 and Sawe 2026, marked ours) | taught |
| 1.4.3 GAIA: An agent gym (Meta + Hugging Face 2023, three reasons, measured each chapter, bridge to context) | p.13 | 1-2 · h2 "GAIA: สนามซ้อมของ agent" (plus our note from the GAIA paper on how answers are checked) | taught |
| 1.5 Context engineering intro (prompt, system vs user prompt, context, working memory, half the equation) | p.13-14 | 1-3 · h2 "prompt เป็นแค่ส่วนหนึ่งของ context" (our Chiang Mai app; half-equation analogy dropped, working memory kept) | taught |
| 1.5.1 Why agents fail (two causes; vacation-policy case; LLM only as smart as its context) | p.14 | 1-3 · h2 "agent พังเพราะอะไร" (our 10 vs 12 days hook) | taught |
| 1.5.2 From prompt engineering to context engineering (definition, figure 1.5) | p.14-15 | 1-3 · h2 "จาก prompt engineering สู่ context engineering" + Nobel SVG (ปรับจากรูป 1.5) | taught |
| 1.5.3 Bigger context isn't always better (window sizes, context rot, figure 1.6, lost in the middle) | p.15-16 | 1-3 · h2 "context ยิ่งยาว ยิ่งดีไหม" (figure 1.6 not redrawn: the Chroma experiment is told as four steps from Chroma's own report, marked as such) + expander on Liu et al. 2023 (marked ours) | taught |
| 1.5.4 Five context-engineering strategies (table 1.1, chapter 6 as hub) | p.16-17 | 1-3 · h2 "ห้ากลยุทธ์จัดการ context" (list with our leave-policy examples) + SVG (วาดเอง from table 1.1 data) + paragraph on ch.6 | taught |
| 1.5.5 From context engineering to harness engineering (three demands, harness, Agent = Model + Harness, not new) | p.17 | 1-3 · h2 "จาก context สู่ harness" + SVG (วาดเอง) | taught |
| 1.5.6 The journey of this book (figure 1.7, ch.2-10) | p.17-18 | 1-3 · h2 "เส้นทางของทั้งเล่ม" + SVG (ปรับจากรูป 1.7) + one line per chapter | brief |
| 1.6 Prerequisites (Python basics, setup, API keys, costs) | p.18-19 | 1-3 · h2 "ต้องเตรียมอะไรก่อนอ่าน" | brief |
| Summary | p.19 | spread over the three episodes; no separate recap (house rule: no recap sentences) | taught |

## Key points per section (our words) and where they land

**Opener** (1-1)
- Frameworks (LangGraph, CrewAI, AutoGen, OpenAI Agents) are fast but hide the inside → h2 ทำไมต้องสร้างเอง.
- Agent work is mostly debugging: misread input, odd tool output, missing info; building each piece gives the mental model → same h2.

**1.1** (1-1)
- Three families with examples; long tasks run asynchronously; enterprise data makes vertical tools → list + paragraph.
- All run on LLMs, so AI agent = LLM agent → paragraph.

**1.2** (1-1)
- LLM = next-token prediction on near-all public text; tokens; multimodal still called LLM → h2 LLM.
- Generalization; few-shot vs zero-shot → SVG + paragraph.
- Reasoning models think first (`<think>`), helping agents on unfamiliar problems → paragraph.
- Research agent: the LLM chose every step and when to stop → h2 agent.
- Definition: a program that hands part of its control flow to an LLM; control flow = what to do next → h3 + own SVG.
- LLM (brain) + tools (action space) + loop (repetition) → h3 list.
- Loop exists because steps and tools are unknown in advance; four steps → h2 วงวน + ol.

**1.3** (1-2)
- Three questions (current step, next step, available steps), seven levels → grid SVG.
- Workflow: predefined, predictable; LLM call, chain (focused steps succeed more), router (LLM picks among developer paths) → h2 workflow.
- Agent: tools bridge text-only LLMs; the loop makes it an agent; LLM decides when to stop; tool creation → h2 agent.
- Hybrid: agent inside one stage, workflow catches failures; contain complexity, cost, graceful degradation; "where is agent behaviour worth its cost" → h2 ผสม.

**1.4** (1-2)
- Two questions in order; "no" means a simpler solution → h2 + SVG.
- LLM needed for unstructured data or diverse unpredictable input; otherwise rules/ML/hardcoded logic → h3 ข้อ 1.
- Kipchoge example; trap of using agents everywhere; cost, latency, cascading errors; 1 vs 10 cents; complexity, value, error cost and detectability → h3 ข้อ 2.
- GAIA: what it is, who released it, why the book uses it, measured every chapter; measurement alone does not improve → h2 GAIA.

**1.5** (1-3)
- Prompt (system + user) vs context (everything the LLM sees); context as working memory; the model only sees its window → h2 prompt กับ context.
- Two failure causes; many real failures are missing info → h2 พังเพราะอะไร.
- Prompt engineering era → tools make context dynamic → context engineering definition and scope → h2 + Nobel SVG.
- Bigger windows but context rot (Chroma) and lost in the middle; select only relevant info → h2 context ยาว.
- Five strategies with chapters; ch.6 hub → list + SVG.
- Harness: three product demands, definition incl. user environment, Agent = Model + Harness, context engineering sits inside, not new → h2 harness + SVG.
- Journey ch.2-10, GAIA measures each step → h2 เส้นทาง.

**1.6** (1-3)
- Python basics, Python 3.12+, VS Code, pip/uv, OpenAI and Tavily keys, REST basics, under $10, Tavily 1,000 free searches a month → h2 ต้องเตรียมอะไร.

## Notes for a later review
- Page refs use printed page numbers.
- Our additions (true, not in the book; checked 2026-12-06 by the fixer): Kipchoge's 2:01:09 (Berlin 2022), Kiptum's 2:00:35 (Chicago 2023) and Sawe's 1:59:30 (London, 26 Apr 2026, ratified by World Athletics 23 Jul 2026), Moon distance varies ~40,000 km between perigee and apogee, GAIA answers are short and checked by quasi exact match (Mialon et al. 2023, arXiv 2311.12983), Chroma's repeated-words method (Hong, Troynikov, Huber, 14 Jul 2025), average Earth-Moon distance 384,400 km and the arithmetic; Liu et al. 2023 U-shaped finding; Chroma described as a company making databases for AI work; MCP launched by Anthropic in late 2024; term roots (agere, harness, benchmark, sandbox, token, debug/Mark II 1947, GAIA/Gaia).
- Our own examples: opening debugging case, refund function (1-1), customer-service hook, bank-statement tool creation, 5,000 questions a day (1-2), leave-policy 10 vs 12 days hook and the five-strategy examples, Chiang Mai user prompt (1-3), all quiz scenarios.
- No verbatim quotes of the book's prose now (the Kipchoge question is paraphrased with p.12; the context-engineering definition is a short near-quote marked "เล่มนิยามว่า"). Figure 1.6 is described, not redrawn (a drawn line would look like data we do not have).
- The Kipchoge question is NOT in the GAIA paper (its figure 1 shows other examples); the book says it comes from GAIA, so we say only that.
- The levels grid (figure 1.4) was read from the PDF text layout: current-step output = model from LLM call onward; next step = model from router onward; available steps = model only at tool creation.
- Author name readings (จองจุน ฮอ, ยองฮี ซง) come from Korean romanization; book check found nothing wrong.
- Fixer round 2026-12-06: passages the book check found to be clause-by-clause translations were restructured from our own examples (see SCRATCH fix-log). Coverage unchanged: 25 rows, 23 taught, 2 brief.
- Figures were checked by build only, not rendered; the coordinator's figure pass should look at all 10 SVGs (3 in 1-1, 3 in 1-2, 4 in 1-3).
