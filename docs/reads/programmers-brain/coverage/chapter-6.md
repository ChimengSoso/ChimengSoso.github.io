# Coverage map · The Programmer's Brain · Chapter 6 "Getting better at solving programming problems"

Book pages p.91-109 (PDF page = book page + 26). Titles and page ranges only, no book text.
Episodes: `chapter-6-1` (opening, 6.1, 6.1.1), `chapter-6-2` (6.2-6.2.2), `chapter-6-3` (6.2.3, working memory half), `chapter-6-4` (6.2.3, LTM half), `chapter-6-5` (6.3-6.3.3, 6.5.2), `chapter-6-6` (6.4, 6.5, 6.5.1, summary).
All code and exercises are ours and were run (Python 3.13, Node 22, Perl 5.38). The order inside each episode follows our own case, not the book.
The three words stay apart: mental model = ภาพในหัว, notional machine = notional machine, schema = โครงความรู้ (tables in 6-5 and 6-6, one paragraph in 6-4). A notional machine is judged by "right at the level it speaks at, may be incomplete"; a mental model is what one person believes, may be wrong. Never split them by inside or outside the head.
Status: filled 2026-12-22 by the writer. 23 rows: 23 taught, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opening (design factors, chapter plan, level of detail) | p.91-92 | 6-1 · h2 "แล้วแอปจะเก็บผลแข่งแบบไหนดี"; level of detail in the paragraphs before the quiz | taught |
| 6.1 Using models to think about code | p.92 | 6-1 · h2 "ของบนกระดาษแผ่นนั้นมีชื่อเรียก" | taught |
| 6.1.1 The benefits of using models (two benefits plus the LTM effect, counted as three by us; table and graph of ch 4) | p.92-93 | 6-1 · h2 "ของบนกระดาษแผ่นนั้นมีชื่อเรียก" (three-item list) | taught |
| Not all models are equally helpful (binary halving, two models of one puzzle, APL and Java) | p.93-94 | 6-1 · h2 "นับคนละอย่าง ได้คำตอบเดียวกัน" + SVG (วาดเอง), h2 "ภาษาที่ใช้ก็เลือกให้เราด้วย"; the book puzzle is not retold | taught |
| 6.2 Mental models (definition, Craik, tree and files, untrue but useful, optimised code) | p.94-95 | 6-2 · h2 "คำตอบแรกมาจากไหน" + SVG (วาดเอง), h2 "ผิดได้ แล้วจะเก็บไว้ทำไม"; the tree in 6-4 · h2 "หกข้อความ ถูกนับเรียงยังไง" | taught |
| Exercise 6.1 | p.95 | 6-2 · exercise "ภาพที่คุณใช้สัปดาห์นี้" | taught |
| 6.2.1 Examining mental models, Table 6.1 (five traits) | p.96 | 6-2 · h2 "ภาพในหัวมีนิสัยห้าอย่าง"; simpler than reality in h2 "ผิดได้ แล้วจะเก็บไว้ทำไม" | taught |
| 6.2.2 Learning new mental models (old one stays, load, pointers, async) | p.97 | 6-2 · h2 "เรียนของใหม่แล้ว ของเก่าไปไหน" with our own everyday example | taught |
| Exercise 6.2 | p.97 | 6-2 · exercise "สองภาพของลูป" | taught |
| 6.2.3 opening (where they live, 1983) | p.98 | 6-3 · end of h2 "ทำไมวาดแล้วคิดง่ายขึ้น"; 1983 and the gap of almost 40 years in 6-4 · h2 "เก็บไว้ก่อน ดึงมาใช้ทีหลัง" | taught |
| Mental models in working memory (Johnson-Laird) | p.98-99 | 6-3 · task and scoring in h2 "เลือกโต๊ะให้ตรงกับที่ฟัง", ranking in h2 "ทำไมวาดแล้วคิดง่ายขึ้น"; not returning to the code in h3 "ปิดโค้ด แล้วถามภาพ" | taught |
| Concrete models work better (88 and 58) | p.99 | 6-3 · opening + SVG (วาดเอง), h2 "เลือกโต๊ะให้ตรงกับที่ฟัง" | taught |
| Creating models of source code in the working memory (three steps, five questions) | p.99-100 | 6-3 · h2 "ให้โค้ดบอกว่าภาพไหนถูก" + SVG (วาดเอง), h2 "คำถามที่ภาพตอบไม่ได้", h2 "ทำกับโค้ดของคุณ" (the five questions as one walk through a teacher's day) | taught |
| Mental models in LTM (Gentner and Stevens, generic models, like schemata) | p.100-101 | 6-4 · opening, h2 "หกข้อความ ถูกนับเรียงยังไง", h2 "เก็บไว้ก่อน ดึงมาใช้ทีหลัง" | taught |
| Creating models of source code in the LTM (second kind of flashcard, which models, two uses, roles) | p.101 | 6-4 · h2 "ติดอยู่ ลองเปิดการ์ดทีละใบ" + SVG (วาดเอง), h2 "หลังการ์ดเขียนอะไร" + SVG (วาดเอง) | taught |
| Exercise 6.3 | p.102 | 6-4 · exercise "กองแรกของคุณ" and the team line after it | taught |
| Both in LTM and working memory (1990s, footnote 1) | p.102 | 6-4 · h2 "ภาพในหัวอยู่ในความจำไหน" | taught |
| 6.3, 6.3.1 Notional machines (effects, name, Java and Python references, difference from a mental model) | p.102-103 | 6-5 · opening, h2 "คำตอบอยู่ตรงที่ถูกซ่อน" + SVG (วาดเอง), h2 "เครื่องที่คุณเพิ่งไล่ตามมีชื่อ", h2 "แล้วมันต่างจากภาพในหัวยังไง" | taught |
| 6.3.2 Examples (du Boulay, Logo, state, substitution) | p.103-104 | 6-5 · h2 "แล้วตอนคิดเลข เครื่องทำแบบเราไหม" + SVG (วาดเอง), h2 "คนงานในเครื่องมีกี่คน" | taught |
| 6.3.3 Different levels, Exercise 6.4 | p.105 | 6-5 · h2 "จะมองลึกแค่ไหน" and its exercise; stack of papers in h2 "แล้วตอนคิดเลข เครื่องทำแบบเราไหม" | taught |
| 6.4, 6.4.1 Notional machines and language, expanding sets, Exercise 6.5 | p.106-107 | 6-6 · h2 "เราพูดคำเปรียบอยู่ทั้งวัน", h3 "บางคำต่อเติมได้ ไม่ต้องทิ้งของเก่า" | taught |
| 6.4.2 Conflicting mental models (NEMO study), Exercise 6.6 | p.107-108 | 6-6 · h2 "คำว่ากล่องพาไปเอง" + SVG (วาดเอง), h2 "กล่องหรือป้ายชื่อดี", h2 "แล้วยังควรใช้คำเปรียบไหม"; exercise step 3 | taught |
| 6.5, 6.5.1 Schemata, 6.5.2 Semantics | p.108-109 | 6-6 · h2 "ทำไมคำเปรียบถึงช่วย"; semantics in 6-5 · h2 "แล้วมันต่างจากภาพในหัวยังไง" | taught |

## Summary points (p.109)
Representation: 6-1. Mental models, several at once: 6-2. Notional machines: 6-5. They borrow schemata: 6-6 "ทำไมคำเปรียบถึงช่วย". They may add up or clash: 6-6 "กล่องหรือป้ายชื่อดี". Together in 6-6, last h2.

## Studies and named people
Craik 1943, Gentner 2002: 6-2. Johnson-Laird 1983 (no participant count or year of the experiment in the book, none given): 6-3. Gentner and Stevens 1983, the gap since Craik, Johnson-Laird and Khemlani: 6-4. du Boulay, Papert, Solomon: 6-5. NEMO 2017, 496 people (no scores in the book, 6-6 says so).

## Ours, not in the book
6-1: 37 players, SQL and Python pair, hours of a teacher. 6-2: sendAll, the evening, the minified file (line 1, column 168), summer, "when does each picture predict wrong". 6-3: room.py, numbers on the lines, "stop after three right answers". 6-4: Perl and its counting order, cache, laundry machine, two cards for a queue, act(), sorting the cards by question (queue, cache, adapter added by us). 6-5: the real bytecode, the shared word list, two files that separate language from interpreter, what each level asks and hides, the three sentences over 12 months, counting the workers, how we read two unclear places in the book. 6-6: three snippets for box and label, the lockers, the queue ticket, the chat words, the three-word table. One labelled passage on AI tools, in 6-3.

## Added by the depth check (2026-12-22)

- 6-1: a language with few representations helps or blocks. 6-2: the document on a disk as a model that improves. 6-3: the two ways a small local model helps. 6-5: the worker's ears, hands and mouth, how far du Boulay extended it, his meaning of notional machine. 6-6: the traveller and the stack of boxes step by step, a real object the listener does not know.
