# Coverage map · Prompt Engineering in Practice · Chapter 1 "Prompt engineering: The blueprint"

Book pages p.3-18 (PDF pages 26-41; book page = PDF page - 23). Titles and page ranges only, no book text.
Episodes: `chapter-1-1` (opener + 1.1-1.3), `chapter-1-2` (1.4-1.6 + figure 1.2 + summary; also carries the four-phase list that the book first gives in 1.1). Two episodes of about 9 min each.
The chapter has no code and no runs. No prompt was sent to any model; every model answer mentioned is the book's. Our own example prompts open with "สมมุติ".
Status: filled 2026-12-04; updated after the review panel the same day. 22 rows: 19 taught, 2 brief, 1 expander, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (who the book is for, accidental vs deliberate results) | p.3-4 | 1-1 · intro paragraphs before the first h2 | taught |
| Opener: skeptic argument (stronger models make it irrelevant) | p.4 | 1-1 · expander "เกร็ด: โมเดลเก่งขึ้นทุกปี แล้วเรื่องนี้จะยังจำเป็นไหม" | expander |
| Opener: stakes changed, inconsistent output is a defect; ticket-routing case (10,000/day, 1%) | p.4 | 1-1 · h2 "พอ prompt อยู่ในโปรดักต์ คำตอบเพี้ยนคือบั๊ก" | taught |
| 1.1 The prompt engineering mental model (prompt as engineered interface, five parts) | p.4-5 | 1-1 · h2 "prompt มีชิ้นส่วน และแต่ละชิ้นมีหน้าที่" (quote p.4 + list with our ticket examples) | taught |
| Figure 1.1 Prompt engineering mental model | p.5 | 1-1 · redrawn SVG under the same h2 (fix round: uses the list's five names; one line says the book's figure draws the developer's inputs on the left first) | taught |
| 1.1 Lifecycle introduced (design, test, iterate, manage; deliverables; not a waterfall) | p.5-6 | 1-2 · h2 "วงจรชีวิตของ prompt: ตามงานของ Priya" (figure + closing paragraph); 1-1 points forward to it | taught |
| 1.1 Analogy: prompt patterns vs software design patterns | p.6 | 1-2 · h2 "แผนที่ของทั้งเล่ม" paragraphs after the table | taught |
| 1.2 From casual prompting to prompt engineering: definition, word by word | p.6 | 1-1 · h3 "prompt engineering คืออะไร และไม่ใช่อะไร" | taught |
| 1.2 Not model fine-tuning (no weights, interface level, design discipline) | p.6 | 1-1 · same h3, second paragraph | taught |
| 1.2 Casual prompting and when the book is overhead | p.6-7 | 1-1 · same h3, third and fourth paragraphs | taught |
| 1.2 PR summary: casual vs designed prompt, the three changes, same model | p.7-8 | 1-1 · h2 "จากพิมพ์ถามเล่น ๆ สู่ prompt ที่ออกแบบ" (our own 429-retry PR prompts, designed one credited "โครงตามเล่ม p.7"; book's outputs described in words and marked as the session PR's) | taught |
| 1.2 Note on models used (ChatGPT, Claude; techniques model-agnostic) | p.8 | 1-1 · expander "เกร็ด: ตัวอย่างในเล่มใช้โมเดลตัวไหน" | brief |
| 1.2 Forward map ch.2-6 | p.8 | 1-1 · last paragraph of h2 "จากพิมพ์ถามเล่น ๆ" (one line) + opener line on four parts/11 chapters; full map in 1-2 | brief |
| 1.3 Why prompt engineering matters: first-class engineering concern; analogy with requirements and API contracts | p.9 | 1-1 · h2 "prompt คือสเปก คือชิ้นงาน และคือ interface ที่ต้องรีวิวได้" opening two paragraphs | taught |
| 1.3 Prompt as specification / maintainable artifact / reviewable interface | p.9 | 1-1 · h3 1, 2, 3 under the same h2 | taught |
| 1.3 Consequences of informal prompts; prompt debt; organizational concern; ch.10-11 | p.9-10 | 1-1 · h3 "ถ้าไม่ทำ จะเจออะไร" | taught |
| 1.4 Prompts as designed artifacts: incident-summary prompt, three parts, what breaks when each is removed | p.10-11 | 1-2 · h2 "prompt ที่ออกแบบแล้ว พังเป็นส่วน ๆ" (prompt retold in Thai) | taught |
| 1.4 Formal names come in ch.2; prompt template and placeholder (ch.5) | p.11 | 1-2 · same h2: placeholder/template paragraph right after the prompt; ch.2 names in the last paragraphs, with one line saying the book uses two cuts (p.5 by job, p.11 by visible part of the text) | taught |
| 1.5 The prompt engineering lifecycle: Priya's severity prompt, design/test/iterate/manage, mapping to spec/QA/debugging/maintenance | p.11-13 | 1-2 · h2 "วงจรชีวิตของ prompt: ตามงานของ Priya" + h3 1-4 + own lifecycle SVG | taught |
| 1.6 Three diagnostic lenses (three questions) | p.13 | 1-2 · h2 "สามคำถาม เมื่อ prompt พัง" | taught |
| 1.6.1 Prompts as specifications / 1.6.2 Prompts must be self-contained / 1.6.3 Inspecting the prompt first when output varies | p.13-15 | 1-2 · h3 "เลนส์ที่ 1-3" under the same h2 (lens glossed; + h3 "ลำดับการตรวจเมื่อ prompt พัง", quote p.15) | taught |
| Figure 1.2 Chapter dependency map + closing paragraphs + Summary | p.15-17 | 1-2 · h2 "แผนที่ของทั้งเล่ม" (map as an HTML table, four parts, table first); summary points are spread over both episodes | taught |

## Key points per section (our words) and where they land

**Opener** (1-1)
- The book is for software engineers building AI features; no ML background needed → intro paragraphs.
- Casual prompting stops being acceptable when prompts ship; nobody would ship an API contract written by feel → h2 "พอ prompt อยู่ในโปรดักต์".
- A routing prompt at 1% error on 10,000 tickets a day misroutes 100, some security reports; restarting fixes nothing, the fault is the spec → same h2.
- The discipline outlives today's prompting style; it changes shape as models improve → expander.

**1.1** (1-1, lifecycle and patterns in 1-2)
- A prompt is an engineered interface, not a message → quote + paragraph.
- Instructions, context, constraints, inputs, expected output, each with a job → list + SVG.
- Output quality follows from how the parts are composed and checked → paragraph after SVG.
- Four phases with deliverables; not a waterfall; know which phase you are in → 1-2 lifecycle h2.
- Prompt patterns ~ design patterns; by ch.4 you can name the patterns in a prompt → 1-2 map h2, after the table.

**1.2** (1-1)
- Definition, word by word → h3 นิยาม.
- Not fine-tuning; interface-level design discipline → same h3.
- Casual prompting: reactive, one-off, undocumented; fine for personal tasks, debt when shared → same h3.
- PR example: designed prompt adds review focus, input boundary, response shape; same model, same facts → h2 + bullets.
- Prompt quality is often the first and most useful lever → bold sentence.
- Techniques are model-agnostic; ch.2-6 preview → expander.

**1.3** (1-1)
- Informal requirements/APIs/prompts fail the same way → opening paragraph.
- Prompt as spec, artifact, reviewable interface → h3 1-3.
- No review, no versioning, no tests → invisible bugs, unexplained regressions, unknown failure modes → h3 ถ้าไม่ทำ.
- Prompt debt: hallucinating summaries after an unreviewed change, misrouted bug reports, five copies of one prompt → same h3.
- Organizational: no baseline, no rationale; library vs personal experiments; ch.10, ch.11 → same h3.

**1.4** (1-2)
- A designed prompt encodes what, how, what it knows, what it works with, what good looks like → h2 opening + incident prompt.
- Three parts; removing each gives a specific failure → bullets.
- Messages fail whole; prompts fail partially and diagnosably → paragraph after bullets.
- Ch.2 names: instructions, context, input parameters, output format, delimiters → paragraph; the book's two cuts (p.5 vs p.11) are named in one line.
- Template = fixed design + changing placeholder; ch.5 → last paragraph.

**1.5** (1-2)
- Design: criteria, limited evidence, two-line output, variable input → h3 1.
- Test: 20 known reports, 18 right, database timeouts read as Medium → h3 2.
- Iterate: one explicit criterion (>5% of users), 20/20 → h3 3.
- Manage: library + changelog + test-set note + rationale; new tier six months later = one paragraph; nobody removes the rule → h3 4.
- Design = spec, test = QA, iterate = debugging, manage = maintenance; ch.10, ch.11 → closing paragraphs.

**1.6** (1-2)
- Three questions: contract, missing context, room for variability → ol.
- Spec lens: feature-proposal case (three dimensions, recommendation + confidence, info-only, under 400 words); review vocabulary; ch.2-3 → h3 1.
- Self-contained: model sees only what the request carries; P0-P3 + customer-effect-first case; implicit knowledge = variance; ch.7, context window → h3 2.
- Prompt first: support-ticket feature-name mapping case; underspecification; ask "where is my prompt underspecified"; sampling ch.8, wording ch.3 → h3 3.
- Order: spec, context, variance; prompts fail in diagnosable ways → h3 ลำดับการตรวจ + quote.

**Figure 1.2 + Summary** (1-2)
- Four parts: foundation (1), design vocabulary (2-6), advanced (7-9), practice (10-11); later chapters build on several earlier ones → table.
- Summary bullets restate the five ideas already taught across both episodes → no separate recap (house rule: no recap sentences).

## Notes for a later review
- Page refs use printed page numbers.
- Our additions (true, not in the book): etymology of prompt (theatre prompter), Ward Cunningham's 1992 debt metaphor, Gang of Four 1994, strategy pattern gloss, other term roots. Our own examples: the 429-retry PR prompts (1-1), the Smart Export ticket (1-2), all quiz scenarios.
- The book's PR-summary and incident prompts are not reproduced verbatim: the PR prompt is rewritten on our own PR; the incident prompt is retold in Thai with the book's structure (four lines).
- Priya's prompt is described in words; only the two output prefixes `Severity:` and `Rationale:` are quoted.
