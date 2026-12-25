# Coverage map · A Philosophy of Software Design (2nd ed.) · Chapter 14 "Choosing Names"

No printed page numbers: refs are section numbers. Topics only, no book text. B numbers = ideas in the unit's digest.
Episodes: `chapter-14-1` (opening, 14.1, 14.2, 14.7), `chapter-14-2` (14.3), `chapter-14-3` (14.4, 14.5, 14.6). About 3 to 4 min each.
Status: filled 2026-12-22 by the writer, updated the same day by the fixer after the book check, and again after fix round 2 and depth check H.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| B1-B5 The author's bug from one name | Section 14.1 | 14-1 · h2 "พิมพ์ค่าออกมาดูก่อน", last paragraph | brief: one credited sentence with the two meanings of `block`, our own case carries the lesson; the zeroed block and the students who gave up are left out |
| B6-B8 Readers pass over it, values reveal it, names stop doubt | Section 14.1 | 14-1 · opening + h2 "พิมพ์ค่าออกมาดูก่อน" + quiz 2 | taught |
| B9, B10 Two names; two types | Section 14.1 | 14-1 · h2 "สองคำถาม สองชื่อ" | taught |
| B11-B13 How such names come about; the aim | Section 14.1 | 14-1 · h2 "ชื่อนี้มาได้ยังไง" + quote | taught |
| B14, B15 A picture; the stranger's test | Section 14.2 | 14-1 · h2 "ถามคนที่ไม่เห็นโค้ด" + figure, quiz 1 | taught |
| B16, B17 Two or three words; a name is an abstraction | Section 14.2 | 14-1 · h2 "ใส่ในชื่อได้แค่ไหน" | taught |
| B18 The reader's quick guess is right | Section 14.7 | 14-1 · h2 "ถามคนที่ไม่เห็นโค้ด", last paragraph | taught |
| B19-B23 Underrated; documentation; one name and thousands | บท 14 · เปิดบท | 14-1 · h2 "ต้องคิดขนาดนี้ทุกชื่อเลยเหรอ" | taught |
| B24-B27 An investment; slow at first, then nearly free; fewer bugs | Sections 14.7, 14.1 | same h2 (one credited sentence, the slow start tied to แพท's complaint; the fewer bugs is the โบ้ case) + quiz 3 | taught, short on purpose |
| B28 Two properties: precise and consistent | Section 14.3 | 14-2 · end of h2 "แล้ว n ตัวเดียวล่ะ" | taught |
| B29-B31 Too vague, the red flag, test at the place of use | Section 14.3 | 14-2 · h2 "True แปลว่าอะไร" and "อื่น ๆ 2 คืออะไร" | taught |
| B33-B35 Booleans as predicates; what the name leaves out | Section 14.3 | 14-2 · h2 "True แปลว่าอะไร" (the choice about `brings_own_food_chicken_allergy`) + quote, quiz 1 | taught |
| B32, B36-B39 Other kinds of vague; `result` when it is returned | Section 14.3 | 14-2 · h2 "อื่น ๆ 2 คืออะไร" | B36, B37 taught through the list `other` (a name that does not say what is inside); B32, B38, B39 brief, in one credited passage (the cure of B39 is shown by `planned_pickup` / `actual_pickup` in 14-3) |
| B40-B42 Short loops | Section 14.3 | 14-2 · h2 "แล้ว n ตัวเดียวล่ะ" (cover the declaration and look) | taught |
| B43, B44 Too narrow; as wide as the thing | Section 14.3 | 14-2 · h2 "แคบไปก็พาหลง" (`vet_phones`) + figure, quiz 2 | taught |
| B45-B47 Hard to pick a name; split; naming finds weak spots | Section 14.3 | 14-2 · h2 "ช่องที่ตั้งชื่อไม่ออก" + quiz 3 | taught |
| B48-B51, B54 One name per use, rules one and two, a word in front | Section 14.4 | 14-3 · opening (three names for one day, 17 lines, 10 relevant) + h2 "คำหนึ่งคำ มีงานเดียว" | taught |
| B52, B53, B55 Same behaviour; the author's bug; i and j | Section 14.4 | 14-3 · h2 "ชื่อเดียวกัน ต้องทำตัวเหมือนกันด้วย" + quiz 1 | taught; `block` with two meanings is told in 14-1 only |
| B56-B61 Words that tell nothing, and the exception | Section 14.5 | 14-3 · h2 "คำไหนตัดได้" (exception = `planned_pickup` / `actual_pickup` cut to one name) + quiz 2; Microsoft and C in the term card | taught |
| B62-B64, B66, B70 The Go side; the rule of distance, shared by both | Section 14.6 | 14-3 · h2 "แพทขอสั้นกว่านี้อีก" (B66, B70) + figure; h2 "ตรงไหนที่เห็นไม่ตรงกันจริง" (B62, B63) | taught; B64, his code sample, is left out (copyright), the talk is linked |
| B65, B67-B69 The two real points of difference | Section 14.6 | 14-3 · h2 "ตรงไหนที่เห็นไม่ตรงกันจริง"; B68 at the end of h2 "แล้วใครตัดสิน" | taught with our `d` in `total_short` and in the month report (code shown); `ch` and the author's n / count remark are left out |
| B71-B76 Readers decide | Section 14.6 | 14-3 · h2 "แล้วใครตัดสิน" + quote, quiz 3 | taught; B74 (web search for complaints) left out: it counts complaints against one side only |
