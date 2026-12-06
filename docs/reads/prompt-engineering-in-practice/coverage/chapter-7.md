# Coverage map · Prompt Engineering in Practice · Chapter 7 "Contextual prompting" (with the Part 3 opener)

Book pages p.121-134 (PDF pages 144-157; book page = PDF page - 23). Titles and page ranges only, no book text.
Episodes: `chapter-7-1` (Part 3 opener, chapter opener, 7.1, 7.2, the 7.3 lead-in: in-context learning, zero-shot, when to add examples), `chapter-7-2` (7.3.1-7.3.5, summary: CI handoff example, format consistency, example selection, advanced variations, practice). About 8 and 10 min. The planned split was kept; the 7.3 lead-in (definitions in system, one or two examples, which tasks, four signals) moved to 7-1 because it answers the question figure 7.2 leaves open, and 7-2 would otherwise pass 10 minutes.
No runs (owner, 2026-12-04). No prompt was sent to any model; every model answer mentioned is the book's. Our own example prompt (the on-call alert labels, 7-1) opens with "สมมุติ" and claims no output. Book prompts are shown as skeletons: Markdown headings, field names and label values kept as printed (they are the structure being taught), Thai bracket labels of a few words for the content. The endpoint example (p.131) is not shown as a prompt; the own SVG carries its endpoint paths and labels. One English quote: the target review comment (p.130). Model answers are told by their shape only (at most one field's gist). Passages that retell the book (opener, TIP, NOTE, challenges) are our own short outlines, about a quarter of the original or less; the summary is not retold (the quizzes recap).
Status: filled 2026-12-06, revised by the fixer the same day. 16 rows: 13 taught, 3 brief, 0 expander, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Part 3 opener: when one prompt is not enough; ch.7 contextual, ch.8 sampling, ch.9 advanced patterns | p.121-122 | 7-1 · first paragraph (our framing: same message, two different labels; one clause per chapter; sampling linked to ตอนที่ 2) | brief |
| Chapter opener: contextual prompting defined; the chapter's question (instructions alone vs examples, what is worth the tokens) | p.123-124 | 7-1 · second paragraph | taught |
| 7.1 In-context learning: no retraining, continues what is in the request, next-token prediction over request + training; examples become the pattern | p.124 | 7-1 · h2 "โมเดลเรียนจากสิ่งที่อยู่ใน prompt" (figure first; ICL, inference, next-token prediction glossed) | taught |
| Figure 7.1 In-context learning mechanism (same mechanism, no parameter updates, scope, context-budget tradeoff, the extra-explanation note) | p.125 | 7-1 · SVG "(ปรับจากรูป 7.1)" + paragraph on why both answers are Negative (examples set wording, format, label usage; payoff shown later) + rationale-line note + last paragraph of h3 "อยู่แค่คำขอเดียว" (too little / too much) | taught |
| 7.1 Temporary, request-scoped; fine-tuning changes weights, needs data, compute, deployment | p.124 | 7-1 · h3 "อยู่แค่คำขอเดียว" (half-line reminders of fine-tuning/weights from ตอนที่ 1, deploy glossed; own table SVG "(วาดเอง)" carries the three differences) | taught |
| TIP: exhaust few-shot before fine-tuning | p.124 | 7-1 · same h3, one line; quiz Q2 | brief |
| 7.2 Zero-shot: definition, the approach of ch.2-6, three strengths | p.124 | 7-1 · h2 "zero-shot: จุดเริ่มของทุกงาน" (pretraining, sentiment analysis glossed; strengths with our reasons) | taught |
| 7.2 Tasks that work zero-shot (summarisation, sentiment, format conversion, general knowledge) | p.125 | 7-1 · same h2, second paragraph; quiz Q3 | taught |
| 7.2 Limits: proprietary categories, org conventions, specialised knowledge; few-shot earns its cost | p.126 | 7-1 · h3 "zero-shot เริ่มไม่นิ่งตรงไหน" (our "สมมุติ" on-call alert labels; alert and batch glossed; one sentence for the book's rule) | taught |
| Figure 7.2 Zero-shot to few-shot decision path | p.126 | 7-1 · h3 "ทางเดินจาก zero-shot ไป few-shot" (four criteria, pass/fail, re-test, cost box in one clause; how to measure in practice marked as ours; own simpler SVG "(วาดเอง)", the book's flowchart not redrawn) | taught |
| 7.3 lead-in: definitions in system, examples in user; one or two examples; test other pairs separately; consistency tasks; four signals | p.126-127 | 7-1 · h2 "เพิ่มตัวอย่างเมื่อไร และวางไว้ตรงไหน" + h3 "งานแบบไหนได้ประโยชน์" (our "สมมุติ" few-shot alert prompt with {{alert_text}}, --- and 5xx explained; caching question vs ตอนที่ 15 answered as our reading; classification, structured extraction, edge case glossed) | taught |
| 7.3.1 Practical example 1: CI pipeline failure handoff (target input, zero-shot prompt and answer, few-shot prompt with two examples and answer, comparison) | p.127-129 | 7-2 · intro (four fields named; CI/CD, pipeline glossed) + h2 "ตัวอย่างที่ 1" (target as a three-step list; skeletons; answers by shape; one own "สมมุติ" filled example; own SVG "(วาดเอง)"; bold point attributed p.129) | taught |
| 7.3.2 Format consistency (inconsistent vs consistent prompts, answers, NOTE on alternating formats, link to ch.2 discipline) | p.129-130 | 7-2 · h2 "ตัวอย่างหน้าตาต่างกัน คำตอบก็ต่างตาม" (skeleton of the inconsistent set + the one changed line; swallow exceptions, exception glossed; NOTE in one clause; own SVG "(วาดเอง)"; link ตอนที่ 3-5) | taught |
| 7.3.3 Example selection: three principles, narrow vs diverse endpoint sets, distinct labels/boundary/realistic messiness, checklist (count, ordering) | p.131-132 | 7-2 · h2 "เลือกตัวอย่างสองตัวให้คุ้ม" + h3 "จำนวนและลำดับของตัวอย่าง" (levels as our reading, GET and :user_id explained; own SVG "(วาดเอง)"; why Public is wrong marked ours; principles tied to the case; messy input with our alert example; MFA, overfit, order bias glossed) | taught |
| 7.3.4 Advanced variations (contrastive, few-shot CoT, few-shot retrieval; awareness only) + Figure 7.3 taxonomy | p.132-133 | 7-2 · h2 "แบบที่ต่อยอดจาก few-shot" (names + few words; "สมมุติ" contrastive pair; คลังตัวอย่าง explained; CoT linked to ตอนที่ 10; parameter linked to ตอนที่ 13; SVG "(ปรับจากรูป 7.3)" with legend for dashed boxes) | taught |
| 7.3.5 Hands-on practice (four challenges) + closing lines; Summary; bridge to ch.8 | p.134 | 7-2 · h2 "ลองทำเอง: สี่โจทย์ท้ายบท" (one line per challenge, the skill only; token rule of thumb marked ours) + one-line ch.8 bridge; summary not retold (quizzes recap) | brief |

## Key points per section (our words) and where they land

**Part 3 opener + chapter opener** (7-1)
- One good prompt is not always enough (flip-flopping classification, real reasoning); three chapters of tools → first paragraph.
- Contextual prompting = using information in the prompt to steer this request → fifth paragraph.

**7.1** (7-1)
- The model continues the pattern of the text in the request, at inference, without retraining → h2 + figure.
- Zero-shot and few-shot share the mechanism; only the prompt content differs → figure + paragraph.
- Temporary and per request; fine-tuning changes weights and costs data, compute, deployment; try few-shot first → h3 + figure + TIP paragraph.
- More examples guide better but eat the context budget → h3 last paragraph.

**7.2** (7-1)
- Zero-shot is the default start: flexible, cheapest, accurate enough for well-covered tasks → h2.
- It drifts on organisation-specific labels, conventions and knowledge → h3 with our alert case.
- Start zero-shot, judge on four criteria, add one or two examples only when needed, re-test → h3 + figure.

**7.3 lead-in** (7-1)
- Definitions in system say what labels mean, examples in user show how to apply them → h2 + our prompt.
- One example sets the format, a second adds a contrasting or boundary case; test more pairs separately → h2.
- Best for consistency tasks; four signals → h3 + list.

**7.3.1-7.3.5 + summary** (7-2)
- CI handoff: zero-shot asked for the right fields but returned a paragraph; few-shot returned the team's four fields; examples bring schema and priorities, no facts → h2 + figure.
- Same structure and same value shape in every example, or the output mixes both and varies across runs → h2 + figure.
- Two-example budget: distinct patterns, one boundary case, common label plus most-missed label, test the rest; realistic messiness; one or two examples; swap order → h2 + h3 + figure.
- Contrastive, few-shot CoT and retrieval few-shot are refinements of the same in-context learning → h2 + figure.
- Four challenges, no answers; ch.8 combines several outputs → h2 + one-line bridge.

## Notes for a later review
- Page refs use printed page numbers. The Part 3 opener sits on p.121-122 (unnumbered pages before p.123).
- Book details seen, not used as evidence: in the boundary-focused endpoint set (p.131-132) the restricted example is the same endpoint as the target, so the result shows label copying more than generalisation (said in 7-2 as our observation, with the advice to use a different admin endpoint). The zero-shot CI target writes "checkout service" with double quotes around "service unavailable", the few-shot one "checkout-service" with single quotes (p.127-129). Figure 7.2's cost box is told in prose, not drawn.
- Our observations said in the text: the restricted-example note (7-2); the rationale line that appears unasked in figure 7.1 is the book's own figure note, told as such (7-1); examples could sit at the end of system for caching if they never change (7-1, our reading); public/internal/restricted meanings read from the names (7-2); why Public is wrong for reset-mfa (7-2); order bias meaning (popover); how to measure the four criteria (7-1) and the token rule of thumb (7-2).
- Our additions (true, not in the book): the on-call alert labels case and few-shot prompt (สมมุติ, no output claimed); the filled CI example (unit test, สมมุติ) and the contrastive pair (สมมุติ); the in-context vs fine-tuning comparison figure; the four own figures' layouts; "Redis is an in-memory database"; gloss roots (agent, in-context, inference, zero-shot, sentiment, pretraining, edge, classification, extract, handoff, readiness, smoke test from hardware, integration, pod, swallow, MFA, overfit, contrastive, retrieval); all quiz scenarios.
- Terms kept consistent with earlier episodes: "ตัวอย่าง" for example/shot, "จัดประเภท" for classification, "ป้าย" for label, "ข้อความส่งต่องาน" for handoff, "หน้าตา" for format shape of an example, "รูปแบบคำตอบ" for output format, "คัดแยก" for triage (ตอนที่ 17), "พารามิเตอร์ที่เปลี่ยนทุกคำขอ" for dynamic input parameter.
- Terms glossed in earlier episodes and only linked here: few-shot prompting (ตอนที่ 15), fine-tuning and weights (ตอนที่ 1), sampling and context window (ตอนที่ 2), token (ตอนที่ 6), chain of thought inside reasoning (ตอนที่ 10), dynamic input parameter (ตอนที่ 13), status code and endpoint (ตอนที่ 15), triage and rollout (ตอนที่ 17).
