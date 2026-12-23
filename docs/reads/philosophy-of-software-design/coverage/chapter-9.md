# Coverage map · A Philosophy of Software Design (2nd ed.) · Chapter 9 "Better Together Or Better Apart?"

No printed page numbers: refs are section numbers. Topics only, no book text. B numbers = ideas in the unit's digest.
Episodes: `chapter-9-1` (opening, 9.1, 9.2), `chapter-9-2` (9.3 to 9.6), `chapter-9-3` (9.7, where to cut), `chapter-9-4` (9.7 on length, 9.8, 9.9). About 5 / 5 / 4 / 5 min.
Status: filled 2026-12-22 by the writer, updated the same day by the fixer after the panel. Not built yet.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| B1 The question returns at every size | บท 9 · เปิดบท | 9-1 · h2 "ไฟล์สั้น แต่บั๊กอยู่ระหว่างไฟล์", after the quote | brief |
| B2 Judge the whole system | บท 9 · เปิดบท | 9-1 · h2 "ไฟล์สั้น แต่บั๊กอยู่ระหว่างไฟล์", last paragraph + quiz 2 | taught |
| B3-B5 Tiny parts look simple; number and interfaces | บท 9 · เปิดบท | same h2 (five names to learn) + quote | taught |
| B6 Code to manage the parts | บท 9 · เปิดบท | same h2 (the screen carries `days`) | taught |
| B7, B9 Distance, and distance between dependent parts | บท 9 · เปิดบท | same h2 (the 42-day rule added to one file) + figure | taught |
| B8 Distance is good for independent parts | บท 9 · เปิดบท | 9-1 · h2 "ถามสองคู่ ได้คนละคำตอบ" (`dates.py`) | taught |
| B10 Copies | บท 9 · เปิดบท | "ไฟล์สั้น แต่บั๊กอยู่ระหว่างไฟล์" (counting the series twice) | taught |
| B11 Join related, separate unrelated; four signs | บท 9 · เปิดบท | "ถามสองคู่ ได้คนละคำตอบ", first and last paragraph | taught |
| B12, B13, B16 Shared knowledge; used together; cannot be read alone | บท 9 · เปิดบท | same h2, list for the first pair | taught |
| B14 Only when true in both directions | บท 9 · เปิดบท | same h2 (`thai_date`; disk cache and hash table) + quiz 1 | taught |
| B15 One broader category | บท 9 · เปิดบท | same h2 (list; string handling; the network example left out) | taught |
| B17 Join for shared information | Section 9.1 | 9-1 · h2 "รวมแล้วอะไรหายไป" (end of the 5-2 story) | taught |
| B18-B20 Simpler interface; parts of one problem; hand-over gone | Section 9.2 | same h2 + figure, quiz 3 | taught |
| B21, B22 Done automatically; a way out for the few | Section 9.2 | same h2, last two paragraphs (`next_day`; Java buffering, outcome only) | taught |
| B23, B24 Red flag Repetition; look for a new arrangement | Section 9.3 | 9-2 · h2 "สามทางออก ดับไฟสองทาง" | taught |
| B25, B26 Own method; long snippet, simple signature | Section 9.3 | 9-2 · h2 "ท่อนไหนคุ้มจะเป็นฟังก์ชัน" (`age_text`) | taught |
| B27, B28 Limits: one or two lines; tangled variables | Section 9.3 | the two h2 above (lamp; `add_row`) + quiz 2 | taught |
| B29, B30 One shared ending; goto | Section 9.3 | "สามทางออก ดับไฟสองทาง" (`finally` marked as ours; goto with its usual objection and the author's one use) + figure | taught |
| Figures 9.1, 9.2 | Section 9.3 | none | skipped: replaced by our own case (copyright) |
| B31, B32, B33 One general mechanism; what to keep out; where it goes | Section 9.4 | 9-2 · h2 "ดอกจันที่หายไปจากรายงานยา" | taught |
| B34 Red flag Special-General Mixture | Section 9.4 | same h2 (renamed heading breaks the shared file) + quiz 1 | taught |
| B35-B39 A case where separating won | Section 9.5 | 9-2 · h2 "ทำพร้อมกันบ่อย ยังไม่พอให้รวม" (ours: price and shelf in one file; the book's in one paragraph) + quiz 3 | taught |
| B40-B43 A helper class too many | Section 9.6 | 9-2 · h2 "แยกเพลินไปอีกไฟล์" (ours: headings in `columns.py`; the book's in two sentences) + quote | taught |
| B44-B47 A good method; when a cut is right | Section 9.7 | 9-3 · h2 "ก่อนตัด ดูว่าตัดแล้วได้อะไร" + quote | taught |
| B48, B49, B50 Take out a subtask; two-way test; fairly general child | Section 9.7 | 9-3 · h2 "ฟังก์ชันเดียว ตัดสองแบบ" + quiz 2 | taught |
| B51, B52 Red flag Conjoined Methods | Section 9.7 | same h2; again in 9-4 | taught |
| B53, B54 Two visible methods, with checks | Section 9.7 | 9-3 · h2 "เมื่อคนเรียกต้องเห็นทุกชิ้น" (`evening`) | taught |
| B55, B56, B57 Seldom right; shallow steps; the caller decides | Section 9.7 | same h2 + figure, quiz 1 | taught |
| Figure 9.3 | Section 9.7 | none | skipped: replaced by our own figure of one caller's view (copyright) |
| B58 Five gains from joining methods | Section 9.7 | 9-3 · h2 "บางคู่ควรต่อกลับ" + quiz 3 | taught |
| B59 Length as a reason; the 20-line limit | Section 9.7 | 9-4 · h2 "ฝั่งแรก: เล็กไว้ก่อน" | taught |
| B60, B61, B62 Clean Code's rules and reason | Section 9.8 | same h2, on code that really improves | taught |
| B63 Where both agree | Section 9.8 and 9.7 | 9-4 · h2 "ฝั่งแรก: เล็กไว้ก่อน" + quiz 2 | taught |
| B64 Below a few dozen lines | Section 9.8 | 9-4 · h2 "แล้วยาวได้แค่ไหน" | taught |
| B65, B66 Whole system; more interfaces | Section 9.8 and 9.7 | 9-4 · h2 "ตัดหนึ่งครั้งแล้วหยุด" (cut once and stop is our own conclusion) + figure | taught |
| B67 Too small becomes conjoined | Section 9.8 | 9-4 · h2 "ใช้กฎเดียวกันกับรอบเดินเล่น" + quiz 3 | taught |
| B68 Developers cut too much; length alone rarely a reason | Section 9.7 | 9-4 · h2 "สองเล่มกลัวคนละปัญหา", last paragraph; h2 "ลองเถียงแทนทั้งสองฝั่ง" (review comment) | taught |
| B69, B70, B71 When long is fine | Section 9.7 | 9-4 · h2 "แล้วยาวได้แค่ไหน" + quiz 1 | taught |
| B72 Depth first, then length | Section 9.8 | "สองเล่มกลัวคนละปัญหา" + quote | taught |
| B73 Recap | Section 9.9 | 9-4 · h2 "ก่อนปิดบทที่ 9" | taught |
