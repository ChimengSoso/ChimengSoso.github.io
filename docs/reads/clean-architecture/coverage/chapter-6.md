# Coverage map · Clean Architecture · Chapter 6 "Functional Programming" (p.49-56)

Topics only, no book text. B numbers = ideas in the unit's digest. Two episodes: `chapter-6-1` (p.50-54, about 6 min) and `chapter-6-2` (p.54-56, about 4 min).
Status: filled 2026-12-22 by the writer. Updated 2026-12-23 by the fixer after the book check, and by the second fixer after the cold reader and the editor (round 2, with the depth check). Not built. The opening of Part III (p.57-59) belongs to chapter 7.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| B53 Lambda calculus | p.50 | 6-1 h2 "หนึ่งชื่อ หนึ่งค่า", expander "เกร็ด: รายการที่ไม่มีวันจบ" | brief |
| B54, B57 Tiny example, one difference only | p.50-51 | same expander, one credited sentence; that he does not mean to teach the language is left out | brief |
| B55, B56 Functions fed into one another; endless list | p.50-51 | same h2: `sum(map(fee, waiting))`, our own line, run; working out on demand in the expander | taught |
| B58, B59 Names that keep their value | p.51 | same h2 + quote, with our `total`: one name for three amounts gives 300, one name each gives 290 | taught |
| B60, B61, B62, B63 Changing values and concurrency | p.52 | 6-1 h2 "ระหว่างอ่านสองบรรทัด" + figure, quiz 1: frozen order AND picked up once, both run; functional is named and defined here; why locks count as change; his "all" is limited by us | taught |
| B64, B65, B66, B71, B72 Where change lives | p.52-54 | 6-1 h2 "ร้านเปลี่ยนทั้งวัน แล้วเอาไปไว้ตรงไหน", after both cases, with `picked_up` (works out through `late_fee`, stores in one line), quiz 3 | taught |
| B67, B68 Transactional memory, atom | p.53-54 | 6-1 h2 "สองคนจองเครื่องอบพร้อมกัน", both named and explained (Clojure page opened) | brief |
| B69 Compare, store, or retry | p.54 | same h2, quiz 2 (the double sending is ours) | taught |
| B70 Several values | p.54 | same h2, last paragraph | taught |
| B73 More machine, less need for change | p.54 | 6-2 h2 "จดไปเรื่อย ๆ แล้วจะไหวไหม", fourth paragraph, credited, kept apart from our timing | brief |
| B74 Money in accounts | p.54-55 | 6-2 h2 "สี่บรรทัดของถุงใบเดียว", one credited clause | brief |
| B75, B76, B78, B79 Size, lifetime, saved state, storage | p.55 | 6-2 h2 "จดไปเรื่อย ๆ แล้วจะไหวไหม", starting from snapshot, quiz 2 (measured by us, four runs) | taught |
| B77, B80 Event sourcing, only create and read | p.55 | 6-2 h2 "สี่บรรทัดของถุงใบเดียว" + figure + quote, quiz 1 | taught |
| B81 No clashes | p.55 | 6-2 h2 "ถุงเดียว คืนไปสองคน", quiz 3 (the counter-example is ours, Young's paper opened) | taught |
| B82 A whole application without change | p.55 | 6-2 h2 "จดไปเรื่อย ๆ แล้วจะไหวไหม", fourth paragraph, first sentence | brief |
| B83 Version control | p.55 | 6-2 h2 "สี่บรรทัดของถุงใบเดียว", with what Pro Git says of Git and of Subversion | brief |
| B84, B86 Three disciplines; what not to do | p.56 | taught in 3-1, not repeated | skipped here: reminder |
| B85, B88, B89 Takes away; nature unchanged; four building blocks | p.56 | 6-2 h2 "สามแนวทาง รวมกันได้อะไร" | brief |
| B87 Turing 1946 | p.56 | none | skipped: doubtful date, contradicts p.19 of the same book |
