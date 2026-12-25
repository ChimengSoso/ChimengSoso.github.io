# Coverage map · Software Engineering at Google · Chapter 21 "Dependency Management" (p.429-457)

Written 2026-12-25. Six episodes, 31 May to 18 June 2027 of our สมมุติ team (packages invented, programs ours, run offline on one machine). Titles and page ranges only, no book text. h2 names are shortened.

| Section | Pages | Where taught | Status |
|---|---|---|---|
| Opening | p.429-431 | 21-1 · "เมื่อเดือนมีนาคม", "คำถามที่ pip ไม่ได้ถาม" | taught |
| Why Is Dependency Management So Difficult? | p.431 | 21-1 · "ข้างใต้มีกี่ตัว", "คำถามที่ pip ไม่ได้ถาม" | taught |
| Conflicting Requirements and Diamond Dependencies | p.431-433 | 21-1 · first three h2 | taught |
| Importing Dependencies | p.433 | 21-2 · "ใบที่ 25", "สคริปต์ที่จะลบ" | taught |
| Compatibility Promises | p.433-436 | 21-2 · "คำสัญญาไม่เท่ากัน" (four updates of our own, ABI by a run) | taught |
| Considerations When Importing | p.436-437 | 21-2 · "ใบที่ 25", "สคริปต์ที่จะลบ", quote in "เจ้าของเก้าตัว" | taught |
| How Google Handles Importing Dependencies | p.437-439 | 21-2 · "สามใบที่ยังไม่มีใครรับ" | taught, the book's story left out |
| Dependency Management, In Theory | p.439 | 21-4 · "รุ่นที่ไม่มีใครในทีมเป็นคนเลือก" | taught |
| Nothing Changes | p.439-440 | 21-4 · "รุ่นที่ไม่มีใครในทีมเป็นคนเลือก" | taught |
| Semantic Versioning | p.440-441 | 21-3 · "ใครทำผิด", "เครื่องเทียบแล้ว", "เลขแรกขยับ"; the solver 21-4 · "สองเครื่อง", "วันที่ไม่มีคำตอบ" | taught |
| Bundled Distribution Models | p.441-442 | 21-4 · "รุ่นที่ไม่มีใครในทีมเป็นคนเลือก" | taught |
| Live at Head | p.442-443 | 21-5 · "ถ้าทุกคนยืนที่ตัวล่าสุด", "เล่นเป็นคนทำให้จบ", "ฝั่งคนใช้ก็มีงาน" | taught |
| The Limitations of SemVer | p.443-444 | 21-3 · "แค่เติมของใหม่ ก็พังได้" | taught |
| SemVer Might Overconstrain | p.444-445 | 21-3 · "เลขแรกขยับ แต่เราไม่เจ็บ" | taught |
| SemVer Might Overpromise | p.445-446 | 21-3 · "ใครทำผิด", "เครื่องเทียบแล้ว" | taught |
| Motivations | p.446-447 | 21-3 · "สองปีของ 24 ตัว", "ถ้าจะพัง ให้เปลี่ยนชื่อ", intent in "ใครทำผิด"; tests that go red for a repair 21-5 · "ตารางที่มีชื่อคน" | taught |
| Minimum Version Selection | p.447-448 | 21-4 · "สองเครื่อง", "คนทำ billpdf เคยรัน" | taught |
| So, Does SemVer Work? | p.448-449 | 21-4 · "เลขรุ่นพอใช้เมื่อไหร่" | taught |
| Dependency Management with Infinite Resources | p.449-451 | 21-5 · first three h2 | taught |
| Exporting Dependencies, gflags | p.452-454 | 21-6 · "ชุดไหนเป็นตัวจริง", "ใครตอบวันที่ปิดงบ" | taught, causes only |
| Case Study: AppEngine | p.454-455 | 21-6 · "ของที่เราแจกไปแล้ว" | brief |
| Conclusion, TL;DRs | p.456-457 | 21-5 · "เทสต์หนึ่งตัว"; 21-2 last h2; 21-6 "ลองใส่เลข" | brief |

## Ideas (numbers of the digest)
| Idea | Where | Status |
|---|---|---|
| 21-1.1 to 1.3, 1.23 to 1.26 | 21-1 · "คำถามที่ pip ไม่ได้ถาม" | taught |
| 21-1.4 to 1.9 | 21-1 · "เมื่อเดือนมีนาคม" (1.5 brief) | taught |
| 21-1.10, 1.11, 1.16 to 1.18 | 21-1 · "ข้างใต้มีกี่ตัว" | taught |
| 21-1.12 to 1.15, 1.22 | 21-1 · "บรรทัดที่ขวางอยู่" | taught |
| 21-1.19 to 1.21 | 21-1 · "สามทาง" | taught |
| 21-2.1, 2.6, 2.14 to 2.17, 2.28 | 21-2 · "ใบที่ 25" | taught |
| 21-2.2 to 2.5, 2.18, 2.29, 2.30 | 21-2 · "สคริปต์ที่จะลบเย็นนี้" | taught |
| 21-2.7 to 2.13 | 21-2 · "คำสัญญาไม่เท่ากัน" | taught |
| 21-2.19 to 2.27 | 21-2 · "สามใบที่ยังไม่มีใครรับ"; 2.21, 2.25 also "เจ้าของเก้าตัว" | taught |
| 21-3.1, 3.2, 3.14 to 3.17, 3.25 | 21-3 · "ใครทำผิด"; 3.1, 3.2 also "เครื่องเทียบแล้ว", "เลขแรกขยับ"; hiding insides (3.17) "ถ้าจะพัง" | taught |
| 21-3.20, 3.21, 3.28, 3.29 | 21-3 · "เครื่องเทียบแล้ว" | taught |
| 21-3.7 to 3.13 | 21-3 · "เลขแรกขยับ" | taught |
| 21-3.3 to 3.6 | 21-3 · "แค่เติมของใหม่ ก็พังได้" | taught |
| 21-3.22 to 3.24 | 21-3 · "สองปีของ 24 ตัว" | taught |
| 21-3.18, 3.19, 3.26, 3.27 | 21-3 · "ถ้าจะพัง ให้เปลี่ยนชื่อ" | taught |
| 21-3.30 to 3.33 | 21-3 · team section | brief |
| 21-4.8, 4.13, 4.14 | 21-4 · "สองเครื่อง" | taught |
| 21-4.15 to 4.21 | 21-4 · "คนทำ billpdf เคยรัน"; 4.19 "วันที่ไม่มีคำตอบ" | taught |
| 21-4.9 to 4.12 | 21-4 · "วันที่ไม่มีคำตอบ" | taught |
| 21-4.1 to 4.7, 4.22 to 4.27 | 21-4 · "รุ่นที่ไม่มีใครในทีมเป็นคนเลือก" | taught |
| 21-4.28 to 4.30 | 21-4 · "เลขรุ่นพอใช้เมื่อไหร่" | taught |
| 21-5.1 to 5.4 | 21-5 · opening, "ตารางที่มีชื่อคน" | taught |
| 21-5.10 to 5.12 | 21-5 · "ในบ้านเรา" | taught |
| 21-5.5 to 5.9, 5.25 to 5.27 | 21-5 · "แล้วทำไมคนข้างนอก" | taught |
| 21-5.13 to 5.16, 5.21, 5.22 | 21-5 · "ถ้าทุกคนยืนที่ตัวล่าสุด" | taught |
| 21-5.17, 5.18 | 21-5 · "เล่นเป็นคนทำให้จบ" (run) | taught |
| 21-5.19, 5.20, 5.23, 5.24, 5.28 to 5.30 | 21-5 · "ฝั่งคนใช้ก็มีงาน" (run) | taught |
| 21-5.31 to 5.34 | 21-5 · "เทสต์หนึ่งตัว" | brief |
| 21-6.1 to 6.4, 6.10, 6.13 | 21-6 · opening, "ใครตอบวันที่ปิดงบ" | taught |
| 21-6.5, 6.6, 6.8, 6.11, 6.14, 6.15 | 21-6 · "ชุดไหนเป็นตัวจริง" | taught |
| 21-6.16 to 6.22 | 21-6 · "ของที่เราแจกไปแล้ว" | taught |
| 21-6.7, 6.9, 6.12, 6.23 to 6.25 | 21-6 · "ผลโหวตรอบสอง" | brief |
| 21-6.26 to 6.28 | 21-6 · "ลองใส่เลขที่เราไม่เคยใส่" | taught |
