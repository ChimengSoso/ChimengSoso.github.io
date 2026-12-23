# Coverage map · A Philosophy of Software Design (2nd ed.) · Chapter 13 "Comments Should Describe Things that Aren't Obvious from the Code"

No printed page numbers: refs are section numbers. Topics only, no book text. B numbers = ideas in the unit's digest.
Episodes: `chapter-13-1` (opening, 13.1, 13.2), `chapter-13-2` (13.3, locals of 13.6), `chapter-13-3` (13.4, 13.6), `chapter-13-4` (13.5, 13.9), `chapter-13-5` (13.7, 13.8). About 4 min each.
Status: filled 2026-12-22 by the writer. Updated the same day by the fixer, after fix round 2 and after the depth check.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| B1, B5-B8 Why comments, the bar to reach | บท 13 · เปิดบท | 13-1 · h2 "ต้องเขียนตรงไหนบ้าง", last paragraph | brief: chapter 12 taught it |
| B2, B3, B4, B9 The rule, three kinds of hidden things, other level | บท 13 · เปิดบท | 13-1 · h2 "เรื่องที่โค้ดไม่บอก" + quote | taught |
| B10-B14 Conventions | Section 13.1 | 13-1 · h2 "ตกลงกันก่อนว่าเขียนแบบไหน" + quiz 3 | taught |
| B15-B18, B21 Four kinds | Section 13.1 | 13-1 · h2 "ต้องเขียนตรงไหนบ้าง" + figure | taught |
| B19, B20 The standard and its exception | Section 13.1 | same h2, under the figure | taught |
| B22, B25-B28 Repeats the code, the stranger test, the red flag | Section 13.2 | 13-1 · h2 "คอมเมนต์ที่อ่านชื่อให้ฟังอีกรอบ" | taught |
| B23, B24 Line by line; delete or improve | Section 13.2 | 13-1 · h2 "ลบ เขียนใหม่ หรือเก็บไว้" + quiz 2 | taught |
| B29-B31 Open questions, other words, what is added | Section 13.2 | 13-1 · h2 "เริ่มจากห้ามใช้คำในชื่อ" + quiz 1; explaining the term: expander of "ลบ เขียนใหม่ หรือเก็บไว้" | taught |
| B32-B35 Three levels; declarations | Section 13.3 | 13-2 · h2 "คอมเมนต์สามระดับ" + figure | taught |
| B36, B38, B43, B44 Unit, None, vagueness, "current" | Section 13.3 | 13-2 · h2 "คำว่า 'ปัจจุบัน'" + quiz 2 | taught |
| B37, B39, B40 Limits, who closes, invariant | Section 13.3 | 13-2 · h2 "อีกสามเรื่องที่ชื่อกับชนิดไม่บอก" | taught |
| B41, B42 "It is in the code"; which code | Section 13.3 | 13-2 · h2 "ก็หาดูในโค้ดได้" | taught |
| B45 Mappings, missing entry (key, value, meaning of a gap) | Section 13.3 | 13-2 · h2 "ไม่มีชื่อในนี้ แปลว่าอะไร" (key and value are in the comment itself) + quiz 1 | taught |
| B46 Better name in the same go | Section 13.3 | 13-2 · h2 "คำว่า 'ปัจจุบัน'", last paragraph (`weight_kg`) | taught |
| B47-B49 Nouns, not verbs | Section 13.3 | 13-2 · h2 "บอกว่ามันคืออะไร อย่าบอกว่าใครทำอะไรกับมัน" + quote | taught |
| B50-B52 Local variables | Section 13.6 | 13-2 · h2 "ตัวแปรในเมธอดต้องเขียนด้วยไหม" + quiz 3 | taught |
| B54, B55, B57 Purpose in one sentence; a yardstick | Section 13.4 | 13-3 · h2 "ประโยคเดียวที่ทำให้เห็นบั๊ก" + figure (slots, intended rows, printed rows), exercise, quiz 1 | taught |
| B53, B56, B61, B65 The sentence explains the lines; what, not how | Sections 13.4, 13.6 | 13-3 · h2 "บอกว่าทำอะไร ส่วนทำยังไงดูจากโค้ด" | taught; B56 in one credited sentence, its limit as "เกือบทุกบรรทัด" |
| B58-B60 Harder; three questions; taking distance | Section 13.4 | 13-3 · h2 "เขียนประโยคแบบนี้ยังไง" + quote | taught; B60 in two sentences from our case |
| B62, B63 How we get here | Section 13.4 | 13-3 · h2 "มาถึงบรรทัดนี้ได้ยังไง" | taught |
| B70-B72 Why; bug fixes; the ticket number | Section 13.6 | 13-3 · h2 "บรรทัดที่ดูเหมือนไม่ได้ทำอะไร" + quiz 2 | taught |
| B64, B66-B69 Most need none; block titles; one round | Section 13.6 | 13-3 · h2 "ข้างในต้องมีคอมเมนต์ทุกเมธอดไหม" + quiz 3 | taught |
| B74, B75, B98-B100 Two readers, the red flag, move the inside | Section 13.5 | 13-4 · h2 "เขียนให้ใครอ่าน" + figure (caller, maintainer), quiz 2 | taught; the book's isReady sample is not named |
| B87, B92 Sort the facts; recovered failures | Sections 13.5, 13.9 | 13-4 · h2 "ปุ่มพิมพ์ซ้ำ ต้องรู้อะไรบ้าง" (four facts of our own about `reprint`) + quiz 1 | taught |
| B88, B91 Inside form; speed | Section 13.9 | same h2: fact 2 (how the text is kept); last paragraph (speed, one credited sentence) | taught through our case; the book's five questions are not retold |
| B89 A rule that shapes the result | Section 13.9 | 13-4 · h2 "เขียนใหม่ให้คนเรียก" (the 32-character rule) | taught |
| B90 What the class itself should not know | Section 13.9 | 13-4 · h2 "ถ้าเขียนไม่ได้ ให้สงสัยโค้ด" (bytes per write) | taught |
| B101 The missing duty | Section 13.5 | 13-4 · h2 "เขียนใหม่ให้คนเรียก" | taught |
| B80-B86 What a method comment holds | Section 13.5 | 13-4 · h2 "เช็กให้ครบก่อนปิดไฟล์" | taught; the book's own special case is left out (chapter 10 taught it) |
| B77-B79, B93-B97 The class comment | Section 13.5 | 13-4 · h2 "จอใบเสร็จใช้ Labels ได้ไหม" | taught; the find-the-faults exercise is replaced by one question the class comment has to answer |
| B73, B76 Comments describe abstractions; hard to write means shallow | Section 13.5 | 13-4 · h2 "ถ้าเขียนไม่ได้ ให้สงสัยโค้ด" + quote, quiz 3 | taught |
| B102-B104, B107 Facts of several modules | Section 13.7 | 13-5 · h2 "กฎที่ไม่มีไฟล์ไหนเป็นเจ้าของ" + last paragraph of "บางเรื่องไม่ต้องถึงไฟล์กลาง" | taught |
| B108, B109 Copies, one file | Section 13.7 | 13-5 · h2 "ทำไมแพทถึงไม่เจอ" + figure | taught |
| B105, B106 The spot everyone passes, close to the line that changes | Section 13.7 | 13-5 · h2 "บางเรื่องไม่ต้องถึงไฟล์กลาง" + figure, quiz 1 | taught |
| B110-B113 Central notes, pointers, the price | Section 13.7 | 13-5 · h2 "ไฟล์กลาง กับบรรทัดที่ชี้ไปหา"; figure under the next h2; quiz 3 | taught |
| B114-B118 The goal; who decides what is obvious | Section 13.8 | 13-5 · h2 "คนอ่านบอกว่าไม่ชัด ก็คือไม่ชัด" + quote, quiz 2 | taught |
