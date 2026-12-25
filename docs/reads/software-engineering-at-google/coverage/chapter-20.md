# Coverage map · Software Engineering at Google · Chapter 20 "Static Analysis" (p.417-428)

Written 2026-12-25. Three episodes, 10 to 21 May 2027 of our สมมุติ team (programs ours, run on one machine; no linter installed). Titles and page ranges only, no book text. h2 names are shortened.

| Section | Pages | Where taught | Status |
|---|---|---|---|
| Opening | p.417-418 | 20-1 · "เครื่องรู้ก่อนพี่ตุ๊ก" | taught |
| Characteristics: Scalability | p.418 | 20-1 · "เหลือ 22", team section | taught |
| Characteristics: Usability | p.418-419 | 20-1 · "ถูกแล้ว ก็ยังไม่แก้", "เหลือ 22" | taught |
| Key Lessons, opening | p.419 | 20-1 · "ห้าข้อที่ได้เปิดต่อ" | brief |
| Focus on Developer Happiness | p.419-420 | 20-1 · "52 รายการ", "กฎเดียว" | taught |
| Part of the Core Developer Workflow | p.420 | 20-2 · "สามบรรทัดใต้ชิ้นงานของเปา" | taught |
| Empower Users to Contribute | p.420-421 | 20-3 · "ทุกครั้งแก้เสร็จ", "คนเขียนกฎไม่ใช่คนดูแล", "วันพุธมีมาอีกสองตัว" | taught |
| Tricorder | p.421-422 | 20-3 · "วันพุธมีมาอีกสองตัว", "นับใหม่วันศุกร์"; criteria 20-1 · "ห้าข้อ" | taught |
| Integrated Tools | p.422-423 | 20-3 · "เตือน 12 ครั้ง", expander; the 31 places 20-2 · "สคริปต์แก้ได้สาม" | taught |
| Integrated Feedback Channels | p.423-424 | 20-1 · "ห้าข้อ", "ถูกแล้ว ก็ยังไม่แก้"; 20-3 · "นับใหม่วันศุกร์" | taught |
| Suggested Fixes | p.424 | 20-2 · "สคริปต์แก้ได้สาม" | taught |
| Per-Project Customization | p.424-425 | 20-3 · "ข้อยกเว้นหกจุด" | taught |
| Presubmits | p.425-426 | 20-2 · "งานไล่แก้ของเก่าไปติดด่าน" | taught |
| Compiler Integration | p.426-427 | 20-2 · first three h2 | taught |
| Analysis While Editing and Browsing Code | p.427 | 20-2 · "ถ้าหมิวรู้ตั้งแต่ตอนพิมพ์", "งานไล่แก้" (last paragraph) | taught |
| Conclusion, TL;DRs | p.428 | 20-3 · "นับใหม่วันศุกร์" | brief |

## Ideas (numbers of the digest)
| Idea | Where | Status |
|---|---|---|
| 20-1.1 to 1.7 | 20-1 · "เครื่องรู้ก่อนพี่ตุ๊ก"; 1.5, 1.6 "เหลือ 22" | taught |
| 20-1.8 to 1.13 | 20-1 · "52 รายการ", "กฎเดียว" | taught |
| 20-1.14, 1.22, 1.23, 1.24, 1.26 | 20-1 · "ห้าข้อที่ได้เปิดต่อ"; the report to the author of the check: 20-3 · "วันพุธมีมาอีกสองตัว" | taught |
| 20-1.15, 1.27 | 20-1 · "ถูกแล้ว ก็ยังไม่แก้" | taught |
| 20-1.16 to 1.19, 1.21, 1.28 | 20-1 · "เหลือ 22" | taught |
| 20-1.20 | 20-1 · team section | brief |
| 20-1.25 | 20-1 · "ห้าข้อ"; 20-3 · "นับใหม่วันศุกร์" | taught |
| 20-1.29 | 20-1 · "ห้าข้อที่ได้เปิดต่อ" | brief |
| 20-2.1 to 2.3, 2.8, 2.24, 2.25 | 20-2 · "ถ้าหมิวรู้ตั้งแต่ตอนพิมพ์" | taught |
| 20-2.4 to 2.7, 2.9 | 20-2 · "สามบรรทัดใต้ชิ้นงานของเปา" | taught |
| 20-2.10 to 2.14, 2.26 | 20-2 · "งานไล่แก้ของเก่าไปติดด่าน" | taught |
| 20-2.15 to 2.23 | 20-2 · first three h2 | taught |
| 20-2.27 | 20-2 · "สคริปต์แก้ได้สาม" | taught |
| 20-2.28, 2.29 | 20-2 · team section (table) | brief |
| 20-3.1 to 3.4, 3.16 | 20-3 · "ทุกครั้งแก้เสร็จ", "วันพุธ" | taught |
| 20-3.5, 3.6 | 20-3 · "คนเขียนกฎไม่ใช่คนดูแล" | taught |
| 20-3.7, 3.8, 3.28 | 20-3 · "วันพุธมีมาอีกสองตัว"; more than 100 analyzers and 30 languages in the expander | taught |
| 20-3.9, 3.17 | 20-3 · "เตือน 12 ครั้ง" | taught |
| 20-3.11 to 3.13, 3.15, 3.18, 3.19 | 20-3 · expander (3.11 in half a sentence) | brief |
| 20-3.14 | 20-2 · "สคริปต์แก้ได้สาม" | brief |
| 20-3.20, 3.21, 3.23 to 3.26 | 20-3 · "ข้อยกเว้นหกจุด" | taught |
| 20-3.10, 3.22, 3.27, 3.29 | 20-3 · "นับใหม่วันศุกร์" | taught |
