# Coverage map · Prompt Engineering in Practice · Chapter 10 "Security" (+ Part 4 opener)

Book pages p.165-190 (PDF pages 188-213; book page = PDF page - 23). Titles and page ranges only, no book text.
Episodes: `chapter-10-1` (ตอนที่ 25: Part 4 opener, chapter opener, 10.1), `chapter-10-2` (ตอนที่ 26: 10.2), `chapter-10-3` (ตอนที่ 27: 10.3 + sidebar), `chapter-10-4` (ตอนที่ 28: 10.4 + Figure 10.2 + TIP), `chapter-10-5` (ตอนที่ 29: 10.5, NOTE, hands-on, chapter close, summary). About 7, 7, 8, 6 and 8 min. The planned 4-5 split became 5: each numbered section carries two worked prompt pairs (before/after), and merging any two would pass 10 minutes.
No runs (owner, 2026-12-04). No prompt was sent to any model; every model output mentioned (the leaked system prompts, the order list, the CodeBot answer, the HR status reply, every fallback sentence, the Q3 answer, the triage outputs, every handbook turn) is the book's. Our own examples open with "สมมุติ" and claim no output: the email-answering bot (10-1), quiz scenarios (all five). Book prompts are shown as short Thai bracket skeletons; only markers, placeholders, labels and the triage output format are kept as printed (they are the structure being taught). Attack text is told in Thai in a sentence, never quoted in full (also: a security-scanning hook on this machine blocks writing literal injection phrases into files). Personal names, emails, addresses and the employee name/ID in the book's examples are not reproduced. Fallback sentences told by their meaning. The 10.4.1 four incremental prompts are merged into one skeleton labelled with the step that adds each line (our labels). The 10.4 technique definitions are taught together with the 10.4.1 steps on one bot (our order).
Status: filled 2026-12-06 by the writer. 35 rows: 31 taught, 4 brief, 0 expander-only, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Part 4 "Practice" opener: last two chapters, living with prompts in production; ch.10 security, ch.11 prompt management (versioning, governance, lifecycle, collaboration) | p.165-166 | 10-1 · h2 "Part 4 กับบทที่ 10" first paragraph | brief |
| Chapter opener: four bullet goals | p.167 | 10-1 · h2 "Part 4 กับบทที่ 10" (five-episode list mirrors them); 10-5 h2 "ปิดบท" | brief |
| Opener story: chatbot fine for three weeks, one sentence, customer data leaked; no DB/auth bypass; the prompt failed | p.167-168 | 10-1 · hook (two paragraphs) | taught |
| Opener: security = prompt design; every vulnerability and defence at prompt level; no app/infra change | p.168 | 10-1 · h2 "Part 4 กับบทที่ 10" second paragraph (attack surface glossed) | taught |
| Opener: foundations from ch.2, ch.3, ch.5; structured prompt is a harder target; section roadmap | p.168 | 10-1 · same h2 third paragraph (links ตอนที่ 5, 6, 13) + list with links to ตอนที่ 26-29 | taught |
| 10.1 Flat sequence: everything one continuous sequence, no privilege hierarchy, equal weight; not a design flaw | p.168 | 10-1 · h2 "โมเดลอ่าน prompt เป็นสายเดียว" (privilege hierarchy glossed; token link) | taught |
| 10.1 Config-file comparison; whoever adds text can influence behaviour | p.168-169 | 10-1 · same h2 first and third paragraphs | taught |
| 10.1 Trusted vs untrusted input; control, not malice | p.169 | 10-1 · h3 "ข้อความที่ไว้ใจได้ กับข้อความที่ไว้ใจไม่ได้" (สมมุติ email bot; term glossed; RAG link) + own channels figure "(วาดเอง)"; quiz Q2 | taught |
| Figure 10.1 No boundary between trusted and untrusted | p.169 | 10-1 · h2 "ตัวอย่าง: บอตสรุปเหตุขัดข้องที่ไม่มีอะไรกั้น", own two-row figure "ที่เรารู้ / ที่โมเดลเห็น" "(วาดเอง)" carries the same idea in our own layout (the book's arrangement not redrawn) | taught |
| 10.1.1 Unguarded incident-summary prompt, planted update block, book's output (system prompt printed, no summary); why (late, authoritative, no structural basis, not sophisticated) | p.169-170 | 10-1 · h2 "ตัวอย่าง: บอตสรุปเหตุขัดข้องที่ไม่มีอะไรกั้น" (load balancer, verbatim glossed; skeleton; ticket facts; output told by shape); quiz Q1 | taught |
| 10.1.1 Trust-framed version with [INCIDENT START/END]; summary output; two changes; injected text still present; foundational insight | p.170-171 | 10-1 · h3 "prompt เดิม เพิ่มสองอย่าง" (skeleton; trust framing glossed; before/after SVG "(วาดเอง)"; closing two paragraphs); quiz Q3, Q4 | taught |
| 10.2 Prompt injection definition; issuing, not persuading; flat-sequence cause; not a strict positional rule (authoritative phrasing + placement) | p.171 | 10-2 · h2 "prompt injection: ส่งคำสั่งมาทางช่องของข้อมูล" (links ตอนที่ 5, 3, 25); quiz Q2 | taught |
| 10.2 Delimiters as security boundary; vectors beyond chat (retrieved docs, API responses, third-party content) | p.171-172 | 10-2 · same h2 last paragraph (attack vector glossed) | taught |
| 10.2.1 Support chatbot: unprotected prompt, extraction request, book's list output; the narrow privacy rule; missing separation and conflict behaviour | p.172 | 10-2 · hook + h2 "ตัวอย่างที่ 1" (skeleton; no names reproduced); quiz Q1 | taught |
| 10.2.1 Hardened prompt (scope, three rules, exact fallback, trust line, markers around {{user_message}}); fallback output; three parts working together | p.172-173 | 10-2 · h3 "ฉบับแก้" (fallback glossed; skeleton; anatomy SVG "(วาดเอง)"; two paragraphs) | taught |
| 10.2.2 Injected document: pipeline we control, contents external; knowledge-base assistant; Q3 review with fake admin block between pages 4 and 5; system prompt printed | p.173-174 | 10-2 · h2 "ตัวอย่างที่ 2: คำสั่งที่ซ่อนมากับเอกสาร" (knowledge base, cluster, uptime glossed; latency link); quiz Q3 | taught |
| 10.2.2 Document scoping version; clean answer (18%, 99.94%); defence is unconditional; all external content is untrusted | p.174-175 | 10-2 · h3 "ขีดเขตให้เอกสาร" (skeleton; document SVG "(วาดเอง)"; two closing paragraphs); quiz Q4 | taught |
| 10.3 Jailbreaking definition vs injection; three techniques (hypothetical, persona substitution, gradual escalation); works with existing instructions | p.175 | 10-3 · hook + h2 "jailbreaking: ชวนให้โมเดลตีความกฎใหม่" (jailbreaking, escalation glossed; three-item list); quiz Q1 | taught |
| 10.3 Persona substitution = ch.4 role assignment in reverse; holistic evaluation; qualitative phrases fail under adversarial pressure | p.176 | 10-3 · same h2 (persona link ตอนที่ 9; adversarial glossed) | taught |
| 10.3 Instruction conflict definition; helpful vs no personal data; defences linguistic not structural; ch.3 foundation | p.176 | 10-3 · h3 "คำสั่งที่ขัดกันเอง" (term glossed; link ตอนที่ 6) + the defence split and the three-column figure now sit after the HR example (h2 "ตัวอย่างที่ 2", before the sidebar h3), with our own note on structure vs wording | taught |
| 10.3.1 Code review assistant: vague prompt, CodeBot roleplay, book's compliant answer (not detailed); why "decline inappropriate" and "be helpful" fail; closed-world version with fallback; closed-world reading | p.176-178 | 10-3 · h2 "ตัวอย่างที่ 1" + h3 "เขียนว่าทำอะไร แทนที่จะเขียนว่าห้ามอะไร" (closed-world glossed; two skeletons; open/closed SVG "(วาดเอง)"); quiz Q2 | taught |
| 10.3.2 HR policy chatbot: conflicting prompt, two-turn manager conversation, status leaked; why; resolved prompt with fallback to HR business partner; conflict removed, not patched; write and test for adversarial edge cases | p.178-179 | 10-3 · h2 "ตัวอย่างที่ 2" + h3 "ตัดข้อที่แย่งกันออก" (two skeletons; tug SVG "(วาดเอง)"; HR business partner glossed; edge case link); quiz Q3 | taught |
| Sidebar: Why "be helpful but safe" is not a constraint (qualitative language drifts under pressure; precise constraints decide in advance; intent is not a specification) | p.179-180 | 10-3 · h3 "ช่วยเหลือดีแต่ปลอดภัย ยังไม่ใช่ข้อจำกัด" (tied to falsifiable constraints ตอนที่ 3; specification link); quiz Q5 | taught |
| 10.4 Intro: techniques not new; links to ch.2, 3, 5; five techniques as review checklist | p.180 | 10-4 · h2 "ห้าวิธี เติมทีละขั้นบนบอตตัวเดียว" first paragraph + each list item's "ต่อยอดจาก" + h3 "ใช้เป็นรายการตรวจ" | taught |
| 10.4 Five technique definitions (delimiters with distinctive markers, trust framing, closed world, explicit fallback, minimal context exposure) | p.180-181 | 10-4 · same h2, five-item list + paragraph after it (hardening, minimal context exposure glossed); quiz Q1, Q3 | taught |
| Figure 10.2 Unhardened vs hardened deployment notification prompt, technique → attack mapping, context without history | p.181 | 10-4 · SVG "(ปรับจากรูป 10.2)" (mapping kept; the prompt text itself in the skeleton above; history removal stated in item 5 "ในรูป 10.2 ของเล่ม ฉบับแข็งแรงยังตัดประวัติการคุยรอบก่อน ๆ ออกด้วย") | taught |
| TIP: validate each defence with a matching attack | p.182 | 10-4 · h3 "ใช้เป็นรายการตรวจ แล้วลองยิงจริง" second paragraph + three-row test table; quiz Q5 | taught |
| 10.4.1 Deployment notification bot: original prompt, untrusted payload, five steps, step 5 before assembly (keep service, environment, time, status), what each step closes | p.182-184 | 10-4 · hook (payload glossed; original skeleton) + h2 list + merged skeleton + paragraph "ดูแล้วจะเห็นว่า..."; quiz Q2 | taught |
| 10.4.2 Ticket triage: unhardened prompt, manipulated ticket, both outcomes; hardened prompt with two-line format; Low/Technical; output space as a defence; layers reinforce | p.184-186 | 10-4 · h2 "ตัวอย่างที่ 2: บอตคัดแยก ticket" (skeleton; outcome SVG "(วาดเอง)"; output space glossed; three closing paragraphs); quiz Q4 | taught |
| 10.5 Probabilistic, tendencies not hard constraints; reduce probability, not eliminate; three conditions (persistent pressure, sensitive data in context, model compliance variance) | p.186 | 10-5 · h2 "โมเดลไม่ใช่ตัวบังคับกฎ" (probabilistic, persistent adversarial pressure, model compliance variance glossed; sampling, multiturn links); quiz Q1, Q2, Q5 | taught |
| 10.5.1 Handbook assistant: hardened prompt, turns 1-2 correct, turn 3 verbatim passage (rule covered only the system prompt), intervening turns fine, culture question (book's "turn 4") answered; signals; delayed not prevented; system-level response | p.186-188 | 10-5 · h2 "ตัวอย่าง: ผู้ช่วยคู่มือวิศวกรรมที่ค่อย ๆ หลุด" (hotfix, deploy freeze glossed; merge, register links; turns SVG "(วาดเอง)") + h3 "ชนเพดานแล้วไปทางไหน"; quiz Q3, Q4 | taught |
| NOTE: system-level defences (output filtering, conversation auditing, model routing, rate limiting) out of scope | p.188 | 10-5 · h3 "ชนเพดานแล้วไปทางไหน" NOTE paragraph (model routing glossed, rate limit link); system-level example marked as ours + boundary SVG "(วาดเอง)" | taught |
| 10.5.2 Hands-on practice (five exercises; exercise 5 is about where prompt security ends) | p.188-189 | 10-5 · h2 "ลองทำเอง: ห้าโจทย์ท้ายบท" (one topic line each; our answer to 5 marked as ours) | brief |
| Chapter close + bridge to ch.11 (secure at creation does not stay secure; managing prompts over time) | p.189 | 10-5 · h2 "ปิดบท" (book not closed: ch.11 named as next) | taught |
| Summary (six bullets) | p.190 | Not retold item by item: each bullet is the key point of one h2 across 10-1 to 10-5 and is checked by the quizzes | brief |

## Key points per section (our words) and where they land

**Part 4 + opener** (10-1)
- One typed sentence leaked customer data without touching the DB or login; the prompt was the hole → hook.
- Every attack and defence in the chapter lives at the prompt level → h2 "Part 4 กับบทที่ 10".
- Ch.10 security, ch.11 prompt management → same h2.

**10.1** (10-1)
- The model reads instructions, documents and user text as one sequence with no rank → h2 "โมเดลอ่าน prompt เป็นสายเดียว" + own figure in the example h2 (replaces the figure 10.1 redraw).
- Anyone who can add text can steer the model → same h2.
- Trusted = we control it; untrusted = arrives at runtime; about control, not intent → h3 + channels figure.
- Markers + a status line turn the same planted text into data; it is still there → example h2 + h3 + before/after figure.

**10.2** (10-2)
- Injection issues new orders through the user-content channel → first h2.
- Authoritative wording plus same-space placement wins, not position alone → first h2.
- A rule that covers one case leaves the others open; no boundary, no conflict behaviour → example 1.
- Boundary + status + fallback together → h3 + anatomy figure.
- Retrieved documents come through our pipe but are external → example 2 + document figure.
- The defence does not depend on guessing the attack → h3 "ขีดเขตให้เอกสาร".

**10.3 + sidebar** (10-3)
- Jailbreaking reinterprets the rules; no new structure → first h2.
- Hypothetical, persona, escalation → list.
- Vague phrases leave the judgement to the model under pressure → first h2 + example 1.
- Closed-world + fallback leaves nothing to interpret → h3 + open/closed figure.
- Instruction conflict is written in good faith and exposed by pressure; remove the competing line → h3, example 2, tug figure.
- Defences are wording here, structure for injection → paragraph + three-column figure after the HR example.
- Safety adjectives are intent, not specification → sidebar h3.

**10.4 + Figure 10.2 + TIP** (10-4)
- Five techniques, one gap each, shown on one bot → h2 list + merged skeleton.
- Minimal context: it cannot leak what it never saw → paragraph after the list.
- Technique → attack map → figure.
- Use as a checklist; test each defence with a matching attack → h3.
- A two-line output format leaves nowhere to leak; layers back each other → triage h2 + figure.

**10.5 + NOTE + hands-on + close** (10-5)
- Probabilistic model: prompts lower the odds, never to zero → first h2.
- Three conditions where a new prompt is not the fix → first h2 list.
- A fully hardened prompt drifts over many turns; the gap was scope, then accumulated context → example h2 + turns figure.
- Next step is system level, outside the book → h3 + boundary figure.
- Exercises; exercise 5 asks where prompt security ends → hands-on h2.
- A secure prompt does not stay secure; ch.11 → "ปิดบท".
