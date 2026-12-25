# Coverage map · A Philosophy of Software Design (2nd ed.) · Chapter 4 "Modules Should Be Deep"

No printed page numbers: refs are section numbers. Topics only, no book text.
Episodes: `chapter-4-1` (opening, 4.1-4.3), `chapter-4-2` (4.4, 4.5), `chapter-4-3` (4.6-4.8). About 6 / 5 / 5 min.
Status: filled 2026-12-22 by the writer, updated the same day by the fixer after the panel and by the depth check. Not built yet.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| Aim: face a small part of the complexity at a time | บท 4 · เปิดบท | 4-1 · h2 "อ่านแค่ข้างนอกก็ต้องพอ" | taught |
| 4.1 Modular design; zero links ideal; fewest links | Section 4.1 | same h2 | taught |
| 4.1 Visible and subtle dependency | Section 4.1 | same h2 (extra parameter, load_drugs) | taught |
| 4.1 What a module is; other sizes; mostly classes | Section 4.1 | same h2 + term popover | taught |
| 4.1 Balanced tree example (simple outside, complex inside) | Section 4.1 | the idea is shown by our `next_free` in 4-2 · h2 "ขออะไร แล้วให้อะไร" | skipped: the book's own example, same idea taught with ours |
| 4.1 Interface, implementation, what a developer should have to read | Section 4.1 | same h2 + quiz 3 | taught |
| 4.1 Two gains of a simple outside | Section 4.1 | same h2 (less to remember; drug table moves to a CSV file, label.py untouched; what callers know cannot be changed freely) | taught |
| 4.2 Formal part (method, class); what languages check | Section 4.2 | 4-1 · h2 "สี่เรื่องที่ signature ไม่ได้บอก" + figure | taught |
| 4.2 Informal part, side effects, order; larger; comments only | Section 4.2 | same h2 + figure | taught |
| 4.2 Membership test | Section 4.2 | same h2 + quiz 1 | taught |
| 4.2 Helps with unknown unknowns | Section 4.2 | same h2 | taught |
| 4.2 Footnote 1, formal specification languages | Section 4.2 | same h2, expander | expander |
| 4.3 Abstraction; interface as abstraction; "unimportant" | Section 4.3 | 4-1 · h2 "แฮมสเตอร์ที่ได้ยา 0.0" | taught |
| 4.3 Two mistakes; false abstraction | Section 4.3 | same h2 + quote, figure, quiz 2 (load_drugs for the hidden kind, `chunk` of print_label for the shown kind) | taught |
| 4.3 File system: blocks and flushing | Section 4.3 | same h2, last paragraphs | taught |
| 4.3 Everyday abstractions | Section 4.3 | same h2 (our lift instead of the book's objects) | brief |
| 4.3 Look for designs where less matters | Section 4.3 | 4-1 · h2 "ทำให้เรื่องสำคัญเหลือน้อยลง" + exercise | taught |
| 4.4 Cost against benefit; more interfaces not better | Section 4.4 | 4-2 · h2 "ขออะไร แล้วให้อะไร" | taught |
| 4.4 Deep and shallow, Figure 4.1 | Section 4.4 | same h2, own drawing + quiz 1 | taught |
| 4.4 Deep = good abstraction | Section 4.4 | same h2, last paragraph (`next_free` against the two mistakes of 4-1) | taught |
| 4.4 Unix file I/O: five calls, what is hidden, stable outside | Section 4.4 | 4-2 · h2 "ลึกจนลืมว่ามีอยู่" | taught |
| 4.4 Garbage collector | Section 4.4 | same h2 + quiz 2 | taught |
| 4.5 Linked list; shallow is sometimes unavoidable | Section 4.5 | 4-2 · h2 "บรรทัดเดียวที่ไม่คุ้ม" | taught |
| 4.5 One-line method, four checks | Section 4.5 | same h2, on our own method | taught |
| 4.5 Red flag: Shallow Module; small tends to be shallow | Section 4.5 | same h2 + quiz 3 | taught |
| 4.6 The usual advice (small classes, N lines) and the book's answer | Section 4.6 | 4-3 · h2 "แต่ละชิ้นง่าย แล้วอะไรที่ยาก" (10-line rule tried on `next_free`) + quiz 1 | taught |
| 4.6 Classitis; interfaces add up; boilerplate | Section 4.6 | same h2 | taught |
| 4.7 Java: three objects, buffering by hand, culture | Section 4.7 | 4-3 · h2 "เรื่องเดียวกันใน Java กับ Unix" | taught |
| 4.7 Choice against the common case; rare case kept apart | Section 4.7 | 4-3 · h2 "รวมไว้ที่เดียว แล้วใครต้องรู้อะไร" + figure, quiz 2; the choice argument and quote in h2 "เรื่องเดียวกันใน Java กับ Unix" | taught |
| 4.7 Why common matters (formula of 2.1) | Section 4.7 | 4-3 · h2 "รวมไว้ที่เดียว แล้วใครต้องรู้อะไร" | brief |
| 4.7 Unix: sequential default, lseek; effective complexity | Section 4.7 | 4-3 · h2 "เรื่องเดียวกันใน Java กับ Unix" + quiz 3 | taught |
| 4.8 Separate inside from outside; depth is the top issue | Section 4.8 | 4-3 · h2 "ก่อนสร้างคลาสถัดไป" (depth, `insurance_file`); the separation itself in 4-1 · h2 "อ่านแค่ข้างนอกก็ต้องพอ" | taught |
