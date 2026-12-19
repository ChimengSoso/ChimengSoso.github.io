# Coverage map · Prompt Engineering in Practice · Chapter 4 "Patterns"

Book pages p.60-82 (PDF pages 83-105; book page = PDF page - 23). Titles and page ranges only, no book text.
Episodes (split by the book's own three groups): `chapter-4-1` (opener, 4.1, 4.2, 4.3: what a pattern is, role assignment, delimiter), `chapter-4-2` (4.4, 4.5: template, repetition), `chapter-4-3` (4.6, 4.7: self-reflection, inversion), `chapter-4-4` (4.8, 4.9, hands-on practice, summary: refinement, comment-driven generation).
No runs (owner, 2026-12-04). No prompt was sent to any model; every model answer mentioned is the book's. Our own example prompts open with "สมมุติ" and claim no output. Every book prompt, short or long, is shown only as a skeleton ("โครงตามเล่ม p.N", bracketed part labels saying what each part asks for) with at most one short English quote and its page (fixer 2026-12-06: the five short prompts that were translated line for line became skeletons too); model answers are told by their shape (which sections, what each covers, one or two specifics), never sentence by sentence.
Status: filled 2026-12-06, re-checked after the panel fix the same day. 38 rows: 35 taught, 2 brief, 1 expander, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener: ch.2-3 gave building blocks, not strategy across problem types | p.60 | 4-1 · intro paragraphs (our "สมมุติ" PR case first) | taught |
| Opener: prompt pattern term; White, Fu et al., *A Prompt Pattern Catalog...* (2023) | p.61 | 4-1 · h2 "prompt pattern คืออะไร" (names glossed, paper title kept in English) | taught |
| 4.1 Patterns = proven interaction methods; like design patterns; define strategy, sit above structural/linguistic elements | p.61 | 4-1 · same h2 (links back to design pattern, ch.1) | taught |
| 4.1 Key advantage: transferability | p.61 | 4-1 · same h2 | taught |
| 4.1 Eight patterns in three groups (structural, contextual, transformational) | p.61 | 4-1 · h3 "แปดแพตเทิร์น สามกลุ่ม" | taught |
| Figure 4.1 Prompt pattern taxonomy | p.61 | 4-1 · same h3, SVG "(ปรับจากรูป 4.1)" | taught |
| 4.1 Patterns set up chapter 5 (templates) | p.62 | 4-1 · end of same h3 (one sentence) | brief |
| 4.2 Role assignment: persona/expertise/voice; changes approach, not surface style; use in almost every prompt; three cases where it matters most | p.62 | 4-1 · h2 "role assignment: บอกก่อนว่าใครเป็นคนทำ" | taught |
| 4.2.1 Practical example: PR description (standard vs role; answer sections; why stronger) | p.62-63 | 4-1 · h3 "ตัวอย่าง: คำอธิบาย PR ของงานแยก UserService" + own SVG comparing the two answers' sections | taught |
| 4.2 TIP: real-world role, specific (profession, domain, measurable outcome) | p.63-64 | 4-1 · h3 "เขียนบทบาทให้ดี" (our "สมมุติ" weak vs strong role) | taught |
| 4.2 Role decides what matters, not more words; applies across technical work | p.64 | 4-1 · same h3 | taught |
| 4.3 Delimiter pattern: builds on ch.2; organization pattern; separates variable content | p.64 | 4-1 · h2 "delimiter pattern: แยกช่องของข้อมูลแต่ละแหล่ง" (link to 2-3) | taught |
| Table 4.1 Choosing your delimiters (backticks, headings + separators, XML tags) | p.64 | 4-1 · same h2, table retold | taught |
| 4.3 Headings label, separators mark transitions, fences hold variable content; still essential for user content and long prompts | p.64 | 4-1 · same h2 | taught |
| 4.3 TIP: delimiter inside variable content; switch type | p.64 | 4-1 · same h2 (one sentence, link to 2-3 "เมื่อ backtick ใช้ไม่ได้") | brief |
| 4.3 When to use (reusable templates, multiple sources, prompts others maintain) | p.64-65 | 4-1 · same h2 | taught |
| 4.3.1 Practical example: multisource bug analysis (template without/with, injected) | p.65-67 | 4-1 · h3 "ตัวอย่าง: หาต้นเหตุจากสามแหล่ง" (both templates shown as skeletons; injected values told; root cause worked out by us, book prints no answer) + own SVG of the three boxes | taught |
| 4.3 Benefits (see structure, update independently, which variable controls what); uses across engineering | p.66-67 | 4-1 · same h3 | taught |
| 4.4 Template pattern: fixed output schema; differs from delimiter (inputs vs outputs); when to apply and skip | p.67 | 4-2 · h2 "template pattern: กำหนดช่องของคำตอบ" | taught |
| 4.4 NOTE structured outputs preferred in production; out of scope (AI Engineering in Practice) | p.67 | 4-2 · same h2 (one sentence + gloss) | taught |
| 4.4.1 Practical example: incident postmortem summaries; TIP 4-6 sections, concrete placeholders; uses | p.67-68 | 4-2 · h3 "ตัวอย่าง: สรุปเหตุ connection pool เต็ม" + own SVG comparing free paragraphs vs five fields; note that the two answers differ in facts | taught |
| 4.5 Repetition pattern: model reads prompt twice; Leviathan, Kalman, Matias (Google Research) 47 of 70, zero losses, reasoning off; input only | p.68-69 | 4-2 · h2 "repetition pattern: วาง prompt ซ้ำสองรอบ" | taught |
| 4.5.1 When to use / skip; NOTE doubles input tokens, latency | p.69 | 4-2 · h3 "ใช้เมื่อไร ข้ามเมื่อไร" | taught |
| 4.5.2 Practical example: four logging approaches (baseline vs repeated, answers, why) | p.69-71 | 4-2 · h3 "ตัวอย่าง: เลือกวิธีเขียน log" + own SVG of the repeated prompt shape | taught |
| 4.5 TIP: identical repetition, no paraphrase or filler | p.71 | 4-2 · same h3 | taught |
| 4.5 Token-length guidance (<1,000, 1,000-3,000, >3,000) | p.71 | 4-2 · h3 "ยาวแค่ไหนถึงยังคุ้ม" + own bar SVG | taught |
| 4.5 Repetition variants table (standard, verbose, x3) | p.71 | 4-2 · same h3, table retold | taught |
| 4.6 Self-reflection: critique own output; paired with refinement; when to use, skip | p.71 | 4-3 · h2 "self-reflection: ให้โมเดลวิจารณ์งานตัวเอง" | taught |
| 4.6.1 Practical example: onboarding plan (template, injected, plan, reflection, what it exposed); internal vs external | p.71-73 | 4-3 · h3 "ตัวอย่าง: แผนรับวิศวกรใหม่หกสัปดาห์" + own SVG (plan, then strengths and gaps) | taught |
| 4.7 Inversion: Task > Execution flipped to Content > Interrogation; why; NOTE with role assignment; when; multistep with refinement | p.73 | 4-3 · h2 "inversion: ให้โมเดลถามกลับ" + own SVG of the flip | taught |
| 4.7.1 Practical example: architecture proposal review (three perspectives, three questions, what they raise); uses | p.73-75 | 4-3 · h3 "ตัวอย่าง: แผนแยก Rails monolith เป็นห้าเซอร์วิส" | taught |
| 4.8 Refinement: never alone; after self-reflection or inversion; when to apply, skip; Figure 4.2 | p.75 | 4-4 · h2 "refinement: ลงมือแก้ตามคำวิจารณ์" + SVG "(ปรับจากรูป 4.2)" | taught |
| 4.8.1 Practical example: API documentation (evaluate, reflect, refine; answer shape) | p.76-77 | 4-4 · h3 "ตัวอย่าง: เอกสาร POST /orders สามรอบ" | taught |
| 4.9 Comment-driven generation: Richard Davies; batch anchored comments; workflow; Figure 4.3; TIP specific comments | p.77-79 | 4-4 · h2 "comment-driven generation: รวมคอมเมนต์ทั้งหมดในรอบเดียว" + SVG "(ปรับจากรูป 4.3)" | taught |
| 4.9.1 Practical example: RFC rate limiting review (three selected texts + comments; answer shape; then refinement) | p.79-81 | 4-4 · h3 "ตัวอย่าง: RFC เรื่อง rate limit" | taught |
| 4.9.2 Hands-on practice (five combined challenges) | p.81 | 4-4 · h2 "ใช้หลายแพตเทิร์นต่อกัน" table (the five tasks and the patterns the book assigns each) + expander "แบบฝึกหัดท้ายบท" (how to work them) | taught |
| Closing paragraphs (patterns combine; ch.5) + Summary (five bullets) | p.81-82 | 4-4 · h2 "ใช้หลายแพตเทิร์นต่อกัน" (combinations table) + last paragraph before quiz | taught |
| Summary bullets as a list | p.81-82 | 4-4 · one-paragraph gist inside the practice expander (no recap section, house rule); each point already taught in its h2 | expander |

## Key points per section (our words) and where they land

**Opener + 4.1** (4-1)
- Ch.2-3 taught how to build one good prompt; patterns are about the strategy of the interaction → intro.
- Prompt pattern = a named, repeatable way to solve a recurring prompting problem, like design patterns; first catalogued by White, Fu et al. 2023 → h2.
- Patterns decide whether the model generates, critiques or adapts; they sit above structure and wording → h2.
- Transferable: learn self-reflection once, use it on any domain → h2.
- Eight patterns, three groups: structural (organize and frame), contextual (critique, find blind spots), transformational (improve) → h3 + figure.

**4.2** (4-1)
- Role assignment: name who is doing the work before the task; changes priorities, not just tone → h2.
- PR example: standard answer is a plain summary; role answer adds a title, boundaries, compatibility and tests, and a "how to review" path → h3 + figure.
- Good role = real job that does this task + domain + measurable outcome → h3.
- The model does not write more, it picks what matters to that person → h3.

**4.3** (4-1)
- Delimiter pattern = using delimiters as a repeatable layout for complex prompts with several inputs → h2.
- Three kinds and what each is for (table 4.1) → h2.
- Bug analysis: a one-line template mixes three inputs into a sentence; the delimited template gives each its own heading and fence → h3.
- Benefits: see structure, swap one input, know which variable feeds what → h3.

**4.4** (4-2)
- Template pattern = fix the sections of the answer; delimiter organizes inputs, template organizes outputs → h2.
- Postmortem: free answer = paragraphs in the model's own order; template answer = five one-line fields, easy to compare and spot what is missing → h3.
- 4-6 sections, concrete placeholder names; skip for one-off creative work; structured outputs in production → h2/h3.

**4.5** (4-2)
- Repetition = paste the same prompt twice; the model gets a second pass over the details → h2.
- Google Research: 47 of 70 better, none worse, with reasoning off → h2.
- Use when details sit before the question and one answer matters; skip with reasoning on, near the context limit, or at high volume → h3.
- Logging example: both answers pick async logging; repeated one compares all four options on one criterion and ties back to "off the critical path" → h3.
- Repeat word for word; length guide; three variants → h3s.

**4.6** (4-3)
- Self-reflection = ask the model to critique what it just wrote → h2.
- Onboarding plan: plan is a strong technical sequence; reflection names collaboration, tooling, domain context as gaps → h3.
- Internal critique vs external challenge (bridge to inversion) → h3 end.

**4.7** (4-3)
- Inversion = hand over content, get questions back; output is questions, not analysis → h2.
- Three roles each ask what our own review misses; combines with role assignment but independent → h2.
- Rails migration: three one-sentence questions (data integrity, cascading failure, cognitive load) turn a goal into risks → h3.
- Starts a multistep flow: questions, our answers, refinement → h3 end.

**4.8** (4-4)
- Refinement = apply the critique; never alone; needs specific feedback → h2.
- Figure 4.2: two paths (reflection then refinement, inversion then refinement) → figure.
- POST /orders: evaluate, reflect, refine; refined doc adds auth, JSON body, three status codes, still short → h3.

**4.9** (4-4)
- Comment-driven generation: many anchored comments in one pass, each tied to a selected passage → h2.
- Workflow: comments, optional inversion, refinement (figure 4.3) → h2 + figure.
- Specific comments give useful recommendations; "this needs work" does not → h2.
- RFC: three passages, three comments, answer keeps each anchored and names the gap (evidence, approach, scope) → h3.

**Practice + Summary** (4-4)
- Patterns combine: reflection→refinement, inversion→comment-driven→refinement → h2 + table.
- Five practice challenges, each a combination → expander.
- Next chapter: templates with patterns + structure + wording → closing paragraph.

## Notes for a later review
- Page refs use printed page numbers.
- The book prints no model answer for the delimiter example (p.65-66: "this example focuses on prompt template design rather than response differences"). 4-1 says so; the root cause stated there is our reading of the injected data, marked as ours.
- The template example's two answers name different causes (background job leaking connections, restart of pods, vs missing close in a hot path, patch). Neither prompt supplies incident facts, so the details were probably invented; the book does not say how the answers were produced. 4-2 points this out as our reading: the template fixes the shape, not the facts.
- The repetition research figure (47 of 70, zero losses, reasoning disabled) is the book's report of Leviathan, Kalman and Matias; we did not open the paper. Episode says "เล่มรายงานว่า".
- Repetition variants table: the extracted text's columns are garbled; read as Standard = repeated twice back to back (most tasks), Verbose = prompt, "Let me repeat that:", prompt (explicit signposting), x3 = three repetitions with transitions (long list retrieval, middle-context sensitivity).
- The RFC reviewer comment on p.80 has a stray closing quote mid-sentence (typo in the book); not quoted.
- The RFC content says "We'll implement" while the selected text says "We will implement" (book inconsistency); not used.
- Our additions (true, not in the book): the opening "สมมุติ" PR case; the weak/strong role "สมมุติ" pair; gloss roots (persona, monolith, refactor, idempotent, webhook, onboarding, stakeholder, inversion, RFC, SLA, schema, bearer, anchor, throughput, latency, critical path, benchmark); the reading of the bug-analysis data (8 calls per page load, pool of 10); the observation that the two postmortem answers disagree on facts; all quiz scenarios; the combinations table in 4-4 is drawn from the book's closing paragraph (p.81) and hands-on list.
- Quoted verbatim (short, with page): "Use this pattern in almost every prompt." (p.62), "The model does not merely write more" (p.64), "Keep the repeated prompt identical" (p.71), "off the critical path" (p.70), "should never be used in isolation" (p.75), "this needs work" (p.79), "Let me repeat that:" (4-2 variants table, p.71), the three-sentence POST /orders doc used as input data (4-4, p.76), "We will implement a solution that handles this." (4-4 text and figure, p.80), the delimiter template's English headings and placeholders (4-1, p.65), the five postmortem field names (4-2, p.68).
- Why-the-model-answered-so claims are hedged as our reading unless the book says it (fixer 2026-12-06): the repetition mechanism figure (4-2), the postmortem disagreement (4-2), why the reflection round sees what the first round missed (4-3), why the refined POST /orders doc stays incomplete (4-4).
- Book inconsistency at 4.9: the workflow list (p.77) puts recommendations in the inversion step, while figure 4.3 (p.78) and the example (p.79-80) put them in the comment-driven step. 4-4 follows the figure and example and says so in one sentence.
- The figure 4.3 numbers (280%, 22%, 100 and 20 req/min) are not in the RFC prompt; the book does not say where they come from. 4-4 says so and tells the reader to replace such numbers with real ones.
