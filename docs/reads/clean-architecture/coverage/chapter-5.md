# Coverage map · Clean Architecture · Chapter 5 "Object-Oriented Programming" (p.33-47)

Topics only, no book text. B numbers = ideas in the unit's digest. Two episodes: `chapter-5-1` (p.34-43, about 6 min) and `chapter-5-2` (p.43-47, about 5 min).
Status: filled 2026-12-22 by the writer. Updated 2026-12-23 by the fixer after the book check, and by the second fixer after the cold reader and the editor (round 2, with the depth check). Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| B1 Why ask what OO is | p.34 | 5-1 h2 "ถ้ามีคนถามว่า OO คืออะไร" | brief |
| B2 Data together with functions | p.34 | 5-1 h2 "ฟังก์ชันที่จำของได้": the usual answer opens it, his verdict and the difference (ours) close it | taught |
| B3 and chapter 3's B16, B17: heap, function to class | p.22, 34 | same h2, with `trip` and `Trip`; the pairing is credited to the book (year left out: sources disagree, see 3-1) | taught |
| B4, B5 Usual definitions | p.34 | 5-1 h2 "ถ้ามีคนถามว่า OO คืออะไร" (Alan Kay is ours: Kay's own mail to squeak-dev, 10 Oct 1998, opened 23 Dec) | brief |
| B6, B13, B14 Hiding, and how far languages enforce it | p.34, 37 | 5-1 h2 "ซ่อนได้แค่ไหน สืบทอดแล้วได้อะไร", with our run: the screen that reads `_bags` counts 2 for 3 bags | taught |
| B7, B8, B9, B10, B11 Hiding in C and C++ | p.35-37 | same h2, his verdict first, then what the writer of the shop screen would see in C and in a usual C++ class; why the header must list the fields is not told | taught |
| B12 Java and C# | p.37 | same passage, with our limit: an agreement like `Handover` separates the two, and barring is enough for the screen | brief |
| B15, B20, B21 Inheritance and its weight | p.37-40 | same h2, last two paragraphs: what `Van` really gets, then one credited sentence (no marks given) | brief |
| B16, B17, B18 Inheriting by hand in C | p.37-39 | same sentence ("ทำเองได้อยู่ก่อน", "สะดวกขึ้น"); the cast is not taught (the language rule is narrower than the book says) | brief |
| B19 No conversion written out | p.40 | 5-2 h2 "ย้าย Channel ออกจากไฟล์ของตัวจริง": `Text` goes in where `Channel` is awaited (our code) | brief |
| B25, B26 vtable; age | p.42 | 5-1 expander "เกร็ด: ตารางแบบเดียวกันใน C++": the table belongs to the class, checked in the C++ ABI (no decade given, not verified) | brief |
| B23, B24 Same set of operations; table of functions | p.41-42 | 5-1 h2 "เรียกคำเดียว ใครจะตอบ", with `WAYS`, quiz 3; UNIX named once in the unit, in 5-2 h2 "OO ให้อะไรสถาปนิก" (the number five is left out: systems vary) | taught |
| B22 Same trick without objects | p.40 | 5-1 h2 "เรียกคำเดียว ใครจะตอบ": a table of functions does it in C too; the book's small program is not retold | brief |
| B27, B28, B29, B30 Danger of habits, safety, definition | p.42-43 | 5-1 h2 "ช่องที่ไม่มีใครเติม" + figure + quote, quiz 1 and 2 | taught |
| B31, B32, B33, B34, B35 Devices as plugins, and why few copied it | p.43-44 | 5-2 h2 "OO ให้อะไรสถาปนิก", one paragraph: one credited sentence, then `WAYS` (no decade given) | brief |
| B36, B43 Anywhere, any direction | p.44, 46 | 5-2 h2 "ต้องกลับทุกเส้นไหม", with his condition (OO languages); limits ours | taught |
| B37, B38, B39 Calls and knowledge run the same way | p.44-45 | 5-2 h2 "มี interface แล้ว ทำไมยังพัง", last two paragraphs, quiz 1 | taught |
| B40, B41, B42 Turning the arrow | p.45 | 5-2 h2 "ย้าย Channel ออกจากไฟล์ของตัวจริง" + figure + quote, quiz 2 and 3; our condition: the interface is not in the file of the real thing; the definition also covers an interface in a file of its own (import lists run) | taught |
| B44, B51 His definition for architects | p.46-47 | 5-2 h2 "OO ให้อะไรสถาปนิก", one credited sentence on our two files | taught |
| B45, B46, B48, B52 Rules do not know their surroundings | p.46-47 | 5-2 h2 "สามวันที่เมย์อยากลอง" (our test), then policy and detail after the figure in h2 "ย้าย Channel ออกจากไฟล์ของตัวจริง" | taught |
| B49, B50 Released and developed apart | p.46-47 | 5-2 h2 "วันที่ smsgate ออกรุ่นใหม่": one line in `sms.py`, three files untouched, only `sms.py` goes to the shop, really run | taught |
| B47 Compiled units keep the arrows | p.46 | none | skipped here: Python files have no such unit; belongs with the component chapters (Part IV) |
