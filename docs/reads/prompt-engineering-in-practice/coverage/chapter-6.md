# Coverage map · Prompt Engineering in Practice · Chapter 6 "Prompt types"

Book pages p.96-120 (PDF pages 119-143; book page = PDF page - 23). Titles and page ranges only, no book text.
Episodes: `chapter-6-1` (opener, 6.1: three message types, what we design, caching), `chapter-6-2` (6.2, 6.3: system prompts, user prompts, Linear and Harvest examples), `chapter-6-3` (6.4, hands-on practice, summary: decomposition framework). About 5, 8 and 6 min (after the panel fix, 2026-12-06). The planned 4-episode split was merged to 3: 6.3 alone would be about 4 minutes and leans on 6.2's vocabulary.
No runs (owner, 2026-12-04). No prompt was sent to any model; every model answer mentioned is the book's. Our own example prompts open with "สมมุติ" and claim no output. Book prompts are shown as short skeletons: Markdown headings and placeholder names kept as printed (they are the structure being taught), a few-word Thai bracket label under each heading. Small pure-placeholder user templates are kept as printed (incident_report p.99, rollout p.113, email p.115); the Harvest template shows only its first two heads, the other three named in a comment. Model answers, the Linear task text, the Harvest injected values and the six exercises are told in one sentence or one topic line each (panel fix 2026-12-06, at most about 1/4 of the original). English quotes: the core question (p.110), the Linear answer's title (p.105), the opening words of exercise 6 in a quiz (p.119).
Status: filled 2026-12-06, updated after the panel fix the same day. 26 rows: 25 taught, 1 brief (6.4.3, reason in the row), 0 expander, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener: monolithic prompt mixes stable instructions and variable data | p.96-97 | 6-1 · opening paragraphs (copy-the-whole-prompt case first; link to monolith gloss in ตอนที่ 9) | taught |
| Opener: examples move from ChatGPT to the OpenAI Playground (separate system/user/assistant fields) | p.97 | 6-1 · third opening paragraph | taught |
| 6.1 Chat model architecture: completion engines vs chat APIs with message roles; OpenAI and Anthropic; multiturn | p.97 | 6-1 · h2 "จากเขียนต่อประโยค มาเป็นบทสนทนา" (France/Paris case; our "สมมุติ" JSON message list in OpenAI role/content form; our note on Anthropic's separate system field) | taught |
| 6.1.1 Three message types | p.97 | 6-1 · h2 "ข้อความสามชนิด" (three-item list in our words; "context" glossed just before; the 6.4.4 pointer dropped, 6-3 covers it) | taught |
| 6.1.1 Example: API support assistant, two turns | p.97-99 | 6-1 · h3 "ตัวอย่าง: ผู้ช่วยแก้ปัญหา API คุยสองรอบ" (system skeleton; turn 1 answer in one sentence: four kinds of detail + causes by status code; turn 2 answer in one sentence; header glossed; why turn 2 needs no retelling) | taught |
| Figure 6.1 Prompt types in a chat conversation | p.99-100 | 6-1 · same h3, SVG "(ปรับจากรูป 6.1)" two requests side by side, full history resent | taught |
| 6.1.2 What you design: system and user prompts; hand-written assistant turns = few-shot (ch.7) | p.99 | 6-1 · h2 "สองชนิดที่เราออกแบบ" (prose, no repeated bullets; prompt vs message wording; few-shot glossed) | taught |
| 6.1.2 Template variables belong in user prompts, delimited; a system prompt needs a user message to run | p.99 | 6-1 · h3 "ช่องตัวแปรอยู่ฝั่ง user" (incident_report template as printed; link ตอนที่ 13) | taught |
| 6.1.2 NOTE: prompt caching, 50-90% cheaper, keep system static, provider differences, open source | p.99 | 6-1 · h3 "system ที่ไม่เปลี่ยน ช่วยให้ถูกลง" (link ตอนที่ 8; our "สมมุติ" team_name case; own SVG "(วาดเอง)") | taught |
| 6.2 System prompts: job description analogy; static across hundreds or thousands of uses | p.101 | 6-2 · opening paragraphs + h2 "system prompt: ส่วนที่คงที่ทุกครั้ง" (one line, link back to ตอนที่ 15) | taught |
| 6.2.1 Purpose and principles: five items, input parameters excluded; single purpose like SRP; the "or" signal | p.101 | 6-2 · h3 "ใส่อะไร และตั้งใจไม่ใส่อะไร" (one table with a "what it does" column, merged with 6.2.2; parameter example; SRP glossed; our "สมมุติ" PR-review-or-release-note case; multi-step single task) | taught |
| 6.2.2 Mapping chapter 2 elements to chat prompts (table); delimiters cross-cutting | p.101 | 6-2 · same h3 as 6.2.1 (the merged table; link ตอนที่ 3; delimiter sentence) | taught |
| Figure 6.2 Prompt-type anatomy (incl. the key-principle question) | p.102-103 | 6-2 · same h3, SVG "(ปรับจากรูป 6.2)" (no box-by-box narration; one line on the separate role and tone boxes) + paragraph on the question, link to ตอนที่ 17 | taught |
| Sidebar: system prompt length (100-500 tokens, 1,000+) | p.103 | 6-2 · h3 "ยาวแค่ไหน และกันอะไรไม่ได้" | taught |
| Sidebar: behavioral guidelines, not security boundaries; prompt injection; ch.10 | p.103 | 6-2 · same h3 (prompt injection glossed in one line + our "สมมุติ" hidden-line email; link ตอนที่ 5; said once, later mentions link back) | taught |
| 6.2.3 Practical example: Linear issue assistant (problem, monolithic, decomposed, answer, why) | p.103-105 | 6-2 · h2 "ตัวอย่าง: ผู้ช่วยเขียน issue ใน Linear" (Linear, title case, acceptance criteria glossed; monolithic skeleton; three problems; split; task text as a one-line gist; own SVG before/after "(วาดเอง)"; answer: title quoted + one sentence; preserved uncertainty; no template needed) | taught |
| 6.3 User prompts | p.105 | 6-2 · h2 "user prompt: ของที่เปลี่ยนทุกรอบ" | taught |
| 6.3.1 Types and templates: query-based, context-based, query + context; delimiters are hygiene, not security | p.105-106 | 6-2 · same h2, numbered list (incident-analysis case named for types 2 and 3; `---` called เส้นแบ่ง) + own SVG "(วาดเอง)" | taught |
| 6.3.2 Practical example: Harvest daily report assistant (system, template, injected values, answer, why a template) | p.106-110 | 6-2 · h2 "ตัวอย่าง: รายงานประจำวันสำหรับ Harvest" (Harvest glossed; system skeleton; user template first two heads; injected values in one sentence naming the kinds of evidence; staging and production glossed; own SVG source-to-slot mapping "(จับคู่เอง วาดเอง)"; answer outline; our note on the fifth group and "such as" with a สมมุติ clearer wording; book's closing point) | taught |
| 6.4 Prompt decomposition framework + 6.4.1 The core question | p.110 | 6-3 · h2 "คำถามข้อเดียว" (question quoted in English with page; our สมมุติ per-turn request lands in user) | taught |
| 6.4.2 Worked example: decomposing step by step (monolithic, five steps, Figure 6.3, result) | p.110-113 | 6-3 · h2 "ผ่า prompt รีวิวแผนปล่อยระบบทีละขั้น" (rollout, safeguard glossed; production, on-call, ถอยกลับ (rollback) briefly re-glossed; skeleton; SVG "(ปรับจากรูป 6.3)" before the five-step table; one sentence on the line with no step; user template as printed) | taught |
| 6.4.3 Quick decisions | p.114 | 6-3 · h3 "ตัดสินเร็ว ๆ" (two sentences: system side links back to figure 6.2 in ตอนที่ 16, user side lists its four items) | brief: the six system items are already taught in ตอนที่ 16; a third copy was cut (coordinator decision 5) |
| 6.4.4 When to use architectural separation (two lists, email example, key principle) | p.114-115 | 6-3 · h2 "เมื่อไรไม่ต้องแยก" (email skeletons both ways with a linking sentence; our observation on issue_type and "when provided"; criteria as two short lists, 10-20 marked as a rough figure; overengineer glossed as ซับซ้อนเกินจำเป็น) | taught |
| 6.4.5 Common mistakes 1-4 | p.116-118 | 6-3 · h2 "ความผิดพลาดสี่แบบ", one h3 each (mistake 1 wrong-version skeleton with comment labels; mistake 2 concrete tone line, our "เช่น" drift case, a per-turn user request is not this mistake; mistake 3 opens with our "สมมุติ" instruction-like feedback; mistake 4 reason spelled out, linked to the ตอนที่ 15 caching figure; own summary SVG "(วาดเอง)" naming what moves) | taught |
| 6.4.6 Hands-on practice (six challenges) + closing line to ch.7 | p.118-119 | 6-3 · h2 "ลองทำเอง: หกโจทย์ท้ายบท" (rules in one sentence; six tasks one topic line each; triage, security advisory, Docker Compose glossed; how to self-check, mistake 4 pointer, no answers) | taught |
| Summary | p.120 | 6-3 · last paragraph before the quiz, pe-where "Summary · p.119-120" (two sentences; each point already taught; bridge to ch.7 few-shot) | taught |

## Key points per section (our words) and where they land

**Opener + 6.1** (6-1)
- A monolithic prompt mixes stable instructions with changing data; chat models let us split them → opening.
- Early APIs only continued text; chat APIs take a list of role-tagged messages → h2.
- system sets behaviour every turn, user brings the changing input, assistant is the model's output that becomes context → h2 list.
- In a conversation the full history is sent each request, so turn 2 needs no retelling → h3 + figure.
- We design system and user prompts; hand-written assistant turns are few-shot (ch.7) → h2.
- Variables belong in delimited user prompts; a system prompt needs a user message → h3.
- Static system prompts cache well (50-90% cheaper per the book); provider rules differ; open source has no automatic caching → h3 + figure.

**6.2** (6-2)
- System prompt = job description: instructions, constraints, static context, output format; input parameters left out on purpose → h2 + h3.
- One purpose per system prompt; an "or" in its description means split → h3.
- Five content elements map to system/user; delimiters cut across → h3 merged table + figure.
- 100-500 tokens focused, 1,000+ complex; not a security boundary → h3.
- Linear: monolithic forces everyone to paste instructions and update dozens of copies; split puts the standard in one place; the answer keeps the user's guess as a possibility → h2 + figure.

**6.3** (6-2)
- Three user-prompt types decided by the system prompt's purpose; delimiters are hygiene → h2 + figure.
- Harvest: system fixes the report shape, the delimited template carries each day's evidence; a template pays off when the format is fixed and the material changes daily → h2 + figure.

**6.4 + practice + summary** (6-3)
- One question per piece: configures the system, or provided by the user → h2.
- Rollout example: four pieces to system, the plan to a delimited user template → h2 + table + figure.
- Quick decisions: six always-system (same set as figure 6.2), four always-user → h3, two sentences.
- Combine for few runs, no multiturn, one-off or prototyping; split for production, multiturn, consistency, many inputs same treatment, separately maintained instructions; do not overengineer → h2 + two lists.
- Mistakes: instructions in user (repeat, drift), repeated system rules (waste, inconsistency), no delimiters (data read as instructions), variables in system (cache efficiency) → h2 + figure.
- Six challenges, no answers given → h2.

## Notes for a later review
- Page refs use printed page numbers.
- Book inconsistencies seen, not used as evidence: the Linear monolithic task text says "Need a ticket ... hit Enter" while the decomposed user prompt says "Need a problem report ... press Enter" (p.103-104). In 6.4.2 the step quotes reword the prompt ("When analyzing rollout plans", "Always explain ...", "Format your analysis with sections ...") and step 3 calls a Constraints line "communication guidelines"; the second constraint has no step (both noted in 6-3 in one sentence). Mistake 1's correct system prompt writes "[Bullet point]" without the dash used in the wrong version. Figure 6.1 heads its left column "MESSAGE TYPES"; our redraw keeps only the two requests.
- Our observations said in the text: Harvest's fifth group "Testing and Validation" is allowed by "such as" (6-2); the separated email version widens from shipping delay to any issue type and uses "when provided" (6-3); the second constraint has no step of its own (6-3; the step 3 "communication guidelines" label is no longer mentioned).
- Our additions (true, not in the book): the JSON message list in OpenAI role/content form; Anthropic puts the system prompt in a separate `system` field of the request; the team_name caching case and figure (prefix caching as described in ตอนที่ 8); the PR-review-or-release-note case; the instruction-like customer feedback case; the multi-step single task counting as one purpose; the hidden-line email injection case; the per-turn "ขอสั้นเป็นพิเศษ" request landing in user; the clearer "use only these four heads" wording for Harvest; the model keeps no memory between requests and the definition of context; a one-word edit breaks the cached prefix from that point on; SRP credited to Robert C. Martin (the S in SOLID); gloss roots (completion, multiturn, endpoint, curl, few-shot, dead-letter, blue-green, rollout, safeguard, triage); the source-to-slot mapping in the Harvest figure; all quiz scenarios.
- Terms kept consistent with earlier episodes: "ตัวคั่น" for delimiter (the `---` line is "เส้นแบ่ง"), "ถอยกลับ (rollback)" as in chapters 4-5, "พารามิเตอร์" for input parameters, "รูปแบบคำตอบ" for output format, "บริบทที่คงที่" for static context, "prompt ก้อนเดียว" for monolithic prompt, "แคช" for prompt caching (glossed in ตอนที่ 8), "ข้อความ" for message.
