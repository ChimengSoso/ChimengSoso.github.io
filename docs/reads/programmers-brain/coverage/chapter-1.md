# Coverage map · The Programmer's Brain · Chapter 1 "Decoding your confusion while coding"

Book pages p.3-12 (PDF page = book page + 26). Titles and page ranges only, no book text.
Episodes: `chapter-1-1` (Part 1 intro, opening, 1.1), `chapter-1-2` (1.2), `chapter-1-3` (LTM/STM blend from 1.2.2, 1.3, Exercise 1.1, Summary).
All code is ours and was run (Python 3.13, Node 22, Dyalog APL on TryAPL). The book's own programs and anecdotes are not reused.
Status: filled 2026-12-22 by the writer, locations updated the same day by the fixer. 14 rows: 14 taught, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Part 1 intro (reading code is central, seldom taught; who the book is for) | before p.3 | 1-1 · second intro paragraph | taught |
| Chapter opening (confusion is normal, when it appears, name the kind) | p.3-4 | 1-1 · h2 "งงได้ แต่อย่าอยู่ตรงนั้นนาน" | taught |
| 1.1 Different kinds of confusion in code (same task, three languages, look first) | p.4 | 1-1 · h2 "งานเดียวกัน เขียนสามแบบ" (warm-up on our longest-streak task) | taught |
| 1.1.1 Lack of knowledge | p.5 | 1-1 · h2 "โค้ด ค" | taught |
| 1.1.2 Lack of information | p.5 | 1-1 · h2 "โค้ด ข" + SVG (วาดเอง) | taught |
| 1.1.3 Lack of processing power (and the recap of the three kinds) | p.6 | 1-1 · h2 "โค้ด ก" + trace table; recap in "โค้ด ข" (what นนท์ carries between two files), "โค้ด ค" and h2 "สองคำถามที่แยกได้" + SVG (วาดเอง) | taught |
| 1.2 Different cognitive processes that affect coding | p.6-7 | 1-2 · h2 "จับคู่ความงงกับความจำ" + SVG (วาดเอง); design, documents, new code: 1-3 · h2 "ตอนออกแบบก็เส้นทางเดียวกัน" | taught |
| 1.2.1 LTM and programming | p.7 | 1-2 · h2 "โค้ด ค: ของที่ต้องมีอยู่ในหัวก่อน" (one real line, git commit, APL reread) | taught |
| 1.2.2 STM and programming | p.7-8 | 1-2 · h2 "โค้ด ข: ของเมื่อกี้หายไปไหน"; LTM filling in for STM: 1-3 · intro + h2 "ตาอ่านอย่างหนึ่ง หัวบอกอีกอย่าง" | taught |
| 1.2.3 Working memory and programming (tracing, notes as a warning sign) | p.8-9 | 1-2 · h2 "โค้ด ก: คำตอบที่ไม่มีใครเขียนไว้" | taught |
| 1.3 + 1.3.1 Cognitive processes in collaboration, brief dissection, figure 1.2 | p.9-10 | 1-3 · h2 "หนึ่งความคิด ใช้ครบสามส่วน" + SVG (วาดเอง) | taught |
| 1.3.2 Cognitive processes regarding programming tasks | p.10 | 1-3 · h2 "ตอนออกแบบก็เส้นทางเดียวกัน" (design task; the bug report credited to the book in one line) | taught |
| Exercise 1.1 (three programs, eight questions) | p.10-12 | 1-3 · h2 "แบบฝึก: จับให้ได้ว่าใช้ส่วนไหน" (our programs, our answers) | taught |
| Summary (index off by one; new name searches LTM; ambiguous word) | p.12 | off by one: 1-2 · h2 "โค้ด ก"; new name and ambiguous word: 1-3 · h2 "หนึ่งความคิด ใช้ครบสามส่วน" | taught |

## Key points and where they land

- Each kind of confusion belongs to a different process; this chapter names, later chapters strengthen → 1-1 "งงได้".
- A guess from a name is not deep understanding; double cost of looking elsewhere → 1-1 "โค้ด ข".
- Missing knowledge can be language, algorithm or domain → 1-1 "โค้ด ค" list.
- More than one kind in one piece of code → 1-1 "สองคำถาม".
- Four kinds of programming content in LTM; LTM takes part in everything; different forms of remembering (ch.3) → 1-2 "โค้ด ค".
- STM size estimate, what it holds while reading, when it empties; LTM also works in the call example → 1-2 "โค้ด ข".
- Hard drive / RAM or cache / processor (p.7-9) → 1-2, each section and the final SVG.
- Processes also serve writing, design, documentation → 1-3 "ตอนออกแบบ".
- LTM lets us skip boilerplate; the misspelled-method trap credited in one line (p.8) → 1-3 "ตาอ่าน".
- LTM gives experiences and facts → 1-3 "ตอนออกแบบ"; the book's bug-report example credited in one line there.
- The book's three languages and the kind each stands for (p.4-6) → 1-1 "สองคำถาม". APL made for mathematics, hardly used today (p.4) → 1-1 "โค้ด ค". No need to be expert in the language (p.5) → 1-1 "โค้ด ข".
- Dyadic encode (p.7) and the two slips noted in the digest: not mentioned, they belong to the book's own listings.
