# Coverage map · Software Engineering at Google · Chapter 22 "Large-Scale Changes" (p.459-478)

Written 2026-12-25. Five episodes, 1 to 16 July 2027 of our สมมุติ team (repository of 787 Python files generated and changed for real on one machine). Titles and page ranges only, no book text. h2 names are shortened.

| Section | Pages | Where taught | Status |
|---|---|---|---|
| Opening | p.459 | 22-1 · "ใหญ่แค่ไหน" | taught |
| What Is a Large-Scale Change? | p.460-461 | 22-1 · "บวกเจ็ดเอง", "ใหญ่แค่ไหน", expander | taught |
| Who Deals with LSCs? | p.461-462 | 22-2 · "แปดชั่วโมง", "ทำไมสามทีมไม่เริ่ม" | taught |
| Case Study: Filling Potholes | p.462 | 22-2 · "สองงานที่ไม่ได้ไปต่อ" | brief |
| Barriers, opening; Technical Limitations | p.463 | 22-1 · "ใหญ่แค่ไหน", expander | brief |
| Merge Conflicts | p.463-464 | 22-1 · "ชนสองรอบ" | taught |
| No Haunted Graveyards | p.464 | 22-1 · "ไฟล์ที่สคริปต์เว้นไว้"; 22-5 · "ไฟล์ของแชมป์" | taught |
| Heterogeneity | p.464-465 | 22-3 · "ถูกทุกบรรทัด"; 22-4 · "ด่านไหนข้ามได้" | brief |
| Testing (barrier) | p.465 | 22-1 · "สมมุติว่าวันจันทร์" | taught |
| Box: Testing LSCs | p.466-467 | 22-1 · expander, "กดรับเก้าครั้ง"; 22-4 · "คืนวันจันทร์", expander | taught |
| Code Review (barrier) | p.467 | 22-1 · "กดรับเก้าครั้ง" | taught |
| Case Study: scoped_ptr | p.467-468 | 22-3 · expander, "เจ็ดเทสต์"; 22-4 · "ชิ้นที่ยืนเองไม่ได้" (function and callers) | brief |
| LSC Infrastructure, opening | p.468 | 22-2 · "สองงานที่ไม่ได้ไปต่อ" | brief |
| Policies and Culture | p.469-470 | 22-2 · "ปลื้มบอกว่าไม่ได้", "เขียนบ่ายเดียว" | taught |
| Codebase Insight | p.470 | 22-3 · "374, 397 หรือ 381", "ต้องมีเครื่องมือใหญ่แค่ไหน" | taught |
| Change Management | p.470 | 22-4 · "เปิดไว้ทีละสี่" | taught |
| Testing (support) | p.471 | 22-4 · first h2 (whole app, tests several steps away), "ชิ้นที่ยืนเองไม่ได้" | taught |
| Language Support | p.471-472 | 22-3 · "ต้องมีเครื่องมือใหญ่แค่ไหน", "ทำไมไม่แก้ตามที่ Python บอก", expander, "ถูกทุกบรรทัด", "สัปดาห์นี้ลองทำ" (rejected before the tests) | taught |
| Case Study: Operation RoseHub | p.472 | 22-3 · "สี่ไฟล์ที่ยกให้คน" | brief |
| The LSC Process, opening | p.472 | 22-2 · "หกบรรทัด", "สองงาน" | brief |
| Authorization | p.473 | 22-2 · "หกบรรทัด", "สองงาน", team section (fast track); 22-5 · "รอบหน้า" (a family of changes) | taught |
| Change Creation | p.473-474 | 22-3 · "ทิ้งผลไป เก็บสคริปต์ไว้" | taught |
| Sharding and Submitting | p.474 | 22-4 · first h2, "เปิดไว้ทีละสี่" | taught |
| Cattle Versus Pets | p.474-475 | 22-5 · "ไฟล์ที่สี่" | taught (own picture) |
| Testing (pieces) | p.475-476 | 22-4 · "คืนวันจันทร์", "แดงขึ้นมา" | taught |
| Mailing reviewers | p.476 | 22-4 · "ด่านไหนข้ามได้", "เปิดไว้ทีละสี่" | taught |
| Reviewing | p.476-477 | 22-5 · "แปดไฟล์แรก", "เลื่อนนาฬิกา" | taught |
| Submitting | p.477 | 22-4 · "ด่านไหนข้ามได้", "เปิดไว้ทีละสี่" | taught |
| Cleanup | p.477 | 22-5 · "เสร็จแปลว่าอะไร" | taught |
| Conclusion, TL;DRs | p.477-478 | 22-5 · "รอบหน้าจะง่ายกว่านี้"; 22-2 · "สองงาน" | taught |

## Ideas (numbers of the digest)
| Idea | Where | Status |
|---|---|---|
| 22-1.3, 1.4 | 22-1 · "บวกเจ็ดเอง" | taught |
| 22-1.12, 1.19, 1.21 | 22-1 · "กดรับเก้าครั้ง" | taught |
| 22-1.22 | 22-1 · "ชนสองรอบ" | taught |
| 22-1.6 to 1.8; 1.9 | 22-1 · "ชนสองรอบ"; team section | taught |
| 22-1.10 to 1.14 | 22-1 · "สมมุติว่าวันจันทร์" | taught |
| 22-1.1, 1.2, 1.5, 1.17, 1.18, 1.20 | 22-1 · "ใหญ่แค่ไหน" | taught |
| 22-1.15, 1.16, 1.27, 1.28 | 22-1 · expander | brief |
| 22-1.23 to 1.26 | 22-1 · "ไฟล์ที่สคริปต์เว้นไว้"; age no longer matters: 22-5 · "ไฟล์ของแชมป์" | taught |
| 22-2.1 to 2.5, 2.10 | 22-2 · "แปดชั่วโมง" | taught |
| 22-2.6 to 2.9, 2.11 | 22-2 · "ทำไมสามทีมไม่เริ่ม" | taught |
| 22-2.12, 2.13, 2.23 to 2.25 | 22-2 · "ปลื้มบอกว่าไม่ได้" | taught |
| 22-2.14 to 2.16 | 22-2 · "เขียนบ่ายเดียว" | taught |
| 22-2.17 to 2.21, 2.30 | 22-2 · "หกบรรทัด"; 2.21 also team section and 22-5 · "รอบหน้า" | taught |
| 22-2.22, 2.26 to 2.29 | 22-2 · "สองงาน" | taught |
| 22-3.5 to 3.9 | 22-3 · "374, 397 หรือ 381" | taught |
| 22-3.1 to 3.4, 3.10, 3.11, 3.31 | 22-3 · "ต้องมีเครื่องมือใหญ่แค่ไหน" | taught |
| 22-3.12, 3.13 | 22-3 · "เจ็ดเทสต์" | taught |
| 22-3.14 to 3.17 | 22-3 · "ทำไมไม่แก้ตามที่ Python บอก", expander | taught |
| 22-3.30 | 22-4 · "ชิ้นที่ยืนเองไม่ได้" | taught |
| 22-3.21 to 3.23 | 22-3 · "ถูกทุกบรรทัด" | taught |
| 22-3.24, 4.30, 4.31 | 22-4 · "ด่านไหนข้ามได้" | taught |
| 22-3.18 to 3.20 | 22-3 · "ทิ้งผลไป" | taught |
| 22-3.25, 3.26 | 22-3 · "สี่ไฟล์ที่ยกให้คน" | taught |
| 22-3.27 to 3.29 | 22-5 · "เสร็จแปลว่าอะไร" | taught |
| 22-4.1 to 4.3 | 22-4 · first h2 | taught |
| 22-4.4, 4.5 | 22-4 · "ชิ้นที่ยืนเองไม่ได้" | taught |
| 22-4.6 to 4.13 | 22-4 · "คืนวันจันทร์"; 4.6 in the first h2; 4.7, 4.12, 4.13 in the expander | taught |
| 22-4.14 to 4.20 | 22-4 · "แดงขึ้นมา" | taught |
| 22-4.24, 4.32, 4.33 | 22-4 · "เปิดไว้ทีละสี่" | taught |
| 22-4.21 to 4.23 | 22-5 · opening, "เลื่อนนาฬิกา" | taught |
| 22-4.25 to 4.27 | 22-5 · "แปดไฟล์แรก", "ไฟล์ที่สี่" | taught |
| 22-4.28, 4.29 | 22-5 · "ไฟล์ที่สี่" | taught |
| 22-3.32, 4.34 to 4.36 | 22-5 · "รอบหน้าจะง่ายกว่านี้" | taught |
