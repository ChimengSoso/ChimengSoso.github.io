# Coverage map · A Philosophy of Software Design (2nd ed.) · Chapter 10 "Define Errors Out Of Existence"

No printed page numbers: refs are section numbers. Topics only, no book text. B numbers = ideas in the unit's digest.
Episodes: `chapter-10-1` (opening, 10.1, 10.2), `chapter-10-2` (10.3, 10.4, 10.5), `chapter-10-3` (10.6, 10.9, 10.7), `chapter-10-4` (10.8, end of 10.7, 10.10). About 4 / 3 / 5 / 4 min. The digest's episodes 3 and 4 were joined.
Status: filled 2026-12-22 by the writer, updated the same day by the fixer after the panel. Not built yet.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| B1, B2 Wide meaning of exception; special return values | Section 10.1 | 10-1 · h2 "คืน None ก็นับ" + quiz 1 | taught |
| B3 Four sources | Section 10.1 | same h2, list | taught |
| B4 Grows with size, distribution, fault tolerance | Section 10.1 | same h2, last paragraph | brief |
| B5 Harder to write; among the worst sources | บท 10 · เปิดบท, Section 10.1 | 10-1 · h2 "สี่บรรทัดทำงาน สิบสามบรรทัดรอรับ" | taught |
| B6-B11 Carry on or give up, their traps, end of the chain | Section 10.1 | same h2 (told by line numbers of the figure) + quiz 2 | taught |
| B12 Wordy syntax | Section 10.1 | same h2, last paragraph + figure | brief |
| B13, B14 One big try or many small, copied handlers | Section 10.1 | same h2 (our run: two lines raise ValueError) | taught |
| B15, B16, B18 Hard to test, seldom run, hard to debug | Section 10.1 | 10-1 · h2 "ตัวที่คอยรับปัญหา ผิดเสียเอง" | taught |
| B17 Study, with its limits | Section 10.1 | same h2, last paragraph | taught |
| B19, B20, B22 Why so many | บท 10 · เปิดบท, Section 10.2 | 10-1 · h2 "โยนง่าย เลยโยนกันเยอะ" | taught |
| B21 Tcl unset | Section 10.2 | same h2: the idea through `leave` on 18 cages (run), one credited sentence; solved in 10-2 | taught |
| B23 Freedom for the caller, and the answer | Section 10.2 | same h2 + quiz 3 | taught |
| B24, B25, B26 Part of the interface; climbs; fewer places | Section 10.2 | same h2, end + quote | taught |
| B27, B28, B29 Change the meaning | Section 10.3 | 10-2 · h2 "สองจอเช็ก จอที่สามลืม" + figure, quiz 1 | taught |
| B33-B36 No error on either side; error only moved; looks odd | Section 10.4 | 10-2 · h2 "error หายไป หรือแค่ย้ายที่" (through our reminder) + quiz 2 | taught |
| B30-B32 Deleting an open file, Windows and Unix | Section 10.4 | same h2, last paragraph, one credited sentence | brief |
| B37-B40 substring and slices | Section 10.5 | 10-2 · h2 "ตัดข้อความโดยไม่ต้องเช็กขอบ" | taught |
| B41-B43 Errors catch bugs? | Section 10.5 | 10-2 · h2 "แต่ error ช่วยจับบั๊กไม่ใช่เหรอ" + quote | taught |
| B44, B45, B46 Masking, TCP, deeper class | Section 10.6 | 10-3 · h2 "เงียบเหมือนกัน คนละความหมาย" + figure, quiz 1 | taught |
| B47-B49, B52 NFS keeps trying, tells the person; the author prefers it | Section 10.6 | 10-3 · h2 "แล้วถ้าซ่อมนานมาก ควรบอกไหม" (one credited sentence, idea through our night files) | taught |
| B50, B51, B58 The alternatives; masking does not fit everywhere | Section 10.6 | same h2 (fridge that never gives up against three night files, both run) | taught through our case; the book's own argument is not retold (copyright) |
| B53 Only when nobody outside needs to know | Section 10.9 | 10-2 · h2 "error ที่ห้ามนิยามทิ้ง" + quiz 3; 10-3 · h2 "เรื่องที่คนนอกต้องรู้" | taught |
| B54-B57 One caller cares; student team; must be visible; what matters | Section 10.9 | 10-3 · h2 "เรื่องที่คนนอกต้องรู้" + quote, quiz 3 | taught |
| B59 Many near-equal handlers | Section 10.7 | 10-3 · h2 "ใบไหนใน 40 ใบ" | taught |
| Figures 10.1, 10.2 | Section 10.7 | none | skipped: replaced by our own case and figure (copyright) |
| B60-B63 One handler, climbing, other kinds, message inside | Section 10.7 | 10-3 · h2 "โยนขึ้นไปให้วงรอบ" | taught |
| B64, B65, B66 Who knows what; free extension | Section 10.7 | same h2, last two paragraphs (two later requests, run) | taught |
| B67, B68 Pattern for request loops; keep fatal errors apart | Section 10.7 | 10-3 · h2 "ข้ามใบเดียว หรือหยุดทั้งคืน" + quiz 2 | taught |
| B69, B70, B71 High or low | Section 10.7 | 10-3 · h2 "รับสูง หรือรับต่ำ" + figure, quiz 4 | taught |
| B72, B78, B79 Stop with a message; other candidates | Section 10.8 | 10-4 · h2 "พังตอนเปิด ดีกว่าพังตอนมีคนรอ" + quote, quiz 1 | taught |
| B73-B77 Memory exhausted | Section 10.8 | 10-4 · h2 "เช็กที่เดียว ดีกว่าฝากทุกจอเช็ก" (through load_prices) | taught |
| B80 Depends on the application | Section 10.8 | 10-4 · h2 "จอที่ห้ามดับ" + quiz 3 | taught |
| B81-B86 Error promotion, gains, limit, general mechanism | Section 10.7 | 10-4 · h2 "ซ่อมแถวเดียว หรือสร้างใหม่ทั้งตาราง" + quiz 2 | taught |
| B87, B88 Recap | Section 10.10 | 10-4 · h2 "เลือกวิธีไหนใน pull request หน้า" + figure (our table) | taught |
| Java listing of 10.1 | Section 10.1 | 10-1, one sentence | skipped: copyright; own code instead |
