# Coverage map · A Philosophy of Software Design (2nd ed.) · Chapter 6 "General-Purpose Modules are Deeper"

No printed page numbers: refs are section numbers. Topics only, no book text.
Episodes: `chapter-6-1` (opening, 6.1-6.3), `chapter-6-2` (6.4, 6.5), `chapter-6-3` (6.6, 6.7), `chapter-6-4` (6.8, 6.9, rest of the opening). About 4 / 4 / 5 / 3 min.
Status: filled 2026-12-22 by the writer, updated by the fixer and the depth check the same day. Not built yet.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| Opening: over-specialization as a main cause of complexity | บท 6 · เปิดบท | 6-1 · h2 "ไม่มีใครเอาไปใช้ต่อก็ยังคุ้ม" | taught |
| Opening: a general API as a way to depth | บท 6 · เปิดบท | same h2 | taught |
| Opening: the idea applies from classes down to lines | บท 6 · เปิดบท | 6-4 · h2 "ต้องจำให้ได้ทุกที่ว่าอาจไม่มี" | taught |
| Opening: fewer special cases can be faster (chapter 20) | บท 6 · เปิดบท | 6-4 · h2 "ทุกบิลมีส่วนลด แค่บางบิลว่าง" | brief |
| 6.1 The choice, both sides | Section 6.1 | 6-1 · intro and h2 "เผื่อแค่ไหนถึงพอดี" | taught |
| 6.1 Somewhat general-purpose: features and interface | Section 6.1 | same h2 + figure, quiz 2 | taught |
| 6.1 Limit: not so general that today gets hard | Section 6.1 | same h2; test in 6-2 | taught |
| 6.1 Author's change of mind; student projects; better without reuse | Section 6.1 | 6-1 · h2 "ไม่มีใครเอาไปใช้ต่อก็ยังคุ้ม" + quote | taught |
| 6.2 One method per feature: how it comes about, four effects | Section 6.2 | 6-1 · h2 "ห้างาน ห้าเมธอด" | taught |
| 6.2 The editor example | Section 6.2 | none | skipped: replaced by our own case (copyright) |
| 6.3 Only the module's own subject; neutral types; helpers | Section 6.3 | 6-1 · h2 "เหลือคำสั่งเดียว" + quiz 1, 3 | taught |
| 6.3 Price and gains | Section 6.3 | same h2 (sms.py 23 to 9, both sides 28 to 17, callers 5 to 8: the five methods saved the screens 3 lines; imports not counted) | taught |
| 6.3 Another kind of program | Section 6.3 | 6-1 · h2 "ไม่มีใครเอาไปใช้ต่อก็ยังคุ้ม", last line | brief |
| 6.4 False abstraction; who needs to know what and when | Section 6.4 | 6-2 · h2 "ซ่อนเรื่องที่คนเรียกต้องรู้" + quote, quiz 2 | taught |
| 6.4 What the general version hides; no new method; less to learn | Section 6.4 | same h2, from the new `send` on | taught |
| 6.5 Simplest interface for today; limit on arguments | Section 6.5 | 6-2 · h2 "เมธอดเดียวที่ไม่ได้ง่ายขึ้น" + quiz 3 | taught |
| 6.5 How many situations; red flag | Section 6.5 | same h2 + figure | taught |
| 6.5 Easy for today; red flag; operations too small | Section 6.5 | 6-2 · h2 "ทั่วไปจนต้องเขียนแปดบรรทัด" + figure, quiz 1 (operations too small: own paragraph, 14 half-hour slots asked one by one) | taught |
| 6.6 Cannot remove it all, separate it | Section 6.6 | 6-3 · h2 "ดันขึ้น หรือดันลง" + quote | taught |
| 6.6 Up | Section 6.6 | same h2 + figure | taught |
| 6.6 Down; device drivers | Section 6.6 | same h2 (two SMS companies; drivers) + quiz 1 | taught |
| 6.7 General mechanism inside another class, effects | Section 6.7 | 6-3 · h2 "เรื่องประกันมาอยู่ใน sms.py ได้ยังไง" | taught |
| (ours) A rule used by several screens keeps one owner | none | 6-2 · h2 "ถ้าหลายจอต้องคัดคนแบบเดียวกัน"; 6-3 · `call_pet` in "สามเรื่อง สามที่" | our addition, links to chapter 5 |
| 6.7 Fix; mechanism, specifics, policy | Section 6.7 | 6-3 · h2 "สามเรื่อง สามที่" (each part can change alone; the core fits other programs) + figure, quiz 2 | taught |
| 6.7 Undo example, fences | Section 6.7 | none | skipped: replaced by our own case (copyright) |
| 6.7 Closing note: per mechanism | Section 6.7 | 6-3 · h2 "แล้ว sms.py ผิดกฎไหม" + quiz 3 | taught |
| 6.8 Special cases, cost, normal case covers the edge | Section 6.8 | 6-4 · both first h2 + quote | taught |
| 6.8 Empty value for "none"; no size check | Section 6.8 | 6-4 · h2 "ทุกบิลมีส่วนลด แค่บางบิลว่าง" (size check: step 4 of the exercise) + figure, quiz 1-3 | taught |
| 6.8 Exceptions (chapter 10) | Section 6.8 | same h2 | brief |
| 6.9 Conclusion | Section 6.9 | 6-4 · h2 "ก่อนปิดบทที่ 6" | taught |
