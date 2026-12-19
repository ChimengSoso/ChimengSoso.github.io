# Coverage map · Prompt Engineering in Practice · Chapter 9 "Advanced prompt patterns"

Book pages p.148-164 (PDF pages 171-187; book page = PDF page - 23). Titles and page ranges only, no book text.
Episodes: `chapter-9-1` (ตอนที่ 22: chapter opener, 9.1 chain of thought), `chapter-9-2` (ตอนที่ 23: 9.2 meta prompting), `chapter-9-3` (ตอนที่ 24: 9.3 ReAct, Figure 9.1 pattern selection, 9.3.2 hands-on, summary). About 6, 5 and 7 min. The planned 3-episode split was kept: the three sections are independent patterns of similar weight; 9.2 is the shortest (4 pages).
No runs (owner, 2026-12-04). No prompt was sent to any model; every model output mentioned (the three GO/NO-GO answers, the generated PR template, the PR #847 assessment, every Thought/Action/Conclusion of the ReAct example) is the book's. Our own examples open with "สมมุติ" and claim no output: a team on a thinking model (9-1), the vague task description "ช่วยเขียน prompt ประเมินความเสี่ยงของ PR ให้หน่อย" (9-2), quiz scenarios (all three). Book prompts are shown as skeletons: Markdown headings, the labels Thought/Action/Conclusion and the placeholders {{task_description}} / {{pull_request_details}} kept as printed (they are the structure being taught), section content as a few-word Thai bracket label. Sample data (deployment signals, PR #847 details, job history, error log) told in a sentence or two of our own or drawn as our own figure. After the panel fix (2026-12-06) model answers are told by their shape plus one key point: 9-1 answers in one or two sentences each, the reference example as "memory decides, error rate does not"; 9-2 the generated template as a skeleton with factor names only, the High assessment as one sentence plus the cascade in our own words; 9-3 one line per ReAct turn after one turn shown as a shape in our words, the Conclusion in one sentence. The meta prompt's role is one line, its six rules are one inline list of a few words each, and the five exercises and four pattern-selection tasks are a few words each. No English quotes; the labels "สัญญาณชี้ขาด" and "แรงกดดันรอง" in 9-1 are Thai renderings of the book's answer labels. Summary not retold item by item (the pattern-selection h2 and the quizzes carry it).
Status: filled 2026-12-06 by the writer, updated by the panel fixer the same day. 22 rows: 19 taught, 3 brief, 0 expander-only, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener: four bullet goals; ch.2-8 improve one answer, ch.9 changes how reasoning/generation is structured; one line per pattern | p.148-149 | 9-1 · h2 "บทนี้ขยับขึ้นไปอีกชั้น" (paragraph + three-item list with links to ตอนที่ 23, 24; chain of thought glossed here) | taught |
| Opener: each pattern builds on earlier chapters (CoT ← ch.7 reference examples, meta ← ch.2-5, ReAct ← ch.6 system/user split); section roadmap; each section ends with when to use | p.149 | 9-1 · same h2, folded into the three list items (links ตอนที่ 19, 15); the roadmap sentence was cut | brief |
| Figure 9.1 Advanced pattern selection (three columns, best-for lists, guiding principle, all info → CoT / reusable prompt → meta / info via interaction → ReAct) | p.150 | 9-3 · h2 "เลือกแพตเทิร์นไหนดี" (one paragraph + SVG "(ปรับจากรูป 9.1)") | taught |
| 9.1 Chain of thought: intermediate steps before conclusion; multistep quality; auditable | p.149 | 9-1 · h2 "สั่งให้คิดทีละสัญญาณ (zero-shot CoT)" (auditable glossed; plus our marked note that written reasoning is not proof of the model's real process, citing Turpin et al. 2023) | taught |
| 9.1 NOTE reasoning/thinking models (o3, Claude extended thinking, Gemini Flash Thinking): enable at model/API level, CoT in prompt only adds tokens | p.149 | 9-1 · h3 "โมเดลที่คิดเองอยู่แล้ว" first paragraph (สมมุติ team; reasoning model glossed); quiz Q2 | taught |
| 9.1 Two cases for explicit CoT: non-reasoning model (cost, latency, API compatibility); domain-specific pattern outside training distribution → few-shot CoT | p.149 | 9-1 · same h3 second paragraph (training distribution glossed) | taught |
| 9.1.1 Scenario and signals (canary 20%, error 3.2% vs >3% for 5+ min, pool 78% vs 85%, notifications timeouts non-critical, 8 min) | p.151 | 9-1 · hook + h2 "ถามตรง ๆ: ได้ผล แต่ไม่เห็นขั้นคิด" (canary, release engineer glossed; own three-column table SVG "(วาดเอง)") | taught |
| 9.1.1 Direct prompt + NO-GO answer; reasoning not visible, no trace if wrong | p.151 | 9-1 · same h2 (skeleton + verdict in a few words + the gap) | taught |
| 9.1.1 Zero-shot CoT prompt + four-part answer; same verdict, every step visible | p.152 | 9-1 · h2 "zero-shot CoT..." (skeleton with the two changed sections marked; answer told by its shape and the one key point) | taught |
| 9.1.1 Few-shot CoT: team pattern (duration vs threshold, non-critical apart, name deciding signal), reference example (memory 91% decides), target input, answer; reference example transfers domain knowledge | p.152-154 | 9-1 · h2 "ใส่ตัวอย่างวิธีคิดของทีม (few-shot CoT)" (skeleton; reference case in one sentence; answer by its two labels; our observation that the deciding signal differs, so the way of weighing is reused, not the answer; few-shot linked to ตอนที่ 19); own three-stage SVG "(วาดเอง)"; quiz Q3, Q4 | taught |
| 9.1.1 Use CoT when / direct prompt or reasoning model instead; bridge to ReAct (fixed context vs observations) | p.154 | 9-1 · h2 "เมื่อไรควรใช้ CoT" (two two-item lists: use CoT / no CoT needed + bridge sentence); quiz Q5 | taught |
| 9.2 Meta prompting: prompt that writes a template from a plain description; quality bounded by description precision; ch.2-5 vocabulary makes it precise | p.154 | 9-2 · h2 "ให้โมเดลเขียนเทมเพลตให้" (meta prompting glossed; our สมมุติ vague description, no output claimed; the ch.2-5 vocabulary point sits after the example, with our marked answer to "why not write the template yourself"); quiz Q1, Q2 | taught |
| 9.2.1 The meta prompt template (role with three element groups, six rules, {{task_description}} fenced, fixed output) and the three patterns it uses | p.155 | 9-2 · h2 "prompt ที่ใช้เขียน prompt" (skeleton; role in one line with links to ตอนที่ 3, 6, 9; six rules as one inline list of a few words each; the three patterns it uses); quiz Q3 | taught |
| 9.2.2 PR risk task description; generated template (role, three factors, constraints, {{pull_request_details}}, three-part output); why one pass works | p.155-156 | 9-2 · h2 "ตัวอย่าง: เทมเพลตประเมินความเสี่ยงของ PR" (four-sentence description told in one sentence; template skeleton with factor names only; our observation that the no-inference limit is not in the printed description); own flow SVG "(วาดเอง)" with no PR-specific labels | taught |
| 9.2.2 Applying the template to PR #847 + the book's High assessment (scope, two services and cascade, missing integration test, merge only with that test or staged rollout); what makes the output good | p.157-158 | 9-2 · h2 "ลองใช้กับ PR #847" (merge, exponential backoff, jitter glossed; PR trimmed to what the verdict uses; own factor SVG "(วาดเอง)"; verdict in one sentence + the cascade in three short sentences of our own); quiz Q4 | taught |
| 9.2.2 Use meta prompting when / write directly when | p.158 | 9-2 · h2 "เมื่อไรควรให้โมเดลเขียนเทมเพลต" (four one-line items); quiz Q5 | taught |
| 9.3 ReAct: Thought/Action/Observation; distinct from CoT; Figure 9.2 loop (uncertainty narrows); production tool call vs conversational manual observation | p.158-160 | 9-3 · h2 "คิด ทำ เห็น แล้วคิดใหม่" (ReAct, agentic workflow, tool call, runtime glossed; three short labels with our own examples; SVG "(ปรับจากรูป 9.2)", simplified: the evidence-source and system-interaction side columns are told in the Action list and tool-call sentence; our marked answer that pasting results by hand is still ReAct); quiz Q4 | taught |
| 9.3.1 Scenario, system prompt (turn shape, conclusion shape, one request per turn, no speculation, stop at two independent observations) | p.160 | 9-3 · hook (stale, data pipeline, ingestion glossed) + h2 "ตัวอย่าง: dashboard ค้างหกชั่วโมงครึ่ง" (skeleton; stop condition is countable; our marked reading of "independent"; link to system/user split ตอนที่ 16); quiz Q2 | taught |
| 9.3.1 Turns 1-3, conclusion, the book's reading (three turns, each thought uses the last observation, two observations satisfy the stop condition) | p.160-162 | 9-3 · h3 "รอบที่ 1 และ 2" (turn 1 as a short shape block in our words; job history as own two-column SVG "(วาดเอง)"; exit code glossed; one line per turn) + h3 "รอบที่ 3" (event, schema, STRING, null, upstream, null-coalescing glossed; the two pieces of evidence named by source; Conclusion in one sentence) + expander (our observations: turn 2 only shows the feed still sends, turn 3 sees its content changed; "each time" goes beyond the one log shown) + one-line book reading; quiz Q1, Q3 | taught |
| 9.3.1 Use ReAct when / CoT or direct when; boundary is information availability; ReAct + sampling of trajectories out of scope | p.162 | 9-3 · h3 "ReAct หรือ CoT" (two one-line items, boundary paragraph tied to ตอนที่ 22, trajectory glossed, link to self-consistency ตอนที่ 21); quiz Q5 | taught |
| 9.3.2 Hands-on practice (five challenges, four tasks in challenge 5) + chapter close + bridge to ch.10 | p.162-163 | 9-3 · h3 "ลองทำเอง: ห้าโจทย์ท้ายบท" (a few words per challenge; the four tasks as a lettered list; our answer one task per line, marked as ours; SLA, postmortem glossed); closing paragraph with ch.10 topics | brief |
| Summary (four bullets) | p.163-164 | Not retold item by item: carried by 9-3 h2 "เลือกแพตเทิร์นไหนดี" and the quizzes of all three episodes | brief |

## Key points per section (our words) and where they land

**Opener** (9-1)
- Ch.2-8 improved one answer; ch.9 changes how the reasoning or generation is organised → h2 "บทนี้ขยับขึ้นไปอีกชั้น".
- Three patterns, each built on earlier chapters → same h2.

**9.1** (9-1)
- A right verdict with no visible reasoning cannot be checked → h2 "ถามตรง ๆ" + table figure.
- CoT = steps before the conclusion; same verdict, now auditable → h2 "zero-shot CoT".
- Thinking models already do this; switch it on at model/API level → h3.
- Explicit CoT still fits non-reasoning models and domain-specific reasoning → h3.
- A worked reference example carries the team's rules; the model copies the way of weighing, not the answer → h2 "few-shot CoT" + figure.
- When CoT vs direct vs reasoning model → h2 "เมื่อไรควรใช้ CoT".

**9.2** (9-2)
- Meta prompting writes the template from a description → first h2.
- Template precision is capped by description precision; ch.2-5 vocabulary is the tool → first h2.
- The meta prompt is itself a template with six rules and three patterns → second h2.
- One precise description gives a complete template; still read it before adopting → example h2 + flow figure.
- PR #847: High, because the riskiest cross-service path has no integration test → PR h2 + factor figure.
- When to generate vs write by hand → last h2.

**9.3 + Figure 9.1 + hands-on + summary** (9-3)
- When facts must be fetched step by step, CoT cannot help; ReAct loops Thought, Action, Observation → hook + first h2 + loop figure.
- Real systems run the action as a tool call; in a chat a person pastes the result → first h2.
- The system prompt fixes the turn shape and a countable stop condition → example h2.
- Each thought uses the last observation and names the next gap → turn h3s + job-history figure + expander.
- CoT vs ReAct is about whether the information is in hand → h3 "ReAct หรือ CoT".
- Pick by what you know and what you must find: CoT / meta prompting / ReAct → h2 "เลือกแพตเทิร์นไหนดี" + selection figure.
- Five challenges; ch.10 is defence → h3 "ลองทำเอง".

## Notes for a later review
- p.162 says the transformation failed "across six hourly runs"; the printed history (03:00 through 09:00) has seven runs. The episode avoids the number ("ทุกรอบตั้งแต่ 03:00").
- p.155 says the meta prompt returns a template "with a design rationale", and challenge 3 (p.163) asks to review that rationale, but the printed Output Format asks only for the template. The episode does not mention a rationale.
- The generated template (p.156) calls the second factor "Service impact"; the applied prompt (p.157) calls it "Service effects". Not mentioned in the episode (no effect on the lesson).
- 9-2 observation (ours): the "do not infer" constraint in the generated template is not written in the printed task description, although p.156 credits the description for it.
