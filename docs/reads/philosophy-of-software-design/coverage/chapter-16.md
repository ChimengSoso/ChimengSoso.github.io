# Coverage map · A Philosophy of Software Design (2nd ed.) · Chapter 16 "Modifying Existing Code"

No printed page numbers: refs are section numbers. Topics only, no book text. B numbers = ideas in the unit's digest.
Episodes: `chapter-16-1` (opening, 16.1), `chapter-16-2` (16.2, 16.3, 16.6), `chapter-16-3` (16.4, 16.5). About 3 min each.
Status: filled 2026-12-22 by the writer, updated the same day by the fixer after the book check, by fix round 2 and by the depth check.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| B53-B56 Grown by changes; no right plan at the start; the turn in the book | บท 16 · เปิดบท | 16-1 · h2 "ครั้งละห้าบรรทัด", last paragraph; B56 in the first line of the exercise | taught (9 lines became 16, 6 are original); B53 reminder, carried by the three rounds |
| B57-B60 The smallest change, why it tempts, what it adds | Section 16.1 | 16-1 · h2 "ครั้งละห้าบรรทัด"; B59 (fear of breaking) in h2 "แพงกว่าในวันแรก" | taught; B60 also through the message on the screen after three rounds; B57 reminder |
| B61-B63 As if known from day one | Section 16.1 | 16-1 · h2 "ถ้ารู้ตั้งแต่วันแรก" + quiz 1 | taught |
| B64 An investment | Section 16.1 | 16-1 · h2 "แพงกว่าในวันแรก" + figure | reminder, with our line counts |
| B65, B66 A little better each time | Section 16.1 | 16-1 · h2 "แวะซ่อมของใกล้มือ" + quote, quiz 2 | taught |
| B67-B72 Deadline, compatibility, third road, coming back, time set aside | Section 16.1 | 16-1 · h2 "ถ้าแตะจอไม่ได้ล่ะ" + quiz 3; B69 in exercise step 3; B72 at the end of h2 "แพงกว่าในวันแรก" | taught; no pair of durations, the limit is what must not be touched |
| B73-B77 Stale comments, distrust, near the code | Section 16.2 | 16-2 · h2 "แก้แล้ว แต่คอมเมนต์ไม่โผล่มาให้เห็น" (two real diffs); B75 in 16-3 · end of h2 "รอบนี้ต้องแก้กี่ที่" | taught |
| B78-B82 Interface comment at the body, header file, tools | Section 16.2 | 16-2 · h2 "แล้วคนเรียกต้องเปิดไฟล์มาอ่านเหรอ", from the help() output | taught; header file one credited sentence; B80 only through the caller who never opens the file; IDEs, Doxygen and Javadoc not named |
| B83-B86 Spread, as low as possible, short overview | Section 16.2 | 16-2 · h2 "เลื่อนลงได้แค่ไหน" + quiz 2 | taught |
| B87-B90 Far means more abstract; the exact ones stay close | Sections 16.2, 16.6 | 16-2 · h2 "ถ้าต้องอยู่ไกล ให้พูดกว้างขึ้น" + figure, quiz 3 | taught; B89 through the 20 baht |
| B91-B97 In the code, not only in the log | Section 16.3 | 16-2 · opening + h2 "ผมเขียนไว้แล้วนะ" + quote, exercise with answers (B96), quiz 1 | taught; B95 one credited sentence |
| B98, B99 Copies; exactly once | Section 16.4 | 16-3 · opening + h2 "สำเนาที่ค้นไม่เจอ" (four places in three files) + quote, quiz 1 | taught |
| B100-B104 The one home, and pointers | Section 16.4 | 16-3 · h2 "ที่เดียวนั้นคือที่ไหน" | taught; B102 reminder of `design_notes.md` |
| B105, B106 A stale pointer shows itself, a stale copy does not | Section 16.4 | 16-3 · h2 "แล้วบรรทัดชี้ไม่เก่าบ้างเหรอ" + figure, quiz 2 | taught |
| B107-B113 What not to write | Section 16.4 | 16-3 · h2 "เรื่องที่ไม่ต้องเขียนเลย", now before the one home + quiz 3 | taught; B109 and B113 as a question about the reader's project; B108 without the hover; B111 and B112 share one credited sentence |
| B114, B115 Read the diff | Section 16.5 | 16-3 · h2 "สองสามนาทีก่อน commit" + answers | taught |
| What one home saves, counted on the 14-day change | 16.2, 16.4 | 16-3 · h2 "รอบนี้ต้องแก้กี่ที่" | ours (run-notes/bottle_after): two files, one comment line, no pointer; replaces the chapter recap |
