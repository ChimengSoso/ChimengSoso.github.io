# Coverage map · Software Engineering at Google · Chapter 9 "Code Review" (p.165-183)

Written 2026-12-23. Four episodes, August of the same สมมุติ story. Titles and page ranges only, no book text. h2 names are shortened.

| Section | Pages | Where taught | Status |
|---|---|---|---|
| Opening | p.165-166 | 9-1 · "ไม่เจอบั๊กสักตัว" | taught |
| Code Review Flow | p.166-167 | 9-2 · "คนที่สองเจออะไรบ้าง" (figure) | taught, steps not listed |
| Code Is a Liability | p.167 | 9-3 · "640 บรรทัด" | taught |
| How Code Review Works at Google | p.167-169 | 9-2 · "คำถามที่ไม่มีใครตอบ" | taught |
| Ownership | p.169-170 | 9-2 · "เขียนชื่อไว้ข้างโฟลเดอร์", "ใครควรเป็นชื่อที่สอง" | taught |
| Code Review Benefits | p.170-171 | 9-1 · "ราคาที่จ่าย", "บ่ายนั้นใครได้อะไร" | taught, list not shown |
| Code Correctness | p.171-172 | 9-1 · "ลองลบเงื่อนไข"; 9-4 · "ฝ้ายอยากได้อะไร" | taught |
| Comprehension of Code | p.172-173 | 9-1 · "ไม่เจอบั๊กสักตัว", "ทำไมคนถามควรเป็นกิ่ง" | taught |
| Code Consistency | p.173-174 | 9-1 · "ทำไมคนถามควรเป็นกิ่ง" | brief |
| Psychological and Cultural Benefits, Knowledge Sharing | p.174-176 | 9-1 · "บ่ายนั้นใครได้อะไร" | taught |
| Best Practices, Be Polite and Professional | p.176-177 | 9-4 · "คอมเมนต์มาทีละวัน", "จูนตอบอะไรได้บ้าง", "วันที่คนนอกมาแก้ให้" | taught |
| Write Small Changes | p.177-178 | 9-3 · "534 บรรทัด" | taught |
| Write Good Change Descriptions | p.178-179 | 9-3 · "เขียนให้คนปีหน้าอ่านรู้เรื่อง" | taught |
| Keep Reviewers to a Minimum | p.179 | 9-2 · "คนที่สองเจออะไรบ้าง" | taught |
| Automate Where Possible | p.179-180 | 9-4 · "เรื่องที่ไม่ต้องให้ฝ้ายเห็น" | taught |
| Types of Code Reviews, Greenfield | p.180 | 9-3 · "ต้องแนบอะไร" | taught |
| Behavioral Changes | p.181 | 9-3 · "226 บรรทัด", "ต้องแนบอะไร" | taught |
| Bug Fixes and Rollbacks | p.181-182 | 9-3 · "226 บรรทัด", "534 บรรทัด" | taught |
| Refactorings and Large-Scale Changes | p.182 | 9-4 · "พูลรีเควสต์ที่ไม่มีคนเขียน" | taught |
| Conclusion | p.182 | nowhere as a recap; small changes 9-3, quick answers 9-4 | skipped on purpose |
| TL;DRs | p.183 | spread over the four | taught |

## Ideas (numbers of the digest)
| Idea | Where | Status |
|---|---|---|
| 9-1.1, 9-1.2, 9-1.5 | 9-1 · ไม่เจอบั๊กสักตัว | taught |
| 9-1.3, 9-1.4, 9-1.10, 9-1.11 | 9-1 · ทำไมคนถามควรเป็นกิ่ง | taught (10 brief) |
| 9-1.6 | 9-1 · ถ้าทีมเราไม่ใช่ Google; 9-2 · table | brief |
| 9-1.7 to 9-1.9 | 9-1 · ลองลบเงื่อนไข (early faults in the expander) | taught |
| 9-1.12 to 9-1.22 | 9-1 · บ่ายนั้นใครได้อะไร | taught |
| 9-1.23 | 9-1 · ราคาที่จ่าย | taught |
| Reviewer attaches a ready edit in the tool (9-1.18) | nowhere | skipped: a detail of Google's own tool |
| 9-2.1 to 9-2.9 | 9-2 · คำถามที่ไม่มีใครตอบ | taught |
| 9-2.10 to 9-2.16 | 9-2 · คนที่สองเจออะไรบ้าง | taught |
| 9-2.17, 9-2.19, 9-2.20 | 9-2 · เขียนชื่อไว้ข้างโฟลเดอร์ | taught |
| 9-2.18, 9-2.21 | 9-2 · ใครควรเป็นชื่อที่สอง | taught |
| 9-3.1 to 9-3.7, 9-3.23, 9-3.24 | 9-3 · 534 บรรทัด | taught |
| 9-3.8 to 9-3.12 | 9-3 · เขียนให้คนปีหน้าอ่านรู้เรื่อง | taught |
| 9-3.13 to 9-3.15 | 9-3 · 640 บรรทัด | taught |
| 9-3.16, 9-3.17, 9-3.20, 9-3.22 | 9-3 · ต้องแนบอะไร | taught |
| 9-3.18, 9-3.19, 9-3.21 | 9-3 · 226 บรรทัด | taught |
| 9-4.2, 9-4.4 | 9-4 · ฝ้ายอยากได้อะไร | taught |
| 9-4.3, 9-4.6 to 9-4.8 | 9-4 · คอมเมนต์มาทีละวัน | taught |
| 9-4.5, 9-4.9 to 9-4.13 | 9-4 · จูนตอบอะไรได้บ้าง (9 by the case) | taught |
| 9-4.14 to 9-4.16 | 9-4 · เรื่องที่ไม่ต้องให้ฝ้ายเห็น | taught |
| 9-4.17 to 9-4.20 | 9-4 · พูลรีเควสต์ที่ไม่มีคนเขียน | taught |
| 9-4.1, 9-4.21, 9-4.22 | 9-4 · รอคำตอบนานแค่ไหน | brief |
