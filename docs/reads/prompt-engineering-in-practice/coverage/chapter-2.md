# Coverage map · Prompt Engineering in Practice · Chapter 2 "Prompt design: Structural elements"

Book pages p.21-42 (PDF pages 44-65; book page = PDF page - 23). Titles and page ranges only, no book text.
Episodes: `chapter-2-1` (opener + 2.1-2.3), `chapter-2-2` (2.4-2.5), `chapter-2-3` (2.6-2.8, hands-on practice, summary). About 9, 8 and 9 min.
No runs (owner, 2026-12-04). No prompt was sent to any model; every model answer mentioned is the book's. Our own example prompts open with "สมมุติ" and claim no output. The book's prompts are retold in Thai with the book's structure, not verbatim (shell commands and the GO/NO-GO signal values kept as data).
Each structural element is taught with one example shown in full; the chapter's second example for that element sits in an expander or is told in one or two sentences.
Status: filled 2026-12-04, updated by the panel fixer the same day. 41 rows: 32 taught, 5 brief, 4 expander, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener: one block of text, no place to look when wrong | p.21 | 2-1 · intro paragraphs | taught |
| Opener: elements give each concern a place; directive layer; separation of concerns analogy; elements + patterns | p.22 | 2-1 · h2 "หกชิ้นส่วน แต่ละชิ้นมีที่ของมัน" (first paragraph + paragraph after the figure); directive layer glossed at the end of 2.3; the pattern link stays as "pick the right elements, not rewrite" (patterns get their own chapter) | taught |
| NOTE: other names (prompt components/sections/template fields); structural elements are one part of prompt design | p.22 | 2-1 · expander "เกร็ด: ที่อื่นเรียกชิ้นส่วนพวกนี้ว่าอะไร" | expander |
| 2.1 Overview: the six elements, one line each | p.22 | 2-1 · same h2, list | taught |
| Figure 2.1 Annotated prompt template | p.23 | 2-1 · own SVG (our CI test-log prompt, สมมุติ, six labels) | taught |
| 2.1 Roles of each element; goal tasks after the chapter | p.22 | 2-1 · list + figure labels; goal tasks dropped after the panel (a roadmap with nothing usable yet) | taught |
| 2.2 Instructions: imperative, define the task only; four guidelines | p.24 | 2-1 · h2 "คำสั่ง: บอกว่าทำอะไร แค่นั้น" | taught |
| 2.2.1 Practical example 1: HTTP 429 to a junior engineer | p.24 | 2-1 · expander "อีกตัวอย่างในเล่ม: อธิบาย HTTP 429 ให้รุ่นน้อง" | expander |
| 2.2.2 Practical example 2: code review feedback (auth function, scope, audience, out-of-scope note) | p.24-25 | 2-1 · same h2, CodeBlock + two bullets + two paragraphs (main example) | taught |
| 2.2 → 2.3 bridge: what not to violate is a separate concern | p.25 | 2-1 · h3 "ข้อจำกัดคุมได้สองฝั่ง" | taught |
| 2.3 Constraints: falsifiable, distinct from instructions and output format | p.25-26 | 2-1 · h2 "ข้อจำกัด: เงื่อนไขที่ตรวจได้ว่าผ่านหรือไม่" + same h3 | taught |
| 2.3 Constraints work on output and on task scope | p.26 | 2-1 · h3 "ข้อจำกัดคุมได้สองฝั่ง" (one case each from the figure prompt; our rule for bullet counts in constraint vs format, labelled ours) | taught |
| 2.3 Testable, measurable, unambiguous; five types; vague counter-examples | p.26 | 2-1 · h3 "ข้อจำกัดห้าแบบ และวิธีตรวจ" (table, check column ours) | taught |
| 2.3 Four guidelines (specific, relevant, consistent, not overconstrained) | p.26 | 2-1 · same h3, list | taught |
| NOTE: constraints are soft, outputs statistical | p.26 | 2-1 · h3 "ข้อจำกัดเป็นแค่คำขอที่หนักแน่น"; checked again in 2-3 | taught |
| 2.3.1 Practical example: secure logging guidelines | p.26-27 | 2-1 · h3 "ตัวอย่าง: แนวปฏิบัติเรื่อง log" (CodeBlock + answer + our word count ~115) | taught |
| 2.3 Directive layer = instructions + constraints | p.27 | 2-1 · last paragraph (term glossed there) | taught |
| 2.4 Context: background, static text, audience/subject/background; context before instruction | p.27 | 2-2 · h2 "บริบท: เบื้องหลังที่โมเดลต้องรู้" | taught |
| CLARIFICATION: context vs context window | p.27 | 2-2 · same h2, paragraph after the ADR example | taught |
| 2.4 Contextual prompting / few-shot in a later chapter | p.27 | 2-2 · paragraph before the input-parameter h2 (the book says "a later chapter"; ch.7 checked against the contents, 7.3 Few-shot prompting) | brief |
| 2.4.1 Practical example 1: ADR summary | p.27-28 | 2-2 · h3 "ตัวอย่าง: สรุปการตัดสินใจเรื่องสถาปัตยกรรม" (main example) | taught |
| 2.4.2 Practical example 2: incident handoff dialogue | p.28 | 2-2 · expander "อีกตัวอย่างในเล่ม: บทสนทนาส่งเวร..." | expander |
| 2.5 Input parameters: variables replaced before inference, by hand or code; f-string vs Jinja2 table; PromptHub ch.11 | p.29 | 2-2 · h2 "พารามิเตอร์: เว้นช่องไว้ให้ของที่เปลี่ยน" + h3 "ปีกกาเดี่ยว หรือปีกกาคู่" | taught |
| Figure 2.2 Template → values → resolved prompt | p.29-30 | 2-2 · own SVG of the three stages, using the book's error-log example instead of the git diff, placed after the example | taught |
| 2.5.1 Practical example 1: analyzing error logs (template, filled prompt, answer) | p.29-31 | 2-2 · h3 "ตัวอย่าง: วิเคราะห์ error log..." (main example) | taught |
| 2.5.2 Practical example 2: release notes | p.31-32 | 2-2 · h3 "ค่าไปถึงโมเดล แต่อาจไม่อยู่ในคำตอบ" (our observation: three items dropped; lesson + example constraint in main text) + expander "รายละเอียด: release note ที่ได้ไม่ครบ" (the numbers) | taught |
| 2.5 Best practices for input parameters (three) | p.33 | 2-2 · list under h3 "ปีกกาเดี่ยว หรือปีกกาคู่" | taught |
| 2.6 Output format: always required; forms; SCOPE NOTE (JSON/XML in the second book) | p.33 | 2-3 · h2 "รูปแบบคำตอบ..." + paragraph after the expander | taught |
| 2.6.1 Practical example 1: deployment checklist | p.33-34 | 2-3 · h3 "ตัวอย่าง: checklist สำหรับ deploy" (main example; we moved "numbered list" under Output Format and say so) | taught |
| 2.6.2 Practical example 2: API endpoint summary (key-value); output indicator and template patterns ch.4 | p.34 | 2-3 · expander "อีกตัวอย่างในเล่ม: สรุป endpoint แบบ key-value..." (+ our observation: blank form); ch.4 patterns in the paragraph after | brief |
| 2.7 Delimiters: boundaries, runtime values; XML tags vs triple backticks; recommendation (Markdown, Anthropic) | p.35 | 2-3 · h2 "ตัวคั่น: ขีดเส้นรอบข้อมูลที่แปะเข้ามา" (opens with the customer-message case; Anthropic claim checked on p.35; why-it-helps reasoning labelled ours) | taught |
| 2.7.1 Practical example 1: summarizing an incident report | p.35-36 | 2-3 · same h2, last paragraph (told in two sentences) | brief |
| 2.7 When triple backticks may not be appropriate; guidelines for choosing | p.36 | 2-3 · h3 "เมื่อ backtick ใช้ไม่ได้" (three cases + merged guideline list) | taught |
| 2.7.2 Practical example 2: answering from a runbook (XML tags) | p.36-37 | 2-3 · same h3, CodeBlock + answer (main example) | taught |
| 2.7.3 Defensive prompting tip; not sufficient alone; delimiter pattern ch.4; placement guidelines | p.37 | 2-3 · h2 opening case + h3 "ตัวคั่นกับ prompt injection" (placement guidelines merged into the list above; ch.10 Security, checked against the contents) | taught |
| 2.8 Combining: TIP always instructions + output format; input parameters only when values change | p.38 | 2-3 · h2 "ประกอบทั้งหกชิ้น: ใส่เท่าที่งานต้องใช้" | taught |
| 2.8.1 Practical example 1: incident status update | p.38-39 | 2-3 · two-sentence description before the comparison table + our word count (~89 vs 120-160) | brief |
| 2.8.2 Practical example 2: deployment GO/NO-GO brief | p.39-40 | 2-3 · h3 "ตัวอย่าง: สรุป GO หรือ NO-GO ก่อน deploy" (main example) + h3 "ลองตรวจข้อจำกัดดูจริง ๆ" (our word count ~81 vs 140-180) | taught |
| 2.8.3 Hands-on practice (six challenges) | p.41 | 2-3 · expander "แบบฝึกหัดท้ายหัวข้อ" (+ our three questions to ask) | expander |
| Closing paragraph + next chapter (linguistic elements) | p.41 | 2-3 · last paragraph before the quiz (next-chapter line; the closing claim restates the chapter, so it was cut as a recap) | brief |
| Summary (seven bullets) | p.41-42 | restates what each h2 already taught; no separate recap (house rule) | taught |

## Key points per section (our words) and where they land

**Opener + 2.1** (2-1)
- A one-block prompt gives no place to look when the answer is wrong → intro.
- Six elements, each with one job, like separation of concerns in code → h2 list.
- Each element has its own room; a fault points to one element; most problems are fixed by choosing the right elements, not rewriting → paragraph after figure.
- Instructions + constraints form the directive layer → last paragraph of 2-1 (glossed there).

**2.2** (2-1)
- Instructions say what to do; background, data and shape have their own elements → h2 first paragraph.
- One main action, audience when it matters, explicit boundary, ordered steps → list after the code-review prompt.
- Code review case: domain, scope and audience in the instruction; the answer stays in scope and labels the rest "outside the requested scope"; it explains the attack for the stated audience → CodeBlock + bullets.
- HTTP 429 case: audience + register + three areas, answer follows all three → expander.

**2.3** (2-1)
- A constraint is a condition you can check after the answer (falsifiable) → h2.
- It restricts the output or the task scope, so it is neither an instruction nor a format → h3 "ข้อจำกัดคุมได้สองฝั่ง".
- Five checkable types; "be helpful" is not one → table (check column ours).
- Few, specific, consistent, relevant → list.
- Logging example: four constraints, each checked; our count ~115 words in range; tone needs a human → h3 example.
- Constraints are soft (statistical, not rule-based) → h3; demonstrated with the book's own answers in 2-3.

**2.4** (2-2)
- Context = background the model needs to read the instruction right; static text here; before the instruction → h2.
- Not the context window; same meaning as the background attached in lens 2 of episode 2 → paragraph after the ADR example.
- ADR case: the answer covers the four asks (context, approach, expected effect, tradeoffs) and its reasoning and closing lean on the two context lines → h3 + bullets.
- Handoff dialogue: context sets participants, state and speaking style → expander.
- Few-shot and contextual prompting later (ch.7) → brief.

**2.5** (2-2)
- Input parameters are named slots in a template, filled before inference, by hand or code → h2.
- Template → values → resolved prompt → SVG.
- Error-log case: three parameters; the answer reads 30 s, peak hours and 50/50 from the injected values → h3.
- Single vs double braces; PromptHub ch.11 → h3 table.
- Descriptive names, one syntax, turn what changes into variables → list.
- Release notes: the template carries values to the model, not into the answer (our check: three items dropped); fix = a checkable completeness constraint → h3 "ค่าไปถึงโมเดล..." (numbers in the expander).

**2.6** (2-3)
- Output format is always required; checklist, key-value, fixed headings → h2.
- Deployment checklist: three sections in order, numbered → h3.
- Endpoint summary key-value (answer is a blank form, our note) → expander.
- JSON/XML contracts in the second book; output indicator/template patterns ch.4 → paragraph.

**2.7** (2-3)
- Delimiters separate pasted content from instructions, most needed when values arrive at runtime; motivated by the customer-message case → h2 opening.
- XML tags vs triple backticks; backticks recommended (Markdown most common in training data, providers incl. Anthropic) → list + paragraph.
- Incident report wrapped in ```text → one paragraph.
- Switch when content has backticks, is HTML/XML, or has its own markers; guidelines → h3.
- Runbook case: kubectl commands in backticks, so <runbook> tags; answer gives the undo command and its step → CodeBlock.
- Defensive tip: fence untrusted text and say ignore its instructions; not sufficient alone; ch.10, delimiter pattern ch.4 → h3.

**2.8 + Summary** (2-3)
- Always instructions + output format; the other four only when needed; parameters only when values change → h2 + rule box.
- GO/NO-GO: all elements but parameters; NO-GO with 4.9% vs 3%, 840 vs 280 ms, rollback command → h3.
- Status update vs GO/NO-GO element by element → table.
- Our check: content constraints pass, length constraints fail in both printed answers (~89, ~81 words) → h3 "ลองตรวจ...".
- Six practice challenges → expander.
- Next: linguistic elements (precision, directness, brevity) → last paragraph.

## Notes for a later review
- Page refs use printed page numbers.
- Our additions (true, not in the book): separation-of-concerns analogy wording, Karl Popper root of "falsifiable", Jinja name origin (Japanese Shinto shrine; temple/template; source: the Jinja FAQ, checked 2026-12-04), canary-in-the-coal-mine root, the "check" column of the constraint table, the CI test-log prompt in the figure (สมมุติ), the copy-and-edit hook for parameters (สมมุติ), the customer-message injection setup (สมมุติ), all quiz scenarios.
- Our checks of the book's printed answers (counted by hand, English word split, headings included): logging p.26-27 ~115 words (range 100-130); status update p.39 ~89 (range 120-160); GO/NO-GO p.40 ~81 (range 140-180); release notes p.32 drop one feature, one bug fix and the replacement method name; endpoint summary p.34 is an unfilled form. Re-count before publishing if in doubt.
- The book's checklist prompt puts "numbered list" in the instruction line; 2-3 moves it under Output Format and says so.
- Not repeated: the book's printed SQL-injection payload (its exact form would not bypass the AND clause without commenting out the rest, so 2-1 describes the attack without a payload).
- Status-update heading in the printed answer reads "Current Effect" while the prompt asks "Current Impact"; likely a copyedit artefact, so not used as evidence.
