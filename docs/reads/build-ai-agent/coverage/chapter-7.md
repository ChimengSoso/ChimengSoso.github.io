# Coverage map · Build an AI Agent (From Scratch) · Chapter 7 "Planning and reflection for complex tasks"

Book pages p.201-215 (PDF pages 220-234; book page = PDF page - 19). Titles and page ranges only, no book text.
Episodes: `chapter-7-1` (opener + 7.1, p.201-204, ~6 min), `chapter-7-2` (7.2, p.204-209, ~7 min), `chapter-7-3` (7.3, p.209-213, ~6 min), `chapter-7-4` (7.4 + summary, p.213-215, ~5 min).
Runs: the book repo's own code (scratch_agents/planning.py = listings 7.1, 7.2, 7.4; Agent, LlmClient), listings 7.5-7.7 typed as printed, with local Ollama llama3.2:3b (temperature 0, seed 7) instead of gpt-5-mini, Windows 11, Python 3.13, 2026-12-12. Ours: search_web over the Wikipedia API (stands in for Tavily), the "nudge" instructions (N and M runs), the tolerant create_tasks that parses a JSON string (M runs), the combined plan + reflect setup of 7.4 (the book has no code there) and the half-marathon false-premise question. Raw outputs: SCRATCH/agent7/code/*-output.txt.
Status: filled 2026-12-12 by the writer. 17 rows: 15 taught, 2 brief, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener + figure 7.1 (where the chapter sits; four goals) | p.201-202 | 7-1 · intro (our R1 run as the hook, two tools named); figure 7.1 not redrawn (journey figure already in 1-3) | brief |
| 7.1 Giving agents time to think (intro) | p.202 | 7-1 · intro + h2 "ReAct มองแค่ก้าวถัดไป" | brief |
| 7.1.1 The limitations of ReAct (adaptability, GPS analogy, four failure modes, common cause) | p.202-203 | 7-1 · h2 "ลองรันจริง: ค้นครั้งเดียวแล้วตอบ" (R1, ours) + h2 "ReAct มองแค่ก้าวถัดไป" (list of four) | taught |
| 7.1.2 How human experts work (researcher's four steps, PRD/spec, Claude Code and Cursor, Anthropic guide) | p.203 | 7-1 · h2 "คนเก่ง ๆ ทำงานยากยังไง" + SVG (วาดเอง: R1 vs researcher) + gloss PRD; Claude Code/Cursor and Anthropic guide attributed to the book, paraphrased, not quoted | taught |
| 7.1.3 Why time to think matters (chain-of-thought, reasoning models, metacognition, text signals in context, Generate strategy) | p.204 | 7-1 · h2 "ให้เวลาคิด" + h2 "แผนกับการทบทวน เป็นข้อความใน context" + SVG (วาดเอง) + glosses chain-of-thought, reasoning model, metacognition; five strategies named; link to ep 3 | taught |
| 7.2 Planning: Setting direction (decomposition, Kipchoge four tasks, completion questions) | p.204-205 | 7-2 · h2 "แตกโจทย์เป็นงานที่ติ๊กได้" + gloss decompose (our retirement-party สมมุติ opens the episode) | taught |
| 7.2.1 When planning is necessary (multi-step, combining; not for single search, fixed procedure; docstring decides) | p.205 | 7-2 · h2 "ไม่ใช่ทุกคำถามที่ต้องมีแผน" + quiz 1 | taught |
| 7.2.2 Implementing the planning tool: three design decisions | p.205-206 | 7-2 · h2 "ออกแบบให้ง่ายไว้ก่อน" + quiz 2 | taught |
| 7.2.2 Task data structure + create_tasks (listings 7.1-7.2, checkbox formats, docstring parts, why so simple) | p.206-207 | 7-2 · h2 "Task กับ create_tasks" + combined listing (repo code, docstring condensed in Thai) | taught |
| 7.2.3 Planning-tool example (listing 7.3, step 1 / 2 / 3, granularity and the docstring hint) | p.207-208 | 7-2 · h2 "ลองรันจริง: checklist ตามตัวอย่างของเล่ม" (book data through the real tool, no LLM) + SVG (ปรับจากตัวอย่าง p.208) + printed-listing str(task) finding (ours) + gloss granularity + quiz 3; h2 "ลองรันจริง: โมเดล 3B กับ tool วางแผน" (R2, N1, M1) + SVG (วาดเองจากผลรัน) | taught |
| 7.2.4 Extension directions (completion criteria, task/action, deps; add incrementally; three questions) | p.208-209 | 7-2 · h2 "ต่อยอดได้ แต่เพิ่มเมื่อจำเป็น" + gloss dependency | taught |
| 7.3 Reflection: Checking and correcting (intro, four self-questions, adds evaluation to context) | p.209 | 7-3 · intro (our restaurant-call สมมุติ) + h2 "หยุดเช็กกลางทาง" | taught |
| 7.3.1 When reflection is necessary (four moments incl. 384,400 / 356,500 / 406,700; when not; vs summarization) | p.210 | 7-3 · h2 "สี่จังหวะที่ควรหยุด" + SVG (วาดเอง) + gloss overhead + link to ep 24 + quiz 1-2 | taught |
| 7.3.2 Implementing the reflection tool (free text, need_replan, four labelled situations, listing 7.4) | p.210-211 | 7-3 · h2 "reflection tool: จดข้อความ กับ flag หนึ่งตัว" + gloss flag + listing (repo code, docstring condensed, PROGRESS REVIEW example kept) + expander on the docstring's 2:01:09 vs 20.81 km/h (ours, arithmetic) | taught |
| 7.3.3 The real value of reflection: failure recovery (listings 7.5-7.6, the book's ERROR ANALYSIS result, without reflection repeats until max_steps) | p.212 | 7-3 · h2 "ลองรันจริง: Wikipedia ที่พังทุกครั้ง" (book's expected path told in one line and carried by the SVG's top lane; our R3a/R3b, N2, M2; need_replan string "false" still triggers REPLAN NEEDED, checked by calling the tool directly, ours) + SVG (วาดเองจากผลรัน) + quiz 3 | taught |
| 7.3.4 Reflection for research synthesis (listing 7.7, quantum computing) | p.212-213 | 7-3 · h2 "reflection ตอนรวมผลค้น" + gloss synthesis + our R4a/R4b/N3 | taught |
| 7.4 Integrating planning and reflection (figure 7.2, need_replan False/True examples, table 7.1, four modes revisited, looking ahead/back) + chapter 8 bridge + Summary | p.213-215 | 7-4 · intro + h2 "เปลี่ยนวิธี หรือเปลี่ยนแผน" + h2 "วางแผน ลงมือ ทบทวน แล้ววนกลับ" + SVG (ปรับจากรูป 7.2) + h2 "สี่อาการของ ReAct กับตัวที่แก้" + SVG (ปรับจากตาราง 7.1); researcher closing line of p.214 not repeated (it recaps 7.1.2, taught in 7-1) + h2 "ลองรันจริง: ใส่ครบทุก tool" (R5a, R5b, R6, N4-N6, M4-M5) + SVG (วาดเองจากผลรัน) + h2 "บทถัดไป"; Summary not repeated (house rule: no recap), every bullet taught in 7-1..7-4 | taught |

## Key points per section (our words) and where they land

Full list with the concrete case for each: SCRATCH/agent7/keypoints.md.

**Opener + 7.1** (7-1)
- ReAct only thinks about the next move: our R1 searched once and answered 85.51 thousand hours (true about 17) → run h2.
- Four failure modes, one cause (no look at the whole task, no look back) → h2 + list.
- Experts and developers split first and check against the plan; planning = spec, reflection = check → h2 + SVG.
- Time to think: chain-of-thought, reasoning models; planning before, reflection after; metacognition → h2.
- Both only write text into the context; Generate strategy → h2 + SVG.

**7.2** (7-2)
- Decompose into tickable tasks with clear done-questions → h2.
- Plan only for multi-step or combining questions; docstring says when → h2.
- One plan, rewrite whole list, three statuses → h2.
- Task.__str__ checkbox formats; create_tasks just records the plan as a ToolResult → h2 + listing.
- Book example through the real tool matches; printed listing prints dicts, repo adds model_validate (ours) → run h2 + SVG.
- Granularity steered by docstring hint → same h2.
- Extensions cost code; three questions in the description → h2.
- 3B model never did the tick-off cycle: R2 never planned, N1 sent tasks as a JSON string and ticked everything before searching, M1 planned once then answered with code → run h2 + SVG.

**7.3** (7-3)
- Reflection = pause and check, four self-questions → h2.
- Four moments, last most important; when not; differs from summarization → h2 + SVG.
- Free-text analysis + need_replan; four labelled examples in the docstring → h2 + listing.
- Book: failure → ERROR ANALYSIS → search_web. Ours: "I'll try again" and memory, identical with and without the tool; when told to reflect, the model copied the docstring examples, approved a wrong perigee (N2) and reported a failure that never happened (M2) → run h2 + SVG.
- Synthesis needs several searches; ours searched once → h2.

**7.4 + summary** (7-4)
- need_replan False when only the method changes, True when the premise changes → h2.
- One loop: plan, act, reflect, next task or replan → h2 + SVG (figure 7.2).
- Table 7.1: which tool fixes which mode; ahead vs back (said in the text) → h2 + SVG.
- All tools together with the 3B model: never reflected, never replanned, false premise accepted (36), more tools = slower (46 s to 93 s), not more correct → run h2 + SVG.
- Code is a procedure like a plan; chapter 8 sandbox → last h2.

## Notes for a later review
- Page refs use printed page numbers.
- run.md section 2 says R1 printed "no final number"; the raw output r1_react-output.txt ends with "approximately 85.51 thousand hours". The episodes follow the raw output. run.md also says "No run reached either number"; R6 reached 18.7 (close to the average-distance answer 18.5, via an invented 2:03:00 career average); 7-4 says so.
- Our additions (true, not in the book): the 1:59:40 time is the 2019 Vienna exhibition run, not a record; 4:38 per km is about 13 km/h; 2,388,550 miles is ten times the real average (about 238,900); the docstring's 2:01:09 vs 20.81 km/h come from two different records (2:01:39 = Berlin 2018); the printed listing 7.2 vs the repo's model_validate; small models may send a list argument as a JSON string.
- Our own examples: retirement-party plan (7-2), restaurant call (7-3), Chiang Mai rain and stock-price questions in quizzes, all quizzes.
- Opinion paragraph in 7-4 is marked "ความเห็นของผม" (the protocol lives in docstrings, nothing in code enforces it).
- Figures checked by build only, not rendered; the coordinator figure pass should look at all 9 SVGs (2 in 7-1, 2 in 7-2, 2 in 7-3, 3 in 7-4). Watch: 7-2 checklist SVG uses text-decoration line-through on an SVG text; 7-3 four-moment figure labels alternate heights; 7-3 lane figure is 760 wide (box labels up to ~22 Thai chars at 14px); 7-4 cycle figure "need_replan =True" label left of the right return line.
- Fixer 2026-12-12: perigee kept at the book's 356,500 km in chapter 7 (book p.210-211, ep 12 also uses it); 7-1 notes once that ep 7 used Wikipedia's 356,400 km. No change to other chapters.
