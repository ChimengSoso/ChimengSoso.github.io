# Coverage map · Prompt Engineering in Practice · Chapter 3 "Prompt design: Linguistic elements"

Book pages p.43-59 (PDF pages 66-82; book page = PDF page - 23). Titles and page ranges only, no book text.
Episodes: `chapter-3-1` (opener + 3.1), `chapter-3-2` (3.2), `chapter-3-3` (3.3, 3.4, hands-on practice, summary). About 8, 5 and 8 min.
No runs (owner, 2026-12-04). No prompt was sent to any model; every model answer mentioned is the book's. Our own example prompts open with "สมมุติ" and claim no output. Copyright (fixer, 2026-12-04): every long book prompt is shown only as a skeleton (bracketed part labels saying what each part asks for, facts as data) with at most one short English quote and its page; only the one-line prompts (low-precision notice and sequence diagram, brief incident) are translated whole. Model answers are told by their shape (how many parts, what each covers, 1-2 specifics), never sentence by sentence. The book's printed diagrams (model outputs) are described in words, not redrawn.
Each linguistic element is taught with one example shown in full; the chapter's second example for that element sits in an expander.
Status: filled 2026-12-04. 27 rows: 22 taught, 1 brief, 4 expander, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener: structure is right but output too generic / exploratory / no better than one line; gap is in wording | p.43 | 3-1 · intro paragraphs (our "สมมุติ" framing of the book's three symptoms) | taught |
| Opener: three linguistic elements (precision, directness, brevity), each points to a distinct cause | p.44 | 3-1 · h2 "สามอาการ สามตัวปรับ" (list + own SVG mapping symptom to element) | taught |
| Opener: Version A (basic) prompt and its broad diagram | p.44 | 3-1 · h3 "prompt สองตัว โครงเดียวกัน ต่างกันแค่ถ้อยคำ" (CodeBlock + output described in words) | taught |
| Opener: Version B (strategic) prompt and its focused diagram | p.45 | 3-1 · same h3 | taught |
| Opener: why A drifts and B narrows; chapter also covers secondary refinements | p.46 | 3-1 · same h3 (+ our word count A ~43, B ~57: brevity is not fewest words) | taught |
| 3.1 Precision: definition; high narrows, low leaves variation; vague vs specific migration notice | p.46 | 3-1 · h2 "ความแม่น: บอกให้เจาะจงจนเหลือที่ให้เดาน้อย" | taught |
| 3.1 Match precision to task | p.46 | 3-1 · h2 "เลือกระดับความแม่นให้เข้ากับงาน" | taught |
| 3.1 Precision has costs (tokens; unclear/conflicting detail → filler or failure) | p.46 | 3-1 · h3 "ความแม่นมีราคา" (token glossed here) | taught |
| 3.1 Output variability also depends on temperature | p.46 | 3-1 · same h3 (tied to sampling, ch.1) | taught |
| 3.1 Structural elements reinforce precision | p.46 | 3-1 · same h3 (our pointer to where the notice prompt's precision sits) | taught |
| 3.1.1 Practical example 1: API migration notice (low vs high, answers, why usable, time saved) | p.46-47 | 3-1 · h3 "ตัวอย่าง: ประกาศย้าย API" (main example; + our word count ~107 vs 130-170) | taught |
| 3.1.2 Practical example 2: password-reset sequence diagram | p.47-50 | 3-1 · expander "อีกตัวอย่างในเล่ม: sequence diagram..." | expander |
| Table 3.1 When to use each precision level | p.50 | 3-1 · h2 "เลือกระดับความแม่น..." (table retold, our "สมมุติ" naming case before it) | taught |
| 3.1 Two-stage strategy (moderate then high) | p.50 | 3-1 · paragraph after the table | taught |
| 3.2 Directness: implicit vs explicit; differs from precision; tendency not rule | p.50 | 3-2 · h2 "ความตรง: สั่งตรง ๆ หรือพูดอ้อม ๆ" + h3 "คนละเรื่องกับความแม่น..." | taught |
| NOTE: recent models infer implicit better; explicit safer default | p.50 | 3-2 · h3 "คนละเรื่องกับความแม่น..." | taught |
| 3.2 Not response aggression; salt analogy; when to use each | p.50-51 | 3-2 · intro (salt) + same h3 | taught |
| 3.2.1 Practical example 1: backend API change review | p.51-52 | 3-2 · h2 "ตัวอย่าง: การเปลี่ยน API พร้อมปล่อยหรือยัง" (main example; our note: implicit answer also says not ready but ends with two options) | taught |
| 3.2.2 Practical example 2: flaky CI test strategy; directional not deterministic | p.52 | 3-2 · expander "อีกตัวอย่างในเล่ม: ลดเทสต์ flaky ใน CI" + h3 "ผลของความตรงเป็นแค่แนวโน้ม" | expander |
| 3.3 Brevity: definition; minimum effective length; NOTE short only for routine; token cost, input vs output, uncached | p.52-53 | 3-3 · h2 "ความกระชับ: ยาวเท่าที่จำเป็น" + h3 "คำฟุ่มเฟือยมีราคา" | taught |
| 3.3.1 Practical example 1: incident summary from on-call notes; compounding at scale | p.53-54 | 3-3 · h2 "ตัวอย่าง: สรุปเหตุขัดข้องจากบันทึกเวร" (main example; comparison table with our word counts) | taught |
| 3.3.2 Practical example 2: telemetry pipeline diagram | p.54-56 | 3-3 · expander "อีกตัวอย่างในเล่ม: แผนผังท่อรับข้อมูล telemetry" (+ our word counts of the original ~60 vs ~19) | expander |
| 3.3 Pointers: minimal for common patterns, targeted specs when unusual; start brief, add only what closes gaps | p.56-57 | 3-3 · h3 "เริ่มสั้น แล้วเติมเฉพาะที่ขาด" (rule box) | taught |
| 3.4 Additional linguistic considerations (positive vs negative framing; tone and register; NOTE salience words; visual framing) | p.57 | 3-3 · h2 "ตัวเก็บงาน: ใช้เมื่อเนื้อถูกแล้วแต่ยังไม่เข้าที่" (our "สมมุติ" sales-team case first) | taught |
| 3.4.1 Question vs statement formatting; refinements are secondary; closing paragraph | p.57 | 3-3 · h3 "คำถาม หรือประโยคบอกเล่า" (our link back to 3-2's prompts) | taught |
| 3.4.2 Hands-on practice (six challenges) | p.58 | 3-3 · expander "แบบฝึกหัดท้ายบท" (grouped by dial, two named as samples, the ADR rewrite singled out) | expander |
| Summary (five bullets) | p.58-59 | restates what each h2 already taught; last paragraph before the quiz carries the "fewer iterations" point and the bridge to ch.4 (no separate recap, house rule) | brief |

## Key points per section (our words) and where they land

**Opener** (3-1)
- When structure is right and output is still off, the problem is wording → intro.
- Three controls, one per symptom: precision (too generic), directness (discussion instead of decision), brevity (long prompt no better) → h2 + SVG.
- Version A vs B: same structure, only wording; A hedged and vague got a broad diagram with unrequested parts, B named components and flows → h3.
- Our count: B is longer than A, so brevity means no filler words, not fewest words → h3 last paragraph.

**3.1** (3-1)
- Precision = how specifically requirements are stated; narrows the range of answers → h2.
- Migration notice: one line gives a generic notice nobody can act on; the precise prompt gives three usable sections; minutes of design save editing → h3 example.
- Our count: the precise answer is ~107 words against 130-170; precision narrows but does not guarantee → same h3.
- Password-reset diagram: vague gets a basic flow without token store, audit log, invalidation or invalid branch; precise gets six actors and both branches → expander.
- Match precision to the task (table 3.1); two-stage strategy → h2 "เลือกระดับ...".
- Costs: tokens; unclear or conflicting detail backfires; temperature also drives variety; structural elements reinforce precision → h3 "ความแม่นมีราคา".

**3.2** (3-2)
- Directness = implicit (asks around the goal) vs explicit (states the goal and output); salt analogy → intro + h2.
- Not the same as precision; not about rudeness; newer models infer better but explicit is the safer default; when to use each → h3.
- API release case: implicit got a reasoned discussion ending in two options, explicit got "Not ready to release." + fixes + next steps → h2 example.
- Flaky CI: implicit weighs three options and says check first; explicit picks test isolation, one risk, first step → expander.
- Directional, not deterministic → h3.

**3.3** (3-3)
- Brevity = amount of wording; minimum effective length; short only for routine tasks → h2.
- Every input token costs; input cheaper than output; uncached tokens add up → h3.
- Incident summary: ~64-word vs ~11-word instruction (our count); both get root cause and timeline; long one adds unrequested follow-ups; compounding at scale → h2 example + table.
- Telemetry diagram: long gets more detail partly because it asked for failure handling, but most extra words are polish; add targeted specs → expander.
- Start brief, add only what closes observed gaps → rule box.

**3.4 + Summary** (3-3)
- Refinements are secondary, mattered more on older models → h2.
- Positive framing by default; tone/register when audience is unclear; emphasis words shift salience; visual words are vague, name parts → list.
- Questions for exploring, statements for planning and decisions → h3.
- Use refinements only when content is right but alignment is off → h3 last paragraph.
- Six practice challenges → expander.
- Biggest win is fewer iterations; next chapter is prompt patterns (chapter 4 "แพตเทิร์น" in reads.ts contents) → closing paragraph.

## Notes for a later review
- Page refs use printed page numbers.
- Our additions (true, not in the book): the opening "สมมุติ" framing; the symptom-to-element SVG; Latin/other roots of precision, directness, brevity, linguistic, token, implicit, explicit, null, audit, telemetry, cache, register, flaky; the warning that "refresh token" is a login token, not a model token; the prompt-caching gloss; the feature-naming case before table 3.1; the PR merge case in 3-2; the sales-team framing case in 3-3; the link from question/statement formatting back to 3-2's prompts; the remark that both Version A and B use "clean"; all quiz scenarios.
- Our counts of the book's original English (whitespace split, headings and running page headers excluded, line-break hyphens rejoined): Version A ~43, Version B ~57 (p.44-45); migration answer ~107 vs 130-170 asked (p.47); incident instruction ~64 vs ~11, answers ~125 vs ~101 body only (~132 vs ~104 with headings) (p.53-54); telemetry prompts ~60 vs ~19 (p.54, 56). The episodes say each count is of the original, since the boxes show skeletons. 3-3's monthly sum (30 incidents x 53 extra words) is our own illustration, marked สมมุติ; the compounding claim itself is the book's (p.54).
- Our observation in 3-3: the two incident prompts do not ask for exactly the same three things (long: steps taken to fix; short: customer effect). The book compares them as if the asks were the same; 3-3 says so in one sentence.
- The migration answer's printed headings read "Changes" and "Service Effect" while the prompt asks "What Changes" and "Service Impact"; likely the same copyedit artefact noted in chapter 2 ("Current Effect"), so not used as evidence. 3-1 lists the sections by their Thai meaning.
- Quoted verbatim (short, with page): "whatever seems right is fine", "I was wondering", "I am not sure" (p.44), "Label each component and arrow clearly." (p.45), "Pass me that salt", "Not ready to release.", "State the release decision, required fixes before release, and immediate next steps." (p.51), "directional, not deterministic", "minimum effective prompt length" (p.52), "Be thorough but concise" (p.53), "easy to understand and aesthetically consistent" (p.54).
