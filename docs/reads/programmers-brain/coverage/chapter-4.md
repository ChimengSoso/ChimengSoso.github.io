# Coverage map · The Programmer's Brain · Chapter 4 "How to read complex code"

Book pages p.46-63 (PDF page = book page + 26). Titles and page ranges only, no book text.
Episodes: `chapter-4-1` (opening, 4.1-4.1.2), `chapter-4-2` (4.2-4.2.3), `chapter-4-3` (4.3, 4.3.1), `chapter-4-4` (4.3.2), `chapter-4-5` (4.3.3, Exercise 4.2, summary).
All code and exercises are ours and were run (Python 3.13, Node 22). The order inside each episode follows our own case, not the book.
"Cognitive load" has one meaning in all five episodes: what the task demands of working memory. The book words it more loosely; 4-1 says so.
Status: filled 2026-12-22 by the writer. 15 rows: 15 taught, 0 skipped. Rechecked by the fixer the same day (4-4 split in two).

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opening (third kind of confusion, no plan for hard code, the ceiling of chunks and syntax, three techniques) | p.46-47 | 4-1 · opening, h2 "ทำไมอ่านซ้ำแล้วยังได้เท่าเดิม", end of h2 "แบบฝึก" (three aids) | taught |
| 4.1 Why it's hard to understand complex code (the urge to write values down, the library call named with p.47 beside our MAX_GAP case, working memory as processor) | p.47-48 | 4-1 · h2 "ทำไมอ่านซ้ำแล้วยังได้เท่าเดิม"; h3 "ถือไว้ กับ เอามาคิด" | taught |
| 4.1.1 What's the difference between working memory and STM? | p.48 | 4-1 · h2 "นับของที่ต้องถือ" + SVG (วาดเอง), h3 "ถือไว้ กับ เอามาคิด"; load in h2 "ฟังก์ชันเดิม แต่เหนื่อยกว่าเดิม" | taught |
| 4.1.2 Types of cognitive load as they relate to programming (intrinsic, extraneous, germane) | p.49-50 | 4-1 · h2 "ฟังก์ชันเดิม แต่เหนื่อยกว่าเดิม", h3 "ส่วนเกินของแต่ละคนไม่เท่ากัน" + SVG (วาดเอง); germane is only named, as in the book | taught |
| Exercise 4.1 | p.50-51 | 4-1 · h2 "แบบฝึก: หนักเพราะโจทย์ หรือหนักเพราะวิธีเขียน" | taught |
| 4.2 Techniques to reduce cognitive load | p.51 | 4-1 · end of h2 "แบบฝึก"; 4-2 · last paragraph; 4-5 · h2 "สองแผ่น ตอบคนละคำถาม" + SVG (วาดเอง) | taught |
| 4.2.1 Refactoring (definition, cognitive, reverse, inlining, order of methods, easier to maintain but harder to read now, branch) | p.51-52 | 4-2 · h2 "ฟังก์ชันที่ชื่อไม่บอกอะไร" + SVG (วาดเอง), h2 "แบบนี้โค้ดแย่ลงหรือเปล่า", h2 "ทำบน branch ที่ตั้งใจจะทิ้ง" + SVG (วาดเอง) | taught |
| 4.2.2 Replacing unfamiliar language constructs (lambdas, list comprehensions, ternary operators) | p.52-55 | 4-2 · h2 "แปลเฉพาะท่าที่ขวาง" (one h3 each, and "จะเลือกแปลท่าไหน"); the objection "shorter is always more readable" in h2 "แบบนี้โค้ดแย่ลงหรือเปล่า", reverting in h2 "ทำบน branch ที่ตั้งใจจะทิ้ง" | taught |
| 4.2.3 Code synonyms are great additions to a flashcard deck | p.55-56 | 4-2 · h2 "ท่าที่ต้องแปล ทำเป็นแฟลชการ์ด" with a rewrite exercise | taught |
| 4.3 Marking dependencies / memory aids for working memory (two ways structure overloads) | p.56 | 4-3 · opening + SVG (วาดเอง), h2 "อ่านไปด้วย หาทางไปด้วย" | taught |
| 4.3.1 Creating a dependency graph (six steps, three pen colours, using it) | p.56-59 | 4-3 · h2 "ปากกาสามสี สีละสองจังหวะ" + 2 SVG (วาดเอง), h2 "อ่านอีกรอบ คราวนี้ตามเส้น" | taught |
| 4.3.2 Using a state table (four steps, what a row is, tracing, skipping variables, second read) | p.59-60 | 4-4 · h2 "เส้นมีครบ แต่ยังตอบไม่ได้", h2 "ทำตารางรอบเช้าด้วยกัน", h2 "รอบสองไม่ต้องคิดเลขแล้ว" | taught |
| Box on Python Tutor, with the 2017 study | p.60-61 | 4-4 · h2 "ให้เครื่องวาดให้ก็ได้" + SVG (วาดเอง) | taught |
| 4.3.3 Combining dependency graphs and state tables | p.61 | 4-5 · h2 "สองแผ่น ตอบคนละคำถาม", h2 "แบบฝึก: ใช้สองแผ่นพร้อมกัน" | taught |
| Exercise 4.2 | p.61-62 | 4-5 · h2 "เส้นที่วนกลับมาหาตัวเอง" + SVG, h2 "เรียกหนึ่งครั้ง เปิดหนึ่งแถว" + SVG (self-calling function, worked, then `count_cards`, then `split`, two self-calls and no return value), h2 "แบบฝึก: ใช้สองแผ่นพร้อมกัน" (`boxes.mjs`, both aids); table only: 4-4 · h2 "แบบฝึก: เพื่อนเก่าจากตอน 4.1" | taught |

## Summary points (p.62-63)

1. Cognitive load and its limit: 4-1 "นับของที่ต้องถือ", "ฟังก์ชันเดิม".
2. Two types matter for reading, and extraneous load has two causes: 4-1 "ส่วนเกินของแต่ละคนไม่เท่ากัน".
3. Refactoring lowers extraneous load: 4-2.
4. Dependency graph for connected code: 4-3.
5. State table for calculations: 4-4, and with the graph in 4-5.

## Studies and named people

- John Sweller: 4-1 (no year or numbers in the book, none given). Philip Guo: 4-4. Karnalim and Ayub 2017: 4-4 (no numbers in the book, none given).

## Ours, not in the book

- 4-1: the test question "if rewritten as well as possible, is it gone?". 4-2: comparing both versions by running them, practising the card both ways. 4-3: the memory line "circle first, then draw" (the three pen colours are the book's, steps 3 and 5, p.57-58), the checks, thin lines for related names, what to print from a long file. 4-4: leaving out variables that never change. 4-5: the whole method for a function that calls itself, graph and table (the book only sets the exercise). One labelled passage on AI tools in 4-2 and 4-4.
