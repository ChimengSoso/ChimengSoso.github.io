# Coverage map · A Philosophy of Software Design (2nd ed.) · Chapter 20 "Designing for Performance"

No printed page numbers: refs are section numbers. Topics only, no book text. B numbers = ideas in the unit's digest.
Episodes: `chapter-20-1` (opening, 20.1, one idea of 20.5), `chapter-20-2` (20.2, first part of 20.3), `chapter-20-3` (rest of 20.3, 20.4, 20.5). About 5, 4 and 4 min.
Status: filled 2026-12-22 by the writer, updated the same day by the fixer after the book check, and on 2026-12-23 after the cold reader, the editor and the depth check.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| B1, B2 The chapter's question; simple and fast go together | บท 20 · เปิดบท | 20-1 · h2 "โค้ดสะอาดต้องช้ากว่าไหม" | taught |
| B3-B7 Tuning everything, ignoring speed, the middle way | Section 20.1 | 20-1 · h2 "มินไม่คิดเลย แพทคิดทุกบรรทัด", quiz 3 | taught |
| B8, B13-B15 Knowing what is dear, micro-benchmarks | Section 20.1 | 20-1 · h2 "จะรู้ได้ยังไงว่าอะไรแพง" + figure, exercise | taught (real runs); B14 brief |
| B9, B10, B12 Network, storage, cache miss | Section 20.1 | 20-1 · h2 "จะรู้ได้ยังไงว่าอะไรแพง", bars of the figure (disk, flash, network) and the two paragraphs under it that turn the second dot into instructions (new memory, cache miss) | taught; his figures, marked as his |
| B11, B18 Asking for memory; records in one block | Section 20.1 | 20-1 · h2 "จะรู้ได้ยังไงว่าอะไรแพง", paragraph on the second dot (making an object) | brief, one credited sentence |
| B16, B17 Cheap and equally simple; lookup by key; when order counts | Section 20.1 | 20-1 · opening, h2 "โทรเข้าสายเดียว กับสามหมื่นบรรทัด", quiz 1 | taught (real runs) |
| B19-B21 More complexity for speed: hidden, visible, with evidence | Section 20.1 | 20-1 · h2 "แล้วถ้าทางที่เร็วยุ่งกว่าล่ะ" + figure, quiz 2 | taught |
| B22, B23 RAMCloud and the kernel | Section 20.1 | B22: 20-1 · h2 "แล้วถ้าทางที่เร็วยุ่งกว่าล่ะ", last paragraph. B23: 20-2 · h2 "แก้บรรทัดเดียว แล้วหยุด" (our case: one line changed, the rest of year_report stays simple) | B22 one credited sentence; B23 brief, on our case |
| B24, B25 Fewer special cases, deep classes | Section 20.1 | 20-1 · h2 "โค้ดสะอาดต้องช้ากว่าไหม" + quote; B24 measured in 20-3 · h2 "จากสองบรรทัดนั้นมาเป็นโค้ดที่ใช้ได้" | taught (real runs) |
| B26, B27 Guessing, and what it costs | Section 20.2 | 20-2 · h2 "แพทแก้เสร็จ แล้วเร็วขึ้นไหม" + quote, h2 "ไม่เร็วขึ้น แล้วเก็บไว้ไหม", quiz 3 | taught (real runs) |
| B28-B30 Measure first, go into the parts, two conditions | Section 20.2 | 20-2 · h2 "แล้วหนึ่งวินาทีกว่านั้นไปอยู่ไหน" + figure, h2 "แก้บรรทัดเดียว แล้วหยุด", quiz 2 | taught |
| B31-B33 Baseline, take out what does not help, the exception | Section 20.2 | 20-2 · h2 "แพทแก้เสร็จ แล้วเร็วขึ้นไหม", "ไม่เร็วขึ้น แล้วเก็บไว้ไหม", figure in "แก้บรรทัดเดียว แล้วหยุด", quiz 1; the exception used again in 20-3 | taught |
| B34-B36 Fundamental change first, last resort | Section 20.3 | 20-2 · h2 "เจอจุดแล้ว ลองอะไรก่อน" | taught (real runs) |
| B37-B40 Critical path, what to leave out, the ideal | Section 20.3 | 20-3 · h2 "ขีดฆ่าจนเหลือแค่ที่ 450 ต้องใช้", quiz 3 | taught |
| B41-B43 A clean design near the ideal | Section 20.3 | 20-3 · h2 "จากสองบรรทัดนั้นมาเป็นโค้ดที่ใช้ได้", quiz 3 | taught |
| B44-B46 Special cases off the road, one test | Section 20.3 | 20-3 · h2 "450 จ่ายค่าอะไรไปบ้าง", "จากสองบรรทัดนั้นมาเป็นโค้ดที่ใช้ได้" + figure, "เช็กก่อนคุ้มเมื่อช่องธรรมดามีเยอะจริง" (limit, ours; why the side road stays simple, with 905 ns x 4,994 cells), quiz 1 and 2 | taught (real runs) |
| B47, B56, B60 RAMCloud Buffer: faster and shorter at once | Section 20.4 | 20-3 · h2 "คลาสจริงที่เร็วขึ้นและสั้นลงพร้อมกัน" | brief, one credited paragraph with his measured numbers |
| B51 A tiny saving counts by how often it is used | Section 20.4 | 20-3 · h2 "เช็กก่อนคุ้มเมื่อช่องธรรมดามีเยอะจริง" (whole file about 0.46 to 0.07 s, imported once); also 20-1 · h2 "โทรเข้าสายเดียว กับสามหมื่นบรรทัด" | taught on our case (real runs) |
| B52-B55, B57, B58 Too many conditions and thin helpers on the common way; one test for all odd forms; class shaped around it | Section 20.4 | 20-3 · h2 "450 จ่ายค่าอะไรไปบ้าง", "จากสองบรรทัดนั้นมาเป็นโค้ดที่ใช้ได้" + figure | taught on our case (real runs); not told as the Buffer story |
| B48-B50 How Buffer stores its pieces | Section 20.4 | not told | skipped: detail of the book's own example (copyright ruling); its general point, change the method before tuning, is 20-2 · h2 "เจอจุดแล้ว ลองอะไรก่อน" |
| B59 The second frequent path | Section 20.4 | 20-3 · h2 "เร็วกว่านี้อีก ถ้าไม่แปลงเลย" | taught on our case (real run) |
| B61, B62, B64 Clean and fast together, needless work, few paths | Section 20.5 | 20-3 · quote, h2 "450 จ่ายค่าอะไรไปบ้าง", end of "ลองขีดฆ่าโค้ดของคุณ" | taught |
| B63 Simple is mostly fast enough | Section 20.5 | 20-1 · h2 "โค้ดสะอาดต้องช้ากว่าไหม" | taught |
| Promise of 6-4 (removing special cases can bring speed) | Section 6.8 | 20-3 · h2 "จากสองบรรทัดนั้นมาเป็นโค้ดที่ใช้ได้", link to 6-4 | kept (real run) |
