# Coverage map · Software Engineering at Google · Chapter 13 "Test Doubles" (p.257-280)

Written 2026-12-24. Five episodes, 30 November to 11 December of our สมมุติ team: the job that sends payment reminders and what it needs (all code ours, run). Titles and page ranges only, no book text. h2 names are shortened. The 19 examples of the chapter are not copied.

| Section | Pages | Where taught | Status |
|---|---|---|---|
| Opening | p.257-258 | 13-1 · "ทำไมไม่มีใครกดรัน", "mock ให้แล้วนะ" | taught |
| The Impact of Test Doubles on Software Development | p.258 | 13-1 · "ไฟล์เก่าอีกไฟล์", "ข้อความจริงฉบับแรก" | taught |
| Test Doubles at Google | p.258-259 | 13-2 · "mock ของเราไปโผล่" | taught |
| An Example Test Double | p.259-260 | 13-1 · "ของแทนที่ไม่ทำอะไรเลย" | taught |
| Seams | p.260-261 | 13-1 · "ทำไมไม่มีใครกดรัน", "ไฟล์เก่าอีกไฟล์" | taught |
| Mocking Frameworks | p.261-262 | 13-1 · "mock ให้แล้วนะ" | taught |
| Techniques for Using Test Doubles (Faking, Stubbing, Interaction Testing in brief) | p.262-264 | 13-1 · "อยากรู้สามเรื่อง" | taught |
| Real Implementations | p.264-265 | 13-2 · "เทสต์ถามคนที่ไม่รู้", "mock ของเราไปโผล่" | taught |
| Prefer Realism Over Isolation | p.265-266 | 13-2 · "เทสต์ถามคนที่ไม่รู้", "ประกอบยาก" | taught |
| Case Study: @DoNotMock | p.266 | 13-2 · "mock ของเราไปโผล่" | taught |
| How to Decide: execution time | p.266-267 | 13-2 · "ช้าไหม วัดเอา", "ถ้าทีมเราไม่ใช่ Google" | taught |
| How to Decide: determinism | p.267-268 | 13-2 · "อีกห้าอย่าง", "ช้าไหม วัดเอา" | taught |
| How to Decide: dependency construction | p.268-269 | 13-2 · "ประกอบยาก" | taught |
| Faking | p.269 | 13-1 · "อยากรู้สามเรื่อง"; 13-3 · "ถามถูก", "เหมือนแค่ไหนถึงพอ" | taught |
| Why Are Fakes Important? | p.270 | 13-3 · "ตัวไหนไม่ต้องมี fake" | brief |
| When Should Fakes Be Written? | p.270 | 13-3 · "เดือนหน้ากติกาเปลี่ยน", expander | taught |
| The Fidelity of Fakes | p.271 | 13-3 · "ถามถูก", "เหมือนแค่ไหนถึงพอ" | taught |
| Fakes Should Be Tested | p.272 | 13-3 · "ถามสองคน", "เดือนหน้ากติกาเปลี่ยน" | taught |
| What to Do If a Fake Is Not Available | p.272 | 13-3 · "ตัวไหนไม่ต้องมี fake" | taught |
| Stubbing | p.272-273 | 13-4 · "บรรทัดที่ผิดอยู่ในเทสต์" | taught |
| The Dangers of Overusing Stubbing | p.273-275 | 13-4 · "คำตอบทั้งเก้าอัน", "สี่ตัวพร้อมกัน" | taught |
| When Is Stubbing Appropriate? | p.275 | 13-4 · "วันพฤหัสนี้ไม่มีเรต", "สี่ตัวพร้อมกัน" | taught |
| Interaction Testing | p.275 | 13-5 · "กล่องขาออก" | brief |
| Prefer State Testing Over Interaction Testing | p.275-277 | 13-5 · "กล่องขาออก", "ส่งแล้ว แปลว่าถึงไหม"; 12-2 | taught |
| When Is Interaction Testing Appropriate? | p.277 | 13-5 · "31 ร้าน", "ส่งแล้ว แปลว่าถึงไหม" | taught |
| Best Practices for Interaction Testing | p.277-279 | 13-5 · "แล้วอีกเก้าบรรทัด", "แก้คำเดียว" | taught |
| Conclusion, TL;DRs | p.280 | 13-5 · "ส่งแล้ว แปลว่าถึงไหม"; TL;DRs spread over 13-2 to 13-5 | brief |

## Ideas (numbers of the digest)
| Idea | Where | Status |
|---|---|---|
| 13-1.1, 13-1.4 to 13-1.6 | 13-1 · ทำไมไม่มีใครกดรัน | taught |
| 13-1.2 | 11-2 (glossed there); 13-1 · mock ให้แล้วนะ | brief |
| 13-1.3 | 13-1 · ของแทนที่ไม่ทำอะไรเลย | taught |
| 13-1.7, 13-1.9 | 13-1 · ไฟล์เก่าอีกไฟล์ | taught |
| 13-1.8 | 13-1 · ถ้าทีมเราไม่ใช่ Google | brief |
| 13-1.10 to 13-1.14, 13-1.20, 13-1.21 | 13-1 · อยากรู้สามเรื่อง | taught |
| 13-1.15, 13-1.16, 13-1.22 | 13-1 · mock ให้แล้วนะ | taught |
| 13-1.17 to 13-1.19 | 13-1 · ข้อความจริงฉบับแรก (17 also in the popover) | taught |
| 13-2.1, 13-2.16 to 13-2.19 | 13-2 · เทสต์ถามคนที่ไม่รู้ | taught |
| 13-2.2, 13-2.3, 13-2.9 to 13-2.12 | 13-2 · อีกห้าอย่าง | taught |
| 13-2.5 to 13-2.8, 13-2.20 | 13-2 · ประกอบยาก | taught |
| 13-2.4, 13-2.13 to 13-2.15 | 13-2 · ช้าไหม วัดเอา | taught |
| 13-2.21 to 13-2.25 | 13-2 · mock ของเราไปโผล่ (part of 23 in the popover) | taught |
| 13-3.1 | 13-3 · ถามถูก แต่ถามผิดคน, เหมือนแค่ไหนถึงพอ (also in 13-1) | taught |
| 13-3.12, 13-3.16 to 13-3.21 | 13-3 · ตัวไหนไม่ต้องมี fake | taught |
| 13-3.2 | 13-3 · ถามถูก แต่ถามผิดคน | taught |
| 13-3.4 | 13-3 · ถามสองคน | taught |
| 13-3.6 to 13-3.11 | 13-3 · เหมือนแค่ไหนถึงพอ | taught |
| 13-3.3, 13-3.5, 13-3.13 to 13-3.15 | 13-3 · เดือนหน้ากติกาเปลี่ยน | taught |
| 13-3.22 | 13-3 · expander | expander |
| 13-4.1, 13-4.4 | 13-4 · บรรทัดที่ผิดอยู่ในเทสต์ (1 also in 13-1) | taught |
| 13-4.5 | 13-4 · คำตอบทั้งเก้าอัน | taught |
| 13-4.2, 13-4.3, 13-4.11, 13-4.12 | 13-4 · วันพฤหัสนี้ไม่มีเรต (12 in ถ้าทีมเราไม่ใช่ Google) | taught |
| 13-4.6 to 13-4.10, 13-4.13 to 13-4.19 | 13-4 · สี่ตัวพร้อมกัน (15 in คำตอบทั้งเก้าอัน) | taught |
| 13-5.1, 13-5.7, 13-5.8 | 13-5 · 31 ร้านได้สองครั้ง | taught |
| 13-5.2 to 13-5.6 | 13-5 · แล้วอีกเก้าบรรทัดล่ะ | taught |
| 13-5.10 to 13-5.13 | 13-5 · แก้คำเดียว แดงสามตัว | taught |
| 13-5.14, 13-5.15, 13-5.19 | 13-5 · กล่องขาออก (15 as our swapped arguments) | taught |
| 13-5.16 to 13-5.18, 13-5.20, 13-5.22 | 13-5 · ส่งแล้ว แปลว่าถึงไหม | taught |
| 13-5.9 | 13-5 · ส่งแล้ว แปลว่าถึงไหม (the old receipt mailer) | taught |
| 13-5.21 | 13-1 · mock ให้แล้วนะ (the cost side), 13-3 · ตัวไหนไม่ต้องมี fake (the speed side) | brief |

## Stories and examples left out on purpose
The film double, the card payment, the access check with three doubles, the file system, the hash, the calculator, the sorting test, the cache, the permission and the greeting: none is told, quizzes included. @DoNotMock is one credited line with our own check. No book listing is shown.
