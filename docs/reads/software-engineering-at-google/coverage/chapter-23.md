# Coverage map · Software Engineering at Google · Chapter 23 "Continuous Integration" (p.479-504)

Written 2026-12-25. Six episodes, 2 to 20 August 2027 of our สมมุติ team (people and numbers invented, programs ours, run on one machine). Titles and page ranges only, no book text. h2 names are shortened. The digest's episode 23-3 became our 23-3 and 23-4.

| Section | Pages | Where taught | Status |
|---|---|---|---|
| Opening | p.479-480 | 23-1 · "โค้ดเราไม่ได้ขยับ", "เครื่องรู้มาแปดคืน" (aim), "คำถามหนึ่งข้อ", "พี่โจถามราคา" (proof) | taught |
| CI Concepts: Fast Feedback Loops | p.481-482 | 23-1 · "เครื่องรู้มาแปดคืน", "ห้าเรื่องล่าสุด"; 23-6 · "แพ็กถูก" (version skew) | taught |
| Accessible and actionable feedback | p.482-483 | 23-1 · "ส่งให้คนที่แก้ได้" | taught |
| Automation, opening | p.483 | 23-1 · "คำถามหนึ่งข้อ", "พี่โจถามราคา" | brief |
| Continuous Build | p.483 | 23-2 · "main กับ green" | taught |
| Continuous Delivery | p.483-485 | 23-6 · "กล่องใบเดียว", "แพ็กถูก", "ให้มันออกเอง" | taught |
| Continuous Testing, Why presubmit isn't enough | p.485-486 | 23-2 · first four h2 | taught |
| Presubmit versus post-submit | p.486 | 23-2 · "เทสต์แบบไหนได้อยู่ก่อนรวม", "แก้มุมไหน" (own sets) | taught |
| Release candidate testing | p.486-487 | 23-6 · "หาในประวัติ", "แพ็กถูก", "ห้าโมงสิบนาที", "ชุดวันที่ 19" | taught |
| Production testing | p.487 | 23-6 · "ออกไปแล้ว" | taught |
| CI Is Alerting | p.487-489 | 23-4 · "เทสต์นี้ปลุกคน", "ถอยก็ไม่ได้", "ห้าใบ" (error budget) | taught, the book's examples left out |
| CI Challenges | p.490-491 | 23-2 · "แก้มุมไหน"; 23-3 · "แดงจริงหรือเปล่า"; 23-4 · "ห้าใบ", "ถอยก็ไม่ได้"; 23-5 · expander; 23-6 · "ออกไปแล้ว" (the test itself is wrong) | taught |
| Hermetic Testing | p.491-492 | 23-5 · "เทสต์ยอดเงิน", "คำตอบเก่า", "ตัดของข้างนอก" | taught |
| The Hermetic Google Assistant | p.492-493 | 23-5 · "ตัดของข้างนอก", "ต้องมีทั้งสองที่" and the expander; 23-2 · "เทสต์แบบไหน" (red walked past) | brief |
| TAP: opening, presubmit optimization | p.494-495 | 23-2 · "300 ครั้ง", expander | taught |
| TAP: Build Cop, culprit finding, failure management | p.494-495 | 23-3 · all h2 | taught |
| TAP: resource constraints | p.496 | 23-2 · "แก้มุมไหน" (run) | taught |
| Takeout: introduction, scenario 2 | p.496, p.498-499 | 23-1 · "เครื่องรู้มาแปดคืน", "ส่งให้คนที่แก้ได้" | brief |
| Takeout: scenario 1 | p.496-498 | 23-6 · "แพ็กถูก" and its expander | brief |
| Takeout: scenario 3, further challenges | p.499-500, p.502 | 23-5 · "แล้วตัวที่ร้านใช้อยู่", "ต้องมีทั้งสองที่" | taught |
| Takeout: scenario 4 | p.500-502 | 23-4 · "เงียบวันนี้", "ป้ายที่ทวง", "แดงเพราะเปิด" (runs), "ห้าใบ", "ถ้าทีมเรา" (MTTCU) | taught |
| But I Can't Afford CI, Conclusion | p.503 | 23-1 · "พี่โจถามราคา", "ห้าเรื่องล่าสุด", "ถ้าทีมเรา" | taught |
| TL;DRs | p.503 | spread over 23-1 and 23-2 | brief |

## Ideas (numbers of the digest)
| Idea | Where | Status |
|---|---|---|
| 23-1.1 | 23-1 · "เครื่องรู้มาแปดคืน" | taught |
| 23-1.7, 1.9, 1.11, 1.31 | 23-1 · "คำถามหนึ่งข้อ" | taught |
| 23-1.10 | 23-1 · "พี่โจถามราคา" | taught |
| 23-1.2 to 1.6 | 23-1 · "โค้ดเราไม่ได้ขยับ" (1.4 one sentence) | taught |
| 23-1.8 | 23-1 · "คำถามหนึ่งข้อ" | brief |
| 23-1.12, 1.17 | 23-1 · "เครื่องรู้มาแปดคืน", "ห้าเรื่องล่าสุด" | taught; the row from fast to slow skipped: the book's figure |
| 23-1.13, 1.14, 1.16, 1.27 | 23-1 · "ห้าเรื่องล่าสุด" | taught |
| 23-1.15 | 23-6 · "แพ็กถูก" (the phone app case) | taught |
| 23-1.18 to 1.25 | 23-1 · "ส่งให้คนที่แก้ได้" (1.24, 1.25 brief; 1.23 in "เครื่องรู้มาแปดคืน") | taught |
| 23-1.26, 1.29, 1.30, 1.32 | 23-1 · "พี่โจถามราคา" | taught |
| 23-1.28 | 23-1 · "ถ้าทีมเรา" | brief |
| 23-2.1, 2.2, 2.9 | 23-2 · "ให้เข้าทีละชิ้น" | taught |
| 23-2.3 to 2.5, 2.15 | 23-2 · "300 ครั้ง" | taught |
| 23-2.6, 2.7 | 23-2 · "เขียวกับ main" (run) | taught |
| 23-2.8 | 23-2 · expander | expander |
| 23-2.10, 2.12 to 2.14, 2.32 | 23-2 · "เทสต์แบบไหน" (2.13 closed large tests in 23-5) | taught |
| 23-2.11, 2.30 | 23-2 · "แก้มุมไหน" | brief |
| 23-2.31 | 23-6 · "ชุดวันที่ 19" (small tests first, the long suite on the shared machine) | brief |
| 23-2.16 to 2.20 | 23-2 · "main กับ green" (run) | taught |
| 23-2.21 to 2.24, 2.26, 2.27 | 23-2 · "แก้มุมไหน" (run) | taught |
| 23-2.25, 2.28, 2.29 | 23-2 · expander | expander |
| 23-3.1 to 3.3 | 23-3 · "วันนี้เวรใคร" | taught |
| 23-3.4 to 3.8 | 23-3 · "เอาออกก่อน" (run) | taught |
| 23-3.9 to 3.11 | 23-3 · "เจ็ดชิ้น" (run) | taught |
| 23-3.12, 3.34 | 23-3 · "ผ่าครึ่งด้วยเทสต์ที่โกหก" (simulation) | taught |
| 23-3.13, 3.14 | 23-3 · "แดงจริงหรือเปล่า" | taught |
| 23-3.15, 3.16, 3.23, 3.24 | 23-4 · "ถอยก็ไม่ได้" | taught |
| 23-3.18 to 3.22, 3.36 | 23-4 · "เทสต์นี้ปลุกคน" | taught |
| 23-3.25 to 3.27 | 23-4 · "เงียบวันนี้" (run) | taught |
| 23-3.29, 3.30 | 23-4 · "ป้ายที่ทวง" (run) | taught |
| 23-3.17, 3.28, 3.31, 3.33 | 23-4 · "ห้าใบ" | taught |
| 23-3.35 | 23-4 · "ถ้าทีมเรา" | brief |
| 23-3.32 | 23-4 · "แดงเพราะเปิดไม่พร้อมกัน" (run) | taught |
| 23-4.1, 4.21 to 4.25 | 23-5 · "แล้วตัวที่ร้านใช้อยู่" (run) | taught |
| 23-4.2, 4.26 | 23-5 · "ต้องมีทั้งสองที่" | taught |
| 23-4.3 to 4.10 | 23-5 · "เทสต์ยอดเงิน" | taught |
| 23-4.13 to 4.16, 4.34 | 23-5 · "คำตอบเก่า" (two runs) | taught |
| 23-4.11, 4.12, 4.17 to 4.20, 4.33 | 23-5 · "ตัดของข้างนอก", "ต้องมีทั้งสองที่"; 23-2 · "เทสต์แบบไหน" | taught |
| 23-4.27 to 4.31 | 23-5 · expander | expander |
| 23-4.32 | 23-5 · "ต้องมีทั้งสองที่" | brief; the book's security update skipped |
| 23-5.1, 5.2, 5.3, 5.4, 5.5, 5.7 | 23-6 · "กล่องใบเดียว" | taught |
| 23-5.14 | 23-6 · "หาในประวัติ" (run) | taught |
| 23-5.8 to 5.12, 5.20, 5.21 | 23-6 · "แพ็กถูก" (run) | taught |
| 23-5.17, 5.18, 5.22 to 5.26, 5.33, 5.34 | 23-6 · "แพ็กถูก", its expander and "ชุดวันที่ 19" | brief |
| 23-5.19 | 23-6 · "แพ็กถูก" (unit tests do not read the file) | brief |
| 23-5.15 | 23-6 · "ห้าโมงสิบนาที" | taught |
| 23-5.13, 5.16, 5.32 | 23-6 · "ชุดวันที่ 19" | taught |
| 23-5.27 to 5.29 | 23-6 · "ออกไปแล้ว" | taught |
| 23-5.6, 5.30, 5.31 | 23-6 · "ให้มันออกเอง" | taught |
| Borg, Kubernetes | none | skipped: chapter 25 |
| Forsgren and others, *Accelerate* | none | skipped: named in the book without a number |
