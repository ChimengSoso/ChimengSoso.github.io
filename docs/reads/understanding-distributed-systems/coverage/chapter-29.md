# Coverage map · Understanding Distributed Systems · Chapter 29 "Testing" (p.279-287, with the opening of Part V p.275-278)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds29/digest.md). Status: filled by the writer, corrected by the fixer, 2026-12-25. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Part V, opening (p.275-278)** |  |  |  |
| B13 Debugging harder than writing | p.277 | 29-1 · h2 "เรื่องที่ไม่มีใครนึกออก" | taught |
| B9 Most cost after the first version | p.277 | 29-1 · h2 "เรื่องที่ไม่มีใครนึกออก" | taught |
| B10 Easy to change, extend, run | p.277 | 29-1 · h2 "เรื่องที่ไม่มีใครนึกออก" | taught |
| B8 Without tests nobody dares to change | p.277 | 29-1 · h2 "เรื่องที่ไม่มีใครนึกออก" | taught |
| B99 Without disturbing users | p.277 | 30-1 · h2 "สิบสี่ขั้นบนกระดาษ" | taught |
| B158 See, find the cause, mend | p.277 | 29-1 · h2 "เรื่องที่ไม่มีใครนึกออก" | taught |
| B159 Switch or setting without new code | p.277 | 30-2 · h2 "วางไว้ก่อน เปิดทีหลัง" | taught |
| B102 Three groups | p.277 | 30-1 · h2 "สิบสี่ขั้นบนกระดาษ" | taught |
| B104 The last group carried the alarms | p.277-278 | 30-1 · h2 "สิบสี่ขั้นบนกระดาษ" | taught |
| B103 Who writes also runs | p.278 | 30-1 · h2 "สิบสี่ขั้นบนกระดาษ" | taught |
| B38 What comes: tests, delivery | p.278 | 29-1 · h2 "เรื่องที่ไม่มีใครนึกออก" | taught |
| B39 What comes: watching, causes, settings | p.278 | 29-1 · h2 "เรื่องที่ไม่มีใครนึกออก" | taught |
| **29 Testing, opening (p.279-280)** |  |  |  |
| B6 Later found, dearer | p.279 | 29-1 · h2 "แดงจนไม่มีใครดู" | taught |
| B5 A part does what was meant, early | p.279 | 29-1 · h2 "แดงจนไม่มีใครดู" | taught |
| B7 The larger gain comes later | p.279 | 29-1 · h2 "ลองทำให้มันพังดู" | taught |
| B12 Description that stays true | p.279 | 29-1 · h2 "ลองทำให้มันพังดู" | taught |
| B11 First user of the interface | p.279 | 29-1 · h2 "ลองทำให้มันพังดู" | taught |
| B1 Nobody foresees every situation | p.279 | 29-1 · h2 "เรื่องที่ไม่มีใครนึกออก" | taught |
| B4 Best effort, not a promise | p.279 | 29-1 · h2 "เรื่องที่ไม่มีใครนึกออก" | taught |
| B3 Tests cover imagined failures | p.279 | 29-1 · h2 "เรื่องที่ไม่มีใครนึกออก" | taught |
| B2 What must keep working gets a test | p.279-280 | 29-1 · h2 "เรื่องที่ไม่มีใครนึกออก" | taught |
| **29.1 Scope (p.280-281)** |  |  |  |
| B15 Run and tested are two things | p.280 | 29-1 · h2 "ลองทำให้มันพังดู" | taught |
| B14 Scope names the test | p.280 | 29-1 · h2 "จาก 20 เหลือสาม" | taught |
| B16 Unit: one small piece | p.280 | 29-1 · h2 "จาก 20 เหลือสาม" | taught |
| B17 Sociable units | p.280 | 29-1 · h2 "จาก 20 เหลือสาม" | taught |
| B21 Touched only when wanted behaviour changes | p.280 | 29-1 · h2 "ลองทำให้มันพังดู" | taught |
| B20 Only by the public door | p.280 | 29-1 · h2 "ลองทำให้มันพังดู" | taught |
| B19 State, not steps | p.280 | 29-1 · h2 "ลองทำให้มันพังดู" | taught |
| B18 Behaviour, not method | p.280 | 29-1 · h2 "ลองทำให้มันพังดู" | taught |
| B22 Integration | p.280 | 29-1 · h2 "จาก 20 เหลือสาม" | taught |
| B24 The word differs, Fowler | p.280 | 29-1 · h2 "จาก 20 เหลือสาม" | taught |
| B23 Narrow integration | p.280 | 29-1 · h2 "จาก 20 เหลือสาม" | taught |
| B25 Broad = end-to-end | p.280 | 29-1 · h2 "จาก 20 เหลือสาม" | taught |
| B27 Walks through several services | p.281 | 29-1 · h2 "ออฟฟิศศูนย์สั่งข้าว" | taught |
| B30 Must not disturb others | p.281 | 29-1 · h2 "ออฟฟิศศูนย์สั่งข้าว" | taught |
| B31 Slow and flaky | p.281 | 29-1 · h2 "ออฟฟิศศูนย์สั่งข้าว" | taught |
| B29 Says that, not where | p.281 | 29-1 · h2 "ออฟฟิศศูนย์สั่งข้าว" | taught |
| B26 End-to-end, a necessary evil | p.281 | 29-1 · h2 "ออฟฟิศศูนย์สั่งข้าว" | taught |
| B28 Finds unexpected side effects | p.281 | 29-1 · h2 "ออฟฟิศศูนย์สั่งข้าว" | taught |
| B32 User journey test | p.281 | 29-1 · h2 "ออฟฟิศศูนย์สั่งข้าว" | taught |
| B33 Less time than one per step | p.281 | 29-1 · h2 "ออฟฟิศศูนย์สั่งข้าว" | taught |
| B35 Wider: more brittle, slower, dearer | p.281 | 29-1 · h2 "จาก 20 เหลือสาม" | taught |
| B34 Flaky tests lose trust | p.281 | 29-1 · h2 "แดงจนไม่มีใครดู" | taught |
| B36 Smallest scope that is enough | p.281 | 29-1 · h2 "จาก 20 เหลือสาม" | taught |
| B37 Test pyramid | p.281 | 29-1 · h2 "จาก 20 เหลือสาม" | taught |
| **29.2 Size (p.281-283)** |  |  |  |
| B41 Size: what it needs to run | p.281 | 29-2 · h2 "เล็กที่สุดที่ยังตอบได้" | taught |
| B42 Closer to reality, larger | p.281 | 29-2 · h2 "เล็กที่สุดที่ยังตอบได้" | taught |
| B40 Scope and size are two things | p.282 | 29-2 · h2 "เล็กที่สุดที่ยังตอบได้" | taught |
| B45 Small | p.282 | 29-2 · h2 "เล็กที่สุดที่ยังตอบได้" | taught |
| B44 Medium | p.282 | 29-2 · h2 "เล็กที่สุดที่ยังตอบได้" | taught |
| B43 Large | p.282 | 29-2 · h2 "เล็กที่สุดที่ยังตอบได้" | taught |
| B46 Smallest test for a behaviour | p.282 | 29-2 · h2 "เล็กที่สุดที่ยังตอบได้" | taught |
| B47 Test double | p.282 | 29-2 · h2 "โลกของเดือนมีนาคม" | taught |
| B51 Fake | p.282 | 29-2 · h2 "ตัวแทนที่เก่งกว่าตัวจริง" | taught |
| B50 Stub | p.282-283 | 29-2 · h2 "ตัวแทนที่เก่งกว่าตัวจริง" | taught |
| B49 Mock | p.283 | 29-2 · h2 "ตัวแทนที่เก่งกว่าตัวจริง" | taught |
| B48 The less alike, the less worth | p.283 | 29-2 · h2 "โลกของเดือนมีนาคม" | taught |
| B52 The real one first | p.283 | 29-2 · h2 "ตัวแทนที่เก่งกว่าตัวจริง" | taught |
| B54 Fake kept by its makers | p.283 | 29-2 · h2 "ตัวแทนที่เก่งกว่าตัวจริง" | taught |
| B53 Stub and mock last | p.283 | 29-2 · h2 "ตัวแทนที่เก่งกว่าตัวจริง" | taught |
| B56 Canned answers with contract tests | p.283 | 29-2 · h2 "ไฟล์ห้าคำถาม" | taught |
| B55 Contract: request and answer | p.283 | 29-2 · h2 "ไฟล์ห้าคำถาม" | taught |
| B58 One HTTP request and its response | p.283 | 29-2 · h2 "ไฟล์ห้าคำถาม" | taught |
| B57 The other side runs the file too | p.283 | 29-2 · h2 "ไฟล์ห้าคำถาม" | taught |
| **29.3 Practical considerations (p.283-285)** |  |  |  |
| B59 Testing is a trade-off | p.283 | 29-2 · h2 "เล็กที่สุดที่ยังตอบได้" | taught |
| B61 The book's endpoint with three neighbours | p.283 | 29-2 · h2 "เล็กที่สุดที่ยังตอบได้" | taught |
| B60 Small, and close to the real thing | p.283-284 | 29-2 · h2 "เล็กที่สุดที่ยังตอบได้" | taught |
| B64 A neighbour that is never asked | p.284 | 29-2 · h2 "เล็กที่สุดที่ยังตอบได้" | taught |
| B63 In-memory store by its makers | p.284 | 29-2 · h2 "เล็กที่สุดที่ยังตอบได้" | taught |
| B62 Trial address of the payment firm | p.284 | 29-2 · h2 "ไฟล์ห้าคำถาม" | taught |
| B66 Remove a person everywhere | p.284 | 29-2 · h2 "เล็กที่สุดที่ยังตอบได้" | taught |
| B67 GDPR fines | p.284 | 29-2 · h2 "เล็กที่สุดที่ยังตอบได้" | taught |
| B65 Silent and bad: go the whole way | p.284-285 | 29-2 · h2 "เล็กที่สุดที่ยังตอบได้" | taught |
| **29.4 Formal verification (p.285-287)** |  |  |  |
| B69 Small bugs before there is code | p.285 | 29-3 · h2 "ต่างคนต่างเจอรูของอีกคน" | taught |
| B71 One page or mathematics | p.285 | 29-3 · h2 "เรื่องที่ใหญ่กว่าถุงหนึ่งใบ" | taught |
| B68 Hard to write what is not understood | p.285 | 29-3 · h2 "เรื่องที่ใหญ่กว่าถุงหนึ่งใบ" | taught |
| B70 A text for others, a guide | p.285 | 29-3 · h2 "เรื่องที่ใหญ่กว่าถุงหนึ่งใบ" | taught |
| B81 Model checking | p.285 | 29-3 · h2 "เรื่องที่ใหญ่กว่าถุงหนึ่งใบ" | taught |
| B74 Not every corner | p.285 | 29-3 · h2 "เรื่องที่ใหญ่กว่าถุงหนึ่งใบ" | taught |
| B73 Only where bugs hide | p.285 | 29-3 · h2 "เรื่องที่ใหญ่กว่าถุงหนึ่งใบ" | taught |
| B75 How coarse to draw | p.285 | 29-3 · h2 "เรื่องที่ใหญ่กว่าถุงหนึ่งใบ" | taught |
| B84 TLA+ | p.285 | 29-3 · h2 "เรื่องที่ใหญ่กว่าถุงหนึ่งใบ" | taught |
| B85 S3 and Cosmos DB | p.285 | 29-3 · h2 "เรื่องที่ใหญ่กว่าถุงหนึ่งใบ" | taught |
| B80 State | p.285 | 29-3 · h2 "ไล่ให้ครบทุกลำดับ" | taught |
| B79 All sequences are the description | p.286 | 29-3 · h2 "ไล่ให้ครบทุกลำดับ" | taught |
| B76 Ask whether the qualities hold | p.286 | 29-3 · h2 "สองประโยคก่อนเขียนโค้ด" | taught |
| B78 Safety | p.286 | 29-3 · h2 "สองประโยคก่อนเขียนโค้ด" | taught |
| B77 Liveness | p.286 | 29-3 · h2 "สองประโยคก่อนเขียนโค้ด" | taught |
| B82 Rare sequences turn up at scale | p.286 | 29-3 · h2 "เรื่องที่ใหญ่กว่าถุงหนึ่งใบ" | taught |
| B72 People miss rare combinations | p.286 | 29-3 · h2 "ต่างคนต่างเจอรูของอีกคน" | taught |
| B86 Moving a store without a pause | p.286 | 29-3 · h2 "ย้ายบ้านโดยไม่ปิดร้าน" | taught |
| B88 Dual write, read the old | p.286 | 29-3 · h2 "ย้ายบ้านโดยไม่ปิดร้าน" | taught |
| B89 Copy what is older | p.286 | 29-3 · h2 "ย้ายบ้านโดยไม่ปิดร้าน" | taught |
| B87 Switch over at the end | p.286 | 29-3 · h2 "ย้ายบ้านโดยไม่ปิดร้าน" | taught |
| B90 Crash between two writes | p.286 | 29-3 · h2 "ย้ายบ้านโดยไม่ปิดร้าน" | taught |
| B83 The way to the error | p.286 | 29-3 · h2 "ไล่ให้ครบทุกลำดับ" | taught |
| B92 All-or-nothing does not cure order | p.286-287 | 29-3 · h2 "ย้ายบ้านโดยไม่ปิดร้าน" | taught |
| B91 Two writers, two orders | p.286-287 | 29-3 · h2 "ย้ายบ้านโดยไม่ปิดร้าน" | taught |
| B93 One ordered channel | p.287 | 29-3 · h2 "ย้ายบ้านโดยไม่ปิดร้าน" | taught |
| B94 Trying out a plan | p.287 | 29-3 · h2 "ไล่ให้ครบทุกลำดับ" | taught |
