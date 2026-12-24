# Coverage map · Software Engineering at Google · Chapter 14 "Larger Testing" (p.281-310)

Written 2026-12-24. Six episodes, 17 to 28 December of our สมมุติ team, small programs in Python (all code ours, run on one machine). Titles and page ranges only, no book text. h2 names are shortened.

| Section | Pages | Where taught | Status |
|---|---|---|---|
| Opening, What Are Larger Tests? | p.281-282 | 14-1 · "สี่เรื่องนี้อยู่นอกกรอบ" | taught |
| Fidelity | p.282-283 | 14-1 · "วันจันทร์", "สี่เรื่องนี้อยู่นอกกรอบ" | taught |
| Common Gaps in Unit Tests | p.283-284 | 14-1 · "วันอังคาร", "กฎในมือถือ", "วันจันทร์", "วันพุธ", "สี่เรื่องนี้อยู่นอกกรอบ" | taught |
| Why Not Have Larger Tests? | p.285-286 | 14-2 · "เขียนชื่อคนลงบนเส้น" | taught |
| Larger Tests at Google | p.286 | 14-2 · expander | taught |
| Larger Tests and Time | p.286-288 | 14-2 · "ของชั่วคราวที่อยู่มาสองปี" | taught |
| Larger Tests at Google Scale, Tip | p.288-289 | 14-2 · "หกสิบเส้นทาง", "ตัดเส้นทาง", "แล้วไม่มีเลยได้ไหม" | taught |
| Structure of a Large Test | p.289 | 14-3 · "เปิดของจริงสองตัว" | taught |
| The System Under Test, hermetic SUTs, Webdriver Torso | p.290-292 | 14-3 · "วาดขอบ", "คำถามที่สอง" | taught |
| Reducing the size of your SUT | p.292-293 | 14-3 · "วาดขอบ", "เปิดของจริงสองตัว" | taught |
| Record/replay proxies | p.293-294 | 14-3 · "อัดคำตอบไว้เล่นซ้ำ", expander | taught |
| Test Data | p.294-295 | 14-4 · "คำถาม 200 ข้อ", "หกร้านที่เหลือ" | taught |
| Verification | p.295-296 | 14-4 · "เรียกตัวเก่ามาเป็นพยาน", "หนึ่งชั่วโมงกับห้าคน" | taught |
| Types of Larger Tests (opening) | p.296 | 14-5 · "ข้อที่หกเว้นว่าง" | taught |
| Functional Testing, Browser and Device Testing | p.297 | 14-3 · "เปิดของจริงสองตัว", "คำถามที่สอง" | taught |
| Performance, Load, and Stress Testing | p.297-298 | 14-5 · "ปล่อยเครื่องเดียวก่อน", "เช้าวันที่ 4 มกราคม" | taught |
| Deployment Configuration Testing | p.298 | 14-1 · "วันพุธ" | taught |
| Exploratory Testing | p.298-299 | 14-4 · "หนึ่งชั่วโมงกับห้าคน" | taught |
| A/B Diff Regression Testing | p.299-300 | 14-4 · "เรียกตัวเก่ามาเป็นพยาน", "หกร้านที่เหลือ" | taught |
| UAT | p.301 | 14-4 · "ประโยคเดียวของพี่ตุ๊ก" | taught |
| Probers and Canary Analysis | p.301-302 | 14-5 · "ไม่มีใครอยู่", "ปล่อยเครื่องเดียวก่อน" | taught |
| Disaster Recovery and Chaos Engineering | p.302-303 | 14-5 · "ปิดมันเองบ่ายนี้เลย" | taught |
| User Evaluation | p.303-304 | 14-5 · "ใช้ได้ กับใช้แล้วดี" | taught |
| Large Tests and the Developer Workflow | p.304-305 | 14-6 · "แดงตอนไหน" | taught |
| Authoring, Running Large Tests | p.305 | 14-6 · "ตัวแรกยากที่สุด" | taught |
| Speeding up tests, Driving out flakiness | p.305-307 | 14-6 · "สิบเอ็ดนาทีนั้น", "สุภาพจนไม่มีใครรู้" | taught |
| Making tests understandable | p.307-308 | 14-6 · "ซ่อมข้อความก่อนซ่อมโค้ด" | taught |
| Owning Large Tests | p.308-309 | 14-6 · "ชื่อที่ต้องมีคนรับปาก" | taught |
| Conclusion, TL;DRs | p.309 | 14-6 · "ตัวแรกยากที่สุด"; spread | brief |

## Ideas (numbers of the digest)
| Idea | Where | Status |
|---|---|---|
| 14-1.16 | 14-1 · วันอังคาร | taught |
| 14-1.17, 14-1.18 | 14-1 · กฎในมือถือ | taught |
| 14-1.10 to 14-1.13, 14-1.19, 14-1.20 | 14-1 · วันจันทร์ | taught |
| 14-1.5 to 14-1.9 | 14-1 · วันพุธ | taught |
| 14-1.1, 14-1.2, 14-1.21 to 14-1.24 | 14-1 · สี่เรื่องนี้อยู่นอกกรอบ | taught |
| 14-1.3, 14-1.4, 14-1.14, 14-1.15 | 14-1 · สี่เรื่องนี้อยู่นอกกรอบ (figure and the text beside it) | taught |
| 14-2.3, 14-2.5 to 14-2.7 | 14-2 · หกสิบเส้นทาง | taught |
| 14-2.8 to 14-2.10 | 14-2 · ตัดเส้นทาง | taught |
| 14-2.12 to 14-2.17 | 14-2 · เขียนชื่อคนลงบนเส้น | taught |
| 14-2.1, 14-2.2, 14-2.4 | 14-2 · แล้วไม่มีเลยได้ไหม | taught |
| 14-2.18 to 14-2.23 | 14-2 · ของชั่วคราวที่อยู่มาสองปี | taught |
| 14-2.24 | 14-2 · expander | taught |
| 14-2.11 | 14-2 · through the 9 minutes, the 14 minutes and the false red | brief |
| 14-3.1, 14-3.4 to 14-3.6, 14-3.8, 14-3.9 | 14-3 · วาดขอบ | taught |
| 14-3.11, 14-3.12, 14-3.28 | 14-3 · เปิดของจริงสองตัว | taught |
| 14-3.2, 14-3.3, 14-3.7, 14-3.10, 14-3.13 to 14-3.21 | 14-3 · คำถามที่สอง (13 to 16, 19 in the table) | taught |
| 14-3.22 to 14-3.27 | 14-3 · อัดคำตอบไว้เล่นซ้ำ (23 in the expander) | taught |
| 14-4.1, 14-4.3, 14-4.4, 14-4.7, 14-4.9, 14-4.10 | 14-4 · เรียกตัวเก่ามาเป็นพยาน | taught |
| 14-4.5, 14-4.6, 14-4.17 | 14-4 · หกร้านที่เหลือ | taught |
| 14-4.13 to 14-4.16, 14-4.18 to 14-4.20 | 14-4 · คำถาม 200 ข้อ | taught |
| 14-4.21 to 14-4.25 | 14-4 · หนึ่งชั่วโมงกับห้าคน | taught |
| 14-4.2, 14-4.26 to 14-4.29 | 14-4 · ประโยคเดียวของพี่ตุ๊ก | taught |
| 14-4.8, 14-4.11, 14-4.12 | 14-4 · ถ้าทีมเราไม่ใช่ Google (8 only as the price of the script) | brief |
| 14-5.9 to 14-5.12 | 14-5 · ไม่มีใครอยู่ | taught |
| 14-5.16 to 14-5.21 | 14-5 · ปิดมันเองบ่ายนี้เลย | taught |
| 14-5.22 to 14-5.27 | 14-5 · ใช้ได้ กับใช้แล้วดี | taught |
| 14-5.6 to 14-5.8, 14-5.13 to 14-5.15 | 14-5 · ปล่อยเครื่องเดียวก่อน | taught |
| 14-5.4, 14-5.5, 14-5.28 to 14-5.30 | 14-5 · เช้าวันที่ 4 มกราคม | taught |
| 14-5.1 to 14-5.3, 14-5.31 | 14-5 · ข้อที่หกเว้นว่าง | taught |
| 14-6.8 to 14-6.11 | 14-6 · ซ่อมข้อความ | taught |
| 14-6.16, 14-6.20, 14-6.21 | 14-6 · สุภาพจนไม่มีใครรู้ | taught |
| 14-6.2 to 14-6.7 (the open line of 14-2 gets its owner here) | 14-6 · ชื่อที่ต้องมีคนรับปาก | taught |
| 14-6.12 to 14-6.15, 14-6.17 to 14-6.19 | 14-6 · สิบเอ็ดนาทีนั้น | taught |
| 14-6.1, 14-6.22 to 14-6.25 | 14-6 · แดงตอนไหน | taught |
| 14-6.26 to 14-6.30 | 14-6 · ตัวแรกยากที่สุด | taught |
