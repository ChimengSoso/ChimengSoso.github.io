# Coverage map · Software Engineering at Google · Chapter 15 "Deprecation" (p.311-326)

Written 2026-12-24. Three episodes, 5 to 29 January 2027 of our สมมุติ team, one old mail class (`Mailer`) and its replacement (all code ours, run on one machine). Titles and page ranges only, no book text. h2 names are shortened.

| Section | Pages | Where taught | Status |
|---|---|---|---|
| Opening | p.311-312 | 15-1 · opening with its note (scope), "หกวันที่ไม่อยู่ในแผนงาน", "สามชื่อบนกระดาน" (every size), "เปลี่ยนไส้ใน" (the word), "ถ้าทีมเราไม่ใช่ Google" (done badly) | taught |
| Why Deprecate? | p.312-313 | 15-1 · "รายการที่ลงบิลไม่ได้", "สามชื่อบนกระดาน", "เปลี่ยนไส้ใน" | taught |
| Box on code and value | p.313 | 15-1 · "ผลงานสัปดาห์นี้" | taught |
| Why Is Deprecation So Hard? (feelings, money, in place) | p.314-315 | 15-1 · "อีเมลฉบับแรก", "หกวันที่ไม่อยู่ในแผนงาน", "ปีที่หนึ่งแพ้", "เปลี่ยนไส้ใน" | taught |
| Why Is Deprecation So Hard? (unexpected users, unequal replacement, box) | p.313-314 | 15-2 · "กระดาษที่ติดอยู่ถึงวันจันทร์" | taught |
| Deprecation During Design | p.315-316 | 15-3 · "ฝ่ายขายขอ LINE", "ถ้าทีมเราไม่ใช่ Google" (young company) | taught |
| Types of Deprecation, Advisory | p.316-317 | 15-2 · "สี่คนที่มาหลังป้าย", "เปารู้ทุกอย่างแล้ว" | taught |
| Compulsory | p.317-318 | 15-2 · "เปารู้ทุกอย่างแล้ว" (the right to switch off), "บรรทัดที่สองของประกาศ", "สี่สิบนาที" | taught |
| Unknown dependents, planned outages | p.318 | 15-3 · "ปิดไปหนึ่งชั่วโมง", "ถ้าทีมเราไม่ใช่ Google" (renaming) | taught |
| Deprecation Warnings | p.318-319 | 15-2 · "สามร้อยบรรทัด", "ป้ายที่บอกแต่ว่าอย่า", "บรรทัดที่สองของประกาศ" (notice for data, loud warnings, alert fatigue) | taught |
| Managing the Deprecation Process | p.319-320 | 15-3 · "วันแรก มีชื่อคนหนึ่งชื่อ" (one clause) | brief |
| Process Owners | p.320 | 15-3 · "วันแรก มีชื่อคนหนึ่งชื่อ", "ถ้าทีมเราไม่ใช่ Google" (20% time) | taught |
| Milestones | p.320-321 | 15-3 · "ขนมมาตั้งแต่ศุกร์ก่อน" | taught |
| Tooling: Discovery | p.321 | 15-3 · "ปิดไปหนึ่งชั่วโมง" | taught |
| Tooling: Migration | p.322 | 15-3 · "วันแรก มีชื่อคนหนึ่งชื่อ" (tool writes, people review, what a script cannot decide; ch22) | taught |
| Tooling: Preventing backsliding | p.322 | 15-3 · "เมื่อวาน รายชื่อเหลือศูนย์" (with the button), "ถ้าทีมเราไม่ใช่ Google" (pruning) | taught |
| Conclusion | p.322 | 15-3 · end of "ฝ่ายขายขอ LINE" | taught |
| TL;DRs | p.323 | 15-1, 15-2, spread; harder than building: 15-3 · "วันแรก มีชื่อคนหนึ่งชื่อ" | taught |

## Ideas (numbers of the digest)
| Idea | Where | Status |
|---|---|---|
| 15-1.1 to 15-1.4, 15-1.9 | 15-1 · opening, หกวันที่ไม่อยู่ในแผนงาน | taught |
| 15-1.5 | 15-1 · opening (the converter, the double repair) | taught |
| 15-1.7, 15-1.8 | 15-1 · รายการที่ลงบิลไม่ได้ | taught |
| 15-1.19, 15-1.25 | 15-1 · ปีที่หนึ่งแพ้ | taught |
| 15-1.14, 15-1.15, 15-1.20, 15-1.21 | 15-1 · สามชื่อบนกระดาน | taught |
| 15-1.16 | 15-1 · opening (two of the four gains) | brief |
| 15-1.22 | 15-1 · ถ้าทีมเราไม่ใช่ Google | brief |
| 15-1.6, 15-1.17, 15-1.18 | 15-1 · เปลี่ยนไส้ใน | taught |
| 15-1.10 to 15-1.13 | 15-1 · ผลงานสัปดาห์นี้ | taught |
| 15-1.23, 15-1.24 | 15-1 · อีเมลฉบับแรก | taught |
| 15-2.1 | 15-2 · สี่คนที่มาหลังป้าย | taught |
| 15-2.22, 15-2.24 | 15-2 · สามร้อยบรรทัด | taught |
| 15-2.19 to 15-2.21 | 15-2 · ป้ายที่บอกแต่ว่าอย่า | taught |
| 15-2.3 to 15-2.7, 15-2.10 | 15-2 · เปารู้ทุกอย่างแล้ว | taught |
| 15-2.8, 15-2.9, 15-2.13, 15-2.14, 15-2.23, 15-2.25 | 15-2 · บรรทัดที่สองของประกาศ | taught |
| 15-2.2, 15-2.11, 15-2.12 | 15-2 · สี่สิบนาที | taught |
| 15-2.16 to 15-2.18, 15-2.26 | 15-2 · กระดาษที่ติดอยู่ถึงวันจันทร์ | taught |
| 15-2.15 | 15-2 · กระดาษที่ติดอยู่ถึงวันจันทร์ (one sentence, on the search page) | brief |
| 15-3.21 to 15-3.23 | 15-3 · opening, ขนมมาตั้งแต่ศุกร์ก่อน | taught |
| 15-3.20 | 15-3 · วันแรก มีชื่อคนหนึ่งชื่อ | brief |
| 15-3.7, 15-3.14 to 15-3.19 | 15-3 · เมื่อวาน รายชื่อเหลือศูนย์ | taught |
| 15-3.6, 15-3.8 to 15-3.10, 15-3.12 | 15-3 · ปิดไปหนึ่งชั่วโมง | taught |
| 15-3.11 | 15-3 · ถ้าทีมเราไม่ใช่ Google | brief |
| 15-3.1 to 15-3.5, 15-3.13 | 15-3 · วันแรก มีชื่อคนหนึ่งชื่อ | taught |
| 15-3.24 to 15-3.27, 15-3.29 | 15-3 · ฝ่ายขายขอ LINE | taught |
| 15-3.28 | 15-3 · ถ้าทีมเราไม่ใช่ Google | brief |

Left out on purpose: the opening motto, LaTeX, the nuclear power station with its IAEA footnote (p.315), Google still learning (p.311-312), the Abseil guide (p.319, footnote 2). No listings and no figures in the chapter; p.324 and p.326 are empty, p.325 is the title page of Part IV.
