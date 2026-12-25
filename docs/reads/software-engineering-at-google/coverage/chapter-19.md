# Coverage map · Software Engineering at Google · Chapter 19 "Critique: Google's Code Review Tool" (p.399-416)

Written 2026-12-25. Four episodes, 19 to 30 April 2027 of our สมมุติ team (programs and diffs ours, run on one machine). Titles and page ranges only, no book text. h2 names are shortened.

| Section | Pages | Where taught | Status |
|---|---|---|---|
| Opening | p.399 | 19-1 · "ชื่อตัวหนาสองชื่อ" | brief (what review is: ch9) |
| Code Review Tooling Principles | p.399-400 | 19-3 · "โต้งอยากเพิ่มอีกช่องเดียว"; links and the refused all-in-one tool: 19-2 · "ของที่อยู่ห่างไปหนึ่งคลิก"; trust: 19-4 · "เก้าชิ้นที่เปลี่ยนหลังกดรับ" | taught |
| Code Review Flow | p.400-402 | 19-1 · "จูน 21 โต้ง 1" (ways out), "เช้ามาเปิดหน้าไหนก่อน" (emergency); the steps themselves: 9-2 | brief |
| Notifications | p.402 | 19-1 · "เช้ามาเปิดหน้าไหนก่อน"; 19-2 · "ของที่อยู่ห่างไปหนึ่งคลิก" | taught |
| Stage 1: Create a Change | p.402-403 | 19-2 · "คนแรกที่ได้ใช้คือคนเขียน", "ของที่อยู่ห่างไปหนึ่งคลิก" | taught |
| Diffing | p.403-404 | 19-2 · first four h2 | taught |
| Analysis Results | p.404-406 | 19-2 · "ผลตรวจสิบอัน", "ของที่อยู่ห่างไปหนึ่งคลิก" | taught |
| Tight Tool Integration | p.406 | 19-2 · "ของที่อยู่ห่างไปหนึ่งคลิก" | taught |
| Stage 2: Request Review | p.406-408 | 19-1 · "จูน 21 โต้ง 1"; gates: 19-2 · "ผลตรวจสิบอัน" | taught |
| Stages 3 and 4: Commenting | p.408-410 | 19-3 · "ห้าร่าง", "ตอบสั้นได้สองแบบ" | taught |
| Understanding the State of a Change, Whose turn | p.410-411 | 19-1 · "78 ชั่วโมง", "ชื่อตัวหนาสองชื่อ" | taught |
| Dashboard and Search System | p.411-412 | 19-1 · "เช้ามาเปิดหน้าไหนก่อน" | taught |
| Stage 5: Change Approvals | p.412-413 | 19-4 · first three h2; 19-3 · "ปุ่มแดงของพี่โจ" | taught |
| Stage 6: Commit | p.413 | 19-4 · "ยังขาดอะไร" (one clause) | brief |
| After Commit: Tracking History | p.414 | 19-4 · "ถ้าอีกสามเดือน" | taught |
| Case Study: Gerrit | p.414-415 | 19-4 · "เมื่อคนส่งโค้ดเป็นคนแปลกหน้า" | taught |
| Conclusion, TL;DRs | p.415-416 | 19-4 · end of "เมื่อคนส่งโค้ดเป็นคนแปลกหน้า"; 19-3 · "โต้งอยากเพิ่ม"; 19-2 · "ผลตรวจสิบอัน" | taught |

## Ideas (numbers of the digest)
| Idea | Where | Status |
|---|---|---|
| 19-1.1 to 19-1.10 | 19-1 · "78 ชั่วโมง", "ชื่อตัวหนาสองชื่อ" | taught |
| 19-1.11 to 19-1.15, 24 | 19-1 · "เช้ามาเปิดหน้าไหนก่อน" | taught |
| 19-1.16 to 19-1.19 | 19-1 · "จูน 21 โต้ง 1" | taught |
| 19-1.20 | 19-1 · "จูน 21 โต้ง 1" | brief |
| 19-1.21 | 19-1 · "เช้ามาเปิดหน้าไหนก่อน" | brief |
| 19-1.22 | 19-2 · "ของที่อยู่ห่างไปหนึ่งคลิก" | brief |
| 19-1.23 | 19-1 · "เช้ามาเปิดหน้าไหนก่อน" | brief |
| 19-2.1 to 19-2.3 | 19-2 · "หนึ่งตัวอักษร" | taught |
| 19-2.4 to 19-2.6 | 19-2 · "เลขเปลี่ยนตัวเดียว" | taught |
| 19-2.7, 11 to 13 | 19-2 · "คนแรกที่ได้ใช้" | taught |
| 19-2.8 to 19-2.10 | 19-2 · "จูนกลับมาอ่านรอบสอง" | taught |
| 19-2.14, 15, 18, 20, 25 to 27 | 19-2 · "ของที่อยู่ห่างไปหนึ่งคลิก" | taught |
| 19-2.16, 17, 19, 21 to 24 | 19-2 · "ผลตรวจสิบอัน" (16: one clause in "จูนกลับมาอ่านรอบสอง") | taught |
| 19-3.1, 2, 4, 24, 32 | 19-3 · "โต้งอยากเพิ่มอีกช่องเดียว" | taught |
| 19-3.25 | 19-2 · "ของที่อยู่ห่างไปหนึ่งคลิก" | brief |
| 19-3.3, 5, 6 | 19-3 · "ปุ่มแดงของพี่โจ"; the mild word: "ตอบสั้นได้สองแบบ" | taught |
| 19-3.18 | 19-3 · "ห้าร่าง" | taught |
| 19-3.17, 19, 21 to 23 | 19-3 · "ตอบสั้นได้สองแบบ" | taught |
| 19-3.20 | 19-2 · "ของที่อยู่ห่างไปหนึ่งคลิก" | brief |
| 19-3.7 to 19-3.9, 16, 26 | 19-4 · "ยังขาดอะไร" | taught |
| 19-3.10 to 19-3.12 | 19-4 · "สองข้อที่ไม่มีใครกลับมาตรวจ" (taking a yes back: "เก้าชิ้น") | taught |
| 19-3.13 to 19-3.15 | 19-4 · "เก้าชิ้นที่เปลี่ยนหลังกดรับ" | taught |
| 19-3.27 | 19-4 · "ถ้าอีกสามเดือน" | taught |
| 19-3.28 to 19-3.31 | 19-4 · "เมื่อคนส่งโค้ดเป็นคนแปลกหน้า" (time spent on review: "เราเลือกคนละทางกับเล่ม") | taught |

Skipped: names of Google's other tools except GwsQ (names only); the size of most changes (p.415, 9-3 has the advice); the longest common subsequence (method name only).
