# Coverage map · Build an AI Agent (From Scratch) · Chapter 10 "Evaluating agents"

Book pages p.288-306 (PDF pages 307-325; book page = PDF page - 19). The book's last chapter; the appendix "OpenAI API Key" (p.307) gets no episode. Titles and page ranges only, no book text.
Episodes: `chapter-10-1` (opener + 10.1, p.288-292, ~7 min), `chapter-10-2` (10.2-10.2.2, p.292-296, ~6 min), `chapter-10-3` (10.2.3-10.2.4, p.296-298, ~6 min), `chapter-10-4` (10.3-10.3.2, p.298-304, ~8 min), `chapter-10-5` (10.4-10.4.2 + closing + Summary, p.304-306, ~7 min). Episode numbers ตอนที่ 44-48 (the last five of the book).
Runs: the book repo's Agent, LlmClient, @tool and scratch_agents/eval/prompts.py with local Ollama llama3.2:3b (temperature 0, seed 7) instead of gpt-4o-mini, Windows 11, Python 3.13, opentelemetry-sdk 1.40, 2026-12-18. Ours: span wrappers with an in-memory exporter (no collector, no backend), the six-row fact table with lookup_fact and calculator, the 12-case dataset, code checks, hand labels, the judge checks (part C), the OPR/gate script, the v2 instructions. Raw outputs: SCRATCH/agent10/code/*-output.txt; notes SCRATCH/agent10/run-notes/run.md (and MAIN/.reads-src/build-ai-agent/ch10-run.md).
Status: filled 2026-12-18 by the writer. 39 rows (37 book items + 2 OURS runs): 35 taught, 4 brief, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener: autonomy and real-world cost (payments, procurement, permissions, external messages) | p.288 | 10-1 · h2 "ทำไมการวัดผล agent ต้องทำอัตโนมัติ" | taught |
| Opener: evaluation must be automated (multistep chain, luck vs sound reasoning, paths grow, bottleneck) | p.288-289 | 10-1 · intro hook (our S1 answer) + same h2; payoff in h2 "ลองรันจริง: ห่อ agent ด้วย span" | taught |
| Opener: defining good is hard (fruit classification vs open-ended), the dilemma | p.289 | 10-1 · same h2 | taught |
| Figure 10.1 chapter overview | p.289 | 10-1 · same h2, last paragraph (plan mapped to ตอนที่ 44-48; journey figure already in 1-3) | brief |
| 10.1 Observing an agent (observability defined, vs infra monitoring, LLM-specific issues, telemetry, alerts on latency spikes and tool failures) | p.289-290 | 10-1 · h2 "observability: มองเห็นข้างใน agent" + gloss observability, telemetry | taught |
| 10.1.1 Three pillars summary (metrics what is happening / logs what / traces how) | p.290 | 10-1 · h2 "สามเสาของ observability" + SVG "span ชุดเดียวกัน อ่านได้สามแบบ" (วาดเองจากผลรัน) | taught |
| 10.1.1 Metrics (definition, small payload, dashboards/alerts, seven examples) | p.290 | 10-1 · same h2 + gloss metric | taught |
| 10.1.1 Traces, spans, events (KTX example, story/scene/incident) | p.290-291 | 10-1 · same h2 + gloss trace, span, event + SVG (วาดเอง, KTX trace) + quiz 2 | taught |
| 10.1.1 Logs (contents, volume explodes, use selectively) | p.291 | 10-1 · same h2 + gloss log | taught |
| 10.1.2 Instrumentation (generate, collect, export) | p.291 | 10-1 · h2 "OpenTelemetry" + gloss instrumentation; our wrappers in h2 "ลองรันจริง" + code | taught |
| 10.1.2 OpenTelemetry, vendor neutrality, OTLP | p.291 | 10-1 · same h2 + gloss OTel, OTLP + link vendor lock-in (ตอนที่ 4) + quiz 3 | taught |
| 10.1.2 Commercial backends (Langfuse, LangSmith, Arize AI, W&B) | p.291-292 | 10-1 · same h2 (named; not used, no accounts) | brief |
| Table 10.1 What to instrument | p.292 | 10-1 · same h2, HTML table (Thai, credited) | taught |
| OURS S1: span tree of one run (4 spans, 28.7 s, 432/75 tokens; lookup_fact skipped, fake citation) | (ours) | 10-1 · h2 "ลองรันจริง: ห่อ agent ด้วย span" + SVG timeline (วาดเองจากผลรัน) + quiz 1 | taught |
| 10.2 intro (consequences not just words; flow dataset, run/traces, error analysis, first error, tool-result hallucination, taxonomy, frequency and severity, rubric, metrics) | p.292-293 | 10-2 · intro (สมมุติ calendar) + h2 "จากชุดโจทย์ถึงตัวเลข" + gloss taxonomy, rubric | taught |
| Figure 10.2 workflow (open coding, group, rubrics, metrics) | p.293 | 10-2 · same h2, SVG (ปรับจากรูป 10.2 และ p.292) | taught |
| 10.2.1 What to evaluate (nondeterministic paths, luck; final output, component, trajectory with examples) | p.293 | 10-2 · h2 "วัดอะไร" + list + gloss trajectory + quiz 1 | taught |
| Figure 10.3 three aspects (Seoul/Busan) | p.294 | 10-2 · same h2, SVG with our S1 run (ปรับจากรูป 10.3) | taught |
| 10.2.1 Role of an evaluation dataset | p.294 | 10-2 · paragraph after the figure | taught |
| 10.2.2 Three sources + Table 10.2 | p.294-295 | 10-2 · h2 "ชุดโจทย์มาจากสามแหล่ง" HTML table (Thai, credited) + gloss overfitting, ground truth + quiz 2 | taught |
| 10.2.2 Benchmarks (start point, caution; GAIA, SWE-bench, HotpotQA; GitHub/Hugging Face) | p.295 | 10-2 · same h2 + gloss SWE-bench, HotpotQA + link GAIA (ตอนที่ 7, 16) | taught |
| 10.2.2 Custom and production data (levels, domains, edge cases, start small; real logs, no labels, annotation) | p.295 | 10-2 · same h2 | taught |
| 10.2.2 Three categories of a custom set (core, edge, adversarial) + balance and order | p.295-296 | 10-2 · h2 "ชุดที่ทำเอง: ปกติ ขอบ และตั้งใจแกล้ง" + gloss edge case, adversarial + link prompt injection (ตอนที่ 33) + quiz 3 | taught |
| OURS S2 v1: 12-case dataset, code checks 3/12 | (ours) | 10-2 · h2 "ลองรันจริง: ชุดโจทย์ 12 ข้อของผม" + SVG (วาดเองจากชุดโจทย์) + JSON + run summary | taught |
| 10.2.3 Why error analysis; Step 1 open coding (who, full trace, notes, Table 10.3) | p.296 | 10-3 · intro (C2 trace) + h2 "ขั้นที่ 1" + gloss open coding + our 12-row note table + quiz 1 | taught |
| 10.2.3 Step 2 failure taxonomy (book's example categories, basis for rubric) | p.297 | 10-3 · h2 "ขั้นที่ 2" + SVG of our taxonomy (วาดเองจากผลรัน) | taught |
| 10.2.3 Step 3 repeat (no new types, after major changes, 50-100 samples) | p.297 | 10-3 · h2 "ขั้นที่ 3" (ours: 12 traces, honest limit) | taught |
| 10.2.4 Rubric (Likert vs binary, binary-first; three items PASS/FAIL) | p.297-298 | 10-3 · h2 "rubric" (our C1 3-or-4 case) + gloss binary, Likert + list + quiz 2 | taught |
| 10.2.4 Metric (OPR, three per-item rates) | p.298 | 10-3 · h2 "metric" + gloss OPR + notebook's row-based 3/5 = 60% in one line; our hand labels in h2 "ลองรันจริง" + SVG grid (วาดเองจากผลรัน) + quiz 3 | taught |
| 10.3 LLM-as-a-judge (definition, scalability, NLP metrics vs humans, agents keep changing, one of several) | p.298 | 10-4 · intro (สมมุติ 500 cases) + h2 "ทำไมต้องให้ LLM ตรวจ" + gloss judge, NLP metric | taught |
| 10.3 Four evaluators (code-based with examples; LLM judge with Likert prompt, stronger judge, Haiku/Opus, G-Eval and MT-Bench; human, inter-rater agreement, hybrid, calibration; end-user feedback, noise, relative change) | p.298-300 | 10-4 · h2 "สี่แบบของคนตรวจ" + prompt skeleton + expander (two papers, gloss distillation) + gloss inter-rater + SVG (วาดเองจากข้อความ) + quiz 1 | taught |
| 10.3.1 Types: single-output grading (reference improves consistency, paper-summary example) and pairwise (A/B/Tie, win rate, renewable energy example) | p.300-301 | 10-4 · h2 "สองแบบของ LLM judge" + gloss pairwise, A/B testing (examples as topic lines; pairwise not run) | brief |
| 10.3.2 Rubric-based evaluation system (inputs, evidence_pack JSON, system rules, rubric with citation fail cases a-d, output schema, decision rule) | p.301-304 | 10-4 · h2 "ระบบตรวจตาม rubric ของเล่ม" + input skeleton + prompt skeleton (~1/4) + quiz 3; OURS A/B in h2 "ลองรันจริง: ให้ llama3.2:3b เป็นคนตรวจ" + SVG (วาดเองจากผลรัน) + verdict JSON; OURS C in h2 "ตรวจคนตรวจ" + SVG grid (วาดเองจากผลรัน) + quiz 2 | taught |
| 10.4 Operations: CI/CD (small changes degrade silently; evaluation in the pipeline) | p.304 | 10-5 · intro (v2 instructions) + h2 "ทำไมการวัดผลต้องอยู่ในขั้นตอนปล่อยระบบ" + gloss CI/CD, regression | taught |
| 10.4.1 Evaluation-gated deployment (manual gate with PR artifacts; automated gate; Stage 1 premerge CI with 20-50 cases; Stage 2 staging with load, remote-service, larger set) | p.304-305 | 10-5 · h2 "ไม่ผ่านการวัด ไม่ได้ขึ้นระบบจริง" + gloss PR, lint, staging, memory leak, retry storm + SVG (วาดเองจากข้อความ) + quiz 1; OURS gate in h2 "ลองรันจริง: ประตูกั้นบนเครื่องตัวเอง" + code + output + quiz 2 | taught |
| 10.4.2 Agent quality flywheel (trust, evaluation is a product, failure patterns evolve, figure 10.4 four steps) | p.305 | 10-5 · h2 "วงล้อคุณภาพ" + gloss flywheel + SVG (ปรับจากรูป 10.4 ใส่รอบของผม) + quiz 3 | taught |
| Closing of the book (chapters 1-10 recap, hardest problem, process observe/analyze/codify/automate/repeat, continuous cycle, stable fundamentals, last line) | p.306 | 10-5 · h2 "มองย้อนทั้งเล่ม" (recap mapped to ตอนที่ 1-48) + SVG whole-book map (วาดเองจากตอนที่ 1-48) + one short quote + our look back as a list (ตอนที่ 15, 29, 37, 43, this chapter's 2/12); fixer 2026-12-18: closing prose re-worded, not echoing p.306 sentence order | taught |
| Summary | p.306 | not repeated (house rule: no recap); every bullet is taught in 10-1..10-5 | taught |
| Appendix "OpenAI API Key" | p.307 | 10-5 · one-line note at the end of h2 "มองย้อนทั้งเล่ม" | brief |


## Key points per section (our words) and where they land

Full list with the concrete case for each: SCRATCH/agent10/keypoints.md.

**Opener + 10.1** (10-1)
- A right answer can be luck; evaluation must look at steps and be automated → intro + h2; payoff in the S1 run.
- Observability = see every layer; telemetry feeds evaluation and alerts → h2.
- Metrics what is happening, logs what, traces how; trace/span/event → h2 + two SVGs.
- Instrumentation with OpenTelemetry, OTLP, backends; table 10.1 → h2 + table.
- S1: 4 spans, lookup_fact never called, fake citation → run h2 + SVG timeline.

**10.2-10.2.2** (10-2)
- Judge consequences, not words; six-step flow → intro + h2 + SVG.
- Final output, component, trajectory → h2 + SVG with our S1 run.
- Benchmark, custom, production; GAIA/SWE-bench/HotpotQA → h2 + table.
- Core, edge, adversarial; start small → h2.
- Our 12 cases, code checks 3/12 → run h2 + SVG.

**10.2.3-10.2.4** (10-3)
- Open coding on the first error; who does it; table 10.3 → h2 + our note table.
- Taxonomy with frequency and severity; repeat; 50-100 → h2s + SVG.
- Binary-first rubric, three items → h2.
- OPR and per-item rates; notebook's row-based cell in one line → h2.
- Our hand labels: OPR 2/12; code check misfires on C1 and A1 → run h2 + SVG grid.

**10.3-10.3.2** (10-4)
- Why an LLM judge (scale) → h2.
- Four evaluators with pros and limits → h2 + SVG + expander.
- Single-output vs pairwise → h2.
- Rubric-based judge prompt → h2 + skeletons.
- 3B judge: 1-5 scores with false reasons; JSON rubric 0/12 pass, agreement 3/7/4 of 12; stability grid → run h2s + two SVGs.

**10.4 + closing** (10-5)
- Small changes degrade silently; gate deploys on evaluation → h2s + SVG.
- Our gate: v1 16.7% and v2 0.0% blocked, exit 1; v2 made things worse → run h2.
- Flywheel; evaluation is a product → h2 + SVG.
- Book recap mapped to our episodes; the cycle; our honest look back → h2 + SVG.
