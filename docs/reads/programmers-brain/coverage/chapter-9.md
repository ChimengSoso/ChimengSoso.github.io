# Coverage map · The Programmer's Brain · Chapter 9 "Avoiding bad code and cognitive load: Two frameworks"

Book pages p.147-159 (PDF page = book page + 26). Titles and page ranges only, no book text.
Episodes: `chapter-9-1` (opening, 9.1, start of 9.1.1, 9.1.2), `chapter-9-2` (9.1.1, 11 smells and the studies), `chapter-9-3` (9.1.1, 11 smells, Exercises 9.1 and 9.2), `chapter-9-4` (9.2, 9.2.1, 9.2.4), `chapter-9-5` (end of 9.2.1, 9.2.2 up to fNIRS, Exercise 9.3), `chapter-9-6` (rest of 9.2.2, 9.2.3, 9.2.4, summary).
All code and exercises are ours; the code was run (Python 3.13, Node 22), except the fragments shown only as shapes (`...` bodies, one-line calls). The order inside each episode follows our own case.
"ภาระสมอง" keeps the meaning of chapter 4 (what the task demands). The book uses the word more loosely on p.147 and p.155.
Status: filled 2026-12-22 by the writer. 20 rows: 20 taught, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opening (from the reader to the writer, structure and content, payoff) | p.147-148 | 9-1 · h2 "คราวนี้เรานั่งฝั่งคนเขียน" | taught |
| 9.1 Code smells (definition, Fowler, how big is too big) | p.148 | 9-1 · h2 "โค้ดพวกนี้มีชื่อเรียก" | taught |
| 9.1.1 intro (cures, wider meaning of refactoring, 22 smells, levels) | p.148 | 9-1 · h3 "แล้วรักษายังไง"; 9-2 · end of h2 "ลองชี้ในโค้ดของคุณ" | taught |
| Table 9.1 (22 smells) | p.149-150 | 11 in 9-2, 11 in 9-3, see the list below | taught |
| 9.1.1 method level | p.150 | 9-2 · h2 "จังหวะที่ 1", "จังหวะที่ 2" | taught |
| 9.1.1 class level (God class grows, class too small, two origins) | p.150 | 9-2 · h2 "จังหวะที่ 1", end of h2 "จังหวะที่ 3" | taught |
| 9.1.1 codebase level | p.150-151 | 9-3 · opening and all h2 up to "คอมเมนต์ก็เป็น smell ได้" | taught |
| 9.1.1 impact (errors, change), footnotes 1-3 | p.151 | 9-2 · h2 "ทำงานได้ดีอยู่แล้ว จะไปยุ่งทำไม" | taught |
| Exercise 9.1 | p.151 | 9-3 · h2 "ใบบันทึกของโค้ดที่ทำให้คุณเหนื่อย" | taught |
| 9.1.2 opening (the link to the brain is the author's) | p.151-152 | 9-1 · h2 "โค้ดพวกนี้มีชื่อเรียก" | taught |
| 9.1.2 long parameter list, complex switch (capacity, chunks) | p.152 | 9-1 · h2 "เก้าค่าในวงเล็บเดียว" + SVG (วาดเอง) | taught |
| 9.1.2 God class, long method (names as handles) | p.152 | 9-1 · h2 "ท่อนยาวที่ไม่มีอะไรให้จับ" | taught |
| 9.1.2 code clones (wrong chunk) | p.153 | 9-1 · opening, h2 "เดือนต่อมา ยังเชื่อผิดอยู่" + SVG (วาดเอง) | taught |
| Exercise 9.2 | p.153 | 9-3 · h2 "ใบบันทึกของโค้ดที่ทำให้คุณเหนื่อย" | taught |
| 9.2 Bad names (structural and conceptual antipatterns) | p.153 | 9-4 · h2 "ทั้งหมดนี้เรียกว่าอะไร" | taught |
| 9.2.1 Linguistic antipatterns, Table 9.2, counts, LAPD box | p.154-155 | 9-4 · h2 "ผิดได้หกแบบ", "ทั้งหมดนี้เรียกว่าอะไร", "เจอบ่อยแค่ไหน", "ตรวจสิบชื่อในโค้ดของคุณ"; why measure at all: end of 9-5 | taught |
| 9.2.2 Paas Scale (Table 9.3), Exercise 9.3 | p.155-156 | 9-5 · opening, h2 "เลข 1 ถึง 9 มาจากไหน" + SVG (วาดเอง), criticism in the next h2 | taught |
| 9.2.2 eyes, skin, fMRI limits, EEG, fNIRS | p.156-157 | 9-5 · h2 from "เลข 7 ของนาย..." to "แปดวิธีในตารางเดียว" | taught |
| 9.2.2 fNIRS and programming (Nakagawa) · 9.2.3 (Fakhoury) | p.157-159 | 9-6 · h2 "จะเทียบสองฉบับให้แฟร์ยังไง" (design), "เรื่องที่คนบ่น แต่ยังไม่พบหลักฐาน", "เรื่องที่พบหลักฐาน คือชื่อ" + SVG (วาดเอง), "แล้วสามตอนเรื่อง smell เสียเปล่าหรือเปล่า" | taught |
| 9.2.4 Why names confuse (two likely causes, limits) · Summary | p.159 | 9-4 · h2 "ชื่อหลอกหัวเราได้สองทาง" + SVG (วาดเอง); 9-6 · h2 "บ่ายนี้ทำอะไรก่อน" | taught |

## The 22 smells

- 9-2 (11): large class, long method, switch statements · long parameter list, data clumps, primitive obsession · data class, middle man, speculative generality, lazy class · temporary field.
- 9-3 (11): shotgun surgery, divergent change, parallel inheritance, refused bequest · alternative classes with different interfaces, duplicated code · message chains, feature envy, incomplete library class, inappropriate intimacy · comments.
- Each has the book's meaning, our example and one check question in the table at the end of its episode. Table 9.1 words divergent change and shotgun surgery almost the same; the text says so and separates them with Fowler, Refactoring, 2nd ed., chapter 3.

## The six linguistic antipatterns and the measures

- Six: table in 9-4 · h2 "ผิดได้หกแบบ" (one method and one variable for each of: more, less, opposite).
- Eight measures: table in 9-5 (Paas Scale, blink rate, pupil size, skin temperature, sweat, EEG, fNIRS, fMRI). Where the book gives no direction (skin temperature, EEG, fMRI), the text says so; for sweat the sign is its presence. Device limits are in the table only.

## Studies and named people

- Fowler 1999: 9-1. Khomh, Shatnawi 2007, Cairo 2018: 9-2 (Khomh is named only for change proneness, because the footnotes on errors cite others). Arnaoudova: 9-4. Paas, Iqbal 2004: 9-5. Nakagawa 2014, Fakhoury 2018: 9-6.

## Ours, not in the book

- 9-1: smells as extraneous load. 9-2, 9-3: the sorting by moment, the check questions, most cures. 9-3: linking the other smells to a process. 9-4: vague against false names; the bases of the three counts, from the paper; the count in Python's own library; `setcheck.py`. 9-1: Kent Beck as the source of the term, from Fowler's own page. 9-5: the fingertip clip. 9-6: from the paper: who read which version, the size of each comparison (7, 8, 6), how many people found the bug; the jumping counter; the guess about why the two studies differ; the two-pass exercise. Labelled passages on AI tools in 9-1 and 9-4.

## Depth check, 22 Dec 2026

- 9-1: how a similar name starts the wrong chunk; classes as handles; a switch to trace (ours, the book gives no detail); a refactoring without a smell.
- 9-2 and 9-3: every one of the 22 smells now has code or a figure and a trace to look for in your own code. New code: polymorphism, data class seen from its users, temporary field in use, parallel inheritance, message chain across files, incomplete library class, inappropriate intimacy. 9-2: Khomh's general finding (smelly code changes more).
- 9-4: a size name and an error name whose content is text (`pack_mb`, `error`), tied to the two causes of 9.2.4. 9-5: the nine worded levels, the criticism of near levels, how fNIRS gets its number.
