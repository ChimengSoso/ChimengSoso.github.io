# Coverage map · Prompt Engineering in Practice · Chapter 8 "Prompt sampling"

Book pages p.135-147 (PDF pages 158-170; book page = PDF page - 23). Titles and page ranges only, no book text.
Episodes: `chapter-8-1` (chapter opener, 8.1-8.3: why sample, temperature, sample size, sampling without code, mean, mode), `chapter-8-2` (8.4-8.6, hands-on, summary: self-consistency, comparison pass, best-of-N, when to sample). About 8 and 8 min. The planned 2-3 episode split became 2: the chapter is short (13 pages) and the two halves divide cleanly by output type (number/label vs full text).
No runs (owner, 2026-12-04). No prompt was sent to any model; every model output mentioned (scores, labels, drafts, comparison answer, status updates) is the book's. Our own examples open with "สมมุติ" and claim no output: the wide-spread score set 3, 10, 5, 10 (8-1), the 2/2 tie P1, P2, P1, P2 (8-1), the three team tasks for challenge 5 and the quiz scenarios (8-2). Book prompts are shown as skeletons: Markdown headings kept as printed, a few-word Thai bracket label for each section's content; the label list "Valid labels are P1, P2, P3." and the placeholders {{response_01..03}} kept as printed (they are the structure being taught). Sample data (runbook excerpt, alert signals, incident notes) told in one or two sentences of our own; drafts and candidates told by their shape and the point where they differ, never sentence by sentence. One English quote: "suggests" (p.142). The summary is not retold (quizzes recap).
Status: filled 2026-12-06 by the writer; updated 2026-12-06 by the panel fixer (see "Fixer changes" at the end). 15 rows: 13 taught, 2 brief, 0 expander-only, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener: chapters 2-7 shape one generation; variation above temperature 0 (top_p, top_k); sampling = many generations + aggregate/select | p.135 | 8-1 · second intro paragraph (ch.2-7 vs ch.8) + h2 "ถามหนึ่งครั้ง คือสุ่มหนึ่งครั้ง" first two paragraphs (top_p/top_k popover) | taught |
| Opener case: runbook gate 7.0, one call 6, another 8 | p.136 | 8-1 · first paragraph (hook) | taught |
| Opener list of four techniques by output type | p.136 | 8-1 · h2 fourth paragraph + figure | taught |
| 8.1 Sampling fundamentals: one generation = one sample from a distribution; enough for low-consequence work | p.136 | 8-1 · h2 second paragraph | taught |
| Figure 8.1 Prompt sampling workflow (prompt → N generations → mean/mode/self-consistency/best-of-N; agreement → proceed, divergence → escalate) | p.136 | 8-1 · SVG "(ปรับจากรูป 8.1)" for the upper part; the lower "operational signal" part is carried by the own spread figure (mean) and vote figure (mode) and the escalate text in 8-1 and 8-2 | taught |
| 8.1.1 Temperature and diversity (0 near-deterministic, vendor GPU/batching variation; moderate useful; very high noisy; 0.5-0.9 starting point, model-dependent) | p.137 | 8-1 · h3 "temperature ต่ำไปก็ไม่ได้ สูงไปก็ไม่ดี" (one short paragraph; deterministic, batching, GPU in an expander; own SVG "(วาดเอง)") | taught |
| 8.1.2 Sample size (2-8 generally, 4-8 numeric; low bound for stable well-defined, high for ambiguous) | p.137 | 8-1 · h3 "ถามกี่ครั้ง และถามยังไงให้แต่ละครั้งไม่เกี่ยวกัน" first paragraph | taught |
| 8.1.3 Sampling in practice (no code, separate chats, technique by output type) + TIP | p.137 | 8-1 · same h3 (why separate chats: our reading via chat history, ตอนที่ 15; chat-app temperature note marked ours); quiz Q5 | taught |
| 8.2 Mean: when useful / not useful | p.137-138 | 8-1 · h2 "คำตอบเป็นตัวเลข: หาค่าเฉลี่ย (mean)" (mean, outlier glossed) + closing paragraph | taught |
| 8.2.1 Runbook quality scoring (4-step workflow, prompt, 6 alone blocks, 7/8/7/6, mean 7.0 computed manually, spread as secondary signal) | p.138-139 | 8-1 · same h2 (skeleton, excerpt told in one sentence, arithmetic shown, manual computation + our reason) + h3 "ค่าเฉลี่ยเท่ากัน ความมั่นใจไม่เท่ากัน" (our สมมุติ wide set; own SVG "(วาดเอง)"); quiz Q3 | taught |
| 8.3 Mode: majority voting; when useful / not useful | p.139 | 8-1 · h2 "คำตอบเป็นป้าย: นับเสียงข้างมาก (mode)" (mode, majority voting glossed; why labels cannot be averaged) + closing paragraph | taught |
| 8.3.1 Alert severity routing (workflow, prompt, single P2 delays, P1/P2/P1/P1 → P1 3/1, counted manually; 2/2 tie → more runs or human; tie often means ambiguous input) | p.139-140 | 8-1 · same h2 (signals told in one sentence each, skeleton, fixed label set point) + h3 "ถ้าเสียงเสมอกัน" (สมมุติ tie; own SVG "(วาดเอง)"; odd-number note marked ours); quiz Q4 | taught |
| 8.4-8.4.1 Self-consistency + incident root-cause draft (workflow, prompt, three drafts and the book's reading of each, normalised comparison table) | p.140-142 | 8-2 · h2 "ย่อหน้าหลายฉบับ สรุปตรงกันไหม (self-consistency)" (root cause, self-consistency glossed; notes told in one paragraph with deploy/pool/rollback reminders; skeleton; drafts "ร่าง 1-3" by shape; field trigger = "จุดชนวน"; own figure "(ย่อใหม่จากร่างในเล่ม p.141-142)"; expander on the table's mixed-in items now sits at the end of the best-of-N h2) ; quiz Q1-Q2 | taught |
| 8.4.2 Checking self-consistency (separate comparison prompt, the book's output, three-step practice, diverge → more samples or analyst; best-of-N when no convergence) | p.143 | 8-2 · h3 "เทียบด้วย prompt อีกตัว" (skeleton with placeholders; output by its three parts) + first paragraph of the best-of-N h2 for the bridge | taught |
| 8.5-8.5.1 Best-of-N + executive status update (when useful / not; criteria before reading, anchoring; workflow with rubric archive; prompt; three candidates; criteria and verdicts) | p.144-145 | 8-2 · h2 "ต้องได้ข้อความชิ้นเดียว: เลือกฉบับที่ดีที่สุด (best-of-N)" (bridge from 8.4.2 first; best-of-N, rubric glossed; skeleton; "รายงาน 1-3" one line each, our summary; release safety, UTC, passive glossed; who scores = not stated, our reading; verdict told once in prose; own flow SVG "(วาดเอง)"); quiz Q3 | taught |
| 8.6 When to use sampling (warranted / not lists, consequence check, NOTE human review, technique table, NOTE token cost) | p.145-146 | 8-2 · h2 "เมื่อไรคุ้มที่จะถามหลายครั้ง" (our two contrasting cases first; lists one line each; four-times-cost arithmetic marked ours; table redrawn "(ปรับจากตารางของเล่ม p.146)"; 2-8 vs 2-4 difference told as our reading); quiz Q4 | taught |
| 8.6.1 Hands-on practice (five challenges) + bridge to ch.9; Summary | p.146-147 | 8-2 · h3 "ลองทำเอง: ห้าโจทย์ท้ายบท" (one what-to-do line per challenge; our สมมุติ answer to challenge 5) + one-line ch.9 bridge (chain of thought glossed); summary not retold (quizzes recap) | brief |

## Key points per section (our words) and where they land

**Opener + 8.1** (8-1)
- One answer is one random draw; a strong prompt still varies above temperature 0 → hook + first h2.
- Prompt sampling = N independent answers, then aggregate or select, after generation, prompt unchanged → first h2 + figure.
- Technique follows output type (number, label, analytical prose, whole response) → first h2 + figure.
- Moderate temperature (about 0.5-0.9) makes sampling useful; 0 adds nothing, very high adds noise → h3 + figure.
- 2-8 answers, 4-8 for numbers; more when the input is vague; separate chats keep answers independent → h3.

**8.2** (8-1)
- Average numeric answers; compute it yourself; one stray number no longer decides → h2.
- Keep the spread with the mean; same mean can hide very different confidence → h3 + figure.

**8.3** (8-1)
- Count labels, pick the most frequent; the split shows how clear the case is → h2.
- Fixed label set makes counting possible → h2.
- Tie → more answers or a person; ties often mean the input is ambiguous → h3 + figure.

**8.4** (8-2)
- For prose, check whether drafts reach the same conclusion, not the same words → h2.
- Normalise into fields first; trigger and fix agree, causal framing differs → h2 + figure.
- Compare in a separate reviewer pass (shared conclusion, divergences, confidence); never force agreement → h3.

**8.5** (8-2)
- Pick one whole answer against criteria written before reading (avoid anchoring on the first read); keep the rubric → h2 + figure.
- Candidate 2 wins on concrete actions and next steps → h2.

**8.6 + hands-on + summary** (8-2)
- Sample when a wrong answer costs more than the extra calls; not for low-risk drafts, stable tasks, deterministic setups → h2.
- Table of technique and typical count; cost grows with each call; sampling does not replace human review → h2 + figure.
- Five challenges, ch.9 next → h3.

## Notes for a later review
- Page refs use printed page numbers.
- Book details seen, not used as evidence: the comparison table (p.142) puts "error budget exceeded" and "telemetry review, predeploy guard" in Generation 2's column, but those appear only in best-of-N Candidate 2 (p.145), not in draft 2 (said in an 8-2 expander as our observation; our figure is built from the drafts themselves). The book says Generation 2 "adds customer impact that Generation 1 omits" (p.142), yet Generation 1 does say checkout transactions intermittently failed; not raised in the episode, our figure's impact row shows errors + pool for all three. Section 8.1.2 gives 2-8 for categorical and convergence tasks while the table (p.146) gives 2-4 (told in 8-2 as our reading). The comparison output says "affect pattern" (typo for impact), not quoted.
- Our observations said in the text: why the mean is computed by hand (8-1); why separate chats (8-1); chat apps do not let you set temperature (8-1, from ตอนที่ 6); odd sample counts avoid two-label ties but not three-label ones (8-1); draft 2 breaks the prompt's own "do not infer" constraint, so comparison catches over-reach (8-2); "passive" read as telling events as if they happened by themselves (8-2); four calls cost about four times the tokens (8-2); the two cost cases (late page vs rewritten email draft) (8-2).
- Our additions (true, not in the book): the wide-spread score set and the tie (สมมุติ); the three team tasks for challenge 5 (สมมุติ); the origin of "self-consistency" (Wang et al., Google, 2022, in the popover, marked as ours); gloss roots (sample, deterministic, batch, mean, outlier, mode/modus, majority, root cause, consistent, rubric/rubrica); all own figures' layouts; all quiz scenarios.
- Terms kept consistent with earlier episodes: "ป้าย (label)" for label, "จัดประเภท" for classification, "ตัวอย่าง" stays for few-shot examples (this chapter uses "คำตอบ N ชิ้น / ถาม N ครั้ง" for generations, "ร่าง 1-3" for the root-cause drafts, "รายงาน 1-3" for the status candidates, "ฉบับ" only generically), "รูปแบบคำตอบ" for output format, "คนเข้าเวร (on-call)" for on-call (as glossed in ตอนที่ 4), "ช่วงห่างของคะแนน" (max minus min, our measure) for spread, "จุดชนวน (trigger)" for the trigger field.
- Terms glossed in earlier episodes and only linked here: sampling, severity, incident (ตอนที่ 2), connection pool, on-call (ตอนที่ 4), runbook, rollback, p95 latency (ตอนที่ 5), temperature (ตอนที่ 6), telemetry (ตอนที่ 8), chain of thought (ตอนที่ 10), SRE (ตอนที่ 11), dynamic input parameter (ตอนที่ 13), chat history resent each turn (ตอนที่ 15), deploy (ตอนที่ 18).
- For the coordinator (not edited, other chapter): ตอนที่ 2 (`chapter-1-2.astro` around line 352) says chapter 8 will teach how to tell whether variation comes from sampling or from the prompt. Chapter 8 does not teach that distinction; it teaches combining several answers. Consider softening that line in ch.1-2.

## Fixer changes (2026-12-06, after the review panel)
- Copyright: temperature passage, 8.1.2 rule, bridge sentence, comparison answer, both NOTEs, best-of-N verdict and Candidate 2's actions shortened to the idea in our own order; root-cause and status prompts cut to skeletons that name only the kinds of requirements; alert told by its two main signals.
- Status candidates now get one line each (our summary) so the verdict can be followed; the verdict appears once (prose), the figure shows only the flow.
- Glosses added at first use: SRE, runbook, on-call, p95 latency, connection pool, deploy, rollback, error budget and telemetry (expander), UTC, release safety, passive, chain of thought; the book gives no P1-P3 criteria (said).
- Opener row fixed: the ch.2-7 vs ch.8 contrast is now in the text.
