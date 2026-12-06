# Coverage map · Prompt Engineering in Practice · Chapter 5 "Templates"

Book pages p.83-95 (PDF pages 106-118; book page = PDF page - 23). Titles and page ranges only, no book text.
Episodes: `chapter-5-1` (opener, 5.1, 5.2: what a prompt template is, runtime flow, design stack, feature-plan template), `chapter-5-2` (5.3, hands-on practice, summary: two-step refactor-plan templates). About 7 and 7 min.
No runs (owner, 2026-12-04). No prompt was sent to any model; every model answer mentioned is the book's. Our own example prompts open with "สมมุติ" and claim no output. Book templates are shown as short skeletons: Markdown headings and placeholder names kept as printed (they are the structure being taught), a few-word Thai bracket label under each heading, one short English quote with its page. Injected values, module context, the three questions, team answers and model answers are all told as short outlines (a few words per item, well under a quarter of the book's length), never sentence by sentence. "Core" (core logic) follows the book everywhere: instructions, constraints, output structure (p.84, p.95).
Status: filled 2026-12-06. 17 rows: 17 taught, 0 brief, 0 expander, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener: templates combine ch.2-4; prompt template vs template pattern | p.83 | 5-1 · h2 "prompt template: prompt ตัวเดียวสำหรับปัญหาที่วนกลับมา" (our "สมมุติ" Monday-ticket case first; naming caution paragraph) | taught |
| Opener: dynamic input parameters (input variables), placeholders; test across input combinations | p.84 | 5-1 · same h2 (gloss dynamic input parameter, runtime; link to ch.2 parameters) | taught |
| NOTE: evaluation required before real-world use | p.84 | 5-1 · h3 "เทมเพลตต้องผ่านการทดสอบก่อนใช้จริง" (our "สมมุติ" empty-constraints ticket first) | taught |
| Figure 5.1 Prompt template runtime flow | p.84-85 | 5-1 · same h3, one-sentence intro + SVG "(ปรับจากรูป 5.1)" | taught |
| 5.1 Prompt templates as reusable frameworks | p.84 | 5-1 · h2 "prompt template: ..." (definition, fixed core vs changing inputs, comparable outputs) | taught |
| 5.1 NOTE: store templates in external files; chapter 11 | p.84 | 5-1 · same h2, last paragraph (reason marked as ours: edit prompt without touching code, clear review diffs) | taught |
| 5.2 Practical example 1: Feature implementation plan generator (problem) | p.84 | 5-1 · h2 "ตัวอย่างที่ 1: เทมเพลตแปลง ticket เป็นแผนลงมือ" | taught |
| 5.2.1 Prompt template components | p.84-87 | 5-1 · h3 "สามชั้นที่ประกอบเป็นเทมเพลต" (component order; three layers named in one sentence) | taught |
| Figure 5.2 Prompt template design stack | p.85-86 | 5-1 · same h3, SVG "(ปรับจากรูป 5.2)" | taught |
| 5.2.2 Prompt template | p.87-88 | 5-1 · h3 "หน้าตาของเทมเพลต" (short skeleton CodeBlock, release/checkpoint glossed, two things to notice, eight-row table of each part's job in a few words) | taught |
| 5.2.3 Prompt with input parameters injected (+ answer, why it works, two NOTEs) | p.88-89 | 5-1 · h3 "เติมค่าแล้วส่ง: นโยบายหมุนเวียน API key" (values as short outline; answer outline per section; book's why in one sentence) + h3 "ทำไมแยกข้อจำกัดออกจากรูปแบบคำตอบ" (our "สมมุติ" two-changes case; rule box; our second ticket, not run, then own SVG "(วาดเอง)" same template / two value sets placed after it; both NOTEs; bridge to example 2) | taught |
| 5.3 Practical example 2: Legacy module refactor plan generator (problem, two-step) | p.90 | 5-2 · h2 "ตัวอย่างที่ 2: แผน refactor โมดูลเก่า แบ่งเป็นสองขั้น" (our "สมมุติ" one-shot plan case first; two steps in one sentence; own SVG "(วาดเอง)") | taught |
| 5.3.1 Prompt template components | p.90-91 | 5-2 · h3 "มีอะไรเพิ่มจากตัวอย่างที่ 1" (four-row comparison table, ours; delimiter reason and the three linguistic elements in prose) | taught |
| 5.3.2 Prompt template (inversion step) | p.91 | 5-2 · h3 "ขั้นที่ 1: ให้โมเดลถามสามข้อ" (skeleton CodeBlock) | taught |
| 5.3.3 Prompt with input parameters injected (questions; refinement template; injected; plan; why) | p.91-94 | 5-2 · h3 "ขั้นที่ 1" (module context as four facts, parameters as list, three questions as topic lines, book's why) + h3 "ขั้นที่ 2: เอาคำตอบไปเขียนแผน" (skeleton, team answers as outline, our reading of "downstream" and of refinement here, plan as one line per heading, own SVG answer-to-plan "(จับคู่เอง วาดเอง)", two-step chain point) + h3 "แผนให้มาเกินช่องที่เว้นไว้" (our observation) | taught |
| 5.3.4 Hands-on practice (five exercises) | p.94-95 | 5-2 · h2 "ลองทำเอง: ห้าโจทย์ท้ายบท" (four-step method; five tasks as short list; our "สมมุติ" adaptation table for task 5, not run; core per the book, and task 5's leave to touch constraints read as adding new ones, marked ours) | taught |
| Closing line to chapter 6 + Summary | p.95 | 5-2 · last paragraph before the quiz, pe-where "Summary · p.95" (summary gist in one paragraph, each point already taught; bridge to system/user split in ch.6) | taught |

## Key points per section (our words) and where they land

**Opener + 5.1** (5-1)
- A prompt template is one reusable prompt for one recurring problem; the core stays, only the inputs change → h2.
- Dynamic input parameters are its defining feature; values filled at runtime → h2.
- Prompt template (whole reusable prompt) differs from template pattern (output shape); the second can live inside the first → h2.
- Keep templates in external files; ch.11 for management → h2 last paragraph.
- Evaluate on varied inputs before real use; revise template, inputs or both and test again → h3 + figure 5.1.

**5.2** (5-1)
- Problem: loose tickets, plans in different styles, drifting estimates, missed dependencies, uneven reviews → h2.
- Three layers: structural (shape and boundaries), linguistic (clear wording), patterns (reusable behaviour) → h3 + figure 5.2.
- Each part's job in a few words (instructions, five inputs, template-pattern output, Markdown; precision, directness, brevity; senior-engineer role) → short table after the skeleton.
- The template forbids invented facts; two headings say "Exactly", two give the count by slots → h3 "หน้าตาของเทมเพลต".
- API key rotation answer: two-sentence scope, three steps (additive data model, lifecycle service, gradual migration), two risks, one checkpoint; constraints applied directly → h3.
- Constraints say what must not be violated, output format says the shape; separate blocks make maintenance easy → h3 + rule box.
- Evaluate against varied inputs; deployment, versioning, change control, regression, lifecycle in ch.11 → h3 last paragraphs.

**5.3** (5-2)
- Legacy refactors fail on hidden coupling, data-contract assumptions, operational risk; a single prompt misses them → h2.
- Two templates: inversion asks three questions, refinement turns the team's answers into the plan → h2 + figure.
- What is new vs example 1 (context in backticks, staff-engineer role, second template, four patterns) → h3 table.
- Three questions: consumers of billing_events, unwritten service contracts, viable rollback → h3 ขั้นที่ 1.
- Answers fill {{assessment_answers}}; plan freezes behaviour, adds characterization/contract tests and stop conditions, moves logic behind a feature flag, checkpoint with rollback and legacy removal → h3 ขั้นที่ 2 + figure.
- Two-step chains beat single-pass planning for high-risk work → paragraph after the figure.

**Hands-on + Summary** (5-2)
- Four-step routine per exercise; five tasks; no answers given → h2.
- Core logic = instructions, constraints, output structure (p.84, p.95); task 5 lets role, parameters and constraints change, which we read as adding task-specific constraints while the template's own stay → our adaptation table + paragraph (marked ours).
- Summary gist and ch.6 bridge → last paragraph.

## Notes for a later review
- Page refs use printed page numbers.
- Book inconsistencies seen, not used as evidence: 5.2.2 says "Feature Request block" and "Exactly two sentences", 5.2.3 says "feature request block" and "Exactly 2 sentences"; the injected Risks lines carry "-" bullets the template lacks. 5.3.3's injected refinement prompt puts "- " bullets under Phase 1 and Checkpoint but not Phase 2, and writes "3 backend engineers, 1 QA engineer" where the inversion prompt wrote the numbers as words.
- Our observation in 5-2 (said in the text): the book calls answer 1's services "downstream services"; we read them as the three services the module calls (question 2), so the answers are not in question order.
- Our observation in 5-2 (said in the text, hedged): the refinement Output Format leaves two item slots per phase and one for the checkpoint, but the book's plan has three items under each heading. Example 1 used "Exactly" on two headings and its answer matched every count. We did not run anything, so the episode does not claim the word is the cause; writing the count clearly and checking it is offered as our suggestion.
- Our reading in 5-2 (said in the text): the answer-to-plan mapping figure. The book only says the plan reflects the risks the assessment surfaced (p.94).
- Our additions (true, not in the book): the opening "สมมุติ" cases of both episodes; the empty-constraints ticket; the reason for external template files; the two-changes maintenance case; the CSV-export ticket values (not run); the example 1 vs 2 comparison table; the data-pipeline adaptation table for task 5 (not run); gloss roots (dynamic, runtime, rotation, credential, grace, backward compatibility, migration, legacy, coupling, orchestration, cohort); characterization test credited to Michael Feathers, *Working Effectively with Legacy Code*; all quiz scenarios.
- Terms kept consistent with earlier episodes: "prompt template" for the reusable prompt and "เทมเพลต" in Thai (ch.1-2, ch.2-2, ch.4-4); "template pattern" for the chapter 4 pattern; "พารามิเตอร์" for input parameters (as in ch.2 episode bodies) and "ค่าที่เติม" for their values; "แกน" for core logic; "ชิ้นส่วนเชิงโครง" and "ชิ้นส่วนเชิงภาษา" for the two element families; "ตัวคั่น" for delimiter.
- Quoted verbatim (short, with page): "Use only the facts provided in the Feature Request block." (p.87). Headings and placeholder names in the skeletons (# Role Assignment, {{feature_name}}, ## Scope ...) are kept as printed because they are the structure being taught.
