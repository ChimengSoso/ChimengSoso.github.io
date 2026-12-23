# Coverage map · A Philosophy of Software Design (2nd ed.) · Chapter 5 "Information Hiding (and Leakage)"

No printed page numbers: refs are section numbers. Topics only, no book text.
Episodes: `chapter-5-1` (opening, 5.1, 5.2, half of 5.10), `chapter-5-2` (5.3-5.5, half of 5.10), `chapter-5-3` (5.6-5.9). About 5 / 4 / 5 min.
Status: filled 2026-12-22 by the writer, updated the same day by the fixer after the panel and by the depth check. Not built yet.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| Opening: hiding as a way to deep modules | บท 5 · เปิดบท | 5-1 · h2 "ซ่อนอะไรได้อีก", last paragraph (two drafts compared) | taught |
| 5.1 What hiding is; data structures and algorithms | Section 5.1 | same h2, first paragraph | taught |
| 5.1 Low-level details and high-level assumptions | Section 5.1 | same h2 (cage numbers; one pet per cage) | taught |
| 5.1 Examples of hideable things | Section 5.1 | same h2 (TCP only) | brief |
| 5.1 B-tree example | Section 5.1 | none | skipped: same idea as the cage class, needs terms the book has not taught |
| 5.1 Gain: simpler outside, less cognitive load | Section 5.1 | same h2, last paragraph | taught |
| 5.1 Gain: easier to evolve | Section 5.1 | 5-1 · h2 "ถามเรื่องบันได ไม่ต้องถามเรื่องเลข" (one line changed) + TCP | taught |
| 5.1 Ask what a new module can hide | Section 5.1 | 5-1 · h2 "ลองหาประตูหลังในโค้ดของคุณ" | taught |
| 5.1 private is not hiding; getter and setter | Section 5.1 | 5-1 · h2 "เป็น private แล้ว ทำไมยังรั่ว" + quiz 2 | taught |
| 5.1 Total and partial hiding | Section 5.1 | 5-1 · h2 "ซ่อนอะไรได้อีก"; again in 5-3 (defaults) | taught |
| 5.1 Footnote 1, Parnas | Section 5.1 | same h2, expander | expander |
| 5.2 Leakage: one decision in several modules | Section 5.2 | 5-1 · h2 "ใครรู้บ้างว่ากรงเลขคี่อยู่ชั้นล่าง" + figure | taught |
| 5.2 Back door, worse than the interface | Section 5.2 | same h2 + quote, quiz 1 | taught |
| 5.2 Leakage through the interface; what an interface shows has leaked | Section 5.2 | 5-1 · h2 "ใครรู้บ้าง..." (what it looks like), h2 "เป็น private แล้ว ทำไมยังรั่ว", last paragraph (the rule) | taught |
| Red flag: Information Leakage | box in 5.3, topic of 5.2 | 5-1 · h2 "ใครรู้บ้าง..." | taught |
| 5.2 Guiding question; merge; extract; condition | Section 5.2 | 5-1 · h2 "ถามเรื่องบันได ไม่ต้องถามเรื่องเลข" + quiz 3 | taught |
| 5.3 Temporal decomposition: what, why it leaks, why easy to fall into | Section 5.3 | 5-2 · h2 "วันแรกต้องรู้เรื่องของวันสุดท้าย" | taught |
| 5.3 One class used in several phases | Section 5.3 | 5-2 · h2 "แบ่งตามเรื่องที่ต้องรู้" + figure | taught |
| 5.3 Order still matters; when a split by stage is fine | Section 5.3 | same h2 + quiz 1 | taught |
| 5.3 Split by knowledge | Section 5.3 | same h2 + quote, quiz 2 | taught |
| 5.4 Setting: student web servers | Section 5.4 | 5-2 · h2 "วันแรกต้องรู้เรื่องของวันสุดท้าย" | brief |
| 5.4 Figure 5.1 | Section 5.4 | none | skipped: an HTTP sample; our own case needs no message format |
| Red flag: Temporal Decomposition | box in 5.4 | 5-2 · h2 "วันแรกต้องรู้เรื่องของวันสุดท้าย" | taught |
| 5.5 Too many classes; reader and parser team | Section 5.5 | 5-2 · h2 "วันแรกต้องรู้..." (the team) and h2 "คลาสใหญ่ขึ้น คนเรียกเหนื่อยน้อยลง" (most common mistake) | taught |
| 5.5 Two reasons a larger class hides better | Section 5.5 | 5-2 · h2 "คลาสใหญ่ขึ้น คนเรียกเหนื่อยน้อยลง" (7 calls to 3; 9 and 10 lines to 12, counted by script; deeper than either old class) + quiz 3 | taught |
| 5.5 Taking it too far (chapter 9) | Section 5.5 | same h2, last paragraph | taught |
| 5.6 Good choices: two places merged, values decoded | Section 5.6 | 5-3 · h2 "จอที่ลบข้าวตูออกจากกรง", last paragraph (the question to ask, one credited line on the students) | taught |
| 5.6 Returning the internal collection, three costs | Section 5.6 | 5-3 · h2 "จอที่ลบข้าวตูออกจากกรง" + quiz 1 | taught |
| 5.6 Value by name; typed value; errors | Section 5.6 | same h2 (`cage_of`, code shown; number ready for `needs_ladder` instead of parsing the cage tag; KeyError in the docstring) | taught |
| 5.7 Inadequate defaults; version and date | Section 5.7 | 5-3 · h2 "รูปมื้อเที่ยงส่งไปผิดบ้าน" | taught |
| 5.7 Common case simple; default as partial hiding; right thing unasked | Section 5.7 | same h2 + quote, quiz 2 | taught |
| 5.7 Java buffering | Section 5.7 | same h2, one line | brief |
| Red flag: Overexposure | box in 5.7 | same h2 | taught |
| 5.8 Private methods that own something; fewer uses per variable; limit | Section 5.8 | 5-3 · h2 "ในคลาสเดียวก็ซ่อนกันได้" | taught |
| 5.9 Do not hide what is needed; settings; self-adjusting; balance | Section 5.9 | 5-3 · h2 "กล้องที่ซ่อนมากไป" + figure, quiz 3 | taught |
| 5.10 More hidden, deeper; little hidden, shallow | Section 5.10 | 5-1 · h2 "ซ่อนอะไรได้อีก", last two paragraphs (first draft shallow either way, second deep) | taught |
| 5.10 List the knowledge, give each module a few | Section 5.10 | 5-2 · h2 "เริ่มจากรายการความรู้" | taught |
